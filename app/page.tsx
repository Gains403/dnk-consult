import React from "react";
import Hero from "./components/hero";
import ProductCarousel from "./components/ProductCarousel";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import About from "./components/about";

import Services from "./components/services";
import Contact from "./components/contact";


export default function Home(){
    return(
        <>
        
        <Hero/>
        <About/>
        <ProductCarousel/>
        <Services/>
        <Contact/>
        
        </>
    )
}