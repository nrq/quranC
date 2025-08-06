import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { firebaseUser } from '../services/firebaseUser';
import { firebaseQuran } from '../services/firebaseQuran';
import { Bookmark, Trash2, ExternalLink, Calendar } from 'lucide-react';

interface BookmarkWithDetails {
  surah: number;
  ayah: number;
  timestamp: Date;
  surahName?: string;
  surahNameArabic?: string;
  ayahText?: string;
  ayahTranslation?: string;
}

const Bookmarks: React.FC = () => {
  const { user } = useAuth();
  const [bookmarks, setBookmarks] = useState<BookmarkWithDetails[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookmarks = async () => {
      if (!user) return;

      try {
        const bookmarksData = await authService.getBookmarks();
        
        // Fetch details for each bookmark
        const bookmarksWithDetails = await Promise.all(
          bookmarksData.map(async (bookmark) => {
            try {
              const ayahData = await quranService.getAyah(bookmark.surah, bookmark.ayah);
              return {
                ...bookmark,
                surahName: ayahData.surah.nameEnglish,
                surahNameArabic: ayahData.surah.nameArabic,
                ayahText: ayahData.ayah.text,
                ayahTranslation: ayahData.ayah.translation
              };
            } catch (error) {
              console.error('Error fetching ayah details:', error);
              return bookmark;
            }
          })
        );

        setBookmarks(bookmarksWithDetails);
      } catch (error) {
        console.error('Error fetching bookmarks:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookmarks();
  }, [user]);

  const removeBookmark = async (surah: number, ayah: number) => {
    try {
      await authService.removeBookmark(surah, ayah);
      setBookmarks(bookmarks.filter(bookmark => 
        !(bookmark.surah === surah && bookmark.ayah === ayah)
      ));
    } catch (error) {
      console.error('Error removing bookmark:', error);
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Bookmark className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Sign in required
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Please sign in to view your bookmarks
          </p>
          <Link
            to="/login"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            My Bookmarks
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Your saved verses from the Holy Quran
          </p>
        </div>

        {/* Bookmarks Count */}
        <div className="mb-6">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {bookmarks.length} bookmark{bookmarks.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Bookmarks List */}
        {bookmarks.length > 0 ? (
          <div className="space-y-6">
            {bookmarks.map((bookmark, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                      <Bookmark className="h-5 w-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {bookmark.surahName || `Surah ${bookmark.surah}`}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {bookmark.surahNameArabic && `${bookmark.surahNameArabic} • `}Ayah {bookmark.ayah}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Link
                      to={`/surah/${bookmark.surah}#ayah-${bookmark.ayah}`}
                      className="p-2 text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900 rounded-md transition-colors"
                      title="View in surah"
                    >
                      <ExternalLink className="h-5 w-5" />
                    </Link>
                    <button
                      onClick={() => removeBookmark(bookmark.surah, bookmark.ayah)}
                      className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900 rounded-md transition-colors"
                      title="Remove bookmark"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {bookmark.ayahText && (
                  <div className="space-y-4">
                    <div className="text-right">
                      <p className="text-xl leading-relaxed text-gray-900 dark:text-white font-arabic">
                        {bookmark.ayahText}
                      </p>
                    </div>
                    
                    {bookmark.ayahTranslation && (
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <p className="text-lg text-gray-700 dark:text-gray-300 italic">
                          "{bookmark.ayahTranslation}"
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <div className="mt-4 flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>Bookmarked on {formatDate(bookmark.timestamp)}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Bookmark className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No bookmarks yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Start reading the Quran and bookmark your favorite verses
            </p>
            <Link
              to="/surahs"
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
            >
              Browse Surahs
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Bookmarks; 