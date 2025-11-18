"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiGithub, FiSend } from "react-icons/fi";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Mesajınız gönderildi! (Demo - gerçek entegrasyon eklenebilir)");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center relative overflow-hidden py-20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            Contact Me
          </h2>
          <div className="w-24 h-1 bg-primary dark:bg-accent mx-auto rounded-full" />
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Benimle çalışma fırsatlarını konuşmak isterseniz memnuniyetle iletişime geçebilirsiniz.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-10 shadow-lg space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                İletişim Bilgileri
              </h3>
              <div className="space-y-6">
                <motion.a
                  href="mailto:haticetamdeger@gmail.com"
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-center gap-4 p-5 bg-gradient-to-r from-primary/5 to-accent/5 dark:from-primary/10 dark:to-accent/10 rounded-xl border border-primary/20 dark:border-accent/20 hover:border-primary dark:hover:border-accent transition-all group"
                >
                  <div className="p-3 bg-primary/10 dark:bg-accent/20 rounded-full group-hover:bg-primary dark:group-hover:bg-accent transition-colors">
                    <FiMail className="w-6 h-6 text-primary dark:text-accent group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Email</p>
                    <p className="text-gray-900 dark:text-white font-semibold">
                      haticetamdeger@gmail.com
                    </p>
                  </div>
                </motion.a>

                <motion.a
                  href="https://github.com/h-attam"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-center gap-4 p-5 bg-gradient-to-r from-primary/5 to-accent/5 dark:from-primary/10 dark:to-accent/10 rounded-xl border border-primary/20 dark:border-accent/20 hover:border-primary dark:hover:border-accent transition-all group"
                >
                  <div className="p-3 bg-primary/10 dark:bg-accent/20 rounded-full group-hover:bg-primary dark:group-hover:bg-accent transition-colors">
                    <FiGithub className="w-6 h-6 text-primary dark:text-accent group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">GitHub</p>
                    <p className="text-gray-900 dark:text-white font-semibold">h-attam</p>
                  </div>
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="bg-white dark:bg-gray-900 rounded-2xl p-10 shadow-lg space-y-8"
          >
            <div className="space-y-4">
              <label
                htmlFor="name"
                className="block text-sm font-semibold text-gray-700 dark:text-gray-300"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary dark:focus:ring-accent focus:border-primary dark:focus:border-accent outline-none transition-all"
                placeholder="Your Name"
              />
            </div>

            <div className="space-y-4">
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-700 dark:text-gray-300"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary dark:focus:ring-accent focus:border-primary dark:focus:border-accent outline-none transition-all"
                placeholder="your.email@example.com"
              />
            </div>

            <div className="space-y-4">
              <label
                htmlFor="message"
                className="block text-sm font-semibold text-gray-700 dark:text-gray-300"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary dark:focus:ring-accent focus:border-primary dark:focus:border-accent outline-none transition-all resize-none"
                placeholder="Your Message"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
            >
              Send Message
              <FiSend className="w-5 h-5" />
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
