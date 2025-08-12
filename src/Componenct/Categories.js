import React from 'react'
import './Categories.css';
import Vegetable from './Vegetable.png';
import Fruit from './Fruit.png';
import RTE from './RTE.png';
import Crush from './Crush.png';
import Culinary from './Culinary.png';
import Margarine from './Margarine.png';
export default function Categories() {
    return (
        <>
            <section id="base_product_category" className="bottom-to-top hb-animate-element hb-in-viewport1238">
                <div className="container1238">
                    <div className="title-wrapper1238">
                        <h6>Fresh And Organic</h6>
                        <h1>Shop By Categories</h1>
                    </div>
                    <div className="stickyscroll1238">
                        <div className="scroll-item1238">
                            <div className="category-wrapper1238">
                                <div className="cat-top1238">
                                    <div className="image1238">
                                        <a href="/Product">
                                            <img src={Vegetable} alt='Vegetable' title='Vegetable' className='img-fluid1238' />
                                        </a>
                                    </div>
                                    <div className="title-content1238">
                                        <a href="/Product"><h5 className="title1238">Vegetable</h5></a>
                                    </div>
                                </div>
                                <div className="content1238">
                                    <a href='/Product' />
                                </div>
                            </div>
                        </div>
                        <div className="scroll-item1238">
                            <div className="category-wrapper1238">
                                <div className="cat-top1238">
                                    <div className="image1238">
                                        <a href="/Product">
                                            <img src={Fruit} alt='Fruit' title='Fruit' className='img-fluid1238' />
                                        </a>
                                    </div>
                                    <div className="title-content1238">
                                        <h5 className="title1238"><a href="/Product">Fruit</a></h5>
                                    </div>
                                </div>
                                <div className="content1238">
                                    <a href='/Product' />
                                </div>
                            </div>
                        </div>
                        <div className="scroll-item1238">
                            <div className="category-wrapper1238">
                                <div className="cat-top1238">
                                    <div className="image1238">
                                        <a href="/Product">
                                            <img src={RTE} alt='RTE' title='RTE' className='img-fluid1238' />
                                        </a>
                                    </div>
                                    <div className="title-content1238">
                                        <h5 className="title1238"><a href="/Product">RTE</a></h5>
                                    </div>
                                </div>
                                <div className="content1238">
                                    <a href='/Product' />
                                </div>
                            </div>
                        </div>
                        <div className="scroll-item1238">
                            <div className="category-wrapper1238">
                                <div className="cat-top1238">
                                    <div className="image1238">
                                        <a href="/Product">
                                            <img src={Crush} alt='Crush' title='Crushes' className='img-fluid1238' />
                                        </a>
                                    </div>
                                    <div className="title-content1238">
                                        <h5 className="title1238"><a href="/Product">Crush</a></h5>
                                    </div>
                                </div>
                                <div className="content1238">
                                    <a href='/Product' />
                                </div>
                            </div>
                        </div>
                        <div className="scroll-item1238">
                            <div className="category-wrapper1238">
                                <div className="cat-top1238">
                                    <div className="image1238">
                                        <a href="/Product">
                                            <img src={Culinary} alt='Culinary' title='Culinary' className='img-fluid1238' />
                                        </a>
                                    </div>
                                    <div className="title-content1238">
                                        <h5 className="title1238"><a href="/Product">Culinary</a></h5>
                                    </div>
                                </div>
                                <div className="content1238">
                                    <a href='/Product' />
                                </div>
                            </div>
                        </div>
                        <div className="scroll-item1238">
                            <div className="category-wrapper1238">
                                <div className="cat-top1238">
                                    <div className="image1238">
                                        <a href="/Product">
                                            <img src={Margarine} alt='Marzarine' title='Marzarine' className='img-fluid1238' />
                                        </a>
                                    </div>
                                    <div className="title-content1238">
                                        <h5 className="title1238"><a href="/Product">Marzarine</a></h5>
                                    </div>
                                </div>
                                <div className="content1238">
                                    <a href='/Product' />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section >
        </>
    )
}
