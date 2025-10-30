import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get(
          "https://dummyjson.com/products/categories"
        );
        setCategories(res.data);
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    };

    fetchCategories();
  }, []);

  const filteredCategories = categories.filter(
    (category) =>
      typeof category === "string" &&
      category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
          🛍 Product <span className="text-green-600">Categories</span>
        </h2>

        {/* ✅ Search Bar */}
        <input
          type="text"
          placeholder="Search category..."
          className="mb-10 w-full sm:w-1/2 mx-auto p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-500 focus:outline-none"
          onChange={(e) => setSearch(e.target.value)}
        />

        {filteredCategories.length === 0 ? (
          <p className="text-gray-500">No categories found...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredCategories.map((category, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 text-center"
              >
                <h3 className="text-xl font-semibold text-green-600 capitalize">
                  {category}
                </h3>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="mt-5 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition-all duration-300"
                >
                  View Products
                </motion.button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Categories;
