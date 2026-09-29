import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  FiPhone, FiMail, FiMapPin, FiClock, FiSend, FiCheckCircle, FiAlertCircle, FiNavigation, FiChevronDown,
} from "react-icons/fi";

import { postJson } from "../../App/api";
import mapImage from "../../Assets/Map.jpg.png";
import "./Contactpage.css";

const SUPPORT_PHONE = { label: "+91 77777 66666", href: "tel:+917777766666" };
const SUPPORT_EMAIL = "Mob_Store@Gmail.com";

const directions = (address) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

const stores = [
  {
    city: "Chennai",
    name: "Mob_Store Chennai",
    address: "A-3456, A-4389, Near ECR Beach, East Coast Road, Chennai 600061, Tamil Nadu",
    email: "Mob_Store_Chennai@Gmail.com",
    phone: { label: "+91 80 8975 7777", href: "tel:+918089757777" },
    rating: "4.8",
    reviews: "10 reviews",
  },
  {
    city: "Mumbai",
    name: "Mob_Store Mumbai",
    address: "B-233, B-244, Beach Road, Mumbai, Maharashtra",
    email: "Mob_Store_Mumbai@Gmail.com",
    phone: { label: "+91 99 3456 7777", href: "tel:+919934567777" },
  },
];

const topics = ["Order or delivery", "Product question", "Returns & refunds", "Payments", "Something else"];

// answers follow the store's promises used across the site
const faqs = [
  {
    q: "How much does delivery cost?",
    a: "Delivery is free on all orders over ₹10,000 — which includes every phone in our store.",
  },
  {
    q: "Can I return a phone?",
    a: "Yes. If you're not happy, we return your money within 30 days of purchase.",
  },
  {
    q: "Which payment methods do you accept?",
    a: "UPI, debit and credit cards, and net banking. All payments are fully protected.",
  },
  {
    q: "When can I reach customer support?",
    a: `Any time — our support team is available 24/7 by phone on ${SUPPORT_PHONE.label} or by email at ${SUPPORT_EMAIL}.`,
  },
  {
    q: "Can I see a phone before buying?",
    a: "Of course. Visit our Chennai or Mumbai store to try the latest phones in person.",
  },
];

const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
const isPhone = (value) => !value.trim() || /^[+\d][\d\s-]{7,15}$/.test(value.trim());

function ContactPage() {
  const user = useSelector((state) => state.auth.currentUser);
  const { hash } = useLocation();

  // links like /Contact#stores (footer "Find a Store") jump to that section
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [hash]);
  const blank = { name: user?.username || "", email: user?.email || "", phone: "", topic: topics[0], message: "" };
  const [form, setForm] = useState(blank);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const [serverError, setServerError] = useState("");

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((errs) => ({ ...errs, [field]: undefined }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Please enter your name";
    if (!isEmail(form.email)) errs.email = "Please enter a valid email address";
    if (!isPhone(form.phone)) errs.phone = "Please enter a valid phone number";
    if (form.message.trim().length < 10) errs.message = "Please write at least 10 characters";
    return errs;
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("sending");
    try {
      await postJson("/messages", {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        topic: form.topic,
        message: form.message.trim(),
        userId: user?.id ?? null,
        status: "new",
        createdAt: new Date().toISOString(),
      });
      setStatus("sent");
    } catch (err) {
      setServerError(err.message);
      setStatus("failed");
    }
  };

  const reset = () => {
    setForm(blank);
    setErrors({});
    setStatus("idle");
  };

  const field = (name) => ({
    id: `contact-${name}`,
    value: form[name],
    onChange: set(name),
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  const errorFor = (name) =>
    errors[name] && <p className="ctError" id={`contact-${name}-error`}>{errors[name]}</p>;

  return (
    <div className="ctPage">
      {/* ---------- header ---------- */}
      <div className="ctHead">
        <nav className="ctCrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> <span>/</span> <span>Contact</span>
        </nav>
        <h1>Contact us</h1>
        <p>Questions about a phone, an order or a return? We're here to help, any time.</p>
      </div>

      <ul className="ctQuick">
        <li>
          <a href={SUPPORT_PHONE.href}>
            <span className="ctIcon"><FiPhone /></span>
            <div><small>Call us</small><strong>{SUPPORT_PHONE.label}</strong></div>
          </a>
        </li>
        <li>
          <a href={`mailto:${SUPPORT_EMAIL}`}>
            <span className="ctIcon"><FiMail /></span>
            <div><small>Email us</small><strong>{SUPPORT_EMAIL}</strong></div>
          </a>
        </li>
        <li>
          <a href="#stores">
            <span className="ctIcon"><FiMapPin /></span>
            <div><small>Visit us</small><strong>Chennai &amp; Mumbai</strong></div>
          </a>
        </li>
        <li>
          <div className="ctQuickStatic">
            <span className="ctIcon"><FiClock /></span>
            <div><small>Support hours</small><strong>24/7, every day</strong></div>
          </div>
        </li>
      </ul>

      <div className="ctMain">
        {/* ---------- form ---------- */}
        <section className="ctFormCard" aria-labelledby="ct-form-title">
          {status === "sent" ? (
            <div className="ctSent" role="status">
              <span className="ctSentIcon"><FiCheckCircle /></span>
              <h2>Message sent!</h2>
              <p>
                Thanks, {form.name.trim().split(" ")[0]}. We'll reply to <strong>{form.email.trim()}</strong> as soon
                as we can.
              </p>
              <button className="ctBtn ctBtnGhost" onClick={reset}>Send another message</button>
            </div>
          ) : (
            <>
              <h2 id="ct-form-title">Send us a message</h2>
              <p className="ctFormLead">Fill in the form and our team will get back to you.</p>
              <form onSubmit={submit} noValidate>
                <div className="ctRow">
                  <div className="ctField">
                    <label htmlFor="contact-name">Name *</label>
                    <input type="text" autoComplete="name" {...field("name")} />
                    {errorFor("name")}
                  </div>
                  <div className="ctField">
                    <label htmlFor="contact-email">Email *</label>
                    <input type="email" autoComplete="email" {...field("email")} />
                    {errorFor("email")}
                  </div>
                </div>
                <div className="ctRow">
                  <div className="ctField">
                    <label htmlFor="contact-phone">Phone <span>(optional)</span></label>
                    <input type="tel" autoComplete="tel" {...field("phone")} />
                    {errorFor("phone")}
                  </div>
                  <div className="ctField">
                    <label htmlFor="contact-topic">Topic</label>
                    <div className="ctSelect">
                      <select {...field("topic")}>
                        {topics.map((t) => <option key={t}>{t}</option>)}
                      </select>
                      <FiChevronDown aria-hidden="true" />
                    </div>
                  </div>
                </div>
                <div className="ctField">
                  <label htmlFor="contact-message">Message *</label>
                  <textarea rows={6} placeholder="How can we help?" {...field("message")} />
                  {errorFor("message")}
                </div>

                {status === "failed" && (
                  <p className="ctServerError" role="alert"><FiAlertCircle /> {serverError}</p>
                )}

                <button className="ctBtn ctBtnPrimary" type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : <>Send message <FiSend /></>}
                </button>
              </form>
            </>
          )}
        </section>

        {/* ---------- stores ---------- */}
        <aside className="ctStores" id="stores" aria-label="Our stores">
          <div className="ctMap">
            <img src={mapImage} alt="Map of Chennai" />
            <div className="ctMapCard">
              <strong>{stores[0].name}</strong>
              <span className="ctRating">
                {stores[0].rating} <span aria-hidden="true">★★★★★</span> <small>{stores[0].reviews}</small>
              </span>
              <a href={directions(stores[0].address)} target="_blank" rel="noreferrer">View larger map</a>
            </div>
          </div>

          {stores.map((store) => (
            <article className="ctStore" key={store.city}>
              <h3>{store.name}</h3>
              <p className="ctStoreLine"><FiMapPin /> {store.address}</p>
              <p className="ctStoreLine"><FiPhone /> <a href={store.phone.href}>{store.phone.label}</a></p>
              <p className="ctStoreLine"><FiMail /> <a href={`mailto:${store.email}`}>{store.email}</a></p>
              <a className="ctDirections" href={directions(store.address)} target="_blank" rel="noreferrer">
                <FiNavigation /> Get directions
              </a>
            </article>
          ))}
        </aside>
      </div>

      {/* ---------- FAQ ---------- */}
      <section className="ctFaq">
        <h2>Frequently asked questions</h2>
        <div className="ctFaqList">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q} <FiChevronDown aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
