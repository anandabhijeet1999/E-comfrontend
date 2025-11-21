import { Link } from 'react-router-dom';

const ProductCard = ({ product, onAdd }) => {
  const image =
    product.images?.[0] ||
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col">
      <Link to={`/products/${product._id}`} className="block overflow-hidden rounded-lg mb-4">
        <img src={image} alt={product.title} className="h-48 w-full object-cover" />
      </Link>
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900">{product.title}</h3>
        <p className="text-sm text-gray-500 mt-1 h-12 overflow-hidden">{product.description}</p>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <p className="text-xl font-bold text-indigo-600">${product.price.toFixed(2)}</p>
        {onAdd && (
          <button
            type="button"
            onClick={() => onAdd(product)}
            className="px-3 py-1.5 text-sm rounded-md bg-indigo-600 text-white"
          >
            Add
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;

