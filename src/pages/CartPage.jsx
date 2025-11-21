import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart, updateCartItem, removeCartItem } from '../features/cart/cartSlice';
import { createOrder } from '../features/orders/ordersSlice';

const CartPage = () => {
  const dispatch = useDispatch();
  const { cart } = useSelector((state) => state.cart);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  const total = useMemo(() => {
    if (!cart?.items) return 0;
    return cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }, [cart]);

  const handleQuantity = (itemId, quantity) => {
    const nextQuantity = Math.max(1, quantity || 1);
    dispatch(updateCartItem({ itemId, quantity: nextQuantity }));
  };

  const handleRemove = (itemId) => {
    dispatch(removeCartItem(itemId));
  };

  const handleCheckout = async () => {
    if (!cart?.items?.length) return;
    const payload = {
      items: cart.items.map((item) => ({
        productId: item.product._id,
        quantity: item.quantity,
      })),
    };
    const result = await dispatch(createOrder(payload));
    if (createOrder.fulfilled.match(result)) {
      dispatch(fetchCart());
    }
  };

  if (!cart) {
    return <p className="text-center text-gray-500">Loading cart...</p>;
  }

  if (!cart.items.length) {
    return <p className="text-center text-gray-500">Your cart is empty.</p>;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-4">
        {cart.items.map((item) => (
          <div key={item._id} className="bg-white rounded-xl border border-gray-100 p-4 flex gap-4">
            <img
              src={item.product.images?.[0] || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=400&q=80'}
              alt={item.product.title}
              className="w-24 h-24 rounded-lg object-cover"
            />
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-900">{item.product.title}</h3>
                  <p className="text-sm text-gray-500">${item.product.price.toFixed(2)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemove(item._id)}
                  className="text-sm text-gray-400 hover:text-red-500"
                >
                  Remove
                </button>
              </div>
              <div className="flex items-center gap-3 mt-3">
                <span className="text-sm text-gray-500">Qty</span>
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(e) => handleQuantity(item._id, Number(e.target.value))}
                  className="w-20 border border-gray-200 rounded-lg px-2 py-1 text-sm"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-xl border border-gray-100 p-4 h-fit">
        <h2 className="text-lg font-semibold text-gray-900">Order summary</h2>
        <div className="flex justify-between text-sm text-gray-600 mt-4">
          <span>Items</span>
          <span>{cart.items.length}</span>
        </div>
        <div className="flex justify-between text-lg font-semibold text-gray-900 mt-4">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <button
          type="button"
          onClick={handleCheckout}
          className="mt-6 w-full py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold"
        >
          Place order
        </button>
      </div>
    </div>
  );
};

export default CartPage;
