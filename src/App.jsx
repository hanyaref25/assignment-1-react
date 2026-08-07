import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import About from "./pages/About";

export default function App() {
  return (
    <div dir="rtl" className="min-h-screen bg-ink-950 font-cairo">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <CTASection />
      <Footer />
    </div>
  );
}
