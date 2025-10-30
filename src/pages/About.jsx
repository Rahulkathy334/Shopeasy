import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center gap-12">
        {/* ---------- Left Content ---------- */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            About <span className="text-green-600">ShopEasy</span>
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Welcome to{" "}
            <span className="font-semibold text-green-600">ShopEasy</span>, your
            trusted destination for a seamless online shopping experience. We
            connect you with a wide range of products — from electronics and
            fashion to home essentials — all at unbeatable prices.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            At ShopEasy, we believe shopping should be{" "}
            <span className="font-semibold">simple, fast, and enjoyable.</span>
            Our mission is to provide high-quality products, secure
            transactions, and exceptional customer service — so you can shop
            with confidence from the comfort of your home.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Whether you’re upgrading your lifestyle or gifting your loved ones,
            <span className="font-semibold text-green-600"> ShopEasy</span>{" "}
            makes it easy, affordable, and fun.
          </p>
        </motion.div>

        {/* ---------- Right Image ---------- */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80"
            alt="About ShopEasy"
            className="rounded-2xl shadow-lg object-cover w-full h-[380px]"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
