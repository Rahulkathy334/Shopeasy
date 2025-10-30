import React from "react";


const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Company Info */}
        <div>
          <h1 className="text-2xl font-bold text-green-500 mb-4">ShopEasy</h1>
          <p className="text-gray-400">
            Your one-stop online shop for all your needs. Quality products at great prices.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-green-500">Home</a></li>
            <li><a href="/products" className="hover:text-green-500">Products</a></li>
            <li><a href="/categories" className="hover:text-green-500">Categories</a></li>
            <li><a href="/about" className="hover:text-green-500">About Us</a></li>
            <li><a href="/contact" className="hover:text-green-500">Contact</a></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Customer Service</h2>
          <ul className="space-y-2">
            <li><a href="/faq" className="hover:text-green-500">FAQ</a></li>
            <li><a href="/shipping" className="hover:text-green-500">Shipping & Returns</a></li>
            <li><a href="/privacy" className="hover:text-green-500">Privacy Policy</a></li>
            <li><a href="/terms" className="hover:text-green-500">Terms & Conditions</a></li>
          </ul>
        </div>

        {/* Newsletter & Social Media */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Subscribe</h2>
          <p className="text-gray-400 mb-3">Get the latest updates and offers.</p>
          <div className="flex mb-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 rounded-l-md focus:outline-none"
            />
            <button className="bg-green-500 text-white px-4 rounded-r-md hover:bg-green-600">
              Subscribe
            </button>
          </div>
  
        </div>

      </div>

      <div className="mt-10 border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} ShopEasy. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
