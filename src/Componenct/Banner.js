import React from 'react'
import './Banner.css';
import Banner1 from './Banner1.jpg';
import Banner2 from './Banner2.jpg';

export default function Banner() {
    return (
        <>
            <section>
                <div className="row">
                    <div className="BannerWrapper">
                        <div className="Banner1">
                            <div className="c1">
                                <p>BUY 1 GET 1 FREE</p>
                                <h1>Fruits and Veggies</h1>
                                <a href="/Product"><button>Shop Now</button></a>
                            </div>
                            <img src={Banner1} className='Img1' />
                        </div>

                        <div className="Banner2">
                            <div className="c2">
                                <p>FLAT 25% OFF</p>
                                <h1>It’s all Organics</h1>
                                <a href="/Product"><button>Shop Now</button></a>
                            </div>
                            <img src={Banner2} className='Img2' />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}


