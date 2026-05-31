"use client";
import { useEffect, useState } from 'react';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching products:', err);
        setLoading(false);
      });
  }, []);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setSearchError('');
    setIsSearching(true);
    try {
      const res = await fetch('/api/ai-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setSearchResults(data);
    } catch (err) {
      setSearchError('Search failed. Please try again.');
    }
    setIsSearching(false);
  };

  const handleClearSearch = () => {
    setSearchResults(null);
    setQuery('');
    setSearchError('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin h-10 w-10 border-4 border-blue-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Our Products</h1>
      
      <div className="flex gap-2 mb-4">
        <input
          onChange={(e) => setQuery(e.target.value)}
          value={query}
          onKeyDown={handleKeyDown}
          type="text"
          placeholder="Search products..."
          className="w-full border rounded-lg p-2"
        />
        <button
          className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 cursor-pointer disabled:opacity-50"
          onClick={handleSearch}
          disabled={isSearching || !query.trim()}
        >
          {isSearching ? 'Searching...' : 'Search'}
        </button>
      </div>

      {searchError && (
        <p className="text-red-500 text-sm mb-4">{searchError}</p>
      )}

      {searchResults !== null && (
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-600">
            Found {searchResults.length} result{searchResults.length !== 1 ? 's' : ''}
          </p>
          <button
            className="text-sm text-blue-600 hover:underline cursor-pointer"
            onClick={handleClearSearch}
          >
            Show All Products
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 my-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {(searchResults ?? products).map(product => (
          <div key={product._id} className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow bg-white">
            <img
              src={product.imageUrl}
              alt={product.title}
              className="w-full h-48 object-cover cursor-pointer"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold text-gray-800 truncate">{product.title}</h2>
              <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.description}</p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-xl font-bold text-blue-600">${product.price}</span>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{product.category}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {searchResults !== null && searchResults.length === 0 && (
        <p className="text-center text-gray-500 mt-8">No products found. Try a different search.</p>
      )}
    </div>
  );
}
