"use client";

import { motion } from "framer-motion";

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-gray-900">
      <div className="relative flex items-center justify-center w-24 h-24">
        {/* Ortadaki nabız animasyonu */}
        <motion.div
          className="absolute w-12 h-12 bg-primary dark:bg-accent rounded-full"
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ repeat: Infinity, duration: 1 }}
        />

        {/* Dönerek çevreleyen halkalar */}
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="absolute w-24 h-24 border-4 border-t-primary border-b-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              duration: 2 + i * 0.5,
              ease: "linear",
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default LoadingScreen;

