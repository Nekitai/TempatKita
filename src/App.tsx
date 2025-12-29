import Navbar from "../src/components/Navbar";
import Home from "../src/pages/Home";
import About from "./pages/About";
import Features from "./pages/Features";
import Menu from "./pages/Menu";
import Contact from "./pages/Contact.";
import Footer from "./pages/Footer";
// import MinimalistCafeLanding from "./pages/Contoh";
function App() {
  return (
    <>
      <div className="min-h-screen bg-white text-gray-900 font-sans">
        <Navbar />
        <main className="pt-35">
          <Home />
          <About />
          <Features />
          <Menu />  
          <Contact />
          <Footer />
        </main>
      </div>
      {/* <MinimalistCafeLanding /> */}
    </>
  );
}

export default App;
