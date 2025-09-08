// app.tsx
import { useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, useWindowDimensions, View, ScrollView, Pressable, Image } from 'react-native';
import DishCard from './components/DishCard';
import dishes from './data/dishes';

export default function App() {
  const { width } = useWindowDimensions();
  const isLandscape = width > 600;
  const cardWidth = isLandscape ? width / 2 - 30 : width - 20;

  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  // Pantalla de detalles
  if (selectedDish) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#f9f9f9' }}>
        <ScrollView contentContainerStyle={{ padding: 16 }}>
          <Pressable onPress={() => setSelectedDish(null)} style={styles.backButton}>
            <Text style={styles.backText}>← Volver</Text>
          </Pressable>

          <Image source={{ uri: selectedDish.photo }} style={styles.image} />
          <Text style={styles.title}>{selectedDish.name}</Text>
          <Text style={styles.description}>{selectedDish.description}</Text>
          <Text style={styles.price}>Precio: ${selectedDish.price}</Text>
          <Text style={styles.region}>Región: {selectedDish.region}</Text>
          <Text style={styles.category}>Categoría: {selectedDish.category}</Text>
          <Text style={styles.subtitle}>Ingredientes:</Text>
          {selectedDish.ingredients.map((ing, idx) => (
            <Text key={idx}>• {ing}</Text>
          ))}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Pantalla de listado
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Platillos Típicos</Text>
      </View>

      <FlatList<Dish>
        data={dishes}
        extraData={isLandscape} // Fuerza re-render al cambiar orientación
        numColumns={isLandscape ? 2 : 1}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <DishCard
            dish={item}
            width={cardWidth}
            onPress={() => setSelectedDish(item)}
          />
        )}
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2025 Universidad Don Bosco - AM232693</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  header: {
    height: 60,
    backgroundColor: '#4f46e5',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    elevation: 5,
  },
  headerText: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  footer: {
    height: 50,
    backgroundColor: '#4f46e5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: { color: '#fff', fontSize: 14 },
  backButton: {
    marginBottom: 10,
    padding: 6,
    backgroundColor: '#4f46e5',
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  backText: { color: '#fff', fontWeight: 'bold' },
  image: { width: '100%', height: 200, borderRadius: 10 },
  title: { fontSize: 22, fontWeight: 'bold', marginVertical: 8 },
  description: { marginBottom: 10 },
  price: { fontWeight: 'bold' },
  region: { fontStyle: 'italic' },
  category: { marginBottom: 10 },
  subtitle: { marginTop: 10, fontWeight: 'bold' },
});