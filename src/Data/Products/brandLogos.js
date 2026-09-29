// Brand logo images, keyed by the brand as written in products.js
import appleLogo from "../../Assets/Brands/iphone.jpg";
import samsungLogo from "../../Assets/Brands/Samsung.jpg";
import oneplusLogo from "../../Assets/Brands/oneplus.jpg";
import pixelLogo from "../../Assets/Brands/Pixel.jpg";
import vivoLogo from "../../Assets/Brands/Vivo.jpg";
import oppoLogo from "../../Assets/Brands/oppo.jpg";
import iqooLogo from "../../Assets/Brands/iqoo.jpg";
import xiaomiLogo from "../../Assets/Brands/Mi.jpg";
import realmeLogo from "../../Assets/Brands/realme.jpg";
import asusLogo from "../../Assets/Brands/Asus.jpg";

// brands without a logo image (Nothing) show their name instead
export const brandLogos = {
  Apple: appleLogo,
  Samsung: samsungLogo,
  Oneplus: oneplusLogo,
  Google: pixelLogo,
  Vivo: vivoLogo,
  Oppo: oppoLogo,
  IQOO: iqooLogo,
  Xiaomi: xiaomiLogo,
  Realme: realmeLogo,
  Asus: asusLogo,
};

// some logo images have a lot of empty space around them — zoom those so all logos look the same size
export const logoZoom = { Oneplus: 2.4, IQOO: 2, Realme: 2, Asus: 1.8 };
