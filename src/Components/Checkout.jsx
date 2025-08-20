import { useContext } from "react";
import { CartContext } from "../CartContext";
export default function Checkout() {
  const { cart, dispatch } = useContext(CartContext);

  const handlePlaceOrder = () => {
    alert("🎉 Order placed successfully!");
    dispatch({ type: "CLEAR_CART" });
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      {/* Cart Summary */}
      <div className="bg-white p-4 rounded-xl shadow mb-6">
        <h2 className="text-xl font-semibold mb-3">Order Summary</h2>
        {cart.map(item => (
          <div key={item.id} className="flex justify-between mb-2">
            <span>{item.title} (x{item.quantity})</span>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <div className="mt-4 font-bold text-lg">
          Total: ${totalPrice.toFixed(2)}
        </div>
      </div>

      {/* User Information */}
      <div className="bg-white p-4 rounded-xl shadow mb-6">
        <h2 className="text-xl font-semibold mb-3">Shipping Information</h2>
        <form className="grid grid-cols-1 gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="border p-2 rounded"
          />
          <input
            type="email"
            placeholder="Email"
            className="border p-2 rounded"
          />
          <textarea
            placeholder="Shipping Address"
            className="border p-2 rounded"
          />
          <select className="border p-2 rounded">
            <option>Cash on Delivery</option>
            <option>Credit Card</option>
            <option>PayPal</option>
          </select>
        </form>
      </div>

      {/* Place Order Button */}
      <button
        onClick={handlePlaceOrder}
        className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
      >
        Place Order
      </button>
    </div>
  );
}
