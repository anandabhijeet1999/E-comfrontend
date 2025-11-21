import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../features/products/productsSlice';
import { addToCart } from '../features/cart/cartSlice';

const ProductDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedProduct: product } = useSelector((state) => state.products);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  if (!product) {
    return <p className="text-center text-gray-500">Loading product...</p>;
  }

  const image =
    product.images?.[0] ||
    'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80';

  const handleAdd = () => {
    if (!user) return;
    dispatch(addToCart({ productId: product._id, quantity: 1 }));
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="rounded-2xl overflow-hidden">
        <img src={image} alt={product.title} className="w-full object-cover" />
      </div>
      <div>
        <p className="text-sm uppercase tracking-wide text-indigo-600 mb-2">{product.category}</p>
        <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>
        <p className="text-sm text-gray-500 mt-2">In stock: {product.stock}</p>
        <p className="text-2xl font-semibold text-indigo-600 mt-4">${product.price?.toFixed(2)}</p>
        <p className="text-gray-600 mt-6 leading-relaxed">{product.description}</p>
        {user ? (
          <button
            type="button"
            onClick={handleAdd}
            className="mt-6 px-6 py-3 rounded-xl bg-gray-900 text-white text-sm font-semibold"
          >
            Add to cart
          </button>
        ) : (
          <p className="mt-6 text-sm text-gray-500">Sign in to manage your cart.</p>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
