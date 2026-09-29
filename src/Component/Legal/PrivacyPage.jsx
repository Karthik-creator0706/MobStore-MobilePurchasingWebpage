import React from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import "./PrivacyPage.css";

const UPDATED = "30 September 2026";

// Describes what this site actually stores — keep it in step with the code if that changes.
const sections = [
  {
    id: "privacy",
    title: "Privacy policy",
    blocks: [
      {
        heading: "What we collect",
        items: [
          "Account details: your name, email address and password when you register. Passwords are stored as a hash, never as plain text.",
          "Messages you send us through the Contact page: name, email, optional phone number, topic and message.",
          "Newsletter sign-ups: your email address and the date you joined.",
        ],
      },
      {
        heading: "Where it's stored",
        items: [
          "This is a demo store: everything — accounts, orders, messages and sign-ups — is saved only in your own browser. Nothing is sent to a server.",
          "Your login session, cart, wishlist, recently viewed phones and delivery address are saved separately for each account.",
          "Your light / dark mode choice.",
          "You can remove all of this by clearing this site's data in your browser settings.",
        ],
      },
      {
        heading: "How we use it",
        items: [
          "To let you log in and keep your cart and wishlist between visits.",
          "To reply to your messages and deliver your orders.",
          "To send the newsletter, only if you signed up for it.",
          "We don't sell your personal data to anyone.",
        ],
      },
      {
        heading: "Your choices",
        items: [
          "You can ask us to see, correct or delete the details we hold about you through the Contact page.",
          "To stop the newsletter, contact us and we'll remove your email.",
        ],
      },
    ],
  },
  {
    id: "terms",
    title: "Terms of use",
    blocks: [
      {
        heading: "Prices and products",
        items: [
          "All prices are in Indian rupees (₹). Specifications are shown for the launch model and may vary by variant — please check the brand's official page for exact details.",
          "Product images are for illustration.",
        ],
      },
      {
        heading: "Delivery",
        items: ["Delivery is free on all orders over ₹10,000."],
      },
      {
        heading: "Returns and refunds",
        items: ["If you're not happy with your phone, we return your money within 30 days of purchase."],
      },
      {
        heading: "Payments",
        items: ["We accept UPI, debit and credit cards (Visa, Mastercard, RuPay) and net banking."],
      },
      {
        heading: "Your account",
        items: [
          "Keep your password private. You're responsible for activity on your account.",
          "Each account can hold up to 10 of the same phone in the cart.",
        ],
      },
    ],
  },
];

function PrivacyPage() {
  return (
    <div className="lgPage">
      <Link to="/" className="lgBack"><FiArrowLeft /> Back to the store</Link>
      <h1>Privacy &amp; Terms</h1>
      <p className="lgUpdated">Last updated {UPDATED}</p>

      <nav className="lgToc" aria-label="On this page">
        {sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}
        <Link to="/Contact">Questions? Contact us</Link>
      </nav>

      {sections.map((section) => (
        <section key={section.id} id={section.id} className="lgSection">
          <h2>{section.title}</h2>
          {section.blocks.map((block) => (
            <div key={block.heading} className="lgBlock">
              <h3>{block.heading}</h3>
              <ul>
                {block.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}

export default PrivacyPage;
