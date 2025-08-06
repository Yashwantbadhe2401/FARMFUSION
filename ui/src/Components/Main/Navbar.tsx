// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   FaHome, FaBoxOpen, FaGlobe, FaInfoCircle,
//   FaBars, FaTimes
// } from "react-icons/fa";
// import { TiWeatherPartlySunny } from "react-icons/ti";
// import { GrUserExpert } from "react-icons/gr";
// import { MdLogin } from "react-icons/md";

// interface NavbarProps {
//   role?: string;
//   path?: string;
// }

// const Navbar: React.FC<NavbarProps> = ({ role, path }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const toggleMenu = () => setIsOpen(prev => !prev);
//   const closeMenu = () => setIsOpen(false);

//   const navLinks = [
//     { name: "Home", href: "#home", icon: <FaHome /> },
//     { name: "Products", href: "#products", icon: <FaBoxOpen /> },
//     { name: "News", href: "#news", icon: <FaGlobe /> },
//     { name: "Weather", href: "#weather", icon: <TiWeatherPartlySunny /> },
//     { name: "Schemes", href: "#schemes", icon: <img src="/tri.png" alt="Schemes" className="h-5 w-5" /> },
//     { name: "Experts", href: "#experts", icon: <GrUserExpert /> },
//     { name: "About", href: "#about", icon: <FaInfoCircle /> }
//   ];

//   const navLinkStyle = "flex items-center gap-2 text-lg font-medium text-blue-900 hover:text-blue-600 transition";

//   const handleScroll = (e: React.MouseEvent, id: string) => {
//     e.preventDefault();
//     const target = document.querySelector(id);
//     if (target) {
//       target.scrollIntoView({ behavior: "smooth" });
//       closeMenu();
//     }
//   };

//   return (
//     <nav className="bg-blue-100 sticky top-0 z-50 shadow-md w-full">
//       <div className="flex items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
//         {/* FarmFusion Logo with Forte font */}
//         <div className="text-3xl font-bold text-blue-800 font-forte animate__animated animate__fadeIn animate__delay-1s">
//           FarmFusion
//         </div>
        
//         <button
//           onClick={toggleMenu}
//           className="text-2xl text-blue-900 lg:hidden focus:outline-none"
//         >
//           {isOpen ? <FaTimes /> : <FaBars />}
//         </button>

//         {/* Desktop Menu - shown only on large (lg) and above */}
//         <ul className="hidden lg:flex gap-5 xl:gap-6 items-center">
//           {navLinks.map((link, i) => (
//             <li key={i} className={navLinkStyle}>
//               {link.icon}
//               <a href={link.href} onClick={(e) => handleScroll(e, link.href)}>{link.name}</a>
//             </li>
//           ))}
//           <li className={navLinkStyle}>
//             <MdLogin />
//             {role ? (
//               <Link to={path ?? "/"}>{role}</Link>
//             ) : (
//               <Link to="/login">Login</Link>
//             )}
//           </li>
//         </ul>
//       </div>

//       {/* Mobile/Tablet Menu - shown on md and smaller */}
//       <div className={`lg:hidden ${isOpen ? "block" : "hidden"} px-4 pb-4 transition-all`}>
//         <ul className="flex flex-col gap-4">
//           {navLinks.map((link, i) => (
//             <li key={i} className={navLinkStyle}>
//               {link.icon}
//               <a href={link.href} onClick={(e) => handleScroll(e, link.href)}>{link.name}</a>
//             </li>
//           ))}
//           <li className={navLinkStyle}>
//             <MdLogin />
//             {role ? (
//               <Link to={path ?? "/"} onClick={closeMenu}>{role}</Link>
//             ) : (
//               <Link to="/login" onClick={closeMenu}>Login</Link>
//             )}
//           </li>
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;



import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaHome, FaBoxOpen, FaGlobe, FaInfoCircle,
  FaBars, FaTimes
} from "react-icons/fa";
import { TiWeatherPartlySunny } from "react-icons/ti";
import { GrUserExpert } from "react-icons/gr";
import { MdLogin } from "react-icons/md";

interface NavbarProps {
  role?: string;
  path?: string;
}

const Navbar: React.FC<NavbarProps> = ({ role, path }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(prev => !prev);
  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { name: "Home", href: "#home", icon: <FaHome /> },
    { name: "Products", href: "#products", icon: <FaBoxOpen /> },
    { name: "News", href: "#news", icon: <FaGlobe /> },
    { name: "Weather", href: "#weather", icon: <TiWeatherPartlySunny /> },
    { name: "Schemes", href: "#schemes", icon: <img src="/tri.png" alt="Schemes" className="h-5 w-5" /> },
    { name: "Experts", href: "#experts", icon: <GrUserExpert /> },
    { name: "About", href: "#about", icon: <FaInfoCircle /> }
  ];

  const navLinkStyle = "flex items-center gap-2 text-lg font-medium text-blue-900 hover:text-blue-600 transition";

  const handleScroll = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
      closeMenu();
      return;
    }
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      closeMenu();
    }
  };

  return (
    <nav className="bg-blue-100 sticky top-0 z-50 shadow-md w-full">
      <div className="flex items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="text-3xl font-bold text-blue-800 font-forte animate__animated animate__fadeIn animate__delay-1s">
          FarmFusion
        </div>
        
        <button
          onClick={toggleMenu}
          className="text-2xl text-blue-900 lg:hidden focus:outline-none"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

        <ul className="hidden lg:flex gap-5 xl:gap-6 items-center">
          {navLinks.map((link, i) => (
            <li key={i} className={navLinkStyle}>
              {link.icon}
              <a href={link.href} onClick={(e) => handleScroll(e, link.href)}>{link.name}</a>
            </li>
          ))}
          <li className={navLinkStyle}>
            <MdLogin />
            {role ? (
              <Link to={path ?? "/"}>{role}</Link>
            ) : (
              <Link to="/login">Login</Link>
            )}
          </li>
        </ul>
      </div>

      <div className={`lg:hidden ${isOpen ? "block" : "hidden"} px-4 pb-4 transition-all`}>
        <ul className="flex flex-col gap-4">
          {navLinks.map((link, i) => (
            <li key={i} className={navLinkStyle}>
              {link.icon}
              <a href={link.href} onClick={(e) => handleScroll(e, link.href)}>{link.name}</a>
            </li>
          ))}
          <li className={navLinkStyle}>
            <MdLogin />
            {role ? (
              <Link to={path ?? "/"} onClick={closeMenu}>{role}</Link>
            ) : (
              <Link to="/login" onClick={closeMenu}>Login</Link>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
