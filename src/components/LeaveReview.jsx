import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function LeaveReview() {
  return (
    <section id="leave-review" className="py-6 bg-[#1A0B0B]">
      <div className="max-w-4xl mx-auto text-center px-6">
        {/* Heading */}
        <motion.h2
          className="text-3xl md:text-4xl font-[Playfair Display] text-[#FFD369] mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Share Your Experience
        </motion.h2>

        {/* Subtext */}
        <motion.p
          className="text-[#FCEED5] text-lg mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Your feedback means a lot 🙏  
          Please leave us a review and help others connect with Pandit Ji’s services.
        </motion.p>

        {/* Review Button */}
        <motion.a
          href="https://g.page/r/CQxJyF2L-F-6EBM/review " // <-- replace with actual link
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#FFD369] text-[#1A0B0B] font-semibold px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition"
          whileHover={{ scale: 1.05 }}
        >
          <Star className="w-5 h-5" />
          Leave a Review
        </motion.a>

        {/* QR Code */}
        <motion.div
          className="mt-10 flex flex-col items-center"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <img
            src="/qr-code.jpg" // <-- replace with your QR image
            alt="Scan to leave a review"
            className="w-40 h-40 border-4 border-[#FFD369] rounded-2xl shadow-xl"
          />
          <p className="text-[#FCEED5] mt-4 text-sm">
            Scan this QR code to leave a review directly
          </p>
        </motion.div>
      </div>
    </section>
  );
}
