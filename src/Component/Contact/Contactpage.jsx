import React, { useState } from "react";
import './Contactpage.css'
import map from '../../Assets/Map.jpg.png'
import { MdOutlineStarPurple500 } from "react-icons/md";

function Contactpage() {
      const [name, setname] = useState("");
  const [email, setEmail] = useState("");
  const [message, setmessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Thank You ${name} for Contacting Us. We will Get Back to You Soon.\n\nYour Mail Id - ${email}.\nYour Message is - ${message}`
    );
    setname("");
    setEmail("");
    setmessage("");
  };
    return (
        <>
            <div className="contactMap">
                <h2>Contact Us</h2>
                <img src={map} alt="map" />
                <div className='contactborder'>
                    <p className='bor1'>Mob_store</p>
                    <p className='bor2'>A-3456, A-4389, Near ECR Beach, East Coast Road , Chennai-600061, Tamilnadu</p>
                    <p className='bor3'>4.8 <span className='bor4'><MdOutlineStarPurple500 /><MdOutlineStarPurple500 /><MdOutlineStarPurple500 /><MdOutlineStarPurple500 /><MdOutlineStarPurple500 /></span> <span className='bor5'>10 reviews</span></p>
                    <p className='bor6'>View larger map</p>
                </div>
            </div>
            <div className="contactAddress">
                <div className="address1">
                    <h3 className='a1'>Store in India</h3>
                    <p className='a2'>
                        A-3456, A-4389, ECR , Chennai
                        <br />Tamilnadu
                    </p>
                    <p className='a3'>
                        Mob_Store_Chennai@Gmail.com
                        <br />
                        +91 80 8975 7777
                    </p>
                </div>
                <div className="address2">
                    <h3 className='a1'>Store in India</h3>
                    <p className='a2'>
                        B-233, B-244, Beach Road, Mumbai
                        <br /> Maharashtra
                    </p>
                    <p className='a3'>
                        Mob_Store_Mumbai@Gmail.com
                        <br />
                        +91 99 3456 7777
                    </p>
                </div>
            </div>

            <div className="contactform">
                <h3 className='form1'>Get In Touch</h3>
                <form className='form2' onSubmit={handleSubmit}>
                    <input type="text" placeholder="Name *" value={name} onChange={(e) => setname(e.target.value)} required  />
                    <input
                        type="email" placeholder="Email address *"  value={email} onChange={(e) => setEmail(e.target.value)} required />
                    <textarea className='form3'
                        rows={10} cols={40} placeholder="Your Message" value={message} onChange={(e) => setmessage(e.target.value)}/>
                    <button className='form4' type="submit">Submit</button>
                </form>
            </div>
        </>

    )
}

export default Contactpage