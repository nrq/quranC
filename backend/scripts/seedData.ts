import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Surah from '../src/models/Surah';

dotenv.config();

const sampleSurahs = [
  {
    number: 1,
    name: 'Al-Fatiha',
    nameArabic: 'الفاتحة',
    nameEnglish: 'The Opening',
    revelationType: 'Meccan' as const,
    numberOfAyahs: 7,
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
        transliteration: 'Sirata allatheena an\'amta alayhim ghayri al-maghdoobi alayhim wa la ad-dalleen'
      }
    ]
  },
  {
    number: 2,
    name: 'Al-Baqarah',
    nameArabic: 'البقرة',
    nameEnglish: 'The Cow',
    revelationType: 'Medinan' as const,
    numberOfAyahs: 286,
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
        transliteration: 'Thalika al-kitabu la rayba feehi hudan lil-muttaqeen'
      },
      {
        number: 3,
        text: 'الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ',
        translation: 'Who believe in the unseen, establish prayer, and spend out of what We have provided for them.',
        transliteration: 'Allatheena yu\'minoona bil-ghaybi wa yuqeemoona as-salata wa mimma razaqnahum yunfiqoon'
      }
    ]
  },
  {
    number: 3,
    name: 'Al-Imran',
    nameArabic: 'آل عمران',
    nameEnglish: 'Family of Imran',
    revelationType: 'Medinan' as const,
    numberOfAyahs: 200,
    description: 'This chapter discusses the family of Imran and contains many verses about Jesus and Mary.',
    ayahs: [
      {
        number: 1,
        text: 'الٓمٓ',
        translation: 'Alif, Lam, Meem.',
        transliteration: 'Alif-Lam-Meem'
      },
      {
        number: 2,
        text: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ',
        translation: 'Allah - there is no deity except Him, the Ever-Living, the Self-Sustaining.',
        transliteration: 'Allahu la ilaha illa huwal-hayyul-qayyoom'
      }
    ]
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/quran-app');
    console.log('Connected to MongoDB');

    // Clear existing data
    await Surah.deleteMany({});
    console.log('Cleared existing surahs');

    // Insert sample data
    await Surah.insertMany(sampleSurahs);
    console.log('Inserted sample surahs');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
