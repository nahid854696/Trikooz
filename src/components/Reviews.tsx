import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const reviews = [
  {
    id: 1,
    name: "James Anderson",
    role: "Architect",
    text: "The quality of the Oxford shirts is unmatched. The fit is perfect and the fabric feels incredibly premium. Good Luck Shoes has become my go-to for workwear.",
    rating: 5
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Creative Director",
    text: "Minimalism done right. The attention to detail in the stitching and the clean silhouettes are exactly what I look for in high-end fashion.",
    rating: 5
  },
  {
    id: 3,
    name: "Robert Taylor",
    role: "Photographer",
    text: "Exceptional service and even better products. The tailored trousers are both comfortable and stylish. Highly recommended for the modern man.",
    rating: 4
  }
];

const Reviews: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50 dark:bg-zinc-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-gray-400 mb-2">Testimonials</h2>
          <h3 className="text-4xl font-extrabold dark:text-white">WHAT OUR CLIENTS SAY</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-zinc-900 p-10 relative shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-gray-100 dark:text-zinc-800" />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-200'}`} />
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-400 italic mb-8 leading-relaxed">
                "{review.text}"
              </p>
              <div>
                <h4 className="font-bold dark:text-white">{review.name}</h4>
                <p className="text-xs text-gray-400 uppercase tracking-widest">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
