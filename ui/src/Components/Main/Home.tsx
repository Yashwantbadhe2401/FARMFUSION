import React, { useEffect, useState } from "react";
import Header from "./Header";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import ViewProducts from "./ViewProducts";
import Experts from "./Experts";
import Schemes from "./Schemes";
import News from "./News";
import Weather from "./Weather";
import {
  FaFacebook,
  FaInstagramSquare,
  FaTwitterSquare,
  FaWhatsappSquare,
} from "react-icons/fa";
import { motion } from "framer-motion";
import Footer from "./Footer";

const Home: React.FC = () => {
  const role = sessionStorage.getItem("role");
  const [path, setPath] = useState("");

  useEffect(() => {

    
    if (role === "ADMIN") setPath("/admin");
    else if (role === "FARMER") setPath("/farmer");
    else if (role === "EXPERT") setPath("/expert");
  }, [role]);

  return (
    <div className="w-full">
      <Header />
      <Navbar role={role ?? ""} path={path} />

      <section id="home">
        <Hero />
      </section>
      <section id="about">
        <About />
      </section>
      <section id="products">
        <ViewProducts />
      </section>
      <section id="experts">
        <Experts />
      </section>
      <section id="schemes">
        <Schemes />
      </section>
      <section id="news">
        <News />
      </section>
      <section id="weather">
        <Weather />
      </section>

      <Footer/>
    </div>
  );
};

export default Home;