import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-[#1A0B0B] py-20 px-6 text-center"
    >
      <motion.h2
        className="text-4xl font-[Playfair Display] text-[#FFD369] mb-12"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Contact Pandit Ji
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Contact Info */}
        <motion.div
          className="bg-gradient-to-br from-[#2D1A1A] to-[#1A0B0B] p-8 rounded-2xl shadow-xl border border-[#FFD369]/30"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl text-[#FFD369] mb-6 font-semibold">
            Get in Touch
          </h3>
          <ul className="space-y-6 text-[#FCEED4]">
            <li className="flex items-center gap-4">
              <Phone className="text-[#FFD369]" /> <span>+91 7975193013 / +91 9741581544</span>
            </li>
            <li className="flex items-center gap-4">
  <Mail className="text-[#FFD369]" />
  <a
    href="mailto:raghupathishegde@gmail.com?subject=Booking%20Request&body=Hello%20Pandit%20Ji,"
    className="text-[#FCEED4] hover:text-[#FFD369] hover:underline transition"
  >
    raghupathishegde@gmail.com
  </a>
</li>
            <li className="flex items-center gap-4">
              <MapPin className="text-[#FFD369]" />{" "}
              <a
                href="https://maps.app.goo.gl/mgnLDNZcvTebChiP9?g_st=ac"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline hover:text-[#FFD369]"
              >
                Kaggalipura,Bengaluru, India (Click to open map)
              </a>
            </li>
          </ul>
        </motion.div>

        {/* Google Form Link */}
        <motion.div
          className="bg-gradient-to-br from-[#2D1A1A] to-[#1A0B0B] p-8 rounded-2xl shadow-xl border border-[#FFD369]/30 flex flex-col items-center justify-center"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl text-[#FFD369] mb-4 font-semibold">
            Send a Message
          </h3>
          <p className="text-[#FCEED4] mb-6">
            Use the form below to get in touch with Pandit Ji.
          </p>
          <a
            href="https://docs.google.com/forms/d/1rop3ZLmqMXlNaqO2R4FtSBsP2j8q0Ksz3WFkR-SZ4bs/edit"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-[#FFD369] to-[#FF9933] text-[#1A0B0B] font-bold hover:opacity-90 transition"
          >
            Open Contact Form
          </a>
        </motion.div>
      </div>
    </section>
  );
}
