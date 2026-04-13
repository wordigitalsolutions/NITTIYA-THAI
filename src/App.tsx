import React from 'react';

// --- ICONE NATIVE (Senza bisogno di installare nulla) ---
const StarIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);
const PhoneIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);
const MapPinIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>
  </svg>
);
const ClockIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);
const WhatsAppIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);
const ChevronDownIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);
// --------------------------------------------------------

const App = () => {
  const menuItems = [
    { 
      name: "Por-Pir-Tod", 
      desc: "Crispy homemade spring rolls", 
      price: "45 DKK",
      image: "https://images.unsplash.com/photo-1549463973-19eb7c72f10d?auto=format&fit=crop&q=80&w=400&h=300"
    },
    { 
      name: "Sa-Tay", 
      desc: "Marinated chicken skewers with peanut sauce", 
      price: "55 DKK",
      image: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&q=80&w=400&h=300"
    },
    { 
      name: "Gai-Tod", 
      desc: "Authentic Thai-style fried chicken", 
      price: "50 DKK",
      image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&q=80&w=400&h=300"
    },
    { 
      name: "Tod-Mun-Goong", 
      desc: "Deep-fried crispy shrimp cakes", 
      price: "60 DKK",
      image: "https://images.unsplash.com/photo-1605333396914-2314dce2f9c6?auto=format&fit=crop&q=80&w=400&h=300"
    }
  ];

  const reviews = [
    {
      name: "Sarah M.",
      date: "2 weeks ago",
      text: "Absolutely the best Thai food in Randers! The Sa-Tay chicken is incredible. Very authentic flavors.",
    },
    {
      name: "Jesper K.",
      date: "1 month ago",
      text: "Great portions and super friendly staff. It really feels like a piece of Thailand in Denmark. Highly recommend!",
    },
    {
      name: "Emma L.",
      date: "3 months ago",
      text: "We ordered takeaway and it was still hot and crispy when we got home. The spring rolls are a must-try.",
    }
  ];

  const scrollToMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans">
      
      {/* Navbar - Corretta per allineamento su schermi grandi */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-[#E31837] tracking-wider">NITTIYA THAI</h1>
          <a 
            href="#menu" 
            onClick={scrollToMenu}
            className="bg-[#E31837] px-6 py-2 rounded-full font-semibold hover:bg-red-700 transition shadow-[0_0_15px_rgba(227,24,55,0.3)] cursor-pointer"
          >
            View Menu
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-4 bg-[url('https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80')] bg-cover bg-center relative">
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 flex flex-col items-center">
          <h2 className="text-5xl md:text-7xl font-extrabold mb-4 italic text-[#E31837] drop-shadow-lg">Authentic Thai Cuisine</h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto text-gray-200">The original taste of Thailand in the heart of Denmark.</p>
          <a 
            href="#menu" 
            onClick={scrollToMenu}
            className="animate-bounce p-2 bg-white/10 rounded-full hover:bg-white/20 transition cursor-pointer"
          >
            <ChevronDownIcon size={40} />
          </a>
        </div>
      </section>

      {/* Menu Grid */}
      <section id="menu" className="py-24 px-4 max-w-6xl mx-auto scroll-mt-20">
        <h3 className="text-3xl font-bold mb-12 border-l-4 border-[#E31837] pl-4">Our Menu</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuItems.map((item, i) => (
            <div 
              key={i} 
              className="bg-[#1a1a1a] rounded-xl border border-white/5 hover:border-[#E31837] hover:-translate-y-2 hover:shadow-[0_15px_30px_-10px_rgba(227,24,55,0.4)] transition-all duration-300 group overflow-hidden flex flex-col cursor-pointer"
            >
              <div className="h-48 w-full overflow-hidden relative">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-300 z-10"></div>
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow relative z-20 bg-[#1a1a1a]">
                <h4 className="text-xl font-bold mb-2 group-hover:text-[#E31837] transition-colors">{item.name}</h4>
                <p className="text-gray-400 text-sm mb-4 flex-grow group-hover:text-gray-300 transition-colors">{item.desc}</p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="text-[#E31837] font-bold text-lg bg-[#E31837]/10 px-3 py-1 rounded-lg">{item.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 px-4 bg-[#111111] border-t border-b border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <h3 className="text-3xl font-bold border-l-4 border-[#E31837] pl-4">What Our Guests Say</h3>
            <div className="hidden md:flex items-center gap-2">
              <span className="font-bold text-xl">4.8</span>
              <div className="flex text-yellow-400">
                <StarIcon size={20} />
                <StarIcon size={20} />
                <StarIcon size={20} />
                <StarIcon size={20} />
                <StarIcon size={20} />
              </div>
              <span className="text-gray-400 text-sm">(Google Reviews)</span>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <div key={i} className="bg-[#1a1a1a] p-6 rounded-xl border border-white/5 hover:border-white/10 transition">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, index) => (
                    <StarIcon key={index} size={16} />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 text-sm italic">"{review.text}"</p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="font-bold">{review.name}</span>
                  <span className="text-xs text-gray-500">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 text-white">
          <div>
            <h4 className="text-lg font-bold mb-4">Contact Us</h4>
            <p className="flex items-center gap-2 text-gray-400 mb-3 hover:text-white transition cursor-pointer">
              <PhoneIcon size={18} className="text-[#E31837]" /> +45 86 44 83 83
            </p>
            <p className="flex items-center gap-2 text-gray-400 hover:text-white transition cursor-pointer">
              <MapPinIcon size={18} className="text-[#E31837]" /> Randers, Denmark
            </p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Opening Hours</h4>
            <p className="flex items-center gap-2 text-gray-400">
              <ClockIcon size={18} className="text-[#E31837]"/> Mon - Sun: 12:00 - 22:00
            </p>
          </div>
          <div className="flex flex-col items-start">
            <h4 className="text-lg font-bold mb-4">Orders & Reservations</h4>
            <a 
              href="https://wa.me/4586448383" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#25D366] px-6 py-3 rounded-full font-semibold text-white hover:bg-[#128C7E] transition shadow-lg hover:shadow-[#25D366]/30 hover:-translate-y-1"
            >
              <WhatsAppIcon size={20} /> Message on WhatsApp
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} Nittiya Thai. Tutti i diritti riservati. Realizzato da Profit Studio.
        </div>
      </footer>
    </div>
  );
};

export default App;