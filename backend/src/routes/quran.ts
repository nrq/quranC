import express from 'express';
import Surah from '../models/Surah';
import { auth } from '../middleware/auth';

const router = express.Router();

// Get all surahs
router.get('/surahs', async (req, res) => {
  try {
    const surahs = await Surah.find({}, 'number name nameArabic nameEnglish revelationType numberOfAyahs description')
      .sort({ number: 1 });
    
    res.json(surahs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

// Get specific surah
router.get('/surah/:number', async (req, res) => {
  try {
    const surah = await Surah.findOne({ number: req.params.number });
    
    if (!surah) {
      return res.status(404).json({ message: 'Surah not found' });
    }
    
    res.json(surah);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

// Get specific ayah
router.get('/surah/:surahNumber/ayah/:ayahNumber', async (req, res) => {
  try {
    const surah = await Surah.findOne({ number: req.params.surahNumber });
    
    if (!surah) {
      return res.status(404).json({ message: 'Surah not found' });
    }
    
    const ayah = surah.ayahs.find(a => a.number === parseInt(req.params.ayahNumber));
    
    if (!ayah) {
      return res.status(404).json({ message: 'Ayah not found' });
    }
    
    res.json({
      surah: {
        number: surah.number,
        name: surah.name,
        nameArabic: surah.nameArabic,
        nameEnglish: surah.nameEnglish
      },
      ayah
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

// Search Quran
router.get('/search', async (req, res) => {
  try {
    const { query } = req.query;
    
    if (!query) {
      return res.status(400).json({ message: 'Search query is required' });
    }
    
    const surahs = await Surah.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { nameEnglish: { $regex: query, $options: 'i' } },
        { 'ayahs.text': { $regex: query, $options: 'i' } },
        { 'ayahs.translation': { $regex: query, $options: 'i' } }
      ]
    }).select('number name nameEnglish ayahs');
    
    res.json(surahs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

// Get random ayah
router.get('/random', async (req, res) => {
  try {
    const surahs = await Surah.find();
    const randomSurah = surahs[Math.floor(Math.random() * surahs.length)];
    const randomAyah = randomSurah.ayahs[Math.floor(Math.random() * randomSurah.ayahs.length)];
    
    res.json({
      surah: {
        number: randomSurah.number,
        name: randomSurah.name,
        nameArabic: randomSurah.nameArabic,
        nameEnglish: randomSurah.nameEnglish
      },
      ayah: randomAyah
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
});

export default router; 