import express from 'express';
import User from '../models/User';
import { auth } from '../middleware/auth';

const router = express.Router();

// Get user profile
router.get('/profile', auth, async (req: any, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

// Update user preferences
router.put('/preferences', auth, async (req: any, res) => {
  try {
    const { language, theme, fontSize } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        preferences: {
          language: language || req.user.preferences.language,
          theme: theme || req.user.preferences.theme,
          fontSize: fontSize || req.user.preferences.fontSize
        }
      },
      { new: true }
    ).select('-password');
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

// Add bookmark
router.post('/bookmarks', auth, async (req: any, res) => {
  try {
    const { surah, ayah } = req.body;
    
    // Check if bookmark already exists
    const existingBookmark = req.user.bookmarks.find(
      (b: any) => b.surah === surah && b.ayah === ayah
    );
    
    if (existingBookmark) {
      return res.status(400).json({ message: 'Bookmark already exists' });
    }
    
    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        $push: {
          bookmarks: {
            surah,
            ayah,
            timestamp: new Date()
          }
        }
      },
      { new: true }
    ).select('-password');
    
    res.json(user.bookmarks);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

// Remove bookmark
router.delete('/bookmarks/:surah/:ayah', auth, async (req: any, res) => {
  try {
    const { surah, ayah } = req.params;
    
    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        $pull: {
          bookmarks: {
            surah: parseInt(surah),
            ayah: parseInt(ayah)
          }
        }
      },
      { new: true }
    ).select('-password');
    
    res.json(user.bookmarks);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

// Get bookmarks
router.get('/bookmarks', auth, async (req: any, res) => {
  try {
    const user = await User.findById(req.user._id).select('bookmarks');
    res.json(user.bookmarks);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

// Update reading progress
router.post('/reading-progress', auth, async (req: any, res) => {
  try {
    const { surah, ayah, completed } = req.body;
    
    // Remove existing progress for this ayah
    await User.findByIdAndUpdate(
      req.user._id,
      {
        $pull: {
          readingProgress: {
            surah,
            ayah
          }
        }
      }
    );
    
    // Add new progress
    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        $push: {
          readingProgress: {
            surah,
            ayah,
            completed,
            timestamp: new Date()
          }
        }
      },
      { new: true }
    ).select('-password');
    
    res.json(user.readingProgress);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

// Get reading progress
router.get('/reading-progress', auth, async (req: any, res) => {
  try {
    const user = await User.findById(req.user._id).select('readingProgress');
    res.json(user.readingProgress);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

// Get reading statistics
router.get('/statistics', auth, async (req: any, res) => {
  try {
    const user = await User.findById(req.user._id).select('readingProgress bookmarks');
    
    const completedAyahs = user.readingProgress.filter((p: any) => p.completed).length;
    const totalBookmarks = user.bookmarks.length;
    const lastRead = user.readingProgress
      .sort((a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 5);
    
    res.json({
      completedAyahs,
      totalBookmarks,
      lastRead
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

export default router; 