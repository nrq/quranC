import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { firebaseQuran } from '../services/firebaseQuran';
import { BookOpen, Search, Bookmark, Star, ArrowRight, Play } from 'lucide-react';

const Home: React.FC = () => {
  const { user } = useAuth();
  const [randomAyah, setRandomAyah] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRandomAyah = async () => {
      try {
        const ayah = await firebaseQuran.getRandomAyah();
        setRandomAyah(ayah);
      } catch (error) {
        console.error('Error fetching random ayah:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRandomAyah();
  }, []);

  const features = [
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: 'Complete Quran',
      description: 'Read all 114 surahs with Arabic text, translations, and transliterations.',
      link: '/surahs'
    },
    {
      icon: <Search className="h-8 w-8" />,
      title: 'Search & Explore',
      description: 'Search through the Quran by keywords, surah names, or ayah content.',
      link: '/search'
    },
    {
      icon: <Bookmark className="h-8 w-8" />,
      title: 'Bookmarks',
      description: 'Save your favorite ayahs and track your reading progress.',
      link: user ? '/bookmarks' : '/login'
    },
    {
      icon: <Star className="h-8 w-8" />,
      title: 'Daily Verse',
      description: 'Discover a new ayah every day with our random verse feature.',
      link: '#'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-green-600 to-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Welcome to Quran App
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-green-100">
              Read, learn, and explore the Holy Quran with ease
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/surahs"
                className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2"
              >
                <BookOpen className="h-5 w-5" />
                <span>Start Reading</span>
              </Link>
              <Link
                to="/search"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors flex items-center justify-center space-x-2"
              >
                <Search className="h-5 w-5" />
                <span>Search Quran</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
          Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Link
              key={index}
              to={feature.link}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow group"
            >
              <div className="text-green-600 dark:text-green-400 mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {feature.description}
              </p>
              <div className="flex items-center text-green-600 dark:text-green-400 group-hover:translate-x-1 transition-transform">
                <span className="text-sm font-medium">Learn more</span>
                <ArrowRight className="h-4 w-4 ml-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Random Ayah Section */}
      <div className="bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Verse of the Day
          </h2>
          {loading ? (
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
            </div>
          ) : randomAyah ? (
            <div className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 p-8 rounded-lg">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {randomAyah.surah.nameEnglish}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Surah {randomAyah.surah.number}, Ayah {randomAyah.ayah.number}
                </p>
              </div>
              <div className="space-y-6">
                <div className="text-right">
                  <p className="text-2xl leading-relaxed text-gray-900 dark:text-white font-arabic">
                    {randomAyah.ayah.text}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-lg text-gray-700 dark:text-gray-300 italic">
                    "{randomAyah.ayah.translation}"
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {randomAyah.ayah.transliteration}
                  </p>
                </div>
              </div>
              <div className="text-center mt-8">
                <Link
                  to={`/surah/${randomAyah.surah.number}`}
                  className="inline-flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Play className="h-5 w-5" />
                  <span>Read Full Surah</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-600 dark:text-gray-400">
              Unable to load verse of the day
            </div>
          )}
        </div>
      </div>

      {/* Call to Action */}
      {!user && (
        <div className="bg-gray-100 dark:bg-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Start Your Journey Today
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                Create an account to save bookmarks and track your reading progress
              </p>
              <Link
                to="/register"
                className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home; 