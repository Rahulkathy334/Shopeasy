import React from "react";
import { useLocation, Link } from "react-router-dom";

const OrderSuccess = () => {
  const location = useLocation();
  const { product, qty } = location.state || {};

  if (!product) {
    return (
      <div className="text-center py-10">
        <h1 className="text-2xl font-bold mb-4">No order found!</h1>
        <Link to="/" className="text-green-600 underline">Go back to Products</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 text-center">
      <h1 className="text-3xl font-bold text-green-600 mb-4">Order Successful 🎉</h1>
      <p className="text-gray-600 mb-4">You have ordered:</p>
      <div className="border rounded-lg p-4 shadow inline-block">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-48 h-48 object-cover mx-auto mb-4 rounded"
        />
        <h2 className="text-xl font-semibold mb-2">{product.title}</h2>
        <p>Quantity: <strong>{qty}</strong></p>
        <p>Total: <strong>${product.price * qty}</strong></p>
      </div>
      <div className="mt-6">
        <Link
          to="/"
          className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
