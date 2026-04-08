import React from 'react'
import './AppleAtMob.css'
import {Link} from 'react-router-dom'

import AppleAtMobData from '../../../Data/AppleAtMob/AppleAtMob.js'

function AppleAtMob() {
  return (
    <>
    <div className='appleat'>
        <h2 className='appleat1'>Apple At Mob_Store</h2>
    <div className='appleat2'>
        {AppleAtMobData.map((img,index)=>(
           <div key={index}>
            <Link to='/Shop1'>
              <img src={img} alt="" className='appleat3' />
            </Link>
          </div>
        ))}
    </div>
    </div>
    </>
  )
}

export default AppleAtMob