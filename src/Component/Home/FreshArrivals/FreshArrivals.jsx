import React from 'react'
import './FreshArrivals.css'
import { Link } from 'react-router-dom'

import FreshArrivalsData from '../../../Data/FreshArrivals/FreshArrivals'
import SectionHead from '../SectionHead'

function FreshArrivals() {
  return (
    <section className='homeSection'>
      <SectionHead
        eyebrow='Just landed'
        title='Fresh Arrivals'
        subtitle='The newest phones, now in stock.'
        linkTo='/Shop?sort=newest'
      />
      <div className='posterGrid freshGrid'>
        {FreshArrivalsData.map((item, index) => (
          <Link to='/Shop?sort=newest' className='posterCard' key={index}>
            <img src={item} alt='Fresh arrival' loading='lazy' />
          </Link>
        ))}
      </div>
    </section>
  )
}

export default FreshArrivals
