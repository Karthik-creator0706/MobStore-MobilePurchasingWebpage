import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

// eyebrow + title + optional subtitle, with an optional "view all" link on the right
function SectionHead({ eyebrow, title, subtitle, linkTo, linkLabel = 'View all' }) {
  return (
    <div className='sectionHead'>
      <div>
        {eyebrow && <span className='sectionEyebrow'>{eyebrow}</span>}
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {linkTo && (
        <Link to={linkTo} className='sectionLink'>
          {linkLabel} <FiArrowRight />
        </Link>
      )}
    </div>
  )
}

export default SectionHead
