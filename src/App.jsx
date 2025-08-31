import Navbar from "./components/Navbar.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Gallery from "./components/Gallery.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Hero from "./components/Hero.jsx";
import LeaveReview from "./components/LeaveReview.jsx";

export default function App() {
  return (
    <div className="bg-[#0D0505] text-white font-sans">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <About />

      {/* Services Section */}
      <Services />

      {/* Testimonials Section */}
      <Testimonials />

      {/* Gallery Section */}
      <Gallery />

      {/* Contact Section */}
      <Contact />

      {/* Leave Review Section */}
      <LeaveReview />

      {/* Footer */}
      <Footer />
    </div>
  );
}
