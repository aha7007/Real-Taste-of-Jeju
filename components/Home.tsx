
import React, { useState, useEffect } from 'react';

const images = [
  'https://picsum.photos/id/292/1200/800', // Food
  'https://picsum.photos/id/312/1200/800', // Seafood
  'https://picsum.photos/id/1060/1200/800', // Dish
  'https://picsum.photos/id/431/1200/800', // Soup
  'https://picsum.photos/id/981/1200/800', // Market
];

export const Home: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleOpenMap = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          window.open(`https://www.google.com/maps/search/제주+향토음식/@${latitude},${longitude},14z`, '_blank');
        },
        () => {
          // Geolocation failed or denied
          window.open('https://www.google.com/maps/search/제주+향토음식', '_blank');
        }
      );
    } else {
      // Geolocation not supported
      window.open('https://www.google.com/maps/search/제주+향토음식', '_blank');
    }
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      {images.map((src, index) => (
        <div
          key={src}
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
          style={{
            backgroundImage: `url(${src})`,
            opacity: index === currentImageIndex ? 1 : 0,
          }}
        />
      ))}
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center p-4">
        <h1 className="text-4xl md:text-5xl font-extrabold" style={{ fontFamily: 'sans-serif', textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
          Real Taste of Jeju
        </h1>
        <p className="mt-2 text-lg md:text-xl" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
          제주 향토 음식점 추천 앱
        </p>
        <button
          onClick={handleOpenMap}
          className="mt-8 px-6 py-3 bg-orange-500 text-white font-bold rounded-lg shadow-lg hover:bg-orange-600 transition-all duration-300 transform hover:scale-105"
        >
          내 주변 식당 지도에서 보기
        </button>
      </div>
    </div>
  );
};
