import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0D0505] text-[#FCEED4] py-8 relative">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Left - Logo/Name */}
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-2xl"><img
            src="./pooja.png"
            alt="Website Logo"
            className="w-10 h-auto md:w-12 rounded-lg shadow-md"
          /></span>
          <span className="font-[Playfair Display] text-lg tracking-wide">
            Astrology and Pooja Services
          </span>
        </motion.div>

        
        {/* Right - Copyright */}
        <motion.p
          className="text-sm text-[#C4B7A6]"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          © {new Date().getFullYear()} Astrology and Pooja Services. All rights reserved.
        </motion.p>
      </div>
    </footer>
  );
}
