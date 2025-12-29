import React, { useState, useEffect, useCallback } from "react";

// Definisikan tipe data untuk Props
interface CarouselProps {
  slides: string[]; // Array of image URLs
  autoSlide?: boolean; // Optional, default false
  autoSlideInterval?: number; // Optional, default 3000ms
}

const Carousel: React.FC<CarouselProps> = ({ slides, autoSlide = false, autoSlideInterval = 3000 }) => {
  const [curr, setCurr] = useState<number>(0);

  const prev = () => setCurr((curr) => (curr === 0 ? slides.length - 1 : curr - 1));

  const next = useCallback(() => setCurr((curr) => (curr === slides.length - 1 ? 0 : curr + 1)), [slides.length]);

  useEffect(() => {
    if (!autoSlide) return;
    const slideInterval = setInterval(next, autoSlideInterval);
    return () => clearInterval(slideInterval);
  }, [autoSlide, autoSlideInterval, next]);

  return (
    <div className="overflow-hidden relative w-full max-w-5xl mx-auto group rounded-xl shadow-lg">
      {/* Container Gambar */}
      <div className="flex transition-transform ease-out duration-500" style={{ transform: `translateX(-${curr * 100}%)` }}>
        {slides.map((s, i) => (
          <img key={i} src={s} alt={`Slide ${i}`} className="w-full h-100 object-contain bg-white shrink-0" />
        ))}
      </div>

      {/* Tombol Panah (Hanya muncul saat hover group) */}
      <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button onClick={prev} className="p-2 rounded-full shadow bg-white/80 text-gray-800 hover:bg-white transition-all">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <button onClick={next} className="p-2 rounded-full shadow bg-white/80 text-gray-800 hover:bg-white transition-all">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* Indikator Titik (Dots) */}
      <div className="absolute bottom-4 right-0 left-0">
        <div className="flex items-center justify-center gap-2">
          {slides.map((_, i) => (
            <button
              onClick={() => setCurr(i)}
              className={`w-2 h-2 rounded-full transition-all
                 ${curr === i ? "bg-white scale-125" : "bg-white/50"}
            `}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Carousel;
