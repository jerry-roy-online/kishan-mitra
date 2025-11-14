'use client';

import { useEffect, useState } from 'react';
import { ChevronDown, Users, UserCheck } from 'lucide-react';

export default function ModernHeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0" suppressHydrationWarning={true}>
        <img
          src="/upload/23859576_2201_w030_n002_290b_p1_290.webp"
          alt="Farmland landscape"
          className="w-full h-full object-cover"
          loading="eager"
          suppressHydrationWarning={true}
        />
        {/* Black overlay with 60% opacity for better text contrast */}
        <div className="absolute inset-0 bg-black/60" suppressHydrationWarning={true}></div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center h-full px-4 sm:px-6 lg:px-8" suppressHydrationWarning={true}>
        {/* Heading */}
        <div className={`transition-all duration-1000 ease-out transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        } mb-3 sm:mb-4`} suppressHydrationWarning={true}>
          <h1 className="text-[22px] sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight max-w-[280px] sm:max-w-md md:max-w-2xl lg:max-w-4xl" suppressHydrationWarning={true}>
            <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent" suppressHydrationWarning={true}>
              Empower Indian Farmers
            </span>
            <br />
            <span className="text-gray-200" suppressHydrationWarning={true}>
              With Smarter Farming Solutions
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <div className={`transition-all duration-1000 ease-out delay-200 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        } mb-8 sm:mb-10 md:mb-12`} suppressHydrationWarning={true}>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 max-w-xs sm:max-w-sm md:max-w-md lg:max-w-xl" suppressHydrationWarning={true}>
            Grow better crops with expert guidance and digital support.
          </p>
        </div>

        {/* Action Cards */}
        <div className="transition-all duration-1000 ease-out delay-400 transform opacity-100 translate-y-0 flex flex-row gap-2 sm:gap-4 md:gap-6 lg:gap-8 mb-12 sm:mb-16 md:mb-20" suppressHydrationWarning={true}>
          {/* Farmer Card */}
          <div className="flex-1 sm:w-[240px] md:w-[260px] lg:w-[280px] rounded-none sm:rounded-2xl p-3 sm:p-5 md:p-6 bg-white/95 backdrop-blur-md border border-white/30 transition-all duration-300 hover:bg-white/100 hover:shadow-2xl hover:scale-[1.02] hover:border-white/50" suppressHydrationWarning={true}>
            <div className="text-center mb-2 sm:mb-4" suppressHydrationWarning={true}>
              <div className="flex justify-center mb-1 sm:mb-2" suppressHydrationWarning={true}>
                <div className="p-2 bg-green-100/80 rounded-full mb-1" suppressHydrationWarning={true}>
                  <Users className="w-5 h-5 sm:w-8 sm:h-8 md:w-10 md:h-10 text-green-600" />
                </div>
              </div>
              <div className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-0.5 sm:mb-1" suppressHydrationWarning={true}>80K+</div>
              <div className="text-xs sm:text-sm text-gray-700 font-medium" suppressHydrationWarning={true}>Farmers</div>
            </div>
            <button className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-2 sm:py-3 px-2 sm:px-4 rounded-lg sm:rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-base shadow-lg hover:shadow-green-500/25" suppressHydrationWarning={true}>
              Join Now
            </button>
          </div>

          {/* Expert Card */}
          <div className="flex-1 sm:w-[240px] md:w-[260px] lg:w-[280px] rounded-none sm:rounded-2xl p-3 sm:p-5 md:p-6 bg-white/95 backdrop-blur-md border border-white/30 transition-all duration-300 hover:bg-white/100 hover:shadow-2xl hover:scale-[1.02] hover:border-white/50" suppressHydrationWarning={true}>
            <div className="text-center mb-2 sm:mb-4" suppressHydrationWarning={true}>
              <div className="flex justify-center mb-1 sm:mb-2" suppressHydrationWarning={true}>
                <div className="p-2 bg-blue-100/80 rounded-full mb-1" suppressHydrationWarning={true}>
                  <UserCheck className="w-5 h-5 sm:w-8 sm:h-8 md:w-10 md:h-10 text-blue-600" />
                </div>
              </div>
              <div className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-0.5 sm:mb-1" suppressHydrationWarning={true}>8.5K+</div>
              <div className="text-xs sm:text-sm text-gray-700 font-medium" suppressHydrationWarning={true}>Experts</div>
            </div>
            <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-2 sm:py-3 px-2 sm:px-4 rounded-lg sm:rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 text-xs sm:text-base shadow-lg hover:shadow-blue-500/25" suppressHydrationWarning={true}>
              Connect Now
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className={`transition-all duration-1000 ease-out delay-600 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        } absolute bottom-6 sm:bottom-8 animate-bounce`} suppressHydrationWarning={true}>
          <ChevronDown className="w-6 h-6 sm:w-8 sm:h-8 text-gray-600" />
        </div>
      </div>
    </section>
  );
}