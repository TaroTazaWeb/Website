import React, { useEffect, useRef, useState } from 'react';
import './Slider.css';
import Slider1 from './Slider1.jpg';
import Slider2 from './Slider2.jpg';


export default function Slider() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const slideCount = 2;
    const sliderRef = useRef(null);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % slideCount);
        }, 4000); // Change slide every 5 seconds

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (sliderRef.current) {
            sliderRef.current.style.transform = `translateX(-${currentSlide * 100}%)`;
        }
    }, [currentSlide]);

    return (
        <>
            
            <div className="slider-container">
                <div className="slider" ref={sliderRef}>
                    <div className="slide">
                        <img src={Slider1} alt='Slider1' />
                        <div className="content">
                            <p>TEST OF NATURE</p>
                            <h1>Food Filled With The <br />Essence of Nature</h1>
                           <a href="/Product"><button>Shop Now</button></a> 
                        </div>
                    </div>
                    <div className="slide">
                        <img src={Slider2} alt='Slider2' />
                        <div className="content">
                            <p>HELLO, FOOD LOVERS</p>
                            <h1>Flat Of 10% Discount For <br /> All Products!</h1>
                            <a href="/Product"><button>Shop Now</button></a>
                        </div>
                    </div>
                </div>
            </div>
            
        </>
    );
}
