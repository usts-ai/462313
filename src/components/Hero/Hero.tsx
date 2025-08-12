import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!parallaxRef.current) return;
      
      const x = (window.innerWidth - e.pageX) / 100;
      const y = (window.innerHeight - e.pageY) / 100;
      
      parallaxRef.current.style.transform = `translateX(${x}px) translateY(${y}px)`;
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: custom * 0.2 }
    })
  };

  return (
    <div className="relative h-screen flex items-center overflow-hidden bg-gradient-to-b from-blue-900 via-blue-800 to-blue-700">
      {/* Cercles animés en arrière-plan */}
      <motion.div
        className="absolute inset-0 opacity-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ duration: 1.5 }}
      >
        <div className="absolute top-10 left-20 w-96 h-96 rounded-full bg-teal-400 mix-blend-multiply filter blur-xl"></div>
        <div className="absolute top-40 right-20 w-80 h-80 rounded-full bg-blue-500 mix-blend-multiply filter blur-xl"></div>
        <div className="absolute bottom-10 left-1/4 w-72 h-72 rounded-full bg-purple-500 mix-blend-multiply filter blur-xl"></div>
      </motion.div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-4"
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeInUpVariants}
            >
              <span className="block">Connectez-vous avec</span>
              <span className="bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">vos commerçants locaux</span>
            </motion.h1>
            
            <motion.p
              className="text-lg md:text-xl text-blue-100 mb-6 md:mb-8"
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeInUpVariants}
            >
              Découvrez les commerçants près de chez vous, échangez directement et profitez de leurs services en quelques clics.
            </motion.p>
            
            <motion.div
              className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4"
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeInUpVariants}
            >
              <motion.button
                className="bg-white text-blue-800 hover:bg-blue-50 font-medium py-3 px-6 rounded-full shadow-lg flex items-center justify-center transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Découvrir les commerçants</span>
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </motion.button>
              
              <motion.button
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:bg-opacity-10 font-medium py-3 px-6 rounded-full flex items-center justify-center transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Comment ça marche</span>
              </motion.button>
            </motion.div>
            
            <motion.div
              className="mt-8 flex items-center text-blue-100"
              custom={4}
              initial="hidden"
              animate="visible"
              variants={fadeInUpVariants}
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-blue-400 overflow-hidden">
                    <img 
                      src={`https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=100&fit=crop`} 
                      alt="Utilisateur" 
                      className="object-cover w-full h-full"
                    />
                  </div>
                ))}
              </div>
              <span className="ml-3">
                <strong>500+</strong> commerçants déjà inscrits
              </span>
            </motion.div>
          </div>
          
          {/* Image côté droit avec effet parallaxe */}
          <div className="hidden md:block">
            <div ref={parallaxRef} className="relative">
              <motion.img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Commerçants connectés"
                className="rounded-xl shadow-2xl"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              />
              <motion.div
                className="absolute -bottom-6 -right-6 bg-white p-4 rounded-lg shadow-lg max-w-xs"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <div className="flex items-center mb-2">
                  <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="font-medium text-gray-800">Confirmation instantanée</h3>
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  Recevez une confirmation immédiate pour tous vos échanges avec les commerçants
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Wave de séparation */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg className="relative block w-full h-auto" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-white"
          />
        </svg>
      </div>
    </div>
  );
};

export default Hero;
