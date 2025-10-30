import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Home = () => {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        setLoading(true);
        const res = await axios.get("https://dummyjson.com/products?limit=4");
        setFeatured(res.data.products);
      } catch (error) {
        console.error("Error fetching featured products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* ---------- Hero Section ---------- */}
      <section className="relative flex flex-col-reverse md:flex-row items-center justify-between px-8 md:px-20 py-16 md:py-24 overflow-hidden">
        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2 text-center md:text-left"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-4">
            Shop the <span className="text-green-500">Latest Trends</span> in Style
          </h1>
          <p className="text-gray-600 text-lg mb-6">
            Discover premium products at unbeatable prices. Fast delivery, easy
            checkout, and exclusive discounts await you.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.85 }}
            onClick={() => navigate("/products")}
            className="bg-green-500 text-white px-8 py-3 rounded-lg shadow-lg hover:bg-green-600 transition"
          >
            Shop Now
          </motion.button>
        </motion.div>

        
      </section>

      {/* ---------- Featured Products Section ---------- */}
      <section className="py-16 bg-white">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-10 text-gray-800"
        >
          Featured <span className="text-green-500">Products</span>
        </motion.h2>

        {loading ? (
          <p className="text-center text-gray-500 text-lg">Loading featured products...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-8 md:px-20">
            {featured.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transform hover:-translate-y-2 transition duration-300"
              >
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="h-56 w-full object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
                    {product.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                    {product.description}
                  </p>
                  <p className="text-green-600 font-bold mb-4">${product.price}</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600"
                    onClick={() => navigate(`/products/${product.id}`)}
                  >
                    View Details
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* ---------- CTA Section ---------- */}
      <section className="bg-green-500 py-16 text-center text-white mt-10">
        <motion.h3
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl md:text-4xl font-bold mb-4"
        >
          Sign up and get 20% off your first order!
        </motion.h3>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate("/register")}
          className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Join Now
        </motion.button>
      </section>
    </div>
  );
};

export default Home;
