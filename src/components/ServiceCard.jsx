import { motion } from "framer-motion";
import { Home, BookOpen, Flame, Sun } from "lucide-react";

// Define icons mapped to titles

export default function ServiceCard({ icon,title, description }) {
  return (
    <motion.div
      className="bg-[#2A0808] border border-[#E6B325]/50 rounded-3xl shadow-md p-6 text-center hover:shadow-[0_0_25px_#FFD369] transition "
      whileHover={{ scale: 1.05 }}
    >
      {/* Icon */}
      <div className="flex justify-center mb-4">
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-xl font-[Merriweather] font-semibold text-[#FFD369] mb-3">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-300 text-sm leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
