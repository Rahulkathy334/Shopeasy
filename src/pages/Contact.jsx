import React, { useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully! (Demo only)");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4"
        >
          Get in <span className="text-green-600">Touch</span>
        </motion.h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          Have a question, suggestion, or feedback? We’d love to hear from you!
          Fill out the form below or reach us directly through our contact info.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* ---------- Contact Form ---------- */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-white p-8 rounded-2xl shadow-md"
          >
            <div className="mb-5">
              <label className="block text-gray-700 font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div className="mb-5">
              <label className="block text-gray-700 font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div className="mb-5">
              <label className="block text-gray-700 font-medium mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition-all duration-300"
            >
              Send Message
            </button>
          </motion.form>

          {/* ---------- Contact Info ---------- */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-center bg-green-600 text-white p-8 rounded-2xl shadow-md"
          >
            <h3 className="text-2xl font-semibold mb-4">Contact Information</h3>
            <p className="mb-3">
              📍 <span className="font-medium">Address:</span> 123 Market
              Street, Mumbai, India
            </p>
            <p className="mb-3">
              📞 <span className="font-medium">Phone:</span> +91 98765 43210
            </p>
            <p className="mb-3">
              📧 <span className="font-medium">Email:</span>{" "}
              support@shopeasy.com
            </p>
            <p className="mt-6 text-sm text-indigo-100">
              We’re available Monday to Saturday, 9AM – 8PM.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
