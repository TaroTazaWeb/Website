import React from 'react'
import './Trending.css';
export default function Trending() {
    return (
        <section>
            <div className="t">
                <h6>Fresh And Organic</h6>
                <h1>Trending Products</h1>
            </div>
            <div className='b'>
                <a href="/Product"><button>Vegetable</button></a>
                <a href="/Product"><button>Fruit</button></a>
                <a href="/Product"><button>RTE</button></a>
                <a href="/Product"><button>Crush</button></a>
                <a href="/Product"><button>Culinary</button></a>
                <a href="/Product"><button>Canned</button></a>
                <a href="/Product"><button>Marzarine</button></a>
            </div>
        </section>
    )
}

