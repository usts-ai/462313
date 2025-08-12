import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Merchants: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Tous');
  
  const categories = ['Tous', 'Restauration', 'Mode', 'Services', 'Beauté', 'Artisanat'];
  
  const merchants = [
    {
      id: 1,
      name: 'Café des Artistes',
      category: 'Restauration',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/1855214/pexels-photo-1855214.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Café artisanal proposant des produits bio et locaux dans une ambiance chaleureuse.',
      tags: ['Bio', 'Local', 'Café']
    },
    {
      id: 2,
      name: 'L\'Atelier Couture',
      category: 'Mode',
      rating: 4.6,
      image: 'https://images.pexels.com/photos/4620769/pexels-photo-4620769.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Boutique de vêtements sur mesure et accessoires de mode fabriqués localement.',
      tags: ['Artisanal', 'Sur-mesure', 'Éthique']
    },
    {
      id: 3,
      name: 'Beauté Naturelle',
      category: 'Beauté',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/3997989/pexels-photo-3997989.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Institut de beauté proposant des soins et produits cosmétiques naturels et biologiques.',
      tags: ['Bio', 'Naturel', 'Soins']
    },
    {
      id: 4,
      name: 'Tech Solutions',
      category: 'Services',
      rating: 4.7,
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Entreprise locale proposant des services de réparation et maintenance informatique.',
      tags: ['Tech', 'Support', 'Réparation']
    },
    {
      id: 5,
      name: 'Boulangerie Tradition',
      category: 'Restauration',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/1070946/pexels-photo-1070946.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Boulangerie artisanale proposant des pains et pâtisseries traditionnels.',
      tags: ['Pain', 'Artisanal', 'Tradition']
    },
    {
      id: 6,
      name: 'L\'Atelier du Bois',
      category: 'Artisanat',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/5974337/pexels-photo-5974337.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Artisan ébéniste créant des meubles et objets décoratifs sur mesure.',
      tags: ['Bois', 'Artisanat', 'Sur-mesure']
    },
  ];

  const filteredMerchants = activeCategory === 'Tous' 
    ? merchants 
    : merchants.filter(merchant => merchant.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.4 }
    }
  };

  return (
    <section id="commerçants" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Découvrez nos commerçants partenaires
          </h2>
          <p className="text-lg text-gray-600">
            Explorez notre sélection de commerçants locaux de qualité prêts à vous offrir leurs meilleurs services.
          </p>
        </motion.div>

        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredMerchants.map((merchant) => (
            <motion.div
              key={merchant.id}
              variants={itemVariants}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="relative">
                <img 
                  src={merchant.image} 
                  alt={merchant.name} 
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded-lg text-sm font-medium text-gray-800 flex items-center shadow-md">
                  <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  {merchant.rating}
                </div>
                <div className="absolute top-4 left-4 bg-blue-600 text-white px-2 py-1 rounded-lg text-sm font-medium shadow-md">
                  {merchant.category}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{merchant.name}</h3>
                <p className="text-gray-600 mb-4">{merchant.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {merchant.tags.map((tag, index) => (
                    <span key={index} className="bg-blue-50 text-blue-600 text-xs px-2 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between items-center">
                  <button className="text-blue-600 font-medium hover:underline flex items-center text-sm">
                    Voir le profil
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1.5 rounded-lg flex items-center font-medium transition-colors">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                    Contact
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <button className="bg-white border border-blue-600 text-blue-600 hover:bg-blue-50 font-medium px-6 py-3 rounded-lg inline-flex items-center transition-colors">
            <span>Voir plus de commerçants</span>
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Merchants;
