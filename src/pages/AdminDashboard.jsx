import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../features/products/productsSlice';
import { fetchAllOrders, updateOrderStatus } from '../features/orders/ordersSlice';

const emptyProduct = {
  title: '',
  description: '',
  price: '',
  category: '',
  stock: '',
  images: '',
};

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { items: products } = useSelector((state) => state.products);
  const { allOrders } = useSelector((state) => state.orders);
  const [formState, setFormState] = useState(emptyProduct);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchAllOrders());
  }, [dispatch]);

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      title: formState.title,
      description: formState.description,
      price: Number(formState.price),
      category: formState.category,
      stock: Number(formState.stock),
      images: formState.images
        .split(',')
        .map((url) => url.trim())
        .filter(Boolean),
    };

    if (editingId) {
      const result = await dispatch(updateProduct({ id: editingId, values: payload }));
      if (updateProduct.fulfilled.match(result)) {
        setEditingId(null);
        setFormState(emptyProduct);
      }
    } else {
      const result = await dispatch(createProduct(payload));
      if (createProduct.fulfilled.match(result)) {
        setFormState(emptyProduct);
      }
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setFormState({
      title: product.title,
      description: product.description,
      price: product.price,
      category: product.category,
      stock: product.stock,
      images: product.images?.join(', ') || '',
    });
  };

  const handleDelete = (id) => {
    dispatch(deleteProduct(id));
  };

  const handleStatusChange = (orderId, status) => {
    dispatch(updateOrderStatus({ id: orderId, status }));
  };

  return (
    <div className="space-y-8">
      <section className="bg-white rounded-xl border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">
            {editingId ? 'Edit product' : 'Add new product'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setFormState(emptyProduct);
              }}
              className="text-sm text-gray-500"
            >
              Cancel edit
            </button>
          )}
        </div>
        <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
          <input
            name="title"
            value={formState.title}
            onChange={handleChange}
            placeholder="Title"
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
            required
          />
          <input
            name="category"
            value={formState.category}
            onChange={handleChange}
            placeholder="Category"
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
          />
          <input
            name="price"
            type="number"
            min="0"
            value={formState.price}
            onChange={handleChange}
            placeholder="Price"
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
            required
          />
          <input
            name="stock"
            type="number"
            min="0"
            value={formState.stock}
            onChange={handleChange}
            placeholder="Stock"
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
            required
          />
          <textarea
            name="description"
            value={formState.description}
            onChange={handleChange}
            placeholder="Description"
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm md:col-span-2"
            rows={3}
            required
          />
          <textarea
            name="images"
            value={formState.images}
            onChange={handleChange}
            placeholder="Image URLs (comma separated)"
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm md:col-span-2"
            rows={2}
          />
          <button
            type="submit"
            className="md:col-span-2 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold"
          >
            {editingId ? 'Update product' : 'Create product'}
          </button>
        </form>
      </section>

      <section className="bg-white rounded-xl border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Products</h2>
        <div className="space-y-3">
          {products.map((product) => (
            <div key={product._id} className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between border border-gray-100 rounded-lg p-3">
              <div>
                <p className="font-semibold text-gray-900">{product.title}</p>
                <p className="text-sm text-gray-500">
                  ${product.price.toFixed(2)} • Stock {product.stock}
                </p>
              </div>
              <div className="flex gap-3">
                <button className="text-sm text-indigo-600" onClick={() => handleEdit(product)}>
                  Edit
                </button>
                <button className="text-sm text-red-500" onClick={() => handleDelete(product._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-xl border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Orders</h2>
        <div className="space-y-3">
          {allOrders.map((order) => (
            <div key={order._id} className="border border-gray-100 rounded-lg p-3">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-semibold text-gray-900">Order #{order._id.slice(-6)}</p>
                  <p className="text-sm text-gray-500">
                    {order.user?.name} • ${order.totalAmount.toFixed(2)}
                  </p>
                </div>
                <select
                  value={order.status}
                  onChange={(e) => handleStatusChange(order._id, e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm"
                >
                  {['pending', 'placed', 'shipped', 'delivered'].map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
