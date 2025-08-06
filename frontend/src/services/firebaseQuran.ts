import { collection, getDocs, query, where, orderBy, limit } from 'firebase/firestore';
import { db } from '../firebase/config';

export interface Ayah {
  number: number;
  text: string;
  translation: string;
  transliteration: string;
}

export interface Surah {
  _id: string;
  number: number;
  name: string;
  nameEnglish: string;
  nameArabic: string;
  numberOfAyahs: number;
  revelationType: string;
  description: string;
  ayahs: Ayah[];
}

export interface SearchResult {
  _id: string;
  number: number;
  nameEnglish: string;
  ayahs: Ayah[];
}

// Mock Quran data - In a real app, this would be stored in Firestore
const mockSurahs: Surah[] = [
  {
    _id: '1',
    number: 1,
    name: 'Al-Fatiha',
    nameEnglish: 'The Opening',
    nameArabic: 'الفاتحة',
    numberOfAyahs: 7,
    revelationType: 'Meccan',
    description: 'The opening chapter of the Quran, consisting of seven verses.',
    ayahs: [
      {
        number: 1,
        text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
        translation: 'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
        transliteration: 'Bismillahi ar-rahmani ar-raheem'
      },
      {
        number: 2,
        text: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
        translation: 'All praise is due to Allah, Lord of the worlds.',
        transliteration: 'Al-hamdu lillahi rabbi al-alameen'
      },
      {
        number: 3,
        text: 'الرَّحْمَٰنِ الرَّحِيمِ',
        translation: 'The Entirely Merciful, the Especially Merciful.',
        transliteration: 'Ar-rahmani ar-raheem'
      },
      {
        number: 4,
        text: 'مَالِكِ يَوْمِ الدِّينِ',
        translation: 'Sovereign of the Day of Recompense.',
        transliteration: 'Maliki yawmi ad-deen'
      },
      {
        number: 5,
        text: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
        translation: 'It is You we worship and You we ask for help.',
        transliteration: 'Iyyaka na\'budu wa iyyaka nasta\'een'
      },
      {
        number: 6,
        text: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
        translation: 'Guide us to the straight path.',
        transliteration: 'Ihdina as-sirata al-mustaqeem'
      },
      {
        number: 7,
        text: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        translation: 'The path of those upon whom You have bestowed favor, not of those who have evoked Your anger or of those who are astray.',
        transliteration: 'Sirata allatheena an\'amta \'alayhim ghayri al-maghdoobi \'alayhim wa la ad-dalleen'
      }
    ]
  },
  {
    _id: '2',
    number: 2,
    name: 'Al-Baqarah',
    nameEnglish: 'The Cow',
    nameArabic: 'البقرة',
    numberOfAyahs: 286,
    revelationType: 'Medinan',
    description: 'The longest chapter of the Quran, containing various laws and stories.',
    ayahs: [
      {
        number: 1,
        text: 'الٓمٓ',
        translation: 'Alif, Lam, Meem.',
        transliteration: 'Alif-Lam-Meem'
      },
      {
        number: 2,
        text: 'ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ',
        translation: 'This is the Book about which there is no doubt, a guidance for those conscious of Allah.',
        transliteration: 'Dhalika al-kitabu la rayba feehi hudan lil-muttaqeen'
      }
    ]
  }
];

export const firebaseQuran = {
  // Get all surahs
  async getAllSurahs(): Promise<Surah[]> {
    try {
      // For now, return mock data
      // In a real app, you would fetch from Firestore
      return mockSurahs;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Get specific surah
  async getSurah(number: number): Promise<Surah> {
    try {
      const surah = mockSurahs.find(s => s.number === number);
      if (!surah) {
        throw new Error('Surah not found');
      }
      return surah;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Get specific ayah
  async getAyah(surahNumber: number, ayahNumber: number): Promise<Ayah> {
    try {
      const surah = await this.getSurah(surahNumber);
      const ayah = surah.ayahs.find(a => a.number === ayahNumber);
      if (!ayah) {
        throw new Error('Ayah not found');
      }
      return ayah;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Search Quran
  async searchQuran(query: string): Promise<SearchResult[]> {
    try {
      const results: SearchResult[] = [];
      
      for (const surah of mockSurahs) {
        const matchingAyahs = surah.ayahs.filter(ayah => 
          ayah.text.includes(query) ||
          ayah.translation.toLowerCase().includes(query.toLowerCase()) ||
          ayah.transliteration.toLowerCase().includes(query.toLowerCase()) ||
          surah.nameEnglish.toLowerCase().includes(query.toLowerCase()) ||
          surah.nameArabic.includes(query)
        );

        if (matchingAyahs.length > 0) {
          results.push({
            _id: surah._id,
            number: surah.number,
            nameEnglish: surah.nameEnglish,
            ayahs: matchingAyahs
          });
        }
      }

      return results;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Get random ayah
  async getRandomAyah(): Promise<{ surah: Surah; ayah: Ayah }> {
    try {
      const randomSurah = mockSurahs[Math.floor(Math.random() * mockSurahs.length)];
      const randomAyah = randomSurah.ayahs[Math.floor(Math.random() * randomSurah.ayahs.length)];
      
      return {
        surah: randomSurah,
        ayah: randomAyah
      };
    } catch (error: any) {
      throw new Error(error.message);
    }
  }
}; 