import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { FaTrash } from "react-icons/fa6";
import {
  incrementCart,
  decrementCart,
  removeCartItem,
  emptyCart,
} from "../redux/slice/CartSlice";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import SideBar from "../components/SideBar";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cartReducer);

  const totalAmount = cart.reduce((sum, item) => sum + item.totalPrice, 0);

  const handleCheckout = () => {
    const existingDownloads =
      JSON.parse(sessionStorage.getItem("downloads")) || [];
    const newOrders = cart.map((item) => ({
      title: item.title,
      image: item.image,
      tier: `4K License (x${item.quantity})`,
      paid: item.totalPrice,
    }));
    sessionStorage.setItem(
      "downloads",
      JSON.stringify([...newOrders, ...existingDownloads])
    );

    dispatch(emptyCart());
    alert("4K order placed! Thank you for purchasing.");
    navigate("/orders");
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SideBar />

      <div className="flex-1 flex flex-col">
        <TopBar />

        <main className="p-6 flex-1">
          <h1 className="text-2xl font-bold text-slate-900 mb-6">4K Cart</h1>

          {cart.length === 0 ? (
            <div className="bg-white rounded-2xl border p-10 text-center">
              <p className="text-sm text-slate-500 mb-4">Your Cart is empty.</p>
              <Link to="/" className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs">
                Shop More
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl border overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b text-xs text-slate-500">
                        <th className="py-3 px-4">#</th>
                        <th className="py-3 px-4">Photo</th>
                        <th className="py-3 px-4">Quantity</th>
                        <th className="py-3 px-4">Price</th>
                        <th className="py-3 px-4">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y text-sm">
                      {cart.map((item, index) => (
                        <tr key={item.id}>
                          <td className="py-3 px-4">{index + 1}</td>
                          <td className="py-3 px-4 flex items-center gap-3">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                            <span className="font-bold">{item.title}</span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="inline-flex items-center border rounded-lg">
                              <button
                                onClick={() =>
                                  item.quantity > 1
                                    ? dispatch(decrementCart(item.id))
                                    : dispatch(removeCartItem(item.id))
                                }
                                className="px-2.5 py-1 font-bold cursor-pointer"
                              >
                                -
                              </button>
                              <span className="px-3 text-xs font-bold">{item.quantity}</span>
                              <button
                                onClick={() => dispatch(incrementCart(item.id))}
                                className="px-2.5 py-1 font-bold cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          </td>
                          <td className="py-3 px-4 font-bold">₹{item.totalPrice}</td>
                          <td className="py-3 px-4">
                            <button
                              onClick={() => dispatch(removeCartItem(item.id))}
                              className="text-rose-500 cursor-pointer"
                            >
                              <FaTrash />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <button
                    onClick={() => dispatch(emptyCart())}
                    className="px-4 py-2 rounded-xl bg-white border text-xs font-medium cursor-pointer"
                  >
                    Empty Cart
                  </button>
                  <Link
                    to="/"
                    className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-medium"
                  >
                    Shop More
                  </Link>
                </div>
              </div>

              <div className="bg-white rounded-2xl border p-6 h-fit">
                <h2 className="text-base font-bold mb-2">Total Products: {cart.length}</h2>
                <p className="text-xl font-bold text-blue-600 mb-6">
                  Total Amount: ₹{totalAmount}
                </p>
                <button
                  onClick={handleCheckout}
                  className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium cursor-pointer"
                >
                  Checkout
                </button>
              </div>
            </div>
          )}
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default Cart;