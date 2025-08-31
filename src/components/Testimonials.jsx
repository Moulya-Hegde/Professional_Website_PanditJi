import { motion } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Ramesh Kumar",
      role: "Bangalore",
      text: "Pandit Ji performed our Griha Pravesh with utmost devotion. The rituals were done so perfectly that we felt divine blessings fill our new home.",
    },
    {
      name: "Sita Sharma",
      role: "Mysore",
      text: "His guidance during our wedding rituals was invaluable. Every mantra and tradition was explained with such clarity and devotion.",
    },
    {
      name: "Anil Verma",
      role: "Hyderabad",
      text: "Pandit Ji conducted our annual Satyanarayan Puja. The entire family felt peaceful and spiritually uplifted. Highly recommend his services.",
    },
  ];

  return (
    <section id="testimonials" className="bg-[#1A0B0B] py-20 px-6">
      <motion.h2
        className="text-4xl md:text-5xl font-[Playfair Display] text-center text-[#FFD369] mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        What People Say
      </motion.h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            className="bg-gradient-to-br from-[#2D1A1A] to-[#1A0B0B] p-8 rounded-2xl shadow-xl border border-[#FFD369]/30 flex flex-col"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
          >
            <FaQuoteLeft className="text-[#FFD369] text-3xl mb-4" />
            <p className="text-[#FCEED4] mb-6 leading-relaxed">“{t.text}”</p>
            <div className="mt-auto">
              <h4 className="text-[#FFD369] font-semibold">{t.name}</h4>
              <span className="text-[#FCEED4]/70 text-sm">{t.role}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
