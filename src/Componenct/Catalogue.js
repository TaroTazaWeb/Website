import React from 'react'
import './Catalogue.css'
import Catalogue1 from './Catalogue1.jpg';
import Catalogue2 from './Catalogue2.jpg';
import Catalogue3 from './Catalogue3.jpg';
export default function Catalogue() {
    return (

        <section>
            <div className="row">

                <div className="catalogue-column-1">
                    <div className="catalogue-c-1">
                        <p>BUY 1 GET 1 FREE</p>
                        <h2>Spice and Herbs</h2>
                        <a href="/Product"><button>Shop Now</button></a>
                    </div>
                    <img src={Catalogue1} className='catalogue1' />
                </div>

                <div className="catalogue-column-2">
                    <div className="catalogue-c-2">
                        <p>GET UPTO 25% OFF</p>
                        <h2>Fruits and Veggies</h2>
                        <a href="/Product"><button>Shop Now</button></a>
                    </div>
                    <img src={Catalogue2} className='catalogue2' />
                </div>
                <div className="catalogue-column-3">
                    <div className="catalogue-c-3">
                        <p>FLAT 15% DISCOUNT</p>
                        <h2>Organic Vegetables</h2>
                        <a href="/Product"><button>Shop Now</button></a>
                    </div>
                    <img src={Catalogue3} className='catalogue3' />
                </div>
            </div>

        </section>
    )
}


