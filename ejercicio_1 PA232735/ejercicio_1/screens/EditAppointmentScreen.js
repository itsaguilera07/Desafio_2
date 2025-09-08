import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';

export default function EditAppointmentScreen({ navigation, route }) {
  const { appointment } = route.params;
  
  const [clientName, setClientName] = useState(appointment.clientName);
  const [vehicleModel, setVehicleModel] = useState(appointment.vehicleModel);
  const [date, setDate] = useState(new Date(appointment.datetime));
  const [time, setTime] = useState(new Date(appointment.datetime));
  const [description, setDescription] = useState(appointment.description || '');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    // Validar nombre del cliente
    if (clientName.trim().length < 3) {
      newErrors.clientName = 'El nombre debe tener al menos 3 caracteres';
    }

    // Validar modelo del vehículo
    if (vehicleModel.trim().length === 0) {
      newErrors.vehicleModel = 'El modelo del vehículo es requerido';
    }

    // Validar fecha y hora
    const selectedDateTime = new Date(date);
    selectedDateTime.setHours(time.getHours());
    selectedDateTime.setMinutes(time.getMinutes());
    
    if (selectedDateTime <= new Date()) {
      newErrors.datetime = 'La fecha y hora deben ser posteriores al momento actual';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const checkDuplicateAppointment = async (datetime, vehicle, currentId) => {
    try {
      const stored = await AsyncStorage.getItem('appointments');
      if (stored) {
        const appointments = JSON.parse(stored);
        return appointments.some(apt => 
          apt.id !== currentId &&
          new Date(apt.datetime).toDateString() === new Date(datetime).toDateString() &&
          apt.vehicleModel.toLowerCase() === vehicle.toLowerCase()
        );
      }
      return false;
    } catch (error) {
      console.error('Error checking duplicates:', error);
      return false;
    }
  };

  const updateAppointment = async () => {
    if (!validateForm()) {
      return;
    }

    const selectedDateTime = new Date(date);
    selectedDateTime.setHours(time.getHours());
    selectedDateTime.setMinutes(time.getMinutes());

    // Verificar citas duplicadas (excluyendo la cita actual)
    const isDuplicate = await checkDuplicateAppointment(selectedDateTime, vehicleModel, appointment.id);
    if (isDuplicate) {
      Alert.alert(
        'Cita duplicada',
        'Ya existe una cita para este vehículo en la misma fecha'
      );
      return;
    }

    try {
      const updatedAppointment = {
        ...appointment,
        clientName: clientName.trim(),
        vehicleModel: vehicleModel.trim(),
        datetime: selectedDateTime.toISOString(),
        description: description.trim(),
      };

      const stored = await AsyncStorage.getItem('appointments');
      const appointments = stored ? JSON.parse(stored) : [];
      const updatedAppointments = appointments.map(apt =>
        apt.id === appointment.id ? updatedAppointment : apt
      );
      
      await AsyncStorage.setItem('appointments', JSON.stringify(updatedAppointments));
      
      Alert.alert(
        'Éxito',
        'Cita actualizada correctamente',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      Alert.alert('Error', 'No se pudo actualizar la cita');
    }
  };

  const onDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const onTimeChange = (event, selectedTime) => {
    setShowTimePicker(false);
    if (selectedTime) {
      setTime(selectedTime);
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const formatTime = (time) => {
    return time.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.title}>Editar Cita</Text>

        {/* Nombre del cliente */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Nombre del Cliente *</Text>
          <TextInput
            style={[styles.input, errors.clientName && styles.inputError]}
            value={clientName}
            onChangeText={setClientName}
            placeholder="Ingrese el nombre del cliente"
            autoCapitalize="words"
          />
          {errors.clientName && (
            <Text style={styles.errorText}>{errors.clientName}</Text>
          )}
        </View>

        {/* Modelo del vehículo */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Modelo del Vehículo *</Text>
          <TextInput
            style={[styles.input, errors.vehicleModel && styles.inputError]}
            value={vehicleModel}
            onChangeText={setVehicleModel}
            placeholder="Ej: Toyota Corolla 2020"
            autoCapitalize="words"
          />
          {errors.vehicleModel && (
            <Text style={styles.errorText}>{errors.vehicleModel}</Text>
          )}
        </View>

        {/* Fecha */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Fecha de la Cita *</Text>
          <TouchableOpacity
            style={[styles.dateButton, errors.datetime && styles.inputError]}
            onPress={() => setShowDatePicker(true)}
          >
            <Ionicons name="calendar" size={20} color="#666" />
            <Text style={styles.dateButtonText}>{formatDate(date)}</Text>
          </TouchableOpacity>
        </View>

        {/* Hora */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Hora de la Cita *</Text>
          <TouchableOpacity
            style={[styles.dateButton, errors.datetime && styles.inputError]}
            onPress={() => setShowTimePicker(true)}
          >
            <Ionicons name="time" size={20} color="#666" />
            <Text style={styles.dateButtonText}>{formatTime(time)}</Text>
          </TouchableOpacity>
          {errors.datetime && (
            <Text style={styles.errorText}>{errors.datetime}</Text>
          )}
        </View>

        {/* Descripción */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Descripción del Problema (Opcional)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={description}
            onChangeText={setDescription}
            placeholder="Describa el problema del vehículo..."
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Botones */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.button, styles.saveButton]}
            onPress={updateAppointment}
          >
            <Text style={styles.saveButtonText}>Actualizar Cita</Text>
          </TouchableOpacity>
        </View>

        {/* Date Picker */}
        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={onDateChange}
            minimumDate={new Date()}
          />
        )}

        {/* Time Picker */}
        {showTimePicker && (
          <DateTimePicker
            value={time}
            mode="time"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={onTimeChange}
          />
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  form: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#333',
  },
  inputError: {
    borderColor: '#F44336',
  },
  textArea: {
    height: 100,
  },
  dateButton: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dateButtonText: {
    fontSize: 16,
    color: '#333',
  },
  errorText: {
    color: '#F44336',
    fontSize: 14,
    marginTop: 5,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  button: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  saveButton: {
    backgroundColor: '#2196F3',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#666',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: 'white',
  },
});