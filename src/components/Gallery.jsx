import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { motion } from "framer-motion";

export default function Gallery() {
  // Replace with real images
  const images = [
    "/images/img1.jpg",
    "/images/img2.jpg",
    "/images/img3.jpg",
    "/images/img4.jpg",
    "/images/img5.jpg",
    "/images/img6.jpg",
    "/images/img7.jpg",
    "/images/img8.jpg",
    "/images/img9.jpg",
    "/images/img10.jpg",
    "/images/img11.jpg",
  ];

  return (
    <section
      id="gallery"
      className="relative bg-gradient-to-b from-[#1A0B0B] to-[#2D1A1A] py-20 px-6"
    >
      <motion.h2
        className="text-4xl font-[Playfair Display] text-center text-[#FFD369] mb-12"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Divine Moments
      </motion.h2>

      <div className="max-w-5xl mx-auto">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          loop={true}
          spaceBetween={30}
          slidesPerView={1}
          className="rounded-2xl shadow-2xl overflow-hidden"
        >
          {images.map((src, index) => (
            <SwiperSlide key={index}>
              <motion.img
                src={src}
                alt={`Gallery ${index + 1}`}
                className="w-full h-[500px] object-contain border-4 border-[#FFD369] rounded-2xl"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
