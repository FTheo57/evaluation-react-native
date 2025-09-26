import React, { useState, useCallback } from 'react';
import { StyleSheet, View, FlatList, TouchableOpacity, Alert } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { Obstacle } from '../../types';
import { StorageService } from '../../services/storage';

export default function HomeScreen() {
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);

  const loadObstacles = useCallback(async () => {
    const loadedObstacles = await StorageService.getObstacles();
    setObstacles(loadedObstacles);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadObstacles();
      return () => {};
    }, [loadObstacles])
  );

  const handleDeleteObstacle = (id: string) => {
    Alert.alert(
      "Supprimer l'obstacle",
      'Êtes-vous sûr de vouloir supprimer cet obstacle ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            await StorageService.deleteObstacle(id);
            loadObstacles();
          },
        },
      ]
    );
  };

  const renderObstacle = ({ item }: { item: Obstacle }) => (
    <ThemedView style={styles.obstacleCard}>
      <View style={styles.obstacleHeader}>
        <ThemedText type="subtitle" style={styles.obstacleTitle}>
          {item.title}
        </ThemedText>
        <TouchableOpacity onPress={() => handleDeleteObstacle(item.id)} style={styles.deleteButton}>
          <Ionicons name="trash-outline" size={20} color="#ff4444" />
        </TouchableOpacity>
      </View>
      <ThemedText style={styles.obstacleDescription}>{item.description}</ThemedText>
      {typeof item.latitude === 'number' && typeof item.longitude === 'number' && (
        <ThemedText style={styles.coordinates}>
          {item.latitude.toFixed(4)}, {item.longitude.toFixed(4)}
        </ThemedText>
      )}
    </ThemedView>
  );

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.title}>Obstacles du Parcours</ThemedText>
        <Link href="/add-obstacle" asChild>
          <TouchableOpacity style={styles.addButton}>
            <Ionicons name="add" size={24} color="white" />
          </TouchableOpacity>
        </Link>
      </View>

      {obstacles.length === 0 ? (
        <ThemedView style={styles.emptyState}>
          <Ionicons name="warning-outline" size={48} color="#666" />
          <ThemedText style={styles.emptyText}>Aucun obstacle enregistré</ThemedText>
          <ThemedText style={styles.emptySubtext}>Appuyez sur le bouton + pour ajouter un obstacle</ThemedText>
        </ThemedView>
      ) : (
        <FlatList
          data={obstacles}
          renderItem={renderObstacle}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  title: { flex: 1 },
  addButton: {
    backgroundColor: '#007AFF',
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  listContainer: { padding: 20 },
  obstacleCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  obstacleHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  obstacleTitle: { flex: 1, fontWeight: '600' },
  deleteButton: { padding: 8 },
  obstacleDescription: { color: '#666', lineHeight: 20, marginBottom: 8 },
  coordinates: { fontSize: 12, color: '#007AFF', fontStyle: 'italic' },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40 },
  emptyText: { fontSize: 18, fontWeight: '600', marginTop: 16, marginBottom: 8, textAlign: 'center' },
  emptySubtext: { fontSize: 14, color: '#666', textAlign: 'center', lineHeight: 20 },
});
