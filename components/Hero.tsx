"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">

      {/* BACKGROUND */}
      <motion.div
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8 }}
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/hero.jpg')",
        }}
      />

      {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/55" />

        {/* CINEMATIC GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />

        {/* LIGHT EFFECT */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_30%)]" />

      {/* CONTENT */}
      <div className="relative z-10 flex h-full flex-col">

        {/* CENTER CONTENT */}
        <div className="flex flex-1 items-center px-6 md:px-12">

          <div>

            {/* BIG TITLE */}
            <motion.h1
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              className="text-[60px] font-bold leading-none tracking-tight drop-shadow-[0_0_30px_rgba(255,255,255,0.15)] md:text-[140px]"
            >
              FORMWORX VINA
            </motion.h1>

            {/* VIETNAMESE */}
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5 }}
              className="mt-6 text-xl font-medium tracking-[0.18em] text-gray-200 md:text-4xl"
            >
              CỐP PHA NHÔM ĐỊNH HÌNH THẾ HỆ MỚI
            </motion.p>

            {/* ENGLISH */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2 }}
              className="mt-6 text-sm tracking-[0.35em] text-gray-400 md:text-xl"
            >
              NEXT GENERATION ALUMINUM FORMWORK
            </motion.p>

          </div>

        </div>

      </div>

    </section>
  );
}