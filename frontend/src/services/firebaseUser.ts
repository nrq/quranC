import {
  doc,
  updateDoc,
  getDoc,
  arrayUnion,
  arrayRemove,
  query,
  collection,
  where,
  getDocs
} from 'firebase/firestore';
import { db, auth } from '../firebase/config';
import { User } from './firebaseAuth';

export const firebaseUser = {
  // Update user preferences
  async updatePreferences(preferences: {
    language?: string;
    theme?: 'light' | 'dark';
    fontSize?: number;
  }): Promise<User> {
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('User not authenticated');

      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        preferences: preferences
      });

      const updatedDoc = await getDoc(userRef);
      const userData = updatedDoc.data();
      
      return {
        id: user.uid,
        ...userData
      } as User;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Add bookmark
  async addBookmark(surah: number, ayah: number): Promise<void> {
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('User not authenticated');

      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        bookmarks: arrayUnion({
          surah,
          ayah,
          timestamp: new Date()
        })
      });
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Remove bookmark
  async removeBookmark(surah: number, ayah: number): Promise<void> {
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('User not authenticated');

      const userRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userRef);
      const userData = userDoc.data();
      
      const updatedBookmarks = userData?.bookmarks?.filter(
        (bookmark: any) => !(bookmark.surah === surah && bookmark.ayah === ayah)
      ) || [];

      await updateDoc(userRef, {
        bookmarks: updatedBookmarks
      });
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Get user bookmarks
  async getBookmarks(): Promise<Array<{ surah: number; ayah: number; timestamp: Date }>> {
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('User not authenticated');

      const userDoc = await getDoc(doc(db, 'users', user.uid));
      const userData = userDoc.data();
      
      return userData?.bookmarks || [];
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Update reading progress
  async updateReadingProgress(surah: number, ayah: number, completed: boolean): Promise<void> {
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('User not authenticated');

      const userRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userRef);
      const userData = userDoc.data();
      
      let updatedProgress = userData?.readingProgress || [];
      
      // Remove existing entry for this surah/ayah
      updatedProgress = updatedProgress.filter(
        (progress: any) => !(progress.surah === surah && progress.ayah === ayah)
      );
      
      // Add new entry
      if (completed) {
        updatedProgress.push({
          surah,
          ayah,
          completed,
          timestamp: new Date()
        });
      }

      await updateDoc(userRef, {
        readingProgress: updatedProgress
      });
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Get reading progress
  async getReadingProgress(): Promise<Array<{ surah: number; ayah: number; completed: boolean; timestamp: Date }>> {
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('User not authenticated');

      const userDoc = await getDoc(doc(db, 'users', user.uid));
      const userData = userDoc.data();
      
      return userData?.readingProgress || [];
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Get user statistics
  async getStatistics(): Promise<{
    completedAyahs: number;
    totalBookmarks: number;
    lastRead: Array<{ surah: number; ayah: number; timestamp: Date }>;
  }> {
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('User not authenticated');

      const userDoc = await getDoc(doc(db, 'users', user.uid));
      const userData = userDoc.data();
      
      const completedAyahs = userData?.readingProgress?.filter((p: any) => p.completed).length || 0;
      const totalBookmarks = userData?.bookmarks?.length || 0;
      const lastRead = userData?.readingProgress?.slice(-5) || [];

      return {
        completedAyahs,
        totalBookmarks,
        lastRead
      };
    } catch (error: any) {
      throw new Error(error.message);
    }
  }
}; 