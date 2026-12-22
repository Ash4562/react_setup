
import { Link } from "react-router-dom";

function Cart({ cartItems, updateQuantity, removeFromCart }) {

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-50 py-10">

      <div className="max-w-6xl mx-auto px-6">

        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          My Shopping Cart
        </h1>

        {cartItems.length === 0 ? (

          // Empty Cart

          <div className="bg-white rounded-xl p-12 text-center shadow-sm">

            <div className="text-6xl mb-4">🛒</div>

            <h2 className="text-2xl font-bold text-gray-800">
              Your Cart is Empty
            </h2>

            <p className="text-gray-500 mt-2">
              Looks like you haven't added anything yet.
            </p>

            <Link
              to="/products"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg mt-6 hover:bg-blue-700"
            >
              Continue Shopping
            </Link>

          </div>

        ) : (

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Cart Products */}

            <div className="lg:col-span-2 space-y-4">

              {cartItems.map((item) => (

                <div
                  key={item.id}
                  className="bg-white rounded-xl shadow-sm p-5 flex flex-col sm:flex-row gap-5"
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full sm:w-32 h-32 object-cover rounded-lg"
                  />

                  <div className="flex-1">

                    <h2 className="text-lg font-bold text-gray-800">
                      {item.name}
                    </h2>

                    <p className="text-blue-600 font-bold mt-2">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>

                    {/* Quantity */}

                    <div className="flex items-center gap-3 mt-4">

                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-9 h-9 border rounded-lg hover:bg-gray-100"
                      >
                        -
                      </button>

                      <span className="font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-9 h-9 border rounded-lg hover:bg-gray-100"
                      >
                        +
                      </button>

                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 text-sm mt-4 hover:underline"
                    >
                      Remove
                    </button>

                  </div>

                  <div className="font-bold text-gray-800">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </div>

                </div>

              ))}

            </div>

            {/* Order Summary */}

            <div className="bg-white rounded-xl shadow-sm p-6 h-fit">

              <h2 className="text-xl font-bold mb-6">
                Order Summary
              </h2>

              <div className="flex justify-between mb-4 text-gray-600">
                <span>Subtotal</span>
                <span>₹{totalPrice.toLocaleString("en-IN")}</span>
              </div>

              <div className="flex justify-between mb-4 text-gray-600">
                <span>Delivery</span>
                <span className="text-green-600">Free</span>
              </div>

              <hr className="my-5" />

              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>₹{totalPrice.toLocaleString("en-IN")}</span>
              </div>

              <Link
                to="/checkout"
                className="block text-center bg-blue-600 text-white py-3 rounded-lg mt-6 hover:bg-blue-700"
              >
                Proceed to Checkout
              </Link>

              <Link
                to="/products"
                className="block text-center text-blue-600 mt-4"
              >
                Continue Shopping
              </Link>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default Cart;
