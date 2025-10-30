import React, { useState } from "react";


const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-green-600">ShopEasy</h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:space-x-6">
            <a href="/" className="text-gray-700 hover:text-green-600">Home</a>
            <a href="/products" className="text-gray-700 hover:text-green-600">Products</a>
            <a href="/categories" className="text-gray-700 hover:text-green-600">Categories</a>
            <a href="/about" className="text-gray-700 hover:text-green-600">About</a>
            <a href="/contact" className="text-gray-700 hover:text-green-600">Contact</a>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex md:ml-6">
            <input
              type="text"
              placeholder="Search products..."
              className="border rounded-l-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button className="bg-green-600 text-white px-3 py-1 rounded-r-md hover:bg-green-700">
              Search
            </button>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            
            {/* Mobile menu button */}
            <button
              className="md:hidden text-gray-700 hover:text-green-600 focus:outline-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden px-4 pt-2 pb-4 space-y-2 bg-white shadow-md">
          <a href="/" className="block text-gray-700 hover:text-green-600">Home</a>
          <a href="/products" className="block text-gray-700 hover:text-green-600">Products</a>
          <a href="/categories" className="block text-gray-700 hover:text-green-600">Categories</a>
          <a href="/about" className="block text-gray-700 hover:text-green-600">About</a>
          <a href="/contact" className="block text-gray-700 hover:text-green-600">Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
