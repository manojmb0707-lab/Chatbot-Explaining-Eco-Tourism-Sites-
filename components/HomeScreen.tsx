import React from 'react';

interface HomeScreenProps {
  onStartChat: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onStartChat }) => {
  return (
    <div
      className="h-screen w-screen flex items-center justify-center font-sans p-4 relative bg-gradient-to-b from-yellow-400 to-red-600"
    >
      <div className="text-center text-white max-w-2xl mx-auto animate-fade-in bg-black/40 backdrop-blur-sm p-8 rounded-2xl shadow-lg">
        <style>{`
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: fade-in 0.8s ease-out forwards;
          }
        `}</style>

        <div className="w-16 h-10 mx-auto mb-4 rounded-md shadow-lg overflow-hidden flex flex-col" aria-label="Karnataka Flag Symbol">
            <div className="flex-1 bg-yellow-400"></div>
            <div className="flex-1 bg-red-600"></div>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Explore Karnataka's Eco-Wonders 🌿
        </h1>

        <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
          Discover the breathtaking beauty of Karnataka — from lush forests and
          waterfalls to serene hill stations and wildlife sanctuaries. Embrace
          sustainable travel and celebrate nature responsibly.
        </p>

        <button
          onClick={onStartChat}
          className="bg-gradient-to-r from-red-600 to-yellow-400 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:scale-105 transition-all duration-300"
        >
          Start Exploring
        </button>
      </div>
    </div>
  );
};

export default HomeScreen;
