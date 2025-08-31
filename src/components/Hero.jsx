import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
    id="home"
      className="relative h-screen flex flex-col justify-center items-center text-center"
      style={{
        backgroundImage: "url('./hero1.jpeg')", // your AI-generated image
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>

      {/* Hero Content */}
      <div className="relative z-10 px-4">
        <motion.h1
          className="text-5xl md:text-6xl font-playfair text-[#FFD369] drop-shadow-lg"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Pandit Ji – Vedic Priest & Spiritual Guide
        </motion.h1>

        <motion.p
          className="mt-6 text-xl text-[#FCEED5] max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Traditional rituals, blessings, and spiritual ceremonies performed with devotion and authenticity.
        </motion.p>

        <motion.a
          href="#contact"
          className="mt-10 inline-block px-8 py-3 bg-[#FFD369] text-[#2A0A0A] font-semibold rounded-full shadow-md hover:scale-105 transition"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          Book a Ritual
        </motion.a>
      </div>
    </section>
  );
}
