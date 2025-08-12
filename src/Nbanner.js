import React from 'react'
import './Nbanner.css';
import Support from './Componenct/Support.svg';
import Organic from './Componenct/Organic.svg';
import Prive from './Componenct/Prive.svg';
import Protection from './Componenct/Protection.svg';

export default function Nbanner() {
  return (
    <div className="Nbanner-row-main">
    <div className="Nbanner-col-1">
        <img src={Protection} className='Protection' />
        <div className="feature-title">Buyer Protection</div>
        
    </div>
    <div className="Nbanner-col-2">
        <img src={Prive} className='Prive' />
        <div className="feature-title">Best in Prices</div>
        
    </div>
    <div className="Nbanner-col-3">
        <img src={Organic} className='Organic' />
        <div className="feature-title">100% Organics</div>
    
    </div>
    <div className="Nbanner-col-4">
        <img src={Support} className='Support' />
        <div className="feature-title">24/7 Live Support</div> 
    </div>
</div>    
  )
}
