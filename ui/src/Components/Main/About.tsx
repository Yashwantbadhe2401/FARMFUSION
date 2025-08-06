
import { motion } from "framer-motion";
import {
    FaLeaf,
    FaTractor,
    FaSeedling,
    FaWater
} from "react-icons/fa";

const About = () => {
    const features = [
        {
            icon: <FaLeaf className="text-3xl text-green-600" />,
            title: "Organic Farming",
            description: "100% natural and chemical-free agricultural practices"
        },
        {
            icon: <FaTractor className="text-3xl text-green-600" />,
            title: "Modern Equipment",
            description: "State-of-the-art farming technology"
        },
        {
            icon: <FaSeedling className="text-3xl text-green-600" />,
            title: "Quality Seeds",
            description: "Premium certified seeds for better yield"
        },
        {
            icon: <FaWater className="text-3xl text-green-600" />,
            title: "Eco Irrigation",
            description: "Water conservation systems"
        }
    ];

    return (
        <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        About Our Farm
                    </h2>
                    <div className="w-20 h-1 bg-green-500 mx-auto"></div>
                </motion.div>

                <div className="flex flex-col lg:flex-row gap-8 items-center">
                    {/* Images Section */}
                    <div className="w-full lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <img
                                src="https://www.deere.com/assets/images/common/industries/agriculture/agriculture-carousel-6m-r4x002531-1366x768.jpg"
                                alt="Farm landscape"
                                className="w-full h-auto rounded-xl shadow-lg object-cover"
                                loading="lazy"
                            />

                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3, duration: 0.6 }}
                                className="hidden lg:block absolute -right-12 -bottom-12 w-56 h-56 rounded-full overflow-hidden border-4 border-white shadow-lg"
                            >
                                <img
                                    src="https://lnctu.ac.in/wp-content/uploads/2021/05/agriculture-student.jpg"
                                    alt="Farmer"
                                    className="w-full h-full object-cover"
                                />
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* Content Section */}
                    <div className="w-full lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="space-y-6"
                        >
                            <h3 className="text-2xl md:text-3xl font-bold text-gray-800">
                                Sustainable Agriculture & Organic Farming
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Farming is the practice of cultivating soil, growing crops, and
                                raising animals for food, fiber, and other products. It is
                                essential for providing the global population with sustenance and
                                raw materials. Modern farming combines traditional methods with
                                advanced technology, such as irrigation, machinery, and crop
                                management techniques.
                            </p>
                            {/* Features Grid */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ staggerChildren: 0.1 }}
                                className="grid grid-cols-2 gap-4 mt-6"
                            >
                                {features.map((feature, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5 }}
                                        className="flex items-start gap-3 p-3 bg-green-50 rounded-lg"
                                    >
                                        <div className="mt-1">
                                            {feature.icon}
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-800">{feature.title}</h4>
                                            <p className="text-sm text-gray-600">{feature.description}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;