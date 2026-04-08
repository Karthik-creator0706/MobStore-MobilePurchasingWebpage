import React from 'react'
import { Link } from 'react-router-dom';
import './Categorypage.css'

import Brand1 from '../../Assets/Brands/Samsung.jpg'
import Brand2 from '../../Assets/Brands/iphone.jpg'
import Brand3 from '../../Assets/Brands/iqoo.jpg'
import Brand4 from '../../Assets/Brands/oneplus.jpg'
import Brand5 from '../../Assets/Brands/Vivo.jpg'
import Brand6 from '../../Assets/Brands/oppo.jpg'
import Brand7 from '../../Assets/Brands/realme.jpg'
import Brand8 from '../../Assets/Brands/Asus.jpg'
import Brand9 from '../../Assets/Brands/Mi.jpg'
import Brand10 from '../../Assets/Brands/Pixel.jpg'


function Categorypage() {
    return (
        <>
            <div className='category'>
                <h2 className='category1'>Brands</h2>
                <div className='category2'>
                    <li className='catA'><Link className='cata'to="/Shop2"><img src={Brand1} alt="" className='brand1' /></Link></li>
                    <li className='catA'><Link className='catb' to='/Shop1'><img src={Brand2} alt="" className='brand2' /></Link></li>
                    <li className='catA'><Link className='catc' to='/Shop3'><img src={Brand3} alt="" className='brand3' /></Link></li>
                    <li className='catA'><Link className='catd' to='/Shop4'><img src={Brand4} alt="" className='brand4' /></Link></li>
                    <li className='catA'><Link className='cate' to='/Shop3'><img src={Brand5} alt="" className='brand5' /></Link></li>
                </div>
            </div>
            <div className='category3'>
                <div className='category4'>
                    <li className='catA'><Link className='cata' to='/Shop6'><img src={Brand6} alt="" className='brand6' /></Link></li>
                    <li className='catA'><Link className='cata' to='/Shop7'><img src={Brand7} alt="" className='brand7' /></Link></li>
                    <li className='catA'><Link className='cata' to='/Shop5'><img src={Brand8} alt="" className='brand8' /></Link></li>
                    <li className='catA'><Link className='cata' to='/Shop7'><img src={Brand9} alt="" className='brand9' /></Link></li>
                    <li className='catA'><Link className='cata' to='/Shop5'><img src={Brand10} alt="" className='brand10' /></Link></li>
                </div>
            </div>
        </>
    )
}

export default Categorypage