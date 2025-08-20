import { useContext } from "react";
import { CartContext } from "../CartContext";
import { Link } from "react-router-dom";
export default function Cart() {
  const { cart, dispatch } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">Cart is empty</p>
      ) : (
        <div className="space-y-4">
          {cart.map(item => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b pb-2"
            >
              <div className="flex items-center gap-4">
                <img src={item.image} alt={item.title} className="w-16 h-16 object-contain" />
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p>${item.price} × {item.quantity}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => dispatch({ type: "REMOVE_ONE", payload: item.id })}
                  className="px-2 py-1 bg-gray-200 rounded"
                >
                  -
                </button>
                <button
                  onClick={() => dispatch({ type: "ADD_ONE", payload: item.id })}
                  className="px-2 py-1 bg-gray-200 rounded"
                >
                  +
                </button>
                <button
                  onClick={() => dispatch({ type: "REMOVE_FROM_CART", payload: item.id })}
                  className="px-2 py-1 bg-red-500 text-white rounded"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="mt-4 text-right">
            <p className="font-bold text-xl my-4">Total: ${total.toFixed(2)}</p>
            <Link
              to={"/Checkout"}
              className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
            >
              Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
