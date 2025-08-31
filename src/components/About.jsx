import { GiLotus } from "react-icons/gi";
import { motion } from "framer-motion";
import { FaOm } from "react-icons/fa";

export default function About() {
  return (
    <section
      id="about"
      className="relative max-w-6xl mx-auto py-20 px-6 text-center"
    >
      {/* Subtle background aura */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1A0F0A]/40 to-transparent pointer-events-none"></div>

      {/* Lotus Divider */}
      <motion.div
        className="flex justify-center mb-6"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <FaOm className="text-orange-700 w-14 h-14 drop-shadow-md" />
      </motion.div>

      {/* Heading */}
      <motion.h2
        className="text-3xl sm:text-4xl md:text-5xl font-[Playfair Display] bg-gradient-to-r from-[#FFD369] to-[#FFB347] text-transparent bg-clip-text drop-shadow-lg mb-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        About Pandit Ji
      </motion.h2>

      {/* Content */}
      <motion.p
        className="text-base sm:text-lg leading-relaxed text-[#FCEED5] max-w-3xl mx-auto px-2"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <span className="font-semibold text-[#FFD369]">
          Vidwan Raghupathi Hegde
        </span>{" "}
        is a devoted Hindu priest with decades of experience in performing
        sacred rituals. With deep expertise in{" "}
        <span className="text-[#FFB347] font-medium">Vedic Puja</span>,{" "}
        <span className="text-[#FFB347] font-medium">Homas</span>,{" "}
        <span className="text-[#FFB347] font-medium">Weddings</span>, and
        spiritual consultations, he helps families preserve traditions while
        guiding them towards harmony, blessings, and divine fulfillment.
      </motion.p>
    </section>
  );
}
