import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProductFilters from '../components/ProductFilters';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import { fetchProducts, setFilters } from '../features/products/productsSlice';
import { addToCart } from '../features/cart/cartSlice';

const HomePage = () => {
  const dispatch = useDispatch();
  const { items, status, pagination, filters } = useSelector((state) => state.products);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleFilter = (nextFilters) => {
    dispatch(setFilters(nextFilters));
    dispatch(fetchProducts(nextFilters));
  };

  const handlePageChange = (page) => {
    dispatch(setFilters({ ...filters, page }));
    dispatch(fetchProducts({ page }));
  };

  const handleAddToCart = (product) => {
    if (!user) return;
    dispatch(addToCart({ productId: product._id, quantity: 1 }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Discover products</h1>
        <p className="text-gray-500 text-sm mt-1">
          Search, filter, and manage your cart with live stock information.
        </p>
      </div>
      <ProductFilters onFilter={handleFilter} loading={status === 'loading'} />
      {status === 'failed' && (
        <p className="text-sm text-red-500">Unable to load products. Please try again.</p>
      )}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((product) => (
          <ProductCard key={product._id} product={product} onAdd={user ? handleAddToCart : null} />
        ))}
      </div>
      <Pagination
        page={pagination.page}
        pages={pagination.pages}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default HomePage;

