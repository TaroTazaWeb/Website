import React from 'react';
import Left from './Left.jpg';
import './AboutBody.css';
import Banner2 from './Banner2.jpg';

export default function AboutBody() {
    return (
        <div className="container789">
            <div className="sidebar789">
                <h2>Information</h2>
                <ul>
                    <li><a href="/Product">Products</a></li>
                    <li><a href="/About">Privacy Policy</a></li>
                    <li><a href="/About">Terms & Conditions</a></li>
                    <li><a href="/Contact">Contact</a></li>
                </ul>
                <img src={Left} className="Left789" alt="Sidebar Visual" />
                <p>100% Natural</p>
            </div>

            <div className="content789">
                <h1>About Us</h1>
                <h2>Tarotaza Frozen By Jagdish Agri Export Pvt. Ltd.</h2>
                <div className="about-us-text789">
                    <h2>
                        TAROTAZA FROZEN SETTING THE NEW STANDARD IN THE
                            FROZEN PRODUCTS INDUSTRY AS A PIONEER IN CENTRAL
                            INDIA, one of the leading brand name for Frozen
                            Products. Stepping forward every passing day with a
                            strong drive to excel and authorize the progressive
                            nation to export our products under the Government
                            initiative of Make in India. The TaroTaza Frozen has
                            successfully launched 100% vegetarian Frozen Foods
                            like Vegetables, Fruits & Ready to cook snacks and
                            other Frozen products for pan India as well as across
                            global markets like USA, Europe, New Zealand,
                            Australia, and the UAE. TAROTAZA is poised to spread
                            its glory across other leading global retail economies.</h2>
                    <img src={Banner2} className="Img288" alt="About Visual" />
                </div>
            </div>
        </div>
    );
}
