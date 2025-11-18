"use client";

import { motion } from "framer-motion";
import { FiGithub, FiMail } from "react-icons/fi";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-gray-100 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-8"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 dark:text-gray-400 text-sm ">
            © 2025 Hatice Kartal. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <motion.a
              href="https://github.com/h-attam"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-accent transition-colors"
            >
              
            </motion.a>
           
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Designed & Built by Hatice Kartal
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;


