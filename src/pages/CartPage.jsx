import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function CartPage() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto p-8 text-center">
        <h2 className="text-xl font-bold text-gray-800">Your Cart is Empty</h2>
        <Link
          to="/"
          className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Shopping Cart</h2>

      <div className="space-y-4">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-white p-4 rounded-xl shadow"
          >
            <div>
              <h3 className="font-bold text-gray-800">{item.title}</h3>
              <p className="text-sm text-gray-600">${item.price}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => updateQuantity(item.id, -1)}
                className="px-3 py-1 bg-gray-200 rounded"
              >
                -
              </button>
              <span className="px-2 font-semibold">{item.quantity}</span>
              <button
                type="button"
                onClick={() => updateQuantity(item.id, 1)}
                className="px-3 py-1 bg-gray-200 rounded"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => removeFromCart(item.id)}
                className="ml-3 px-3 py-1 bg-red-500 text-white rounded text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between bg-white p-4 rounded-xl shadow">
        <span className="text-lg font-bold">Total: ${totalPrice.toFixed(2)}</span>
        <Link to="/" className="text-blue-600 underline text-sm">
          ← Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default CartPage;