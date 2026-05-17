import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 p-8 md:px-16 flex justify-between items-center z-50 text-white mix-blend-difference">
      <div className="font-serif text-3xl italic">Steakhouse</div>
      <div className="hidden md:flex gap-8 text-xs uppercase tracking-widest font-medium">
        <a href="#" className="hover:text-gray-300 transition-colors border-b border-white pb-1">Home</a>
        <a href="#" className="hover:text-gray-300 transition-colors text-gray-400">About Us</a>
        <a href="#" className="hover:text-gray-300 transition-colors text-gray-400">Menu</a>
        <a href="#" className="hover:text-gray-300 transition-colors text-gray-400">Events</a>
        <a href="#" className="hover:text-gray-300 transition-colors text-gray-400">Contact</a>
        <a href="#" className="hover:text-gray-300 transition-colors text-gray-400">Reservations</a>
        <a href="#" className="hover:text-gray-300 transition-colors text-gray-400 ml-4">EN ▾</a>
      </div>
    </nav>
  )
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const imageRotate = useTransform(scrollYProgress, [0, 1], [0, 15]);

  return (
    <section ref={ref} className="relative h-screen flex items-center p-12 overflow-hidden">
      <motion.div style={{ y, opacity }} className="z-10 max-w-2xl mt-20 ml-12">
        <h1 className="text-5xl md:text-7xl font-serif font-bold leading-[1.1] mb-12 tracking-wide">
          A Premium<br/>And Authentic<br/>Steakhouse
        </h1>
        <button className="border border-white/30 px-10 py-4 uppercase tracking-[0.2em] text-xs font-medium hover:bg-white hover:text-black transition-colors duration-500">
          Book A Table
        </button>
      </motion.div>

      <motion.div
        style={{ y: imageY, scale, rotate: imageRotate }}
        className="absolute right-[-15%] top-1/2 -translate-y-1/2 w-[900px] h-[900px] pointer-events-none rounded-full overflow-hidden"
      >
         <img src="/images/steak-pan.jpg" alt="Steak in Pan" className="w-full h-full object-cover mix-blend-lighten opacity-80" />
      </motion.div>
    </section>
  )
}

function MenuSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  const y1 = useTransform(scrollYProgress, [0, 1], ["40%", "-40%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["60%", "-60%"]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [10, -10]);

  return (
    <section ref={ref} className="relative min-h-screen py-32 px-12 md:px-24 grid grid-cols-1 md:grid-cols-2 gap-16">
      <motion.div style={{ y: textY }} className="flex flex-col justify-center max-w-lg mx-auto">
         <div className="mb-6 text-center md:text-left">
           <span className="font-serif italic text-2xl text-gray-400">Discover</span>
           <h2 className="text-5xl font-serif font-bold mt-2">Our Menu</h2>
         </div>
         <p className="text-gray-400 text-[15px] leading-relaxed mb-32 text-center md:text-left">
           Few things come close to the joy of steak and chips - cooked simply with tender, loving care. Rest assured that our chefs treat our Irish beef with the respect it deserves. The open kitchens in many of our steakhouses are testimony to that.
         </p>

         <div className="mt-auto text-center md:text-left">
           <h3 className="font-serif italic text-3xl mb-4 text-gray-400">Appetizer</h3>
           <p className="text-gray-300 text-sm max-w-xs mx-auto md:mx-0">
             Start with our fresh baked bread with an egg and basil on top
           </p>
         </div>
      </motion.div>

      <div className="relative flex items-center justify-center min-h-[600px]">
        <motion.div
          style={{ y: y1, rotate: rotate1 }}
          className="absolute top-0 right-10 w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-20"
        >
          <img src="/images/plate-1.jpg" alt="Appetizer" className="w-full h-full object-cover" />
        </motion.div>

        <motion.div
          style={{ y: y2, rotate: rotate2 }}
          className="absolute bottom-0 left-10 w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-10"
        >
          <img src="/images/plate-2.jpg" alt="Main Course" className="w-full h-full object-cover" />
        </motion.div>
      </div>
    </section>
  )
}

function IngredientsSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["20%", "-30%"]);
  const imageY1 = useTransform(scrollYProgress, [0, 1], ["40%", "-40%"]);
  const imageY2 = useTransform(scrollYProgress, [0, 1], ["60%", "-60%"]);
  const imageY3 = useTransform(scrollYProgress, [0, 1], ["10%", "-90%"]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 15]);
  const rotate3 = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col items-center py-32 px-12 overflow-hidden bg-[#111]">
       <motion.div style={{ y: textY }} className="z-20 max-w-3xl mb-24 text-center mt-32">
         <span className="font-serif italic text-2xl text-gray-400">Discover</span>
         <h2 className="text-5xl font-serif font-bold mt-2 mb-8">The Best Ingredients</h2>
         <p className="text-gray-400 text-[15px] leading-relaxed">
           We take an enormous amount of pride in sourcing our ingredients carefully to ensure that the flavors of our food are as delicious and authentic as possible. We're only able to achieve this level of excellence by putting an extra level of care into our menu items that is difficult to find at other restaurants.
         </p>
       </motion.div>

       <div className="relative w-full max-w-5xl h-[600px] flex items-center justify-center">
         <motion.div
           style={{ y: imageY3, rotate: rotate3 }}
           className="absolute top-20 left-20 z-20"
         >
           <img src="/images/herbs.jpg" alt="Herbs" className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-full shadow-xl mix-blend-screen opacity-70" />
         </motion.div>

         <motion.div
           style={{ y: imageY1, rotate: rotate1 }}
           className="z-10"
         >
           <img src="/images/raw-steak.jpg" alt="Raw Steak" className="w-[300px] md:w-[450px] h-auto object-cover rounded-sm shadow-2xl mix-blend-luminosity hover:mix-blend-normal transition-all duration-700" />
         </motion.div>

         <motion.div
           style={{ y: imageY2 }}
           className="absolute bottom-20 right-20 md:right-40 z-20"
         >
           <img src="/images/tomatoes.jpg" alt="Tomatoes" className="w-32 h-32 md:w-48 md:h-48 object-cover rounded-full shadow-xl mix-blend-screen" />
         </motion.div>
       </div>
    </section>
  )
}

function App() {
  return (
    <div className="bg-[#111111] text-white min-h-screen font-sans selection:bg-white selection:text-black">
      <Navbar />
      <Hero />
      <MenuSection />
      <IngredientsSection />
    </div>
  )
}

export default App
