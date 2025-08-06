import mongoose, { Document, Schema } from 'mongoose';

export interface IAyah {
  number: number;
  text: string;
  translation: string;
  transliteration: string;
}

export interface ISurah extends Document {
  number: number;
  name: string;
  nameArabic: string;
  nameEnglish: string;
  revelationType: 'Meccan' | 'Medinan';
  numberOfAyahs: number;
  description: string;
  ayahs: IAyah[];
}

const ayahSchema = new Schema<IAyah>({
  number: {
    type: Number,
    required: true
  },
  text: {
    type: String,
    required: true
  },
  translation: {
    type: String,
    required: true
  },
  transliteration: {
    type: String,
    required: true
  }
});

const surahSchema = new Schema<ISurah>({
  number: {
    type: Number,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  nameArabic: {
    type: String,
    required: true
  },
  nameEnglish: {
    type: String,
    required: true
  },
  revelationType: {
    type: String,
    enum: ['Meccan', 'Medinan'],
    required: true
  },
  numberOfAyahs: {
    type: Number,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  ayahs: [ayahSchema]
}, {
  timestamps: true
});

export default mongoose.model<ISurah>('Surah', surahSchema); 