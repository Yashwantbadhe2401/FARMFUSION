// import React from "react";
// import { 
//     FaFacebookF, 
//     FaInstagram, 
//     FaTwitter, 
//     FaWhatsapp,
//     FaEnvelope, 
//     FaPhoneAlt,
//     FaMapMarkerAlt
// } from "react-icons/fa";
// import { 
//     Container, 
//     Row, 
//     Col 
// } from "react-bootstrap";
// import { 
//     motion,
//     AnimatePresence
// } from "framer-motion";
// import { 
//     Typography,
//     Link,
//     Divider,
//     IconButton,
//     Tooltip,
//     Box
// } from "@mui/material";
// import { Link as RouterLink } from "react-router-dom";

// const Footer = () => {
//     const quickLinks = [
//         { name: "Home", path: "/" },
//         { name: "About", path: "/about" },
//         { name: "Products", path: "/products" },
//         { name: "Services", path: "/services" },
//         { name: "Blog", path: "/blog" },
//         { name: "Contact", path: "/contact" }
//     ];

//     const socialLinks = [
//         { icon: <FaFacebookF />, name: "Facebook", url: "#" },
//         { icon: <FaInstagram />, name: "Instagram", url: "#" },
//         { icon: <FaTwitter />, name: "Twitter", url: "#" },
//         { icon: <FaWhatsapp />, name: "WhatsApp", url: "#" }
//     ];

//     const contactInfo = [
//         { icon: <FaEnvelope />, text: "info@farmfusion.com" },
//         { icon: <FaPhoneAlt />, text: "+1 (555) 123-4567" },
//         { icon: <FaMapMarkerAlt />, text: "123 Farm St, Countryside" }
//     ];

//     const fadeUp = {
//         hidden: { opacity: 0, y: 20 },
//         visible: {
//             opacity: 1,
//             y: 0,
//             transition: {
//                 duration: 0.6,
//                 ease: "easeOut"
//             }
//         }
//     };

//     const staggerContainer = {
//         visible: {
//             transition: {
//                 staggerChildren: 0.1,
//                 delayChildren: 0.2
//             }
//         }
//     };

//     return (
//         <Box 
//             component="footer"
//             sx={{
//                 backgroundColor: "#1a3a1f",
//                 color: "#f8f9fa",
//                 padding: { xs: "2rem 0", md: "3rem 0" },
//                 position: "relative",
//                 overflow: "hidden",
//                 "&::before": {
//                     content: '""',
//                     position: "absolute",
//                     top: 0,
//                     left: 0,
//                     right: 0,
//                     height: "4px",
//                     background: "linear-gradient(90deg, #4caf50, #8bc34a, #cddc39)",
//                     zIndex: 1
//                 }
//             }}
//         >
//             <Container>
//                 <motion.div
//                     initial="hidden"
//                     whileInView="visible"
//                     variants={staggerContainer}
//                     viewport={{ once: true, margin: "-100px" }}
//                 >
//                     <Row className="g-4">
//                         {/* Brand Column */}
//                         <Col md={4}>
//                             <motion.div variants={fadeUp}>
//                                 <Typography 
//                                     variant="h5" 
//                                     component="div"
//                                     sx={{
//                                         fontWeight: 700,
//                                         color: "#8bc34a",
//                                         mb: 2,
//                                         display: "flex",
//                                         alignItems: "center"
//                                     }}
//                                 >
//                                     <Box 
//                                         component="span"
//                                         sx={{
//                                             display: "inline-block",
//                                             width: "12px",
//                                             height: "12px",
//                                             bgcolor: "#8bc34a",
//                                             borderRadius: "50%",
//                                             mr: 1
//                                         }}
//                                     />
//                                     FarmFusion
//                                 </Typography>
//                                 <Typography variant="body2" sx={{ mb: 2, opacity: 0.8 }}>
//                                     Cultivating innovation in agriculture through technology and sustainable practices.
//                                 </Typography>
                                
//                                 <motion.div 
//                                     whileHover={{ scale: 1.05 }}
//                                     whileTap={{ scale: 0.95 }}
//                                 >
//                                     <Link 
//                                         href="#" 
//                                         sx={{
//                                             display: "inline-flex",
//                                             alignItems: "center",
//                                             color: "#8bc34a",
//                                             textDecoration: "none",
//                                             fontWeight: 500,
//                                             "&:hover": {
//                                                 textDecoration: "underline"
//                                             }
//                                         }}
//                                     >
//                                         Learn More About Us
//                                         <Box 
//                                             component="span"
//                                             sx={{
//                                                 display: "inline-block",
//                                                 ml: 1,
//                                                 transition: "transform 0.3s"
//                                             }}
//                                         >
//                                             →
//                                         </Box>
//                                     </Link>
//                                 </motion.div>
//                             </motion.div>
//                         </Col>

//                         {/* Quick Links Column */}
//                         <Col md={2}>
//                             <motion.div variants={fadeUp}>
//                                 <Typography 
//                                     variant="h6" 
//                                     component="h3"
//                                     sx={{
//                                         fontSize: "1.1rem",
//                                         fontWeight: 600,
//                                         color: "#8bc34a",
//                                         mb: 2,
//                                         position: "relative",
//                                         "&::after": {
//                                             content: '""',
//                                             position: "absolute",
//                                             bottom: -8,
//                                             left: 0,
//                                             width: "40px",
//                                             height: "2px",
//                                             bgcolor: "#8bc34a"
//                                         }
//                                     }}
//                                 >
//                                     Quick Links
//                                 </Typography>
//                                 <Box 
//                                     component="ul"
//                                     sx={{
//                                         listStyle: "none",
//                                         padding: 0,
//                                         margin: 0
//                                     }}
//                                 >
//                                     {quickLinks.map((link, index) => (
//                                         <motion.li
//                                             key={index}
//                                             whileHover={{ x: 5 }}
//                                             transition={{ type: "spring", stiffness: 300 }}
//                                         >
//                                             <Link
//                                                 component={RouterLink}
//                                                 to={link.path}
//                                                 sx={{
//                                                     display: "block",
//                                                     py: 1,
//                                                     color: "inherit",
//                                                     opacity: 0.8,
//                                                     textDecoration: "none",
//                                                     transition: "all 0.3s",
//                                                     "&:hover": {
//                                                         color: "#8bc34a",
//                                                         opacity: 1
//                                                     }
//                                                 }}
//                                             >
//                                                 {link.name}
//                                             </Link>
//                                         </motion.li>
//                                     ))}
//                                 </Box>
//                             </motion.div>
//                         </Col>

//                         {/* Contact Column */}
//                         <Col md={3}>
//                             <motion.div variants={fadeUp}>
//                                 <Typography 
//                                     variant="h6" 
//                                     component="h3"
//                                     sx={{
//                                         fontSize: "1.1rem",
//                                         fontWeight: 600,
//                                         color: "#8bc34a",
//                                         mb: 2,
//                                         position: "relative",
//                                         "&::after": {
//                                             content: '""',
//                                             position: "absolute",
//                                             bottom: -8,
//                                             left: 0,
//                                             width: "40px",
//                                             height: "2px",
//                                             bgcolor: "#8bc34a"
//                                         }
//                                     }}
//                                 >
//                                     Contact Us
//                                 </Typography>
//                                 <Box sx={{ '& > div': { mb: 1.5 } }}>
//                                     {contactInfo.map((item, index) => (
//                                         <motion.div
//                                             key={index}
//                                             whileHover={{ x: 5 }}
//                                             transition={{ type: "spring", stiffness: 300 }}
//                                         >
//                                             <Box sx={{ display: "flex", alignItems: "center" }}>
//                                                 <Box 
//                                                     sx={{
//                                                         color: "#8bc34a",
//                                                         mr: 2,
//                                                         fontSize: "1rem"
//                                                     }}
//                                                 >
//                                                     {item.icon}
//                                                 </Box>
//                                                 <Typography 
//                                                     variant="body2" 
//                                                     sx={{ 
//                                                         opacity: 0.8,
//                                                         transition: "opacity 0.3s",
//                                                         "&:hover": {
//                                                             opacity: 1
//                                                         }
//                                                     }}
//                                                 >
//                                                     {item.text}
//                                                 </Typography>
//                                             </Box>
//                                         </motion.div>
//                                     ))}
//                                 </Box>
//                             </motion.div>
//                         </Col>

//                         {/* Social Column */}
//                         <Col md={3}>
//                             <motion.div variants={fadeUp}>
//                                 <Typography 
//                                     variant="h6" 
//                                     component="h3"
//                                     sx={{
//                                         fontSize: "1.1rem",
//                                         fontWeight: 600,
//                                         color: "#8bc34a",
//                                         mb: 2,
//                                         position: "relative",
//                                         "&::after": {
//                                             content: '""',
//                                             position: "absolute",
//                                             bottom: -8,
//                                             left: 0,
//                                             width: "40px",
//                                             height: "2px",
//                                             bgcolor: "#8bc34a"
//                                         }
//                                     }}
//                                 >
//                                     Connect With Us
//                                 </Typography>
//                                 <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
//                                     {socialLinks.map((social, index) => (
//                                         <motion.div
//                                             key={index}
//                                             whileHover={{ y: -5 }}
//                                             whileTap={{ scale: 0.9 }}
//                                             transition={{ type: "spring", stiffness: 400 }}
//                                         >
//                                             <Tooltip title={social.name} arrow>
//                                                 <IconButton
//                                                     href={social.url}
//                                                     aria-label={social.name}
//                                                     sx={{
//                                                         color: "#f8f9fa",
//                                                         bgcolor: "rgba(139, 195, 74, 0.1)",
//                                                         "&:hover": {
//                                                             bgcolor: "rgba(139, 195, 74, 0.2)"
//                                                         }
//                                                     }}
//                                                 >
//                                                     {social.icon}
//                                                 </IconButton>
//                                             </Tooltip>
//                                         </motion.div>
//                                     ))}
//                                 </Box>
                                
//                                 <motion.div
//                                     initial={{ opacity: 0 }}
//                                     animate={{ opacity: 1 }}
//                                     transition={{ delay: 0.4 }}
//                                 >
//                                     <Typography 
//                                         variant="body2" 
//                                         sx={{ 
//                                             mb: 2,
//                                             opacity: 0.8,
//                                             fontStyle: "italic"
//                                         }}
//                                     >
//                                         Subscribe to our newsletter for the latest updates
//                                     </Typography>
//                                     <Box 
//                                         component="form"
//                                         sx={{
//                                             display: "flex",
//                                             gap: 1
//                                         }}
//                                     >
//                                         <input
//                                             type="email"
//                                             placeholder="Your email"
//                                             style={{
//                                                 flex: 1,
//                                                 padding: "8px 12px",
//                                                 borderRadius: "4px",
//                                                 border: "1px solid rgba(139, 195, 74, 0.3)",
//                                                 backgroundColor: "rgba(0,0,0,0.1)",
//                                                 color: "#f8f9fa",
//                                                 outline: "none",
//                                                 transition: "all 0.3s",
//                                                 "&:focus": {
//                                                     borderColor: "#8bc34a",
//                                                     boxShadow: "0 0 0 2px rgba(139, 195, 74, 0.2)"
//                                                 }
//                                             }}
//                                         />
//                                         <motion.button
//                                             type="submit"
//                                             whileHover={{ scale: 1.05 }}
//                                             whileTap={{ scale: 0.95 }}
//                                             style={{
//                                                 padding: "8px 16px",
//                                                 backgroundColor: "#8bc34a",
//                                                 color: "#1a3a1f",
//                                                 border: "none",
//                                                 borderRadius: "4px",
//                                                 fontWeight: 600,
//                                                 cursor: "pointer",
//                                                 transition: "all 0.3s"
//                                             }}
//                                         >
//                                             Subscribe
//                                         </motion.button>
//                                     </Box>
//                                 </motion.div>
//                             </motion.div>
//                         </Col>
//                     </Row>
//                 </motion.div>

//                 <Divider 
//                     sx={{ 
//                         my: 3,
//                         bgcolor: "rgba(139, 195, 74, 0.2)"
//                     }} 
//                 />

//                 <AnimatePresence>
//                     <motion.div
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: 0.5 }}
//                     >
//                         <Row>
//                             <Col xs={12}>
//                                 <Box
//                                     sx={{
//                                         display: "flex",
//                                         flexDirection: { xs: "column", sm: "row" },
//                                         alignItems: "center",
//                                         justifyContent: "center",
//                                         gap: { xs: 1, sm: 2 },
//                                         fontSize: "0.9rem"
//                                     }}
//                                 >
//                                     <Typography variant="body2" sx={{ opacity: 0.7 }}>
//                                         &copy; {new Date().getFullYear()} FarmFusion. All rights reserved.
//                                     </Typography>
//                                     <Box 
//                                         component="span" 
//                                         sx={{ 
//                                             display: { xs: "none", sm: "block" },
//                                             width: "4px",
//                                             height: "4px",
//                                             borderRadius: "50%",
//                                             bgcolor: "#8bc34a",
//                                             opacity: 0.7
//                                         }} 
//                                     />
//                                     <Link
//                                         component={RouterLink}
//                                         to="/privacy"
//                                         sx={{
//                                             color: "inherit",
//                                             opacity: 0.7,
//                                             textDecoration: "none",
//                                             "&:hover": {
//                                                 color: "#8bc34a",
//                                                 opacity: 1,
//                                                 textDecoration: "underline"
//                                             }
//                                         }}
//                                     >
//                                         Privacy Policy
//                                     </Link>
//                                     <Box 
//                                         component="span" 
//                                         sx={{ 
//                                             display: { xs: "none", sm: "block" },
//                                             width: "4px",
//                                             height: "4px",
//                                             borderRadius: "50%",
//                                             bgcolor: "#8bc34a",
//                                             opacity: 0.7
//                                         }} 
//                                     />
//                                     <Link
//                                         component={RouterLink}
//                                         to="/terms"
//                                         sx={{
//                                             color: "inherit",
//                                             opacity: 0.7,
//                                             textDecoration: "none",
//                                             "&:hover": {
//                                                 color: "#8bc34a",
//                                                 opacity: 1,
//                                                 textDecoration: "underline"
//                                             }
//                                         }}
//                                     >
//                                         Terms of Service
//                                     </Link>
//                                 </Box>
//                             </Col>
//                         </Row>
//                     </motion.div>
//                 </AnimatePresence>
//             </Container>
//         </Box>
//     );
// };

// export default Footer;


import React from "react";
import { 
    FaFacebookF, 
    FaInstagram, 
    FaTwitter, 
    FaWhatsapp,
    FaEnvelope, 
    FaPhoneAlt,
    FaMapMarkerAlt
} from "react-icons/fa";
import { 
    Container, 
    Row, 
    Col 
} from "react-bootstrap";
import { 
    motion,
    AnimatePresence
} from "framer-motion";
import { 
    Typography,
    Link,
    Divider,
    IconButton,
    Tooltip,
    Box
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

const Footer = () => {
    // Quick Links for internal navigation to sections on the page
    const quickLinks = [
        { name: "Home", path: "#home" },
        { name: "About", path: "#about" },
        { name: "Products", path: "#products" },
        { name: "Services", path: "#services" },
        { name: "Blog", path: "#blog" },
        { name: "Contact", path: "#contact" }
    ];

    const socialLinks = [
        { icon: <FaFacebookF />, name: "Facebook", url: "https://facebook.com" },
        { icon: <FaInstagram />, name: "Instagram", url: "https://instagram.com" },
        { icon: <FaTwitter />, name: "Twitter", url: "https://twitter.com" },
        { icon: <FaWhatsapp />, name: "WhatsApp", url: "https://whatsapp.com" }
    ];

    const contactInfo = [
        { icon: <FaEnvelope />, text: "farmfusion@gmail.com" },
        { icon: <FaPhoneAlt />, text: "+91 7499785562" },
        { icon: <FaMapMarkerAlt />, text: "423601 , Kopargoan" }
    ];

    const fadeUp = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    const staggerContainer = {
        visible: {
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    return (
        <Box 
            component="footer"
            sx={{
                backgroundColor: "#1a3a1f",
                color: "#f8f9fa",
                padding: { xs: "2rem 0", md: "3rem 0" },
                position: "relative",
                overflow: "hidden",
                "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "4px",
                    background: "linear-gradient(90deg, #4caf50, #8bc34a, #cddc39)",
                    zIndex: 1
                }
            }}
        >
            <Container>
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    variants={staggerContainer}
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <Row className="g-4">
                        {/* Brand Column */}
                        <Col md={4}>
                            <motion.div variants={fadeUp}>
                                <Typography 
                                    variant="h5" 
                                    component="div"
                                    sx={{
                                        fontWeight: 700,
                                        color: "#8bc34a",
                                        mb: 2,
                                        display: "flex",
                                        alignItems: "center"
                                    }}
                                >
                                    <Box 
                                        component="span"
                                        sx={{
                                            display: "inline-block",
                                            width: "12px",
                                            height: "12px",
                                            bgcolor: "#8bc34a",
                                            borderRadius: "50%",
                                            mr: 1
                                        }}
                                    />
                                    FarmFusion
                                </Typography>
                                <Typography variant="body2" sx={{ mb: 2, opacity: 0.8 }}>
                                    Cultivating innovation in agriculture through technology and sustainable practices.
                                </Typography>
                            </motion.div>
                        </Col>

                        {/* Quick Links Column */}
                        <Col md={2}>
                            <motion.div variants={fadeUp}>
                                <Typography 
                                    variant="h6" 
                                    component="h3"
                                    sx={{
                                        fontSize: "1.1rem",
                                        fontWeight: 600,
                                        color: "#8bc34a",
                                        mb: 2,
                                        position: "relative",
                                        "&::after": {
                                            content: '""',
                                            position: "absolute",
                                            bottom: -8,
                                            left: 0,
                                            width: "40px",
                                            height: "2px",
                                            bgcolor: "#8bc34a"
                                        }
                                    }}
                                >
                                    Quick Links
                                </Typography>
                                <Box 
                                    component="ul"
                                    sx={{
                                        listStyle: "none",
                                        padding: 0,
                                        margin: 0
                                    }}
                                >
                                    {quickLinks.map((link, index) => (
                                        <motion.li
                                            key={index}
                                            whileHover={{ x: 5 }}
                                            transition={{ type: "spring", stiffness: 300 }}
                                        >
                                            <Link
                                                href={link.path} // Using href for internal page navigation
                                                sx={{
                                                    display: "block",
                                                    py: 1,
                                                    color: "inherit",
                                                    opacity: 0.8,
                                                    textDecoration: "none",
                                                    transition: "all 0.3s",
                                                    "&:hover": {
                                                        color: "#8bc34a",
                                                        opacity: 1
                                                    }
                                                }}
                                            >
                                                {link.name}
                                            </Link>
                                        </motion.li>
                                    ))}
                                </Box>
                            </motion.div>
                        </Col>

                        {/* Contact Column */}
                        <Col md={3}>
                            <motion.div variants={fadeUp}>
                                <Typography 
                                    variant="h6" 
                                    component="h3"
                                    sx={{
                                        fontSize: "1.1rem",
                                        fontWeight: 600,
                                        color: "#8bc34a",
                                        mb: 2,
                                        position: "relative",
                                        "&::after": {
                                            content: '""',
                                            position: "absolute",
                                            bottom: -8,
                                            left: 0,
                                            width: "40px",
                                            height: "2px",
                                            bgcolor: "#8bc34a"
                                        }
                                    }}
                                >
                                    Contact Us
                                </Typography>
                                <Box sx={{ '& > div': { mb: 1.5 } }}>
                                    {contactInfo.map((item, index) => (
                                        <motion.div
                                            key={index}
                                            whileHover={{ x: 5 }}
                                            transition={{ type: "spring", stiffness: 300 }}
                                        >
                                            <Box sx={{ display: "flex", alignItems: "center" }}>
                                                <Box 
                                                    sx={{
                                                        color: "#8bc34a",
                                                        mr: 2,
                                                        fontSize: "1rem"
                                                    }}
                                                >
                                                    {item.icon}
                                                </Box>
                                                <Typography 
                                                    variant="body2" 
                                                    sx={{ 
                                                        opacity: 0.8,
                                                        transition: "opacity 0.3s",
                                                        "&:hover": {
                                                            opacity: 1
                                                        }
                                                    }}
                                                >
                                                    {item.text}
                                                </Typography>
                                            </Box>
                                        </motion.div>
                                    ))}
                                </Box>
                            </motion.div>
                        </Col>

                        {/* Social Column */}
                        <Col md={3}>
                            <motion.div variants={fadeUp}>
                                <Typography 
                                    variant="h6" 
                                    component="h3"
                                    sx={{
                                        fontSize: "1.1rem",
                                        fontWeight: 600,
                                        color: "#8bc34a",
                                        mb: 2,
                                        position: "relative",
                                        "&::after": {
                                            content: '""',
                                            position: "absolute",
                                            bottom: -8,
                                            left: 0,
                                            width: "40px",
                                            height: "2px",
                                            bgcolor: "#8bc34a"
                                        }
                                    }}
                                >
                                    Connect With Us
                                </Typography>
                                <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
                                    {socialLinks.map((social, index) => (
                                        <motion.div
                                            key={index}
                                            whileHover={{ y: -5 }}
                                            whileTap={{ scale: 0.9 }}
                                            transition={{ type: "spring", stiffness: 400 }}
                                        >
                                            <Tooltip title={social.name} arrow>
                                                <IconButton
                                                    href={social.url}
                                                    aria-label={social.name}
                                                    sx={{
                                                        color: "#f8f9fa",
                                                        bgcolor: "rgba(139, 195, 74, 0.1)",
                                                        "&:hover": {
                                                            bgcolor: "rgba(139, 195, 74, 0.2)"
                                                        }
                                                    }}
                                                >
                                                    {social.icon}
                                                </IconButton>
                                            </Tooltip>
                                        </motion.div>
                                    ))}
                                </Box>
                            </motion.div>
                        </Col>
                    </Row>
                </motion.div>
            </Container>
            <Divider sx={{ borderColor: "#8bc34a", my: 2 }} />
            <Container>
                <Typography 
                    variant="body2" 
                    align="center" 
                    sx={{
                        opacity: 0.8,
                        fontWeight: 500
                    }}
                >
                    &copy; {new Date().getFullYear()} FarmFusion. All Rights Reserved.
                </Typography>
            </Container>
        </Box>
    );
};

export default Footer;
