import React from 'react';
import './VegetableProducts.css';
import Brocoli from './Componenct/Brocoli.jpg';
import Beans from './Componenct/Beans.jpg';
import GreenPeas from './Componenct/GreenPeas.jpg';
import GreenChana from './Componenct/GreenChana.jpg';
import G4Chilli from './Componenct/G4Chilli.jpg';
import Cauliflower from './Componenct/Cauliflower.jpg';
import Carrot from './Componenct/Carrot.jpg';
import MixVeg from './Componenct/MixVeg.jpg';
import okra from './Componenct/okra.jpg';
import TuttiFruity from './Componenct/TuttiFruity.jpg';
import SpringRoll from './Componenct/SpringRoll.jpg';
import Sitaphal from './Componenct/Sitaphal.jpg';
import SoyaChaap from './Componenct/SoyaChaap.jpg';
import Samosa from './Componenct/Samosa.jpg';
import Chikku from './Componenct/Chikku.jpg';
import FrenchFries from './Componenct/FrenchFries.jpg';
import Pineapple from './Componenct/Pineapple.jpg';
import HaraBharaKeab from './Componenct/HaraBharaKeab.jpg';
import HaryaliNuggets from './Componenct/HaryaliNuggets.jpg';
import JellyBalls from './Componenct/JellyBalls.jpg';
import Jamun from './Componenct/Jamun.jpg';
import JellyCubes from './Componenct/JellyCubes.jpg';
import Jujube from './Componenct/Jujube.jpg';
import Mango from './Componenct/Mango.jpg';
import MixFruitsJelly from './Componenct/MixFruitsJelly.jpg';
import MixFruits from './Componenct/MixFruits.jpg';
import PizzaPockets from './Componenct/PizzaPockets.jpg';
import RoseJelly from './Componenct/RoseJelly.jpg';
import SweetCorn from'./Componenct/SweetCorn.jpg';

const products = [
  {
    id: 1,
    name: 'Frozen Beans',
    price: '$62.00',
    status: 'Reduced to clear',
    img: Beans,
  },
  {
    id: 2,
    name: 'Green Peas',
    price: '$99.99',
    img: GreenPeas,
  },
  {
    id: 3,
    name: 'Brocoli',
    price: '$99.95',
    img: Brocoli,
  },
  {
    id: 4,
    name: 'Green Chana',
    price: '$99.99',
    img: GreenChana,
  },
  {
    id: 5,
    name: 'G4 Chilli',
    price: '$49.95',
    status: 'Reduced to clear',
    img: G4Chilli,
  },
  {
    id: 6,
    name: 'Cauliflower',
    price: '$49.95',
    rating: 5,
    img: Cauliflower,
  },
  {
    id: 7,
    name: 'Carrot',
    price: '$89.95',
    oldPrice: '$99.95',
    status: 'Limited stock',
    img: Carrot,
  },
  {
    id: 8,
    name: 'Mix Veg',
    price: '$89.95',
    img: MixVeg,
  },
  {
    id: 9,
    name: 'okra',
    price: '$49.95',
    rating: 5,
    img: okra,
    status: 'Limited stock',
 
  },
   {
    id: 10,
    name: 'Sweet Corn',
    price: '$90.95',
    rating: 5,
    img: SweetCorn,
  },
   {
    id: 11,
    name: 'Tutti Fruity',
    price: '$62.00',
    img: TuttiFruity,
  },
  {
    id: 12,
    name: 'Soya Chaap',
    price: '$99.99',
    img: SoyaChaap,
  },
  {
    id: 13,
    name: 'SpringRoll',
    price: '$99.95',
    status: 'Reduced to clear',
    img: SpringRoll,
  },
  {
    id: 14,
    name: 'Sitaphal',
    price: '$99.99',
    img: Sitaphal,
  },
  {
    id: 15,
    name: 'JellyCubes',
    price: '$49.95',
    status: 'Reduced to clear',
    img: JellyCubes,
  },
  {
    id: 16,
    name: 'Hara Bhara Keab',
    price: '$49.95',
    rating: 5,
    img: HaraBharaKeab,
  },
  {
    id: 17,
    name: 'Samosa',
    price: '$89.95',
    oldPrice: '$99.95',
    status: 'Limited stock',
    img: Samosa,
  },
  {
    id: 18,
    name: 'Chikku',
    price: '$89.95',
    img: Chikku,
  },
  {
    id: 19,
    name: 'French Fries',
    price: '$49.95',
    rating: 5,
    img: FrenchFries,
    status: 'Limited stock',
 
  },
   {
    id: 20,
    name: 'Pineapple',
    price: '$90.95',
    rating: 5,
    img: Pineapple,
  },
   {
    id: 21,
    name: 'Jelly Balls',
    price: '$62.00',
    status: 'Reduced to clear',
    img: JellyBalls,
  },
  {
    id: 22,
    name: 'Haryali Nuggets',
    price: '$99.99',
    img: HaryaliNuggets,
  },
  {
    id: 23,
    name: 'Jamun',
    price: '$99.95',
    img: Jamun,
  },
  {
    id: 24,
    name: 'Mix Fruits Jelly',
    price: '$99.99',
    img: MixFruitsJelly,
  },
  {
    id: 25,
    name: 'Jujube',
    price: '$49.95',
    status: 'Reduced to clear',
    img: Jujube,
  },
  {
    id: 26,
    name: 'Mix Fruits',
    price: '$49.95',
    rating: 5,
    img: MixFruits,
  },
  {
    id: 27,
    name: 'Rose Jelly',
    price: '$89.95',
    oldPrice: '$99.95',
    status: 'Limited stock',
    img: RoseJelly,
  },
  {
    id: 28,
    name: 'Pizza Pockets',
    price: '$89.95',
    img: PizzaPockets,
  },
  {
    id: 29,
    name: 'Mango',
    price: '$49.95',
    rating: 5,
    img: Mango,
    status: 'Limited stock',
 
  },
  
];

const VegetableProducts = () => {
  return (
    <div className="product-grid-container1">
      <h2>Our Products</h2>
      <div className="grid1">
        {products.map(product => (
          <div key={product.id} className="card1">
            <img src={product.img} alt={product.name} className="product-image1" />
            {product.status && <span className="badge1">{product.status}</span>}
            <p className="product-name1">{product.name}</p>
            <div className="product-price1">
              {product.oldPrice && <span className="old-price1">{product.oldPrice}</span>}
              <span>{product.price}</span>
            </div>
            {product.rating && <div className="stars1">⭐⭐⭐⭐⭐</div>}
             <a href="/contact"><button className="product-button1">Add to Cart</button></a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VegetableProducts;
