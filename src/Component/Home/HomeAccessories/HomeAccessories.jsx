import React from 'react'
import SectionHead from '../SectionHead'
import AccessoryTiles from '../../Accessories/AccessoryTiles'

function HomeAccessories() {
  return (
    <section className='homeSection'>
      <SectionHead
        eyebrow='Complete your phone'
        title='Mobile Accessories'
        subtitle='Earphones, chargers, power banks and watches, company by company.'
        linkTo='/Accessories'
        linkLabel='All accessories'
      />
      <AccessoryTiles />
    </section>
  )
}

export default HomeAccessories
