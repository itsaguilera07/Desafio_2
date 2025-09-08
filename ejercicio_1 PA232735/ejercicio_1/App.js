import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';

// Importar las pantallas
import HomeScreen from './screens/HomeScreen';
import AddAppointmentScreen from './screens/AddAppointmentScreen';
import EditAppointmentScreen from './screens/EditAppointmentScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#2196F3',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ 
            title: 'Citas del Taller',
            headerTitleAlign: 'center'
          }} 
        />
        <Stack.Screen 
          name="AddAppointment" 
          component={AddAppointmentScreen} 
          options={{ 
            title: 'Agregar Cita',
            headerTitleAlign: 'center'
          }} 
        />
        <Stack.Screen 
          name="EditAppointment" 
          component={EditAppointmentScreen} 
          options={{ 
            title: 'Editar Cita',
            headerTitleAlign: 'center'
          }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}