import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { quranService, SurahDetail as SurahDetailType } from '../services/quranService';
import { useAuth } from '../contexts/AuthContext';
import { authService } from '../services/authService';
import { Bookmark, BookmarkPlus, CheckCircle, Circle, ArrowLeft, ArrowRight } from 'lucide-react';

const SurahDetail: React.FC = () => {
  const { number } = useParams<{ number: string }>();
  const { user } = useAuth();
  const [surah, setSurah] = useState<SurahDetailType | null>(null);
  const [loading, setLoading] = useState(true);
  const [bookmarks, setBookmarks] = useState<any[]>([]);
  const [readingProgress, setReadingProgress] = useState<any[]>([]);
  const [currentAyah, setCurrentAyah] = useState(1);

  useEffect(() => {
    const fetchSurah = async () => {
      if (!number) return;
      
      try {
        const data = await quranService.getSurah(parseInt(number));
        setSurah(data);
        
        if (user) {
          const [bookmarksData, progressData] = await Promise.all([
            authService.getBookmarks(),
            authService.getReadingProgress()
          ]);
          setBookmarks(bookmarksData);
          setReadingProgress(progressData);
        }
      } catch (error) {
        console.error('Error fetching surah:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSurah();
  }, [number, user]);

  const isBookmarked = (ayahNumber: number) => {
    return bookmarks.some(bookmark => 
      bookmark.surah === parseInt(number!) && bookmark.ayah === ayahNumber
    );
  };

  const isCompleted = (ayahNumber: number) => {
    return readingProgress.some(progress => 
      progress.surah === parseInt(number!) && 
      progress.ayah === ayahNumber && 
      progress.completed
    );
  };

  const toggleBookmark = async (ayahNumber: number) => {
    if (!user) return;

    try {
      if (isBookmarked(ayahNumber)) {
        await authService.removeBookmark(parseInt(number!), ayahNumber);
        setBookmarks(bookmarks.filter(bookmark => 
          !(bookmark.surah === parseInt(number!) && bookmark.ayah === ayahNumber)
        ));
      } else {
        await authService.addBookmark(parseInt(number!), ayahNumber);
        setBookmarks([...bookmarks, {
          surah: parseInt(number!),
          ayah: ayahNumber,
          timestamp: new Date()
        }]);
      }
    } catch (error) {
      console.error('Error toggling bookmark:', error);
    }
  };

  const toggleReadingProgress = async (ayahNumber: number) => {
    if (!user) return;

    try {
      const completed = !isCompleted(ayahNumber);
      await authService.updateReadingProgress(parseInt(number!), ayahNumber, completed);
      
      if (completed) {
        setReadingProgress([...readingProgress, {
          surah: parseInt(number!),
          ayah: ayahNumber,
          completed: true,
          timestamp: new Date()
        }]);
      } else {
        setReadingProgress(readingProgress.filter(progress => 
          !(progress.surah === parseInt(number!) && progress.ayah === ayahNumber)
        ));
      }
    } catch (error) {
      console.error('Error updating reading progress:', error);
    }
  };

  const goToAyah = (ayahNumber: number) => {
    setCurrentAyah(ayahNumber);
    const element = document.getElementById(`ayah-${ayahNumber}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!surah) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Surah not found
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            The surah you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {surah.nameEnglish}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
              {surah.nameArabic}
            </p>
            <div className="flex items-center justify-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
              <span>Surah {surah.number}</span>
              <span>•</span>
              <span>{surah.numberOfAyahs} Ayahs</span>
              <span>•</span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                surah.revelationType === 'Meccan'
                  ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                  : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
              }`}>
                {surah.revelationType}
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              {surah.description}
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 mb-8">
          <div className="flex items-center justify-between">
            <button
              onClick={() => goToAyah(Math.max(1, currentAyah - 1))}
              disabled={currentAyah <= 1}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">Go to ayah:</span>
              <select
                value={currentAyah}
                onChange={(e) => goToAyah(parseInt(e.target.value))}
                className="border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                {surah.ayahs.map((ayah) => (
                  <option key={ayah.number} value={ayah.number}>
                    {ayah.number}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => goToAyah(Math.min(surah.numberOfAyahs, currentAyah + 1))}
              disabled={currentAyah >= surah.numberOfAyahs}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <span>Next</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Ayahs */}
        <div className="space-y-6">
          {surah.ayahs.map((ayah) => (
            <div
              key={ayah.number}
              id={`ayah-${ayah.number}`}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                    <span className="text-green-600 dark:text-green-400 font-bold text-sm">
                      {ayah.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Ayah {ayah.number}
                  </h3>
                </div>
                
                <div className="flex items-center space-x-2">
                  {user && (
                    <>
                      <button
                        onClick={() => toggleReadingProgress(ayah.number)}
                        className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        title={isCompleted(ayah.number) ? 'Mark as unread' : 'Mark as read'}
                      >
                        {isCompleted(ayah.number) ? (
                          <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                        ) : (
                          <Circle className="h-5 w-5 text-gray-400" />
                        )}
                      </button>
                      <button
                        onClick={() => toggleBookmark(ayah.number)}
                        className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        title={isBookmarked(ayah.number) ? 'Remove bookmark' : 'Add bookmark'}
                      >
                        {isBookmarked(ayah.number) ? (
                          <Bookmark className="h-5 w-5 text-green-600 dark:text-green-400 fill-current" />
                        ) : (
                          <BookmarkPlus className="h-5 w-5 text-gray-400" />
                        )}
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-right">
                  <p className="text-2xl leading-relaxed text-gray-900 dark:text-white font-arabic">
                    {ayah.text}
                  </p>
                </div>
                
                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <p className="text-lg text-gray-700 dark:text-gray-300 italic mb-2">
                    "{ayah.translation}"
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {ayah.transliteration}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SurahDetail; 