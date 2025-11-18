"use client";

import { motion } from "framer-motion";
import { FiGithub, FiMail, FiDownload } from "react-icons/fi";

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            About Me
          </h2>
          <div className="w-24 h-1 bg-primary dark:bg-accent mx-auto rounded-full" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row items-center gap-12"
        >
          {/* Profile Image */}
          <motion.div
            variants={itemVariants}
            className="flex-shrink-0"
          >
            <motion.img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&q=80"
              alt="Hatice Kartal"
              className="w-64 h-64 rounded-full object-cover shadow-2xl border-4 border-primary/20 dark:border-accent/20"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          {/* Content */}
          <motion.div
            variants={itemVariants}
            className="flex-1 text-center lg:text-left"
          >
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
              Süleyman Demirel Üniversitesi mezunuyum ve React-Native ile Fullstack Development alanında uzmanlaşmış bir yazılım geliştiricisiyim. Tek başıma ve ekip halinde birçok projede aktif rol aldım. Yüksek motivasyona sahip, öğrenmeye ve kendimi geliştirmeye daima açık, ihtiyaçlara yönelik etkili ve sürdürülebilir çözümler üretebilen bir geliştiriciyim. Çalışmalarımda modern yazılım geliştirme araçlarını etkin şekilde kullanıyor; işbirliğine dayalı ortamlarda güçlü iletişim becerilerimle sürece değer katıyorum. Kod yazmak benim için bir tutku ve bu tutkuyu her projede daha ileri taşımayı hedefliyorum.
            </p>

            {/* Social Links */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mb-6">
              <motion.a
                href="https://github.com/h-attam"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="flex items-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-primary hover:text-white dark:hover:bg-accent transition-colors"
              >
                <FiGithub className="w-5 h-5" />
                <span>GitHub</span>
              </motion.a>
              <motion.a
                href="mailto:haticetamdeger@gmail.com"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="flex items-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-primary hover:text-white dark:hover:bg-accent transition-colors"
              >
                <FiMail className="w-5 h-5" />
                <span>Email</span>
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="flex items-center gap-2 px-6 py-3 bg-primary dark:bg-accent text-white rounded-lg hover:opacity-90 transition-opacity"
              >
                <FiDownload className="w-5 h-5" />
                <span>Download CV</span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

