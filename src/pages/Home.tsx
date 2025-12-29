import Carousel from "../components/Carousel";
import gambar1 from "../img/WhatsApp Image 2025-12-29 at 1.11.17 PM (1).jpeg";
import gambar2 from "../img/WhatsApp Image 2025-12-29 at 1.11.17 PM (2).jpeg";
import gambar3 from "../img/WhatsApp Image 2025-12-29 at 1.11.17 PM (3).jpeg";
import gambar5 from "../img/WhatsApp Image 2025-12-29 at 1.11.17 PM.jpeg";
import gambar6 from "../img/WhatsApp Image 2025-12-29 at 2.00.38 PM.jpeg";
import gambar from "../img/WhatsApp Image 2025-12-29 at 2.00.39 PM.jpeg";

const bannerGambar: string[] = [gambar1, gambar2, gambar3, gambar5, gambar, gambar6];

const Home = () => {
  return (
    <section id="home" className="relative flex flex-col justify-center items-center min-h-screen py-20 overflow-hidden scroll-mt-15">
      <div className="absolute inset-0 bg-linear-to-r from-blue-50 to-white -z-10"></div>
      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-600 rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-600 rounded-full opacity-10 blur-3xl"></div>
      <div className="relative z-10 max-w-6xl mx-auto px-6 flex text-center">
        <div className="opacity-100 animate-[fadein_1s_ease-in_forwards]">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
            Where Coffee <br />
            <span className="text-blue-600">Meets Perfection</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto">Experience the art of coffee brewing in our minimalist sanctuary</p>
          <div className="flex gap-4 justify-center">
            <button className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-full">Explore Menu</button>
            <button className="border-2 border-gray-600 bg-white hover:bg-blue-50 text-blue-600 py-3 px-6 rounded-full">Visit Us</button>
          </div>
        </div>
      </div>
      <div className="w-full max-w-5xl px-4 z-10 mt-20">
        <Carousel slides={bannerGambar} autoSlide autoSlideInterval={4000} />
      </div>
    </section>
  );
};

export default Home;
