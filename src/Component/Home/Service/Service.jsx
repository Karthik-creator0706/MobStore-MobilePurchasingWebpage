import React from 'react'
import './Service.css'

import { FaCartFlatbedSuitcase } from "react-icons/fa6";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import { RiShieldCheckLine } from "react-icons/ri";

function Service() {
    return (
        <>
            <div className="services">
                <div className="servicebox1">
                    <FaCartFlatbedSuitcase className='sb1'/>
                    <h3 className='sb2'>Fast And Free Delivery</h3>
                    <p className='sb3'>Free delivery for all orders over $140</p>
                </div>
                <div className="servicebox2">
                    <TfiHeadphoneAlt className='sb4' />
                    <h3 className='sb2'>24/7 Customer Support</h3>
                    <p className='sb3'>Friendly 24/7 customer support</p>
                </div>
                <div className="servicebox3">
                    <RiShieldCheckLine className='sb5' />
                    <h3 className='sb2'>Money Back Guarantee</h3>
                    <p className='sb3'>We return money within 30 days</p>
                </div>
            </div>
        </>
    )
}

export default Service