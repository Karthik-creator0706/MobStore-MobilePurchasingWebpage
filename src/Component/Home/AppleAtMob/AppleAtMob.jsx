import React from 'react'
import './AppleAtMob.css'
import { Link } from 'react-router-dom'

import AppleAtMobData from '../../../Data/AppleAtMob/AppleAtMob.js'
import SectionHead from '../SectionHead'

function AppleAtMob() {
  return (
    <section className='homeSection'>
      <SectionHead
        eyebrow='Apple store'
        title='Apple at Mob_Store'
        subtitle='The latest iPhones with the best offers.'
        linkTo='/Shop?brand=Apple'
        linkLabel='Shop iPhone'
      />
      <div className='posterGrid appleGrid'>
        {AppleAtMobData.map((img, index) => (
          <Link to='/Shop?brand=Apple' className='posterCard' key={index}>
            <img src={img} alt='iPhone offer' loading='lazy' />
          </Link>
        ))}
      </div>
    </section>
  )
}

export default AppleAtMob
