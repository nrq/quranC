import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Surah {
  _id: string;
  number: number;
  name: string;
  nameArabic: string;
  nameEnglish: string;
  revelationType: 'Meccan' | 'Medinan';
  numberOfAyahs: number;
  description: string;
}

export interface Ayah {
  number: number;
  text: string;
  translation: string;
  transliteration: string;
}

export interface SurahDetail extends Surah {
  ayahs: Ayah[];
}

export interface SearchResult {
  _id: string;
  number: number;
  name: string;
  nameEnglish: string;
  ayahs: Ayah[];
}

export const quranService = {
  async getAllSurahs(): Promise<Surah[]> {
    const response = await api.get('/quran/surahs');
    return response.data;
  },

  async getSurah(number: number): Promise<SurahDetail> {
    const response = await api.get(`/quran/surah/${number}`);
    return response.data;
  },

  async getAyah(surahNumber: number, ayahNumber: number): Promise<{
    surah: {
      number: number;
      name: string;
      nameArabic: string;
      nameEnglish: string;
    };
    ayah: Ayah;
  }> {
    const response = await api.get(`/quran/surah/${surahNumber}/ayah/${ayahNumber}`);
    return response.data;
  },

  async searchQuran(query: string): Promise<SearchResult[]> {
    const response = await api.get(`/quran/search?query=${encodeURIComponent(query)}`);
    return response.data;
  },

  async getRandomAyah(): Promise<{
    surah: {
      number: number;
      name: string;
      nameArabic: string;
      nameEnglish: string;
    };
    ayah: Ayah;
  }> {
    const response = await api.get('/quran/random');
    return response.data;
  }
}; 