// import React, { useEffect, useState } from 'react';
// import api from '../utils/api';
// import { useNavigate } from 'react-router-dom';
// import { motion, AnimatePresence } from 'framer-motion';
// import { FaStar, FaShoppingCart, FaEye, FaLeaf, FaSeedling } from 'react-icons/fa';
// import Skeleton from 'react-loading-skeleton';
// import 'react-loading-skeleton/dist/skeleton.css';

// interface Product {
//   _id: string;
//   name: string;
//   price: number;
//   description: string;
//   image: string;
//   category?: string;
//   rating?: number;
//   stock?: number;
// }

// const categoryIcons = {
//   'Seeds': <FaSeedling className="text-green-500 text-sm" />,
//   'Fertilizers': <FaLeaf className="text-brown-500 text-sm" />,
//   'Tools': <FaShoppingCart className="text-blue-400 text-sm" />,
//   'Organic': <FaLeaf className="text-green-600 text-sm" />,
//   'Default': <FaShoppingCart className="text-gray-400 text-sm" />
// };

// const ViewProducts: React.FC = () => {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   const getProducts = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get('/products');
//       const productsWithDetails = res.data.data.map((product: Product) => ({
//         ...product,
//         rating: (Math.random() * 2 + 3).toFixed(1),
//         stock: Math.floor(Math.random() * 100) + 10,
//         category: ['Seeds', 'Fertilizers', 'Tools', 'Organic'][Math.floor(Math.random() * 4)]
//       }));
//       setProducts(productsWithDetails);
//       console.log(res.data.data);
//     } catch (error) {
//       console.error('Error fetching products:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getProducts();
//   }, []);

//   const renderStars = (rating: number) => {
//     return (
//       <div className="flex items-center">
//         {[...Array(5)].map((_, i) => (
//           <FaStar
//             key={i}
//             className={`w-3 h-3 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
//           />
//         ))}
//       </div>
//     );
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-white to-green-50 px-4 sm:px-6 py-8">
//       {/* Header */}
//       <motion.div
//         initial={{ opacity: 0, y: -10 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.3 }}
//         className="text-center mb-6"
//       >
//         <h2 className="text-2xl font-bold text-green-700 mb-2">Our Products</h2>
//         <p className="text-sm text-gray-500 max-w-md mx-auto">
//           Quality agricultural solutions for your farm
//         </p>
//       </motion.div>

//       {/* Products Grid */}
//       {loading ? (
//         <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 max-w-6xl mx-auto">
//           {[...Array(10)].map((_, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: index * 0.05 }}
//             >
//               <Skeleton height={200} className="rounded-lg" />
//             </motion.div>
//           ))}
//         </div>
//       ) : (
//         <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 max-w-6xl mx-auto">
//           <AnimatePresence>
//             {products.map((product) => (
//               <motion.div
//                 key={product._id}
//                 initial={{ opacity: 0, scale: 0.95 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 whileHover={{ scale: 1.03 }}
//                 transition={{ duration: 0.2 }}
//                 className="relative"
//               >
//                 <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 h-full flex flex-col border border-gray-100">
//                   {/* Image */}
//                   <div className="relative w-full aspect-square overflow-hidden">
//   <img
//     src={product.image}
//     onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
//       const target = e.target as HTMLImageElement;
//       target.src = '/prod.jpg';
//       target.onerror = null; // Prevent infinite loop if fallback also fails
//     }}
//     alt={product.name}
//     className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
//     loading="lazy"
//   />
//   {product.category && (
//     <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm rounded-full p-1 shadow-xs">
//       {categoryIcons[product.category as keyof typeof categoryIcons] || categoryIcons.Default}
//     </div>
//   )}
// </div>

//                   {/* Content */}
//                   <div className="p-4 flex-grow flex flex-col">
//                     <div className="mb-2">
//                       <h3 className="text-sm font-semibold text-gray-800 line-clamp-1">{product.name}</h3>
//                       {product.rating && renderStars(Number(product.rating))}
//                     </div>
                    
//                     <div className="mt-auto">
//                       <div className="flex justify-between items-center mb-2">
//                         <span className="text-base font-bold text-green-600">₹{product.price}</span>
//                         {product.stock && product.stock < 20 && (
//                           <span className="text-xs text-red-500">Low stock</span>
//                         )}
//                       </div>

//                       {/* Buttons */}
//                       <div className="flex gap-2">
//                         <motion.button
//                           whileTap={{ scale: 0.95 }}
//                           onClick={() => navigate(`/product/${product._id}`)}
//                           className="flex-1 bg-green-600 text-white py-1 rounded text-xs font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-1"
//                         >
//                           <FaShoppingCart className="text-xs" />
//                           <span>Cart</span>
//                         </motion.button>
                        
//                         <motion.button
//                           whileTap={{ scale: 0.95 }}
//                           onClick={() => navigate(`/product/${product._id}`)}
//                           className="flex-1 bg-white border border-gray-300 text-gray-700 py-1 rounded text-xs font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-1"
//                         >
//                           <FaEye className="text-xs" />
//                           <span>View</span>
//                         </motion.button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </AnimatePresence>
//         </div>
//       )}

//       {!loading && products.length === 0 && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="text-center py-8 bg-white rounded-lg shadow-sm max-w-md mx-auto mt-8"
//         >
//           <div className="mx-auto h-12 w-12 text-gray-300 mb-2">
//             <FaShoppingCart className="w-full h-full" />
//           </div>
//           <h3 className="text-sm font-medium text-gray-700 mb-1">
//             No products found
//           </h3>
//           <p className="text-xs text-gray-500">
//             We're preparing our inventory. Check back soon!
//           </p>
//         </motion.div>
//       )}
//     </div>
//   );
// };

// export default ViewProducts;


import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaShoppingCart, FaEye, FaLeaf, FaSeedling } from 'react-icons/fa';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category?: string;
  rating?: number;
  stock?: number;
}

const categoryIcons = {
  'Seeds': <FaSeedling className="text-green-500 text-sm" />,
  'Fertilizers': <FaLeaf className="text-brown-500 text-sm" />,
  'Tools': <FaShoppingCart className="text-blue-400 text-sm" />,
  'Organic': <FaLeaf className="text-green-600 text-sm" />,
  'Default': <FaShoppingCart className="text-gray-400 text-sm" />
};

const ViewProducts: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // const getProducts = async () => {
  //   try {
  //     setLoading(true);
  //     const res = await api.get('/products');
  //     const productsWithDetails = res.data.data.map((product: Product) => ({
  //       ...product,
  //       rating: (Math.random() * 2 + 3).toFixed(1),
  //       stock: Math.floor(Math.random() * 100) + 10,
  //       category: ['Seeds', 'Fertilizers', 'Tools', 'Organic'][Math.floor(Math.random() * 4)]
  //     }));
  //     setProducts(productsWithDetails);
  //     console.log(res.data.data);
  //   } catch (error) {
  //     console.error('Error fetching products:', error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

 
  const getProducts = async () => {
  try {
    setLoading(true);
    const res = await api.get('/products?limit=50&page=1'); // Increase limit here
    const productsWithDetails = res.data.data.map((product: Product) => ({
      ...product,
      rating: (Math.random() * 2 + 3).toFixed(1),
      stock: Math.floor(Math.random() * 100) + 10,
      category: ['Seeds', 'Fertilizers', 'Tools', 'Organic'][Math.floor(Math.random() * 4)]
    }));
    setProducts(productsWithDetails);
    console.log(res.data.data);
  } catch (error) {
    console.error('Error fetching products:', error);
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    getProducts();
  }, []);

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center">
        {[...Array(10)].map((_, i) => (
          <FaStar
            key={i}
            className={`w-3 h-3 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-green-50 px-4 sm:px-6 py-8 flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-center mb-6"
      >
        <h2 className="text-2xl font-bold text-green-700 mb-2">Our Products</h2>
        <p className="text-sm text-gray-500 max-w-md mx-auto">
          Quality agricultural solutions for your farm
        </p>
      </motion.div>

      {/* Products Grid */}
      <div className="flex-grow">
        {loading ? (
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 max-w-6xl mx-auto">
            {[...Array(10)].map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <Skeleton height={200} className="rounded-lg" />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 max-w-6xl mx-auto">
            <AnimatePresence>
              {products.map((product) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.2 }}
                  className="relative"
                >
                  <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 h-full flex flex-col border border-gray-100">
                    {/* Image */}
                    <div className="relative w-full aspect-square overflow-hidden">
                      <img
                        src={product.image}
                        onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                          const target = e.target as HTMLImageElement;
                          target.src = '/prod.jpg';
                          target.onerror = null; // Prevent infinite loop if fallback also fails
                        }}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        loading="lazy"
                      />
                      {product.category && (
                        <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm rounded-full p-1 shadow-xs">
                          {categoryIcons[product.category as keyof typeof categoryIcons] || categoryIcons.Default}
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-4 flex-grow flex flex-col">
                      <div className="mb-2">
                        <h3 className="text-sm font-semibold text-gray-800 line-clamp-1">{product.name}</h3>
                        {product.rating && renderStars(Number(product.rating))}
                      </div>
                      
                      <div className="mt-auto">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-base font-bold text-green-600">₹{product.price}</span>
                          {product.stock && product.stock < 20 && (
                            <span className="text-xs text-red-500">Low stock</span>
                          )}
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-2">
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate(`/product/${product._id}`)}
                            className="flex-1 bg-green-600 text-white py-1 rounded text-xs font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-1"
                          >
                            <FaShoppingCart className="text-xs" />
                            <span>Cart</span>
                          </motion.button>
                          
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate(`/product/${product._id}`)}
                            className="flex-1 bg-white border border-gray-300 text-gray-700 py-1 rounded text-xs font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-1"
                          >
                            <FaEye className="text-xs" />
                            <span>View</span>
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {!loading && products.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-8 bg-white rounded-lg shadow-sm max-w-md mx-auto mt-8"
          >
            <div className="mx-auto h-12 w-12 text-gray-300 mb-2">
              <FaShoppingCart className="w-full h-full" />
            </div>
            <h3 className="text-sm font-medium text-gray-700 mb-1">
              No products found
            </h3>
            <p className="text-xs text-gray-500">
              We're preparing our inventory. Check back soon!
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ViewProducts;


