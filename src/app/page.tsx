"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const metadata = {
  title: "Home",
  description: "This is the home page of the application.",
};

const Home = () => {
  return (
    <div className="h-screen flex justify-center items-center px-[10%] md:px-[25%]">
      <div className="flex justify-center items-center flex-col text-center">
        <motion.div
          className="text-4xl font-bold"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-8xl">Talk Smith</p>
          <div className="bg-gradient-to-r from-transparent via-blue-500 to-transparent blur-md w-full h-4 rounded-b-full" />
        </motion.div>
        <motion.div
          className="mt-8 text-lg"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-xl font-thin text-gray-500">
            Your little chat buddy
          </p>
        </motion.div>
        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Link
            href="/chat"
            className="px-8 py-2 font-semibold bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors"
          >
            Chat Now
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
