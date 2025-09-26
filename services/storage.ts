import AsyncStorage from '@react-native-async-storage/async-storage';
import { Obstacle } from '../types';

const OBSTACLES_KEY = 'obstacles';

export const StorageService = {
  async getObstacles(): Promise<Obstacle[]> {
    try {
      const obstaclesJson = await AsyncStorage.getItem(OBSTACLES_KEY);
      if (obstaclesJson) {
        const obstacles = JSON.parse(obstaclesJson);
        return obstacles.map((obstacle: any) => ({
          ...obstacle,
          createdAt: new Date(obstacle.createdAt)
        }));
      }
      return [];
    } catch (error) {
      console.error('Error loading obstacles:', error);
      return [];
    }
  },

  async saveObstacle(obstacle: Obstacle): Promise<void> {
    try {
      const obstacles = await this.getObstacles();
      const updatedObstacles = [...obstacles, obstacle];
      await AsyncStorage.setItem(OBSTACLES_KEY, JSON.stringify(updatedObstacles));
    } catch (error) {
      console.error('Error saving obstacle:', error);
    }
  },

  async deleteObstacle(id: string): Promise<void> {
    try {
      const obstacles = await this.getObstacles();
      const updatedObstacles = obstacles.filter(obstacle => obstacle.id !== id);
      await AsyncStorage.setItem(OBSTACLES_KEY, JSON.stringify(updatedObstacles));
    } catch (error) {
      console.error('Error deleting obstacle:', error);
    }
  }
};
