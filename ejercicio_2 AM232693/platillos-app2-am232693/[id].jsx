import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, Pressable, View } from 'react-native';
import dishes, { Dish } from './data/dishes';

export default function DishDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const dish: Dish | undefined = dishes.find((d) => d.id === id);

  if (!dish) return <Text style={styles.notFound}>Platillo no encontrado</Text>;

  return (
    <ScrollView style={styles.container}>
      {/* Botón Volver */}
      <Pressable onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backText}>← Volver</Text>
      </Pressable>

      {/* Imagen del platillo */}
      <Image source={{ uri: dish.photo }} style={styles.image} />

      {/* Nombre y descripción */}
      <Text style={styles.title}>{dish.name}</Text>
      <Text style={styles.description}>{dish.description}</Text>

      {/* Información adicional */}
      <View style={styles.infoRow}>
        <Text style={styles.label}>Precio:</Text>
        <Text style={styles.value}>${dish.price.toFixed(2)}</Text>
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.label}>Región:</Text>
        <Text style={styles.value}>{dish.region}</Text>
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.label}>Categoría:</Text>
        <Text style={styles.value}>{dish.category}</Text>
      </View>

      {/* Ingredientes */}
      <Text style={styles.subtitle}>Ingredientes:</Text>
      {dish.ingredients.map((ing, idx) => (
        <Text key={idx} style={styles.ingredient}>• {ing}</Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9', padding: 16 },
  notFound: { fontSize: 18, textAlign: 'center', marginTop: 20 },
  backButton: {
    marginBottom: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#4f46e5',
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  backText: { color: '#fff', fontWeight: 'bold' },
  image: { width: '100%', height: 200, borderRadius: 10, marginBottom: 12 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#1f2937', marginBottom: 8 },
  description: { fontSize: 16, color: '#4b5563', marginBottom: 10 },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: { fontWeight: '600', color: '#1e40af' },
  value: { fontWeight: '700', color: '#111827' },
  subtitle: { fontSize: 18, fontWeight: 'bold', marginTop: 12, marginBottom: 6 },
  ingredient: { fontSize: 16, color: '#4b5563', marginLeft: 8, marginBottom: 2 },
});
