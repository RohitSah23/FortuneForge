'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sword, Coins } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative flex items-center justify-center bg-gradient-to-br from-[#1a0b2e] via-[#4c1d95] to-[#2e1065] text-white overflow-hidden lg:min-h-screen">
      {/* Decorative grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_35%,rgba(147,51,234,0.1)_35%,rgba(147,51,234,0.1)_65%,transparent_65%),linear-gradient(-45deg,transparent_35%,rgba(168,85,247,0.1)_35%,rgba(168,85,247,0.1)_65%,transparent_65%)] bg-[length:20px_20px] opacity-30 z-0" />

      {/* Floating Orbs */}
      {[
        { top: 'top-[5%]', left: 'left-[5%]', delay: 0 },
        { top: 'top-[15%]', right: 'right-[5%]', delay: 1 },
        { bottom: 'bottom-[20%]', left: 'left-1/4', delay: 2 },
      ].map((pos, idx) => (
        <motion.div
          key={idx}
          className={`absolute w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-white/5 backdrop-blur-md border border-white/15 shadow-lg ${pos.top || ''} ${pos.bottom || ''} ${pos.left || ''} ${pos.right || ''}`}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: pos.delay, ease: 'easeInOut' }}
        />
      ))}

      {/* Floating Swords */}
      {[
        { className: 'sm:top-[16%] top-[26%] left-[6%] lg:left-32', delay: 0, y: -30, x: 15, rotate: 8 },
        { className: 'sm:top-[20%] top-[36%] right-[4%] lg:right-28', delay: 2, y: -25, x: -12, rotate: -6 },
        { className: 'bottom-[22%] left-[8%] lg:left-24', delay: 4, y: -20, x: 10, rotate: 6 },
        { className: 'bottom-[18%] right-[6%] lg:right-32', delay: 1, y: -35, x: -8, rotate: -4 },
      ].map((icon, idx) => (
        <motion.div
          key={idx}
          animate={{
            y: [0, icon.y, 0],
            x: [0, icon.x, 0],
            rotate: [0, icon.rotate, 0],
          }}
          transition={{ duration: 6 + idx, repeat: Infinity, ease: 'easeInOut', delay: icon.delay }}
          className={`absolute ${icon.className} pointer-events-none z-[1]`}
        >
          <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-purple-900/50 backdrop-blur-xl border border-purple-400/30 rounded-2xl flex items-center justify-center shadow-2xl">
            <Sword className="h-6 w-6 sm:h-8 sm:w-8 text-purple-300" />
          </div>
        </motion.div>
      ))}

      {/* Floating Coins */}
      {[
        { className: 'top-[30%] right-8 lg:right-16', delay: 3, rotate: 12 },
        { className: 'bottom-[40%] left-8 lg:left-20', delay: 1.5, rotate: -10 },
      ].map((icon, idx) => (
        <motion.div
          key={idx}
          animate={{ y: [0, -15, 0], rotate: [0, icon.rotate, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: icon.delay }}
          className={`absolute ${icon.className} pointer-events-none z-[1]`}
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-800/60 border border-purple-400/20 rounded-xl flex items-center justify-center shadow-lg backdrop-blur-md">
            <Coins className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-400" />
          </div>
        </motion.div>
      ))}

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-24 lg:py-36 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="space-y-6 sm:space-y-8 mb-12"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight">
            <span className="block">Play. Earn. Forge</span>
            <span className="block bg-gradient-to-r from-purple-300 to-purple-500 bg-clip-text text-transparent mt-2">
              Your Destiny
            </span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-purple-100 max-w-3xl mx-auto leading-relaxed"
          >
            Step into the world's of <span className="font-semibold text-purple-300">FortuneForge</span> — 
            where skill, strategy, and a touch of luck help you earn real rewards and forge legendary NFT's.
          </motion.p>
        </motion.div>

        {/* Animated Logo */}
        <motion.div
          initial={{ scale: 0.8, rotate: -5, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
          className="relative mx-auto w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 flex items-center justify-center rounded-full"
        >
          {/* Ping Rings */}
          <div className="absolute inset-0 flex items-center justify-center z-0">
            <span className="absolute animate-ping-slow w-full h-full rounded-full bg-purple-400/10 border border-purple-400/20" />
            <span className="absolute animate-ping-slower w-4/5 h-4/5 rounded-full bg-purple-300/10 border border-purple-300/20" />
            <span className="absolute animate-ping-slowest w-3/5 h-3/5 rounded-full bg-purple-200/10 border border-purple-200/20" />
          </div>

          {/* Logo */}
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-72 md:h-72 rounded-full p-3 shadow-2xl bg-white/10 backdrop-blur-3xl border-2 border-white/20 animate-wave z-10">
            <Image
             src="/Logo.png"
              alt="FortuneForge Logo"
              fill
              className="object-contain rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
