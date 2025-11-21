import { useState } from 'react';

const categories = ['all', 'electronics', 'fashion', 'home', 'sports', 'beauty'];

const ProductFilters = ({ onFilter, loading }) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter({
      search,
      category: category === 'all' ? '' : category,
      page: 1,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-3 md:flex-row md:items-center"
    >
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search products..."
        className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
      >
        {categories.map((item) => (
          <option key={item} value={item}>
            {item === 'all' ? 'All categories' : item}
          </option>
        ))}
      </select>
      <button
        type="submit"
        disabled={loading}
        className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm disabled:opacity-60"
      >
        {loading ? 'Filtering...' : 'Apply'}
      </button>
    </form>
  );
};

export default ProductFilters;

