import React, { useEffect, useState } from "react";
import api from "../utils/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaUserTie, 
  FaCalendarAlt, 
  FaArrowRight, 
  FaLeaf,
  FaSeedling,
  FaTractor,
  FaWater,
  FaStar
} from "react-icons/fa";
import { GiFarmer, GiWheat } from "react-icons/gi";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

interface User {
  _id: string;
  name: string;
  email: string;
  expertise?: string;
  experience?: number;
  profileImage?: string;
  rating?: number;
}

interface CurrentUser {
  _id: string;
  name?: string;
  email?: string;
}

const expertIcons = {
  "Crop Specialist": <FaSeedling className="text-emerald-500 text-lg" />,
  "Soil Expert": <FaLeaf className="text-amber-700 text-lg" />,
  "Irrigation": <FaWater className="text-blue-500 text-lg" />,
  "Machinery": <FaTractor className="text-yellow-600 text-lg" />,
  "General": <GiFarmer className="text-orange-500 text-lg" />,
  "Grains": <GiWheat className="text-amber-600 text-lg" />
};

const Experts: React.FC = () => {
  const [experts, setExperts] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [selectedExpertId, setSelectedExpertId] = useState<string | null>(null);
  const [appointmentDate, setAppointmentDate] = useState("");
  const [isBooking, setIsBooking] = useState(false);
  const navigate = useNavigate();

  const email = sessionStorage.getItem("email");

  const getExperts = async () => {
    try {
      setLoading(true);
      const res = await api.get("/users?role=EXPERT");
      const expertsWithRatings = res.data.data.map((expert: User) => ({
        ...expert,
        rating: (Math.random() * 2 + 3).toFixed(1)
      }));
      setExperts(expertsWithRatings);
    } catch (error) {
      toast.error("Failed to load experts. Please try again later.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentUser = async () => {
    if (!email) return;
    
    try {
      const res = await api.get(`/users?email=${email}&role=FARMER`);
      if (res.data.data.length > 0) {
        setCurrentUser(res.data.data[0]);
      }
    } catch (error) {
      console.error("Failed to fetch user data:", error);
    }
  };

  const bookExpert = async (expertId: string) => {
    if (!currentUser || !email) {
      return toast.error("Please login as a farmer to book an expert.");
    }

    if (!appointmentDate) {
      return toast.error("Please select a date for the appointment.");
    }

    try {
      setIsBooking(true);
      await api.post("/appointments", {
        expertId,
        farmerId: currentUser._id,
        whenDate: appointmentDate
      });
      
      toast.success("Appointment booked successfully!");
      navigate('/farmer/appointments');
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || "Failed to book appointment";
      toast.error(errorMsg);
      console.error(error);
    } finally {
      setIsBooking(false);
    }
  };

  useEffect(() => {
    getExperts();
    getCurrentUser();
  }, []);

  const today = new Date().toISOString().split('T')[0];

  return (
//     <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-8 px-4 sm:px-4">
// <div className="mx-auto" style={{ maxWidth: '700px' }}>

//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//           className="text-center mb-12"
//         >
//           <h2 className="text-3xl font-bold text-gray-900 mb-3 bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-green-800">
//             Agricultural Experts
//           </h2>
//           <p className="text-md text-gray-600 max-w-md mx-auto">
//             Book consultations with certified farming experts
//           </p>
//         </motion.div>

//         {loading ? (
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//             {[...Array(4)].map((_, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ delay: index * 0.1 }}
//                 className="w-full"
//               >
//                 <Skeleton height={320} className="rounded-xl" />
//               </motion.div>
//             ))}
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//             <AnimatePresence>
//               {experts.map((expert) => (
//                 <motion.div
//                   key={expert._id}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   whileHover={{ y: -3 }}
//                   transition={{ duration: 0.2 }}
//                   className="relative"
//                 >
//                   <div className="bg-white rounded-xl shadow-sm overflow-hidden h-full flex flex-col border border-green-100 hover:shadow-md transition-all duration-200">
//                     <div className="relative h-32 bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center">
//                       <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
//                       <motion.div
//                         whileHover={{ scale: 1.05 }}
//                         className="relative z-10 mt-4"
//                       >
//                         <div className="w-20 h-20 rounded-full border-3 border-white bg-white shadow-md flex items-center justify-center mx-auto overflow-hidden">
//                           {expert.profileImage ? (
//                             <img 
//                               src={expert.profileImage} 
//                               alt={expert.name}
//                               className="w-full h-full rounded-full object-cover"
//                             />
//                           ) : (
//                             <div className="w-full h-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
//                               <FaUserTie className="text-green-600 text-3xl" />
//                             </div>
//                           )}
//                         </div>
//                       </motion.div>
//                     </div>
                    
//                     <div className="p-4 flex-grow flex flex-col">
//                       <div className="text-center mb-3">
//                         <h3 className="text-lg font-semibold text-gray-900 mb-1">
//                           {expert.name}
//                         </h3>
                        
//                         <div className="flex items-center justify-center gap-1.5 mb-1">
//                           {expertIcons[expert.expertise as keyof typeof expertIcons] || expertIcons.General}
//                           <span className="text-green-600 font-medium text-xs bg-green-50 px-2 py-0.5 rounded-full">
//                             {expert.expertise || "Agricultural Expert"}
//                           </span>
//                         </div>
                        
//                         {expert.rating && (
//                           <div className="flex items-center justify-center mb-2">
//                             <div className="flex">
//                               {[...Array(5)].map((_, i) => (
//                                 <FaStar
//                                   key={i}
//                                   className={`${i < Math.floor(Number(expert.rating)) ? 'text-yellow-400' : 'text-gray-300'} text-xs`}
//                                 />
//                               ))}
//                             </div>
//                             <span className="text-xs text-gray-500 ml-1">
//                               {expert.rating} ({Math.floor(Math.random() * 50) + 10})
//                             </span>
//                           </div>
//                         )}
                        
//                         {expert.experience && (
//                           <p className="text-xs text-gray-500 mb-3">
//                             <span className="font-medium text-green-700">{expert.experience}+ years</span> experience
//                           </p>
//                         )}
//                       </div>

//                       <div className="mt-auto">
//                         <motion.button
//                           whileHover={{ scale: 1.02 }}
//                           whileTap={{ scale: 0.98 }}
//                           onClick={() => setSelectedExpertId(selectedExpertId === expert._id ? null : expert._id)}
//                           className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-lg text-sm font-medium text-white bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-1 focus:ring-offset-1 focus:ring-green-500 mb-3 transition-all duration-200"
//                         >
//                           <FaCalendarAlt className="mr-1.5 text-sm" />
//                           {selectedExpertId === expert._id ? "Hide" : "Book"}
//                         </motion.button>

//                         <AnimatePresence>
//                           {selectedExpertId === expert._id && (
//                             <motion.div
//                               initial={{ opacity: 0, height: 0 }}
//                               animate={{ opacity: 1, height: "auto" }}
//                               exit={{ opacity: 0, height: 0 }}
//                               transition={{ duration: 0.2 }}
//                               className="overflow-hidden"
//                             >
//                               <div className="mb-3">
//                                 <label htmlFor={`date-${expert._id}`} className="block text-xs font-medium text-gray-700 mb-1">
//                                   Appointment Date
//                                 </label>
//                                 <input
//                                   id={`date-${expert._id}`}
//                                   type="date"
//                                   min={today}
//                                   onChange={(e) => setAppointmentDate(e.target.value)}
//                                   className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 hover:border-green-400 transition-colors"
//                                 />
//                               </div>
                              
//                               <motion.button
//                                 whileHover={{ scale: 1.01 }}
//                                 whileTap={{ scale: 0.99 }}
//                                 onClick={() => bookExpert(expert._id)}
//                                 disabled={isBooking || !appointmentDate}
//                                 className={`w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-lg text-sm font-medium text-white ${
//                                   isBooking || !appointmentDate 
//                                     ? 'bg-gray-400 cursor-not-allowed' 
//                                     : 'bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800'
//                                 } focus:outline-none focus:ring-1 focus:ring-offset-1 focus:ring-green-500 transition-all duration-200`}
//                               >
//                                 {isBooking ? (
//                                   <span className="flex items-center">
//                                     <svg className="animate-spin -ml-1 mr-2 h-3 w-3 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                                       <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                                       <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                                     </svg>
//                                     Booking...
//                                   </span>
//                                 ) : (
//                                   <>
//                                     Confirm <FaArrowRight className="ml-1.5 text-xs" />
//                                   </>
//                                 )}
//                               </motion.button>
//                             </motion.div>
//                           )}
//                         </AnimatePresence>
//                       </div>
//                     </div>
//                   </div>
//                 </motion.div>
//               ))}
//             </AnimatePresence>
//           </div>
//         )}

//         {!loading && experts.length === 0 && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             className="text-center py-12 bg-white rounded-xl shadow-sm border border-green-100 max-w-md mx-auto"
//           >
//             <div className="mx-auto h-20 w-20 text-gray-300 mb-3 flex items-center justify-center">
//               <FaUserTie className="w-full h-full opacity-50" />
//             </div>
//             <h3 className="text-md font-medium text-gray-900 mb-1">
//               No experts available
//             </h3>
//             <p className="text-sm text-gray-500 max-w-xs mx-auto mb-4">
//               Check back later for available experts
//             </p>
//             <button 
//               onClick={getExperts}
//               className="px-4 py-1.5 text-sm bg-green-50 text-green-700 rounded-lg border border-green-200 hover:bg-green-100 transition-colors"
//             >
//               Refresh
//             </button>
//           </motion.div>
//         )}
//       </div>
//     </div>


<div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-8 px-4 sm:px-4">
  <div className="mx-auto" style={{ maxWidth: '1200px' }}>
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-center mb-12"
    >
      <h2 className="text-3xl font-bold text-gray-900 mb-3 bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-green-800">
        Agricultural Experts
      </h2>
      <p className="text-md text-gray-600 max-w-md mx-auto">
        Book consultations with certified farming experts
      </p>
    </motion.div>

    {loading ? (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className="w-full"
          >
            <Skeleton height={320} className="rounded-xl" />
          </motion.div>
        ))}
      </div>
    ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {experts.map((expert) => (
            <motion.div
              key={expert._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              <div className="bg-white rounded-xl shadow-sm overflow-hidden h-full flex flex-col border border-green-100 hover:shadow-md transition-all duration-200">
                <div className="relative h-32 bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative z-10 mt-4"
                  >
                    <div className="w-20 h-20 rounded-full border-3 border-white bg-white shadow-md flex items-center justify-center mx-auto overflow-hidden">
                      {expert.profileImage ? (
                        <img
                          src={expert.profileImage}
                          alt={expert.name}
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                          <FaUserTie className="text-green-600 text-3xl" />
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>
                
                <div className="p-4 flex-grow flex flex-col">
                  <div className="text-center mb-3">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {expert.name}
                    </h3>
                    
                    <div className="flex items-center justify-center gap-1.5 mb-1">
                      {expertIcons[expert.expertise as keyof typeof expertIcons] || expertIcons.General}
                      <span className="text-green-600 font-medium text-xs bg-green-50 px-2 py-0.5 rounded-full">
                        {expert.expertise || "Agricultural Expert"}
                      </span>
                    </div>
                    
                    {expert.rating && (
                      <div className="flex items-center justify-center mb-2">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <FaStar
                              key={i}
                              className={`${i < Math.floor(Number(expert.rating)) ? 'text-yellow-400' : 'text-gray-300'} text-xs`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-500 ml-1">
                          {expert.rating} ({Math.floor(Math.random() * 50) + 10})
                        </span>
                      </div>
                    )}
                    
                    {expert.experience && (
                      <p className="text-xs text-gray-500 mb-3">
                        <span className="font-medium text-green-700">{expert.experience}+ years</span> experience
                      </p>
                    )}
                  </div>

                  <div className="mt-auto">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedExpertId(selectedExpertId === expert._id ? null : expert._id)}
                      className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-lg text-sm font-medium text-white bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-1 focus:ring-offset-1 focus:ring-green-500 mb-3 transition-all duration-200"
                    >
                      <FaCalendarAlt className="mr-1.5 text-sm" />
                      {selectedExpertId === expert._id ? "Hide" : "Book"}
                    </motion.button>

                    <AnimatePresence>
                      {selectedExpertId === expert._id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="mb-3">
                            <label htmlFor={`date-${expert._id}`} className="block text-xs font-medium text-gray-700 mb-1">
                              Appointment Date
                            </label>
                            <input
                              id={`date-${expert._id}`}
                              type="date"
                              min={today}
                              onChange={(e) => setAppointmentDate(e.target.value)}
                              className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 hover:border-green-400 transition-colors"
                            />
                          </div>
                          
                          <motion.button
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            onClick={() => bookExpert(expert._id)}
                            disabled={isBooking || !appointmentDate}
                            className={`w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-lg text-sm font-medium text-white ${
                              isBooking || !appointmentDate 
                                ? 'bg-gray-400 cursor-not-allowed' 
                                : 'bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800'
                            } focus:outline-none focus:ring-1 focus:ring-offset-1 focus:ring-green-500 transition-all duration-200`}
                          >
                            {isBooking ? (
                              <span className="flex items-center">
                                <svg className="animate-spin -ml-1 mr-2 h-3 w-3 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Booking...
                              </span>
                            ) : (
                              <>
                                Confirm <FaArrowRight className="ml-1.5 text-xs" />
                              </>
                            )}
                          </motion.button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    )}

    {!loading && experts.length === 0 && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-12 bg-white rounded-xl shadow-sm border border-green-100 max-w-md mx-auto"
      >
        <div className="mx-auto h-20 w-20 text-gray-300 mb-3 flex items-center justify-center">
          <FaUserTie className="w-full h-full opacity-50" />
        </div>
        <h3 className="text-md font-medium text-gray-900 mb-1">
          No experts available
        </h3>
        <p className="text-sm text-gray-500 max-w-xs mx-auto mb-4">
          Check back later for available experts
        </p>
        <button 
          onClick={getExperts}
          className="px-4 py-1.5 text-sm bg-green-50 text-green-700 rounded-lg border border-green-200 hover:bg-green-100 transition-colors"
        >
          Refresh
        </button>
      </motion.div>
    )}
  </div>
</div>

  );
};

export default Experts;