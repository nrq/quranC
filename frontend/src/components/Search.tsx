import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { firebaseQuran, SearchResult } from '../services/firebaseQuran';
import { Search as SearchIcon, ArrowRight } from 'lucide-react';

const Search: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);

    try {
      const data = await firebaseQuran.searchQuran(query);
      setResults(data);
    } catch (error) {
      console.error('Error searching Quran:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const highlightText = (text: string, searchTerm: string) => {
    if (!searchTerm) return text;
    
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index} className="bg-yellow-200 dark:bg-yellow-800 px-1 rounded">
          {part}
        </mark>
      ) : part
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Search the Quran
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Search through the Holy Quran by keywords, surah names, or ayah content
          </p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="mb-8">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for keywords, surah names, or ayah content..."
              className="block w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg leading-5 bg-white dark:bg-gray-700 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:placeholder-gray-400 dark:focus:placeholder-gray-500 focus:ring-2 focus:ring-green-500 focus:border-green-500 dark:text-white text-lg"
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="absolute inset-y-0 right-0 px-6 py-2 bg-green-600 text-white rounded-r-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                'Search'
              )}
            </button>
          </div>
        </form>

        {/* Results */}
        {searched && (
          <div>
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
                <p className="text-gray-600 dark:text-gray-400">Searching...</p>
              </div>
            ) : results.length > 0 ? (
              <div>
                <div className="mb-6">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Found {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
                  </p>
                </div>

                <div className="space-y-6">
                  {results.map((result) => (
                    <div key={result._id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                            {result.nameEnglish}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Surah {result.number}
                          </p>
                        </div>
                        <Link
                          to={`/surah/${result.number}`}
                          className="flex items-center space-x-2 text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 transition-colors"
                        >
                          <span className="text-sm font-medium">View Surah</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>

                      <div className="space-y-3">
                        {result.ayahs.map((ayah) => (
                          <div key={ayah.number} className="border-l-4 border-green-200 dark:border-green-800 pl-4">
                            <div className="flex items-start justify-between mb-2">
                              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                Ayah {ayah.number}
                              </span>
                              <Link
                                to={`/surah/${result.number}#ayah-${ayah.number}`}
                                className="text-xs text-green-600 dark:text-green-400 hover:underline"
                              >
                                Go to ayah
                              </Link>
                            </div>
                            
                            <div className="space-y-2">
                              <div className="text-right">
                                <p className="text-lg leading-relaxed text-gray-900 dark:text-white font-arabic">
                                  {highlightText(ayah.text, query)}
                                </p>
                              </div>
                              
                              <div className="border-t border-gray-200 dark:border-gray-700 pt-2">
                                <p className="text-sm text-gray-700 dark:text-gray-300 italic">
                                  "{highlightText(ayah.translation, query)}"
                                </p>
                                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                                  {highlightText(ayah.transliteration, query)}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <SearchIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  No results found
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Try searching with different keywords or check your spelling
                </p>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  <p>Search tips:</p>
                  <ul className="mt-2 space-y-1">
                    <li>• Use English or Arabic keywords</li>
                    <li>• Search for surah names (e.g., "Fatiha", "Baqarah")</li>
                    <li>• Search for specific words or phrases</li>
                    <li>• Try different spellings or variations</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Search Tips */}
        {!searched && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Search Tips
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-400">
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">What you can search for:</h4>
                <ul className="space-y-1">
                  <li>• Surah names (English or Arabic)</li>
                  <li>• Keywords in translations</li>
                  <li>• Arabic text content</li>
                  <li>• Transliterations</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">Search examples:</h4>
                <ul className="space-y-1">
                  <li>• "mercy" - Find verses about mercy</li>
                  <li>• "Fatiha" - Find Al-Fatiha surah</li>
                  <li>• "الله" - Search Arabic text</li>
                  <li>• "prayer" - Find verses about prayer</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search; 