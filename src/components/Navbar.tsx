import { useState, useEffect } from "react";
import logoT4 from "../img/Gemini_Generated_Image_uxo12wuxo12wuxo1.png";

const Navbar = () => {
  const [scrolled, setscrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setscrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 justify-center ${scrolled ? "bg-white shadow-md py-4" : "bg-transparent py-6"}`}>
      <div className="max-w-6xl mx-auto px-6  flex justify-between items-center">
        <div className=" flex items-center text-2xl font-bold text-blue-600">
          <img src={logoT4} alt="tempat kita" className="w-15 h-15 rounded-2xl mr-2" />
          Tempat Kita
        </div>
        <div className="hidden md:flex space-x-8 text-sm font-medium">
          <a href="#home" className="hover:text-blue-600 transition-colors">
            Home
          </a>
          <a href="#about" className="hover:text-blue-600 transition-colors">
            About
          </a>
          <a href="#menu" className="hover:text-blue-600 transition-colors">
            Menu
          </a>
          <a href="#contact" className="hover:text-blue-600 transition-colors">
            Contact
          </a>
        </div>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition-colors ">Contact</button>
      </div>
    </nav>
  );
};

export default Navbar;
