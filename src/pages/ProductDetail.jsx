import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`https://dummyjson.com/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleOrder = () => {
    navigate("/order-success", { state: { product, qty } });
  };

  if (loading) return <p className="text-center mt-8">Loading...</p>;
  if (!product) return <p className="text-center mt-8">Product not found.</p>;

  // Calculate total price based on quantity
  const totalPrice = (product.price * qty).toFixed(2);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
      <div className="flex-1">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-96 object-cover rounded"
        />
      </div>

      <div className="flex-1">
        <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
        <p className="text-gray-600 mb-4">{product.description}</p>

        {/* ✅ Dynamic Price Display */}
        <p className="text-green-600 text-2xl font-bold mb-4">
          ${totalPrice}{" "}
          <span className="text-gray-500 text-base font-normal">
            ({qty} × ${product.price})
          </span>
        </p>

        {/* Quantity Controls */}
        <div className="flex items-center space-x-4 mb-6">
          <button
            className="px-3 py-1 bg-gray-300 rounded"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
          >
            -
          </button>
          <span className="text-lg">{qty}</span>
          <button
            className="px-3 py-1 bg-gray-300 rounded"
            onClick={() => setQty((q) => q + 1)}
          >
            +
          </button>
        </div>

        <button
          onClick={handleOrder}
          className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600"
        >
          Add & Order
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
