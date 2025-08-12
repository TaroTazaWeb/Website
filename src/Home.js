import React from 'react';
import Navbar from './Componenct/Navbar';
import Categories from './Componenct/Categories';
import Footer from './Componenct/Footer';
import Slider from './Componenct/Slider';
import Banner from './Componenct/Banner';
import Trending from './Componenct/Trending';
import Fbanner from './Componenct/Fbanner';
import Special from './Componenct/Special';
import Catalogue from './Componenct/Catalogue';
import Nbanner from './Nbanner';

export default function Home() {
  return (
    <>
    <Navbar/>
    <Slider/>
    <Categories/>
    <Banner/>
    <Trending/>
    <Fbanner/>
    <Special/>
    <Catalogue/>
    <Nbanner/>
    <Footer/>
    </>
  )
}
