import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = ["Home", "About", "Services", "Gallery", "Contact"];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#1A0B0B]/90 backdrop-blur-lg shadow-lg border-b border-[#FFD369]/20">
      <div className="max-w-6xl mx-auto flex justify-between items-center py-3 px-6">
        
        {/* Logo */}
        <motion.a
          href="#home"
          className="flex items-center space-x-2 cursor-pointer"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <img
            src="./pooja.png"
            alt="Website Logo"
            className="w-10 h-auto md:w-12 rounded-lg shadow-md"
          />
          <span className="hidden sm:inline text-lg md:text-xl font-[Playfair Display] text-[#FFD369] tracking-wide">
            Pandit Ji
          </span>
        </motion.a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex space-x-10">
          {navItems.map((item, index) => (
            <motion.li
              key={index}
              className="relative group text-[#FCEED4] font-medium cursor-pointer transition"
              whileHover={{ y: -2 }}
            >
              <a href={`#${item.toLowerCase()}`}>{item}</a>
              {/* Underline animation */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-[#FFD369] to-[#FF9933] transition-all duration-300 group-hover:w-full"></span>
            </motion.li>
          ))}
        </ul>

        {/* Mobile Toggle Button */}
        <button
          className="md:hidden text-[#FFD369] focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="md:hidden flex flex-col items-center space-y-6 py-6 bg-[#2D1A1A] shadow-md border-t border-[#FFD369]/20"
          >
            {navItems.map((item, index) => (
              <li key={index}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="text-[#FCEED4] text-lg font-medium hover:text-[#FFD369] transition"
                  onClick={() => setIsOpen(false)} // auto-close
                >
                  {item}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </nav>
  );
}
