import React, { useState } from 'react';
import "./Footer.css";
import { Link } from "react-router-dom";
import { request, postJson } from "../../App/api";

import Logo1 from "../../Assets/Logo/Logo_1.jpg"

import { FaCcVisa, FaCcMastercard } from "react-icons/fa";
import { BsBank } from "react-icons/bs";
import { FiMapPin, FiMail, FiPhone, FiSend, FiCheckCircle, FiArrowUp, FiShield } from "react-icons/fi";

// matches the payment methods promised across the site: UPI, cards and net banking
const payments = [
    { label: "UPI", icon: null },
    { label: "Visa", icon: <FaCcVisa /> },
    { label: "Mastercard", icon: <FaCcMastercard /> },
    { label: "RuPay", icon: null },
    { label: "Net banking", icon: <BsBank /> },
];

const columns = [
    {
        title: "Company",
        links: [
            { label: "About Us", to: "/About" },
            { label: "Categories", to: "/Categories" },
            { label: "Contact Us", to: "/Contact" },
            { label: "Privacy & Terms", to: "/Privacy" },
        ],
    },
    {
        title: "Brands",
        links: [
            { label: "Samsung", to: "/Shop?brand=Samsung" },
            { label: "iPhone", to: "/Shop?brand=Apple" },
            { label: "Vivo", to: "/Shop?brand=Vivo" },
            { label: "OnePlus", to: "/Shop?brand=Oneplus" },
            { label: "Oppo", to: "/Shop?brand=Oppo" },
            { label: "Shop All", to: "/Shop" },
        ],
    },
    {
        title: "Help",
        links: [
            { label: "Customer Service", to: "/Contact" },
            { label: "Find a Store", to: "/Contact#stores" },
            { label: "My Orders", to: "/Orders" },
            { label: "My Cart", to: "/Cart" },
            { label: "Wishlist", to: "/WhishList" },
            { label: "Store Admin", to: "/Admin/Orders" },
        ],
    },
];

function Footer() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState(null);
    const [sending, setSending] = useState(false);

    // saves the email in the in-browser database (subscribers)
    const handleSubscribe = async (e) => {
        e.preventDefault();
        const address = email.trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
            setStatus({ ok: false, text: "Please enter a valid email address" });
            return;
        }
        setSending(true);
        try {
            const existing = await request(`/subscribers?email=${encodeURIComponent(address)}`);
            if (existing.length === 0) {
                await postJson("/subscribers", { email: address, createdAt: new Date().toISOString() });
                setStatus({ ok: true, text: "You're subscribed! Watch your inbox for the latest launches." });
            } else {
                setStatus({ ok: true, text: "You're already subscribed — thanks for staying with us!" });
            }
            setEmail("");
        } catch (err) {
            setStatus({ ok: false, text: err.message });
        } finally {
            setSending(false);
        }
    };

    return (
        <footer className='siteFooter'>
            <div className='footerGlow' aria-hidden="true"></div>

            {/* newsletter */}
            <div className='footerNews'>
                <div className='footerNewsText'>
                    <h3>Stay ahead of every launch</h3>
                    <p>Be the first to get the latest news about smartphones, trends and much more!</p>
                </div>
                <form className='footerNewsForm' onSubmit={handleSubscribe} noValidate>
                    <div className='footerNewsInput'>
                        <FiMail />
                        <input
                            type="email"
                            placeholder="Your email address"
                            value={email}
                            onChange={(e) => { setEmail(e.target.value); setStatus(null); }}
                            aria-label="Email address"
                        />
                        <button type="submit" disabled={sending}>{sending ? "Joining…" : <>Join <FiSend /></>}</button>
                    </div>
                    {status && (
                        <p className={`footerNewsStatus ${status.ok ? 'ok' : 'error'}`} role="status">
                            {status.ok && <FiCheckCircle />} {status.text}
                        </p>
                    )}
                </form>
            </div>

            {/* main */}
            <div className='footerMain'>
                <div className='footerBrand'>
                    <Link to="/" className='footerLogo' aria-label="MobStore home">
                        <img src={Logo1} alt="mob" />
                    </Link>
                    <ul className='footerContact'>
                        <li><FiMapPin /> <span>A-3456, A-4389, Near ECR Beach, East Coast Road, Chennai 600061, Tamil Nadu</span></li>
                        <li><FiMail /> <a href="mailto:Mob_Store@Gmail.com">Mob_Store@Gmail.com</a></li>
                        <li><FiPhone /> <a href="tel:+917777766666">+91-7777766666</a></li>
                    </ul>
                </div>

                {columns.map((column) => (
                    <div className='footerCol' key={column.title}>
                        <h5>{column.title}</h5>
                        <ul>
                            {column.links.map((link) => (
                                <li key={link.label}>
                                    <Link to={link.to}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}

                <div className='footerCol footerPay'>
                    <h5>Secure Payments</h5>
                    <p><FiShield /> Your payment details are always protected</p>
                    <ul className='footerPayIcons' aria-label="Accepted payment methods">
                        {payments.map((p) => (
                            <li key={p.label}>{p.icon}{p.label}</li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className='footerWatermark' aria-hidden="true">MOB STORE</div>

            {/* bottom bar */}
            <div className='footerBottom'>
                <p>
                    © 2025 Mob_Store. All Rights Reserved | Made by <span className='footerMaker'>Karthikeyaan</span>
                </p>
                <div className='footerSelects'>
                    <button
                        className='footerTop'
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        aria-label="Back to top"
                    >
                        <FiArrowUp />
                    </button>
                </div>
            </div>
        </footer>
    )
}

export default Footer;
