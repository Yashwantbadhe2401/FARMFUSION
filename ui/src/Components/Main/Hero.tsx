import React from "react";
import { motion } from "framer-motion";

const features = [
  {
    title: "Smart Farming",
    img: "https://lnctu.ac.in/wp-content/uploads/2021/05/agriculture-student.jpg",
  },
  {
    title: "Expert Guidance",
    img: "https://www.osgu.ac.in/wp-content/uploads/2020/09/MG_6390.jpeg",
  },
  {
    title: "Digital Schemes",
    img: "https://www.shutterstock.com/image-photo/young-indian-farmer-sign-on-260nw-1878533734.jpg",
  },
  {
    title: "Real-time Data",
    img: "https://www.shutterstock.com/image-photo/two-indian-farmers-spend-their-260nw-2370391985.jpg",
  },
];

const Hero: React.FC = () => {
  return (
    <div className="relative bg-[url('/im1.png')] bg-cover bg-no-repeat w-full h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30 z-0" />

      {/* FarmFusion Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="absolute top-24 md:top-32 text-center z-10 w-full"
      >
        <motion.img
          src="/logo.png" // replace with your actual logo path
          alt="FarmFusion Logo"
          className="mx-auto w-32 md:w-40 animate__animated animate__fadeIn rounded-full shadow-2xl transition-all duration-300 ease-in-out"
          style={{
            borderRadius: "12px", // Adding rounded corners
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)", // Adding shadow effect
            transition: "transform 0.3s ease-in-out", // Smooth transition on hover
          }}
          whileHover={{
            scale: 1.1, // Slight scaling effect on hover
            boxShadow: "0 8px 20px rgba(0, 0, 0, 0.5)", // Stronger shadow on hover
          }}
        />
      </motion.div>

      {/* Title and Subtitle directly below the logo */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="absolute top-68 md:top-72 text-center z-10 w-full"
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-4xl md:text-6xl font-mono font-extrabold text-gradient bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-yellow-500 to-orange-600 drop-shadow-xl"
        >
          FarmFusion
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-lg md:text-2xl font-mono font-semibold text-gradient bg-clip-text text-transparent bg-gradient-to-r from-teal-400 via-purple-500 to-pink-600 mt-4 tracking-wide"
        >
          Seamless Integration of Agriculture & Technology
        </motion.p>
      </motion.div>

      {/* Feature Cards */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
        className="absolute bottom-6 md:bottom-10 w-full flex flex-wrap justify-center gap-4 md:gap-8 px-4 z-10"
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ duration: 0.3 }}
            className="bg-white w-36 md:w-44 h-44 rounded-2xl shadow-2xl p-3 flex flex-col items-center text-center transition-transform duration-300"
          >
            <h6 className="text-sm font-semibold text-gray-700">{feature.title}</h6>
            <img
              src={feature.img}
              alt={feature.title}
              className="w-24 h-20 rounded-md mt-3 object-cover shadow-md"
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Hero;