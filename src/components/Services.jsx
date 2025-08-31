import { motion } from "framer-motion";
import ServiceCard from "./ServiceCard";
import { GiLotus } from "react-icons/gi";
import { BookOpen, Flame, Star, Heart, Home, Sun, Users, Feather } from "lucide-react";
export default function Services() {
  

const services = [
  {
    icon: <BookOpen className="w-10 h-10 text-[#FFD369]" />,
    title: "Puja & Rituals",
    description:
      "Performing traditional Hindu pujas for prosperity, health, and peace.",
  },
  {
    icon: <Flame className="w-10 h-10 text-[#FF9933]" />,
    title: "Havan & Homam",
    description:
      "Sacred fire rituals for purification and spiritual upliftment.",
  },
  {
    icon: <Star className="w-10 h-10 text-[#FFD700]" />,
    title: "Festivals & Ceremonies",
    description:
      "Guiding celebrations of festivals and auspicious occasions with devotion.",
  },
  {
    icon: <Heart className="w-10 h-10 text-[#F87171]" />,
    title: "Personal Guidance",
    description:
      "Spiritual counseling and horoscope guidance for life’s journey.",
  },
  {
    icon: <Users className="w-10 h-10 text-[#FFD369]" />,
    title: "Ancestral Rites (Shraddha)",
    description:
      "Performing Shraddha and Tarpana rituals to honor and seek blessings from ancestors.",
  },
  {
    icon: <Home className="w-10 h-10 text-[#FFD369]" />,
    title: "Griha Pravesh Puja",
    description:
      "Sacred housewarming puja to invite positivity, harmony, and divine protection.",
  },
  {
    icon: <Sun className="w-10 h-10 text-[#FFD369]" />,
    title: "Wedding Rituals",
    description:
      "Conducting sacred Vedic wedding rituals for a blissful marital journey.",
  },
  {
    icon: <Feather className="w-10 h-10 text-[#FFD369]" />,
    title: "Naming & Upanayan",
    description:
      "Traditional rituals for naming ceremonies and sacred thread (Upanayan Sanskar).",
  },
];


  return (
    <section
      id="services"
      className="relative bg-[#120909] py-20 px-6 text-center"
    >
      {/* Lotus Divider */}
      <div className="flex justify-center mb-6">
        <GiLotus className="text-pink-400 w-12 h-12 opacity-80" />
      </div>

      {/* Heading */}
      <motion.h2
        className="text-4xl md:text-5xl font-[Playfair Display] text-[#FFD369] mb-12"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Sacred Services
      </motion.h2>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto items-stretch">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <div className="bg-[#1E1010] rounded-2xl p-6 border border-[#FFD369]/20 shadow-lg text-gray-200 h-full">
              <ServiceCard {...service} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
