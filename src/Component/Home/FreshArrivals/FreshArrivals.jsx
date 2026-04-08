import React from 'react'
import './FreshArrivals.css'
import {Link} from 'react-router-dom'

import FreshArrivalsData from '../../../Data/FreshArrivals/FreshArrivals'

function FreshArrivals() {
  return (
    <>
    <div className='fresharrivals'>
        <h2 className='fresharrivals1'>Fresh-Arrivals</h2>
    <div className='fresharrivals2'>
        {FreshArrivalsData.map((item,index)=>(
           <div key={index}>
            <Link to='/Shop4'>
              <img src={item} alt="" className='fresharrivals3' />
            </Link>
          </div>
        ))}
    </div>
    </div>
    </>
  )
}

export default FreshArrivals