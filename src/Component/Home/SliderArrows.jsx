import React from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

// react-slick passes className/style/onClick; keep its classes so positioning still works
export const PrevArrow = ({ className, style, onClick }) => (
  <button type='button' className={`${className} homeArrow`} style={style} onClick={onClick} aria-label='Previous slide'>
    <FiChevronLeft />
  </button>
)

export const NextArrow = ({ className, style, onClick }) => (
  <button type='button' className={`${className} homeArrow`} style={style} onClick={onClick} aria-label='Next slide'>
    <FiChevronRight />
  </button>
)
