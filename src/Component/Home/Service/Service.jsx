import React from 'react'
import './Service.css'

import { FaCartFlatbedSuitcase } from "react-icons/fa6";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import { RiShieldCheckLine, RiSecurePaymentLine } from "react-icons/ri";

const services = [
    { icon: <FaCartFlatbedSuitcase />, title: "Fast & Free Delivery", text: "Free delivery for all orders over ₹10,000" },
    { icon: <TfiHeadphoneAlt />, title: "24/7 Customer Support", text: "Friendly support, any time you need it" },
    { icon: <RiShieldCheckLine />, title: "Money Back Guarantee", text: "We return money within 30 days" },
    { icon: <RiSecurePaymentLine />, title: "Secure Payments", text: "UPI, cards and net banking, fully protected" },
];

function Service() {
    return (
        <section className="homeSection serviceSection">
            <ul className="services">
                {services.map((service) => (
                    <li className="serviceItem" key={service.title}>
                        <span className="serviceIcon">{service.icon}</span>
                        <div>
                            <h3>{service.title}</h3>
                            <p>{service.text}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default Service
