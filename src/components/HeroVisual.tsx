import React from 'react';
import { motion } from 'motion/react';
import { Flame } from 'lucide-react';

export default function HeroVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center p-4 min-h-[400px]">
      {/* Container holding the food elements */}
      <div className="relative flex h-[350px] w-[350px] items-center justify-center md:h-[450px] md:w-[450px]">
        
        {/* Majestic Luxury Dish Container - Rounded Rectangular Frame (Non-Circle, No Animation) */}
        <div className="relative z-10 flex h-[280px] w-[280px] items-center justify-center md:h-[380px] md:w-[380px]">
          
          <img
            src="/src/assets/images/hero_dish_luxury_1781613399048.jpg"
            alt="Majestic Chinese Noodle Platter"
            referrerPolicy="no-referrer"
            onError={(e) => {
              // High Quality fine-dining Chinese cuisine fallback plate
              e.currentTarget.src = "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=600";
            }}
            className="h-full w-full rounded-3xl object-cover border-4 border-[#dfac4c] shadow-[0_0_50px_rgba(223,172,76,0.3)] select-none"
          />

          {/* Floating Food Card sliding in */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute bottom-4 right-[-40px] md:right-[-60px] z-30 flex items-center space-x-2 rounded-lg border border-[#dfac4c]/30 bg-black/90 p-3 shadow-2xl backdrop-blur-md"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#dfac4c] to-yellow-500">
              <Flame className="h-4 w-4 text-black font-extrabold" />
            </div>
            <div>
              <p className="font-display text-[10px] font-bold tracking-widest text-[#dfac4c]">SIGNATURE PLATTER</p>
              <p className="text-[11px] font-medium text-white">Wok master's pick</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
