import phones from "./products";
import accessories from "./accessories";

// everything the store sells. Use products.js alone where only phones make sense (shop filters, compare).
const catalog = [...phones, ...accessories];

export const isAccessory = (product) => product?.type === "accessory";

export const findProduct = (id) => catalog.find((p) => p.id === id);

export default catalog;
