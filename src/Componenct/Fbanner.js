import React from 'react';
import Fbanner from './Fbanner.jpg';
import './Fbanner.css';

export default function Fner() {
    return (
        <div className="slider-container-m">
            <div className="slider-1">
                <img src={Fbanner} className="fimg" alt="Fbanner" />
                <div className="content-1">
                    <p className="cp1">SPECIAL OFFERS!</p>
                    <h1 className="ch1">Food Brings People Together!</h1>
                    <h5 className="ch5">
                        Discover the joy of sharing delicious moments with loved ones. <br />
                        Our frozen food selection is crafted to deliver taste, convenience, and warmth to every table
                    </h5>
                    <a href="/Product"><button>Shop Now</button></a>
                </div>
            </div>
        </div>
    );
}
