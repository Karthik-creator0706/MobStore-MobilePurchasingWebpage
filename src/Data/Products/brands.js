// Display order and names for brands; the key is the brand as written in products.js
export const brandNames = {
  Apple: "Apple",
  Samsung: "Samsung",
  Oneplus: "OnePlus",
  Google: "Google Pixel",
  Vivo: "Vivo",
  Oppo: "Oppo",
  IQOO: "iQOO",
  Xiaomi: "Xiaomi",
  Realme: "Realme",
  Asus: "Asus ROG",
  Nothing: "Nothing",
};

export const brandLabel = (brand) => brandNames[brand] || brand;

// link to the shop filtered to one or more brands
export const shopBrandUrl = (...brands) =>
  `/Shop?${brands.map((b) => `brand=${encodeURIComponent(b)}`).join("&")}`;
