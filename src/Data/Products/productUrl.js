// Product page links look like /Product/8/apple-iphone-17-pro — the id finds the phone,
// the name part is only there to make the link readable.
const slugify = (text) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export const productUrl = (product) => `/Product/${product.id}/${slugify(`${product.brand} ${product.series}`)}`;
