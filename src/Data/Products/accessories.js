import airpods from "../../Assets/Accessories/airpods.webp";
import appleAirpodsPro from "../../Assets/Accessories/apple-airpods-pro.webp";
import appleAirpodsMax from "../../Assets/Accessories/apple-airpods-max.webp";
import appleEarpods from "../../Assets/Accessories/apple-earpods.webp";
import appleMagsafe from "../../Assets/Accessories/apple-magsafe.webp";
import appleAdapter from "../../Assets/Accessories/apple-adapter.webp";
import appleLightning from "../../Assets/Accessories/apple-lightning.webp";
import appleWatchUltra from "../../Assets/Accessories/apple-watch-ultra.webp";
import appleWatch8 from "../../Assets/Accessories/apple-watch-8.webp";
import appleAirtag from "../../Assets/Accessories/apple-airtag.webp";
import samsungBuds2Pro from "../../Assets/Accessories/samsung-buds2-pro.webp";
import samsungBudsPlus from "../../Assets/Accessories/samsung-buds-plus.webp";
import samsungBuds from "../../Assets/Accessories/samsung-buds.webp";
import samsung25w from "../../Assets/Accessories/samsung-25w.webp";
import samsungWireless from "../../Assets/Accessories/samsung-wireless.webp";
import samsungPb20 from "../../Assets/Accessories/samsung-pb20.webp";
import samsungPb10 from "../../Assets/Accessories/samsung-pb10.webp";
import samsungWatch from "../../Assets/Accessories/samsung-watch.webp";
import samsungFit2 from "../../Assets/Accessories/samsung-fit2.webp";
import samsungSmarttag2 from "../../Assets/Accessories/samsung-smarttag2.webp";
import samsungSmarttag from "../../Assets/Accessories/samsung-smarttag.webp";
import oneplusDashCable from "../../Assets/Accessories/oneplus-dash-cable.webp";
import oneplusDash from "../../Assets/Accessories/oneplus-dash.webp";
import googleBudsPro from "../../Assets/Accessories/google-buds-pro.webp";
import googleWatch from "../../Assets/Accessories/google-watch.webp";
import oppoEnco from "../../Assets/Accessories/oppo-enco.webp";
import oppo80w from "../../Assets/Accessories/oppo-80w.webp";
import xiaomiHybrid from "../../Assets/Accessories/xiaomi-hybrid.webp";
import xiaomiPiston from "../../Assets/Accessories/xiaomi-piston.webp";
import xiaomiBandcharger from "../../Assets/Accessories/xiaomi-bandcharger.webp";
import xiaomiPb50 from "../../Assets/Accessories/xiaomi-pb50.webp";
import xiaomiPbpro from "../../Assets/Accessories/xiaomi-pbpro.webp";
import powerbankMi from "../../Assets/Accessories/powerbank-mi.webp";
import xiaomiBand6 from "../../Assets/Accessories/xiaomi-band6.webp";
import xiaomiBand4 from "../../Assets/Accessories/xiaomi-band4.webp";
import xiaomiBand2 from "../../Assets/Accessories/xiaomi-band2.webp";
import asusZenwatch from "../../Assets/Accessories/asus-zenwatch.webp";
import nothingEar2 from "../../Assets/Accessories/nothing-ear2.webp";
import nothingEar1 from "../../Assets/Accessories/nothing-ear1.webp";
import nothingEar1Black from "../../Assets/Accessories/nothing-ear1-black.webp";
import nothingStick from "../../Assets/Accessories/nothing-stick.webp";
import credits from "./accessoryCredits";
import photos from "./accessoryPhotos";
import { brandLabel, brandNames } from "./brands";

// the groups, in display order. keywords: extra words the search box understands for the group
export const ACCESSORY_TYPES = [
  { id: "audio", label: "Earphones & headphones", keywords: "earphone earphones headphone headphones headset earbud earbuds buds tws audio" },
  { id: "charging", label: "Chargers & cables", keywords: "charger chargers charging cable cables adapter wire" },
  { id: "power", label: "Power banks", keywords: "powerbank powerbanks power banks battery portable charger" },
  { id: "watches", label: "Watches & bands", keywords: "watch watches smartwatch smartwatches smart band bands fitness wearable" },
  { id: "trackers", label: "Trackers", keywords: "tracker trackers tag tags key finder" },
];

export const accessoryType = (id) => ACCESSORY_TYPES.find((t) => t.id === id);

// link to the accessories page, filtered by group and/or company
export const accessoriesUrl = (type, brand) => {
  const query = new URLSearchParams({ ...(brand && { brand }), ...(type && { type }) }).toString();
  return `/Accessories${query ? `?${query}` : ""}`;
};

// phone brands carry a range name ("Google Pixel", "Asus ROG"); accessories show the plain company name
const plainNames = { Google: "Google", Asus: "Asus" };
export const companyName = (brand) => plainNames[brand] || brandLabel(brand);

// Accessories of the companies whose phones we sell; `brand` is written as in products.js, `kind` is a group id above.
// Phones use ids 1–999, accessories start at 1001.
// `image` is the light picture for lists, `photo` the large HD one for the product page.
// PRICES ARE STARTING VALUES: check them against your own stock before selling.
const list = [
  // Apple
  {
    id: 1001, kind: "audio", brand: "Apple", series: "AirPods 4", image: airpods, price: 12900,
    about: "Open-fit wireless earbuds with a pocket-size charging case.",
    facts: [["Type", "Wireless earbuds"], ["Connection", "Bluetooth"], ["Colour", "White"]], photo: photos["airpods"], credit: credits["airpods"],
  },
  {
    id: 1002, kind: "audio", brand: "Apple", series: "AirPods Pro (2nd generation)", image: appleAirpodsPro, price: 24900,
    about: "In-ear wireless earbuds with active noise cancellation and soft silicone tips.",
    facts: [["Type", "Wireless earbuds"], ["Connection", "Bluetooth"], ["Noise cancellation", "Yes"], ["Colour", "White"]], photo: photos["apple-airpods-pro"], credit: credits["apple-airpods-pro"],
  },
  {
    id: 1003, kind: "audio", brand: "Apple", series: "AirPods Max", image: appleAirpodsMax, price: 59900,
    about: "Over-ear wireless headphones with noise cancellation and a breathable mesh headband.",
    facts: [["Type", "Over-ear headphones"], ["Connection", "Bluetooth"], ["Noise cancellation", "Yes"], ["Colour", "Space Grey"]], photo: photos["apple-airpods-max"], credit: credits["apple-airpods-max"],
  },
  {
    id: 1004, kind: "audio", brand: "Apple", series: "EarPods", image: appleEarpods, price: 1900,
    about: "Classic wired earphones with a remote for calls and music.",
    facts: [["Type", "Wired earphones"], ["Plug", "Check that the plug fits your iPhone before ordering"], ["Colour", "White"]], photo: photos["apple-earpods"], credit: credits["apple-earpods"],
  },
  {
    id: 1005, kind: "charging", brand: "Apple", series: "MagSafe Charger", image: appleMagsafe, price: 4500,
    about: "A magnetic wireless charger that snaps into place on the back of your iPhone.",
    facts: [["Type", "Wireless charger"], ["Works with", "iPhone 12 and later"], ["Cable", "USB-C"], ["Colour", "White"]], photo: photos["apple-magsafe"], credit: credits["apple-magsafe"],
  },
  {
    id: 1006, kind: "charging", brand: "Apple", series: "USB Power Adapter", image: appleAdapter, price: 1900,
    about: "A compact wall charger for charging an iPhone with a USB cable. The cable is sold separately.",
    facts: [["Type", "Wall charger"], ["Port", "USB-A"], ["Colour", "White"]], photo: photos["apple-adapter"], credit: credits["apple-adapter"],
  },
  {
    id: 1007, kind: "charging", brand: "Apple", series: "Lightning Cable", image: appleLightning, price: 1900,
    about: "Charges and syncs iPhones that have a Lightning port.",
    facts: [["Type", "Charging cable"], ["Works with", "iPhone 14 and earlier"], ["Colour", "White"]], photo: photos["apple-lightning"], credit: credits["apple-lightning"],
  },
  {
    id: 1008, kind: "watches", brand: "Apple", series: "Watch Ultra 2", image: appleWatchUltra, price: 89900,
    about: "A tough titanium smartwatch with a very bright screen, made for sport and outdoors.",
    facts: [["Type", "Smartwatch"], ["Works with", "iPhone"], ["Case", "49 mm titanium"], ["Strap", "Trail Loop"]], photo: photos["apple-watch-ultra"], credit: credits["apple-watch-ultra"],
  },
  {
    id: 1009, kind: "watches", brand: "Apple", series: "Watch Series 8", image: appleWatch8, price: 45900,
    about: "A smartwatch for calls, fitness and heart health, with a sport band.",
    facts: [["Type", "Smartwatch"], ["Works with", "iPhone"], ["Colour", "Midnight"]], photo: photos["apple-watch-8"], credit: credits["apple-watch-8"],
  },
  {
    id: 1010, kind: "trackers", brand: "Apple", series: "AirTag", image: appleAirtag, price: 3490,
    about: "Clip it to your keys or bag and find them with your iPhone.",
    facts: [["Type", "Item tracker"], ["Works with", "iPhone"], ["Battery", "Replaceable CR2032"]], photo: photos["apple-airtag"], credit: credits["apple-airtag"],
  },
  // Samsung
  {
    id: 1011, kind: "audio", brand: "Samsung", series: "Galaxy Buds2 Pro", image: samsungBuds2Pro, price: 17999,
    about: "Small in-ear earbuds with noise cancellation and a soft matte finish.",
    facts: [["Type", "Wireless earbuds"], ["Connection", "Bluetooth"], ["Noise cancellation", "Yes"], ["Colour", "Lavender"]], photo: photos["samsung-buds2-pro"], credit: credits["samsung-buds2-pro"],
  },
  {
    id: 1012, kind: "audio", brand: "Samsung", series: "Galaxy Buds+", image: samsungBudsPlus, price: 11990,
    about: "Comfortable earbuds with a long battery life and a pocket-size case.",
    facts: [["Type", "Wireless earbuds"], ["Connection", "Bluetooth"], ["Colour", "Blue"]], photo: photos["samsung-buds-plus"], credit: credits["samsung-buds-plus"],
  },
  {
    id: 1013, kind: "audio", brand: "Samsung", series: "Galaxy Buds", image: samsungBuds, price: 9990,
    about: "Light in-ear earbuds that charge in their own case.",
    facts: [["Type", "Wireless earbuds"], ["Connection", "Bluetooth"], ["Colour", "White"]], photo: photos["samsung-buds"], credit: credits["samsung-buds"],
  },
  {
    id: 1014, kind: "charging", brand: "Samsung", series: "25W USB-C Charger", image: samsung25w, price: 1699,
    about: "Super Fast Charging for Galaxy phones. The cable is sold separately.",
    facts: [["Type", "Wall charger"], ["Power", "25W"], ["Port", "USB-C"], ["Model", "EP-TA800"], ["Colour", "White"]], photo: photos["samsung-25w"], credit: credits["samsung-25w"],
  },
  {
    id: 1015, kind: "charging", brand: "Samsung", series: "Wireless Charger Pad", image: samsungWireless, price: 2999,
    about: "Put your Galaxy phone on the pad and it charges, with no cable to plug in.",
    facts: [["Type", "Wireless charger"], ["Works with", "Phones that support wireless charging"], ["Colour", "Black"]], photo: photos["samsung-wireless"], credit: credits["samsung-wireless"],
  },
  {
    id: 1016, kind: "power", brand: "Samsung", series: "45W Battery Pack 20,000 mAh", image: samsungPb20, price: 4999,
    about: "A large power bank that charges up to three devices at once.",
    facts: [["Type", "Power bank"], ["Capacity", "20,000 mAh"], ["Power", "45W"], ["Ports", "3 × USB-C"], ["Model", "EB-P4520"], ["Colour", "Beige"]], photo: photos["samsung-pb20"], credit: credits["samsung-pb20"],
  },
  {
    id: 1017, kind: "power", brand: "Samsung", series: "Battery Pack 10,000 mAh", image: samsungPb10, price: 2499,
    about: "A slim metal power bank with fast charging.",
    facts: [["Type", "Power bank"], ["Capacity", "10,000 mAh"], ["Model", "EB-P1100C"], ["Colour", "Silver"]], photo: photos["samsung-pb10"], credit: credits["samsung-pb10"],
  },
  {
    id: 1018, kind: "watches", brand: "Samsung", series: "Galaxy Watch", image: samsungWatch, price: 19990,
    about: "A round smartwatch with a turning bezel. The charging dock is in the picture.",
    facts: [["Type", "Smartwatch"], ["Connection", "Bluetooth"], ["Colour", "Black"]], photo: photos["samsung-watch"], credit: credits["samsung-watch"],
  },
  {
    id: 1019, kind: "watches", brand: "Samsung", series: "Galaxy Fit2", image: samsungFit2, price: 3999,
    about: "A light fitness band with a bright colour screen.",
    facts: [["Type", "Fitness band"], ["Connection", "Bluetooth"], ["Colour", "Black"]], photo: photos["samsung-fit2"], credit: credits["samsung-fit2"],
  },
  {
    id: 1020, kind: "trackers", brand: "Samsung", series: "Galaxy SmartTag2", image: samsungSmarttag2, price: 2799,
    about: "Clip it to your keys or bag and find them with your Galaxy phone.",
    facts: [["Type", "Item tracker"], ["Works with", "Samsung Galaxy phones"], ["Battery", "Replaceable CR2032"], ["Colour", "White"]], photo: photos["samsung-smarttag2"], credit: credits["samsung-smarttag2"],
  },
  {
    id: 1021, kind: "trackers", brand: "Samsung", series: "Galaxy SmartTag", image: samsungSmarttag, price: 1999,
    about: "A small tracker with a key-ring hole, for keys, bags and pets.",
    facts: [["Type", "Item tracker"], ["Works with", "Samsung Galaxy phones"], ["Battery", "Replaceable CR2032"], ["Colour", "Black"]], photo: photos["samsung-smarttag"], credit: credits["samsung-smarttag"],
  },
  // Oneplus
  {
    id: 1022, kind: "charging", brand: "Oneplus", series: "Dash Charger with USB-C Cable", image: oneplusDashCable, price: 1999,
    about: "The fast Dash charger with the red OnePlus USB-C cable.",
    facts: [["Type", "Wall charger"], ["Power", "20W"], ["In the box", "Charger and USB-C cable"]], photo: photos["oneplus-dash-cable"], credit: credits["oneplus-dash-cable"],
  },
  {
    id: 1023, kind: "charging", brand: "Oneplus", series: "Dash Power Adapter", image: oneplusDash, price: 1299,
    about: "Fast charging for OnePlus phones, with an Indian plug. The cable is sold separately.",
    facts: [["Type", "Wall charger"], ["Power", "20W"], ["Port", "USB-A"], ["Colour", "White"]], photo: photos["oneplus-dash"], credit: credits["oneplus-dash"],
  },
  // Google
  {
    id: 1024, kind: "audio", brand: "Google", series: "Pixel Buds Pro", image: googleBudsPro, price: 19990,
    about: "In-ear earbuds with noise cancellation, made to pair quickly with a Pixel phone.",
    facts: [["Type", "Wireless earbuds"], ["Connection", "Bluetooth"], ["Noise cancellation", "Yes"], ["Colour", "Coral"]], photo: photos["google-buds-pro"], credit: credits["google-buds-pro"],
  },
  {
    id: 1025, kind: "watches", brand: "Google", series: "Pixel Watch", image: googleWatch, price: 29990,
    about: "A round smartwatch with a domed glass screen and a soft sport band.",
    facts: [["Type", "Smartwatch"], ["Works with", "Android phones"], ["Strap", "Active Band"]], photo: photos["google-watch"], credit: credits["google-watch"],
  },
  // Oppo
  {
    id: 1026, kind: "audio", brand: "Oppo", series: "Enco X3", image: oppoEnco, price: 14999,
    about: "In-ear earbuds with noise cancellation, in a leather-look charging case.",
    facts: [["Type", "Wireless earbuds"], ["Connection", "Bluetooth"], ["Noise cancellation", "Yes"], ["Colour", "White"]], photo: photos["oppo-enco"], credit: credits["oppo-enco"],
  },
  {
    id: 1027, kind: "charging", brand: "Oppo", series: "SUPERVOOC 80W Charger", image: oppo80w, price: 2499,
    about: "Very fast charging for Oppo phones that support SUPERVOOC. The cable is sold separately.",
    facts: [["Type", "Wall charger"], ["Power", "80W"], ["Port", "USB-A"], ["Colour", "White"]], photo: photos["oppo-80w"], credit: credits["oppo-80w"],
  },
  // Xiaomi
  {
    id: 1028, kind: "audio", brand: "Xiaomi", series: "Mi Hybrid Dual Driver Earphones", image: xiaomiHybrid, price: 1299,
    about: "Wired in-ear earphones with two drivers in each ear for clear sound.",
    facts: [["Type", "Wired earphones"], ["Plug", "3.5 mm"], ["Colour", "Black and silver"]], photo: photos["xiaomi-hybrid"], credit: credits["xiaomi-hybrid"],
  },
  {
    id: 1029, kind: "audio", brand: "Xiaomi", series: "Mi Piston Earphones", image: xiaomiPiston, price: 999,
    about: "Wired metal earphones with a remote, in a neat storage case.",
    facts: [["Type", "Wired earphones"], ["Plug", "3.5 mm"], ["Colour", "Black and gold"]], photo: photos["xiaomi-piston"], credit: credits["xiaomi-piston"],
  },
  {
    id: 1030, kind: "charging", brand: "Xiaomi", series: "Mi Band 4 Charger", image: xiaomiBandcharger, price: 399,
    about: "A replacement USB charging cable for the Mi Band 4.",
    facts: [["Type", "Band charger"], ["Fits", "Mi Band 4 only"], ["Connector", "USB-A"]], photo: photos["xiaomi-bandcharger"], credit: credits["xiaomi-bandcharger"],
  },
  {
    id: 1031, kind: "power", brand: "Xiaomi", series: "Mi 50W Power Bank 20,000 mAh", image: xiaomiPb50, price: 3999,
    about: "A large, powerful power bank that can also charge many laptops.",
    facts: [["Type", "Power bank"], ["Capacity", "20,000 mAh"], ["Power", "50W"], ["Colour", "Black"]], photo: photos["xiaomi-pb50"], credit: credits["xiaomi-pb50"],
  },
  {
    id: 1032, kind: "power", brand: "Xiaomi", series: "Mi Power Bank Pro 10,000 mAh", image: xiaomiPbpro, price: 1999,
    about: "A slim metal power bank with fast charging.",
    facts: [["Type", "Power bank"], ["Capacity", "10,000 mAh"], ["Colour", "Rose grey"]], photo: photos["xiaomi-pbpro"], credit: credits["xiaomi-pbpro"],
  },
  {
    id: 1033, kind: "power", brand: "Xiaomi", series: "Mi Power Bank, Gold", image: powerbankMi, price: 1499,
    about: "A metal power bank that charges two devices at once.",
    facts: [["Type", "Power bank"], ["Ports", "2 × USB-A"], ["Colour", "Gold"]], photo: photos["powerbank-mi"], credit: credits["powerbank-mi"],
  },
  {
    id: 1034, kind: "watches", brand: "Xiaomi", series: "Mi Band 6", image: xiaomiBand6, price: 3499,
    about: "A fitness band with a large edge-to-edge screen.",
    facts: [["Type", "Fitness band"], ["Connection", "Bluetooth"], ["Colour", "Black"]], photo: photos["xiaomi-band6"], credit: credits["xiaomi-band6"],
  },
  {
    id: 1035, kind: "watches", brand: "Xiaomi", series: "Mi Band 4", image: xiaomiBand4, price: 2299,
    about: "A fitness band with a colour touch screen and a long battery life.",
    facts: [["Type", "Fitness band"], ["Connection", "Bluetooth"], ["Colour", "Navy blue"]], photo: photos["xiaomi-band4"], credit: credits["xiaomi-band4"],
  },
  {
    id: 1036, kind: "watches", brand: "Xiaomi", series: "Mi Band 2", image: xiaomiBand2, price: 1299,
    about: "A simple fitness band that counts steps and tracks your heart rate.",
    facts: [["Type", "Fitness band"], ["Connection", "Bluetooth"], ["Colour", "Navy blue"]], photo: photos["xiaomi-band2"], credit: credits["xiaomi-band2"],
  },
  // Asus
  {
    id: 1037, kind: "watches", brand: "Asus", series: "ZenWatch", image: asusZenwatch, price: 14999,
    about: "A smartwatch with a curved glass screen and a brown leather strap.",
    facts: [["Type", "Smartwatch"], ["Works with", "Android phones"], ["Strap", "Brown leather"]], photo: photos["asus-zenwatch"], credit: credits["asus-zenwatch"],
  },
  // Nothing
  {
    id: 1038, kind: "audio", brand: "Nothing", series: "Ear (2)", image: nothingEar2, price: 9999,
    about: "See-through earbuds with noise cancellation and a clear charging case.",
    facts: [["Type", "Wireless earbuds"], ["Connection", "Bluetooth"], ["Noise cancellation", "Yes"], ["Colour", "White"]], photo: photos["nothing-ear2"], credit: credits["nothing-ear2"],
  },
  {
    id: 1039, kind: "audio", brand: "Nothing", series: "Ear (1), White", image: nothingEar1, price: 5999,
    about: "The first see-through Nothing earbuds, with noise cancellation.",
    facts: [["Type", "Wireless earbuds"], ["Connection", "Bluetooth"], ["Noise cancellation", "Yes"], ["Colour", "White"]], photo: photos["nothing-ear1"], credit: credits["nothing-ear1"],
  },
  {
    id: 1040, kind: "audio", brand: "Nothing", series: "Ear (1), Black", image: nothingEar1Black, price: 5999,
    about: "See-through earbuds with noise cancellation, in black.",
    facts: [["Type", "Wireless earbuds"], ["Connection", "Bluetooth"], ["Noise cancellation", "Yes"], ["Colour", "Black"]], photo: photos["nothing-ear1-black"], credit: credits["nothing-ear1-black"],
  },
  {
    id: 1041, kind: "audio", brand: "Nothing", series: "Ear (stick)", image: nothingStick, price: 6999,
    about: "Light half in-ear earbuds in a twist-to-open case.",
    facts: [["Type", "Wireless earbuds"], ["Connection", "Bluetooth"], ["Colour", "White"]], photo: photos["nothing-stick"], credit: credits["nothing-stick"],
  },
];

const accessories = list.map((item) => ({ ...item, type: "accessory" }));

// the companies that have accessories, in the same order as the phone brands
export const ACCESSORY_BRANDS = Object.keys(brandNames).filter((brand) => accessories.some((a) => a.brand === brand));

// picture on the company's tile; without one here, its first accessory is used
const covers = {
  Apple: appleAirpodsMax, Samsung: samsungBuds2Pro, Oneplus: oneplusDashCable, Oppo: oppoEnco, Xiaomi: xiaomiBand4, Nothing: nothingEar2,
};
export const accessoryCover = (brand) => covers[brand] || accessories.find((a) => a.brand === brand).image;

export default accessories;
