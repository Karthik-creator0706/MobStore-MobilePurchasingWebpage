// Key specifications for every phone, keyed by the product id in products.js.
// Based on each model's launch specs (Indian variants where they differ). RAM is the
// base variant; storage lists the options. Apple doesn't publish battery capacity,
// so iPhones show Apple's rated video playback time instead.
// Please check against the brand's official page before relying on a figure.

const spec = (display, processor, ram, storage, rearCamera, frontCamera, battery) => ({
  display, processor, ram, storage, rearCamera, frontCamera, battery,
});

const specs = {
  // ---------- Apple ("max" in products.js = Pro Max) ----------
  1: spec("6.1″ Super Retina XDR OLED, 60Hz", "Apple A15 Bionic", "6 GB", "128 / 256 / 512 GB", "12 MP + 12 MP ultra-wide", "12 MP", "Up to 20 hrs video playback"),
  2: spec("6.1″ Super Retina XDR OLED, 60Hz", "Apple A16 Bionic", "6 GB", "128 / 256 / 512 GB", "48 MP + 12 MP ultra-wide", "12 MP", "Up to 20 hrs video playback"),
  3: spec("6.1″ Super Retina XDR OLED, 60Hz", "Apple A18", "8 GB", "128 / 256 / 512 GB", "48 MP + 12 MP ultra-wide", "12 MP", "Up to 22 hrs video playback"),
  4: spec("6.3″ Super Retina XDR OLED, ProMotion 120Hz", "Apple A19", "8 GB", "256 / 512 GB", "48 MP + 48 MP ultra-wide", "18 MP Center Stage", "Up to 30 hrs video playback"),
  5: spec("6.1″ Super Retina XDR OLED, ProMotion 120Hz", "Apple A16 Bionic", "6 GB", "128 GB – 1 TB", "48 MP + 12 MP ultra-wide + 12 MP 3× telephoto", "12 MP", "Up to 23 hrs video playback"),
  6: spec("6.1″ Super Retina XDR OLED, ProMotion 120Hz", "Apple A17 Pro", "8 GB", "128 GB – 1 TB", "48 MP + 12 MP ultra-wide + 12 MP 3× telephoto", "12 MP", "Up to 23 hrs video playback"),
  7: spec("6.3″ Super Retina XDR OLED, ProMotion 120Hz", "Apple A18 Pro", "8 GB", "128 GB – 1 TB", "48 MP + 48 MP ultra-wide + 12 MP 5× telephoto", "12 MP", "Up to 27 hrs video playback"),
  8: spec("6.3″ Super Retina XDR OLED, ProMotion 120Hz", "Apple A19 Pro", "12 GB", "256 GB – 1 TB", "48 MP + 48 MP ultra-wide + 48 MP 4× telephoto", "18 MP Center Stage", "Up to 31 hrs video playback"),
  9: spec("6.7″ Super Retina XDR OLED, ProMotion 120Hz", "Apple A16 Bionic", "6 GB", "128 GB – 1 TB", "48 MP + 12 MP ultra-wide + 12 MP 3× telephoto", "12 MP", "Up to 29 hrs video playback"),
  10: spec("6.7″ Super Retina XDR OLED, ProMotion 120Hz", "Apple A17 Pro", "8 GB", "256 GB – 1 TB", "48 MP + 12 MP ultra-wide + 12 MP 5× telephoto", "12 MP", "Up to 29 hrs video playback"),
  11: spec("6.9″ Super Retina XDR OLED, ProMotion 120Hz", "Apple A18 Pro", "8 GB", "256 GB – 1 TB", "48 MP + 48 MP ultra-wide + 12 MP 5× telephoto", "12 MP", "Up to 33 hrs video playback"),
  12: spec("6.9″ Super Retina XDR OLED, ProMotion 120Hz", "Apple A19 Pro", "12 GB", "256 GB – 2 TB", "48 MP + 48 MP ultra-wide + 48 MP 4× telephoto", "18 MP Center Stage", "Up to 37 hrs video playback"),

  // ---------- Samsung Galaxy S ----------
  13: spec("6.1″ Dynamic AMOLED 2X, 120Hz", "Snapdragon 8 Gen 1", "8 GB", "128 / 256 GB", "50 MP + 12 MP ultra-wide + 10 MP 3× telephoto", "10 MP", "3700 mAh · 25W fast charging"),
  14: spec("6.1″ Dynamic AMOLED 2X, 120Hz", "Snapdragon 8 Gen 2 for Galaxy", "8 GB", "128 / 256 GB", "50 MP + 12 MP ultra-wide + 10 MP 3× telephoto", "12 MP", "3900 mAh · 25W fast charging"),
  15: spec("6.2″ Dynamic AMOLED 2X, 120Hz", "Exynos 2400", "8 GB", "128 / 256 / 512 GB", "50 MP + 12 MP ultra-wide + 10 MP 3× telephoto", "12 MP", "4000 mAh · 25W fast charging"),
  16: spec("6.2″ Dynamic AMOLED 2X, 120Hz", "Snapdragon 8 Elite for Galaxy", "12 GB", "128 / 256 / 512 GB", "50 MP + 12 MP ultra-wide + 10 MP 3× telephoto", "12 MP", "4000 mAh · 25W fast charging"),
  17: spec("6.6″ Dynamic AMOLED 2X, 120Hz", "Snapdragon 8 Gen 1", "8 GB", "128 / 256 GB", "50 MP + 12 MP ultra-wide + 10 MP 3× telephoto", "10 MP", "4500 mAh · 45W fast charging"),
  18: spec("6.6″ Dynamic AMOLED 2X, 120Hz", "Snapdragon 8 Gen 2 for Galaxy", "8 GB", "256 / 512 GB", "50 MP + 12 MP ultra-wide + 10 MP 3× telephoto", "12 MP", "4700 mAh · 45W fast charging"),
  19: spec("6.7″ QHD+ Dynamic AMOLED 2X, 120Hz", "Exynos 2400", "12 GB", "256 / 512 GB", "50 MP + 12 MP ultra-wide + 10 MP 3× telephoto", "12 MP", "4900 mAh · 45W fast charging"),
  20: spec("6.7″ QHD+ Dynamic AMOLED 2X, 120Hz", "Snapdragon 8 Elite for Galaxy", "12 GB", "256 / 512 GB", "50 MP + 12 MP ultra-wide + 10 MP 3× telephoto", "12 MP", "4900 mAh · 45W fast charging"),
  21: spec("6.8″ QHD+ Dynamic AMOLED 2X, 120Hz", "Snapdragon 8 Gen 1", "12 GB", "256 / 512 GB", "108 MP + 12 MP ultra-wide + 10 MP 3× + 10 MP 10× telephoto", "40 MP", "5000 mAh · 45W fast charging"),
  22: spec("6.8″ QHD+ Dynamic AMOLED 2X, 120Hz", "Snapdragon 8 Gen 2 for Galaxy", "12 GB", "256 GB – 1 TB", "200 MP + 12 MP ultra-wide + 10 MP 3× + 10 MP 10× telephoto", "12 MP", "5000 mAh · 45W fast charging"),
  23: spec("6.8″ QHD+ Dynamic AMOLED 2X, 120Hz", "Snapdragon 8 Gen 3 for Galaxy", "12 GB", "256 GB – 1 TB", "200 MP + 12 MP ultra-wide + 10 MP 3× + 50 MP 5× telephoto", "12 MP", "5000 mAh · 45W fast charging"),
  24: spec("6.9″ QHD+ Dynamic AMOLED 2X, 120Hz", "Snapdragon 8 Elite for Galaxy", "12 GB", "256 GB – 1 TB", "200 MP + 50 MP ultra-wide + 10 MP 3× + 50 MP 5× telephoto", "12 MP", "5000 mAh · 45W fast charging"),

  // ---------- Vivo ----------
  25: spec("6.78″ AMOLED, 120Hz", "MediaTek Dimensity 9200", "8 GB", "256 GB", "50 MP + 12 MP ultra-wide + 12 MP portrait", "32 MP", "4810 mAh · 120W FlashCharge"),
  26: spec("6.78″ AMOLED, 120Hz", "MediaTek Dimensity 9300", "12 GB", "256 / 512 GB", "50 MP + 50 MP ultra-wide + 64 MP periscope", "32 MP", "5000 mAh · 120W FlashCharge"),
  27: spec("6.67″ AMOLED, 120Hz", "MediaTek Dimensity 9400", "12 GB", "256 / 512 GB", "50 MP + 50 MP ultra-wide + 50 MP periscope", "32 MP", "5800 mAh · 90W FlashCharge"),
  28: spec("8.03″ foldable AMOLED + 6.53″ cover, 120Hz", "Snapdragon 8 Gen 3", "16 GB", "512 GB", "50 MP + 50 MP ultra-wide + 50 MP 3× telephoto", "20 MP + 20 MP", "6000 mAh · 80W FlashCharge"),
  29: spec("6.78″ AMOLED, 120Hz", "MediaTek Dimensity 9200", "12 GB", "256 GB", "50 MP 1-inch + 50 MP portrait + 12 MP ultra-wide", "32 MP", "4870 mAh · 120W FlashCharge"),
  30: spec("6.78″ AMOLED, 120Hz", "MediaTek Dimensity 9300", "16 GB", "512 GB", "50 MP 1-inch + 50 MP ultra-wide + 50 MP periscope", "32 MP", "5400 mAh · 100W FlashCharge"),
  31: spec("6.78″ AMOLED, 120Hz", "MediaTek Dimensity 9400", "16 GB", "512 GB", "50 MP + 50 MP ultra-wide + 200 MP periscope", "32 MP", "6000 mAh · 90W FlashCharge"),
  32: spec("8.03″ foldable AMOLED + 6.53″ cover, 120Hz", "Snapdragon 8 Gen 3", "16 GB", "512 GB", "50 MP + 64 MP 3× periscope + 50 MP ultra-wide", "32 MP + 32 MP", "5700 mAh · 100W FlashCharge"),

  // ---------- iQOO ----------
  33: spec("6.62″ AMOLED, 120Hz", "Snapdragon 870", "8 GB", "128 / 256 GB", "48 MP + 13 MP ultra-wide + 2 MP macro", "16 MP", "4400 mAh · 66W FlashCharge"),
  34: spec("6.78″ 2K AMOLED, 144Hz", "Snapdragon 8 Gen 2", "8 GB", "256 GB", "50 MP + 13 MP portrait + 8 MP ultra-wide", "16 MP", "5000 mAh · 120W FlashCharge"),
  35: spec("6.78″ AMOLED, 144Hz", "Snapdragon 8 Gen 3", "12 GB", "256 / 512 GB", "50 MP + 50 MP ultra-wide + 64 MP periscope", "16 MP", "5000 mAh · 120W FlashCharge"),
  36: spec("6.82″ 2K AMOLED, 144Hz", "Snapdragon 8 Elite", "12 GB", "256 / 512 GB", "50 MP + 50 MP ultra-wide + 50 MP 2× telephoto", "32 MP", "6000 mAh · 120W FlashCharge"),
  37: spec("6.78″ AMOLED, 120Hz", "MediaTek Dimensity 8200", "8 GB", "128 / 256 GB", "64 MP + 2 MP macro + 2 MP depth", "16 MP", "5000 mAh · 120W FlashCharge"),
  38: spec("6.78″ AMOLED, 144Hz", "Snapdragon 8s Gen 4", "8 GB", "128 / 256 / 512 GB", "50 MP + 8 MP ultra-wide", "32 MP", "7000 mAh · 120W FlashCharge"),
  39: spec("6.78″ AMOLED, 120Hz", "Snapdragon 8+ Gen 1", "8 GB", "128 / 256 GB", "50 MP + 8 MP ultra-wide + 2 MP macro", "16 MP", "5000 mAh · 120W FlashCharge"),
  40: spec("6.78″ AMOLED, 144Hz", "Snapdragon 8s Gen 3", "8 GB", "128 / 256 GB", "50 MP + 8 MP ultra-wide", "32 MP", "6400 mAh · 80W FlashCharge"),

  // ---------- OnePlus ("No Series" in products.js = the number series) ----------
  41: spec("6.82″ 2K LTPO AMOLED, 120Hz", "Snapdragon 8 Gen 3", "12 GB", "256 / 512 GB", "50 MP + 48 MP ultra-wide + 64 MP 3× periscope", "32 MP", "5400 mAh · 100W SUPERVOOC"),
  42: spec("6.82″ 2K LTPO AMOLED, 120Hz", "Snapdragon 8 Elite", "12 GB", "256 / 512 GB", "50 MP + 50 MP ultra-wide + 50 MP 3× periscope", "32 MP", "6000 mAh · 100W SUPERVOOC"),
  43: spec("6.78″ AMOLED, 120Hz", "Snapdragon 8 Gen 3", "12 GB", "256 / 512 GB", "50 MP + 50 MP 2× telephoto + 8 MP ultra-wide", "16 MP", "6000 mAh · 80W SUPERVOOC"),
  44: spec("6.78″ AMOLED, 165Hz", "Snapdragon 8 Elite Gen 5", "12 GB", "256 / 512 GB", "50 MP + 50 MP ultra-wide + 50 MP 3.5× periscope", "32 MP", "7300 mAh · 120W SUPERVOOC"),
  45: spec("6.74″ AMOLED, 120Hz", "Snapdragon 7+ Gen 3", "8 GB", "128 / 256 GB", "50 MP + 8 MP ultra-wide", "16 MP", "5500 mAh · 100W SUPERVOOC"),
  46: spec("6.7″ AMOLED, 120Hz", "Snapdragon 7 Gen 3", "8 GB", "128 / 256 GB", "50 MP + 8 MP ultra-wide", "16 MP", "5500 mAh · 100W SUPERVOOC"),
  47: spec("6.83″ AMOLED, 144Hz", "Snapdragon 8s Gen 3", "8 GB", "256 / 512 GB", "50 MP + 8 MP ultra-wide", "50 MP", "6800 mAh · 80W SUPERVOOC"),
  48: spec("6.77″ AMOLED, 120Hz", "MediaTek Dimensity 8350 Apex", "8 GB", "128 / 256 GB", "50 MP + 8 MP ultra-wide", "16 MP", "7100 mAh · 80W SUPERVOOC"),

  // ---------- Asus ROG ----------
  49: spec("6.78″ AMOLED, 144Hz", "Snapdragon 888", "8 GB", "128 GB", "64 MP + 13 MP ultra-wide + 5 MP macro", "24 MP", "6000 mAh · 65W HyperCharge"),
  50: spec("6.78″ AMOLED, 144Hz", "Snapdragon 888", "18 GB", "512 GB", "64 MP + 13 MP ultra-wide + 5 MP macro", "24 MP", "6000 mAh · 65W HyperCharge"),
  51: spec("6.78″ LTPO AMOLED, 165Hz", "Snapdragon 8 Gen 3", "16 GB", "512 GB", "50 MP + 13 MP ultra-wide + 32 MP 3× telephoto", "32 MP", "5500 mAh · 65W HyperCharge"),
  52: spec("6.78″ LTPO AMOLED, 165Hz", "Snapdragon 8 Gen 3", "24 GB", "1 TB", "50 MP + 13 MP ultra-wide + 32 MP 3× telephoto", "32 MP", "5500 mAh · 65W HyperCharge"),

  // ---------- Google Pixel ----------
  53: spec("6.3″ Actua OLED, 120Hz", "Google Tensor G4", "12 GB", "256 GB", "50 MP + 48 MP ultra-wide", "10.5 MP", "4700 mAh · 27W fast charging"),
  54: spec("6.3″ Actua pOLED, 120Hz", "Google Tensor G4", "8 GB", "256 GB", "48 MP + 13 MP ultra-wide", "13 MP", "5100 mAh · 23W fast charging"),
  55: spec("6.3″ Super Actua LTPO OLED, 120Hz", "Google Tensor G4", "16 GB", "256 GB", "50 MP + 48 MP ultra-wide + 48 MP 5× telephoto", "42 MP", "4700 mAh · 27W fast charging"),
  56: spec("6.3″ Actua OLED, 120Hz", "Google Tensor G5", "12 GB", "256 GB", "48 MP + 13 MP ultra-wide + 10.8 MP 5× telephoto", "10.5 MP", "4970 mAh · 29W fast charging"),
  57: spec("8″ foldable Super Actua + 6.4″ cover, 120Hz", "Google Tensor G5", "16 GB", "256 GB", "48 MP + 10.5 MP ultra-wide + 10.8 MP 5× telephoto", "10 MP + 10 MP", "5015 mAh · 30W fast charging"),
  58: spec("6.3″ Super Actua LTPO OLED, 120Hz", "Google Tensor G5", "16 GB", "256 GB", "50 MP + 48 MP ultra-wide + 48 MP 5× telephoto", "42 MP", "4870 mAh · 30W fast charging"),

  // ---------- Oppo ----------
  59: spec("6.59″ AMOLED, 120Hz", "MediaTek Dimensity 9400", "12 GB", "256 / 512 GB", "50 MP + 50 MP ultra-wide + 50 MP 3× periscope", "32 MP", "5630 mAh · 80W SUPERVOOC"),
  60: spec("6.78″ AMOLED, 120Hz", "MediaTek Dimensity 9400", "16 GB", "512 GB", "50 MP + 50 MP ultra-wide + 50 MP 3× + 50 MP 6× periscope", "32 MP", "5910 mAh · 80W SUPERVOOC"),
  61: spec("6.59″ AMOLED, 120Hz", "MediaTek Dimensity 9500", "12 GB", "256 / 512 GB", "50 MP + 50 MP ultra-wide + 50 MP 3× periscope", "32 MP", "7025 mAh · 80W SUPERVOOC"),
  62: spec("6.78″ AMOLED, 120Hz", "MediaTek Dimensity 9500", "16 GB", "512 GB", "50 MP + 50 MP ultra-wide + 200 MP 3× periscope", "50 MP", "7500 mAh · 80W SUPERVOOC"),
  63: spec("6.7″ AMOLED, 120Hz", "MediaTek Dimensity 7050", "8 GB", "128 / 256 GB", "50 MP + 32 MP telephoto + 8 MP ultra-wide", "32 MP", "5000 mAh · 67W SUPERVOOC"),
  64: spec("6.7″ AMOLED, 120Hz", "MediaTek Dimensity 8200", "12 GB", "256 GB", "50 MP + 32 MP telephoto + 8 MP ultra-wide", "32 MP", "4600 mAh · 80W SUPERVOOC"),
  65: spec("6.7″ AMOLED, 120Hz", "MediaTek Dimensity 7300 Energy", "8 GB", "256 GB", "50 MP + 8 MP ultra-wide + 2 MP macro", "32 MP", "5000 mAh · 80W SUPERVOOC"),
  66: spec("6.7″ AMOLED, 120Hz", "MediaTek Dimensity 7300 Energy", "12 GB", "256 / 512 GB", "50 MP + 50 MP 2× telephoto + 8 MP ultra-wide", "50 MP", "5000 mAh · 80W SUPERVOOC"),
  67: spec("6.59″ AMOLED, 120Hz", "MediaTek Dimensity 8350", "8 GB", "128 / 256 GB", "50 MP + 8 MP ultra-wide + 2 MP mono", "50 MP", "5600 mAh · 80W SUPERVOOC"),
  68: spec("6.83″ AMOLED, 120Hz", "MediaTek Dimensity 8350", "12 GB", "256 / 512 GB", "50 MP + 50 MP 3.5× periscope + 8 MP ultra-wide", "50 MP", "5800 mAh · 80W SUPERVOOC"),
  69: spec("6.59″ AMOLED, 120Hz", "MediaTek Dimensity 8350", "8 GB", "256 / 512 GB", "50 MP + 50 MP 3.5× telephoto + 8 MP ultra-wide", "50 MP", "6000 mAh · 80W SUPERVOOC"),
  70: spec("6.83″ AMOLED, 120Hz", "MediaTek Dimensity 8450", "12 GB", "256 / 512 GB", "50 MP + 50 MP 3.5× periscope + 50 MP ultra-wide", "50 MP", "6200 mAh · 80W SUPERVOOC"),

  // ---------- Xiaomi ----------
  71: spec("6.55″ AMOLED, 120Hz", "Snapdragon 8s Gen 3", "8 GB", "256 / 512 GB", "50 MP Leica + 50 MP 2× telephoto + 12 MP ultra-wide", "32 MP + 32 MP", "4700 mAh · 67W HyperCharge"),
  72: spec("6.55″ AMOLED, 120Hz", "Snapdragon 8s Gen 3", "8 GB", "256 / 512 GB", "50 MP Leica + 50 MP 2× telephoto + 12 MP ultra-wide", "32 MP + 32 MP", "4700 mAh · 67W HyperCharge"),
  73: spec("6.36″ AMOLED, 120Hz", "Snapdragon 8 Elite", "12 GB", "512 GB", "50 MP Leica + 50 MP ultra-wide + 50 MP 3× telephoto", "32 MP", "5240 mAh · 90W HyperCharge"),
  74: spec("6.73″ 2K AMOLED, 120Hz", "Snapdragon 8 Elite", "16 GB", "512 GB", "50 MP 1-inch Leica + 50 MP ultra-wide + 50 MP 3× + 200 MP 4.3× periscope", "32 MP", "5410 mAh · 90W HyperCharge"),

  // ---------- Realme ----------
  75: spec("6.78″ AMOLED, 120Hz", "MediaTek Dimensity 9400e", "8 GB", "256 / 512 GB", "50 MP + 50 MP 2× telephoto + 8 MP ultra-wide", "16 MP", "7000 mAh · 120W fast charging"),
  76: spec("6.8″ AMOLED, 120Hz", "MediaTek Dimensity 8400 Max", "8 GB", "256 / 512 GB", "50 MP + 8 MP ultra-wide", "32 MP", "7000 mAh · 120W fast charging"),

  // ---------- Nothing ----------
  77: spec("6.67″ AMOLED, 120Hz", "Snapdragon 8s Gen 4", "12 GB", "256 / 512 GB", "50 MP + 50 MP ultra-wide + 50 MP 3× periscope", "50 MP", "5150 mAh · 65W fast charging"),
  78: spec("6.77″ AMOLED, 120Hz", "Snapdragon 7s Gen 3", "8 GB", "128 / 256 GB", "50 MP + 50 MP 2× telephoto + 8 MP ultra-wide", "32 MP", "5000 mAh · 50W fast charging"),
  79: spec("6.77″ AMOLED, 120Hz", "Snapdragon 7s Gen 3", "8 GB", "128 / 256 GB", "50 MP + 50 MP 3× periscope + 8 MP ultra-wide", "50 MP", "5000 mAh · 50W fast charging"),
};

export const specLabels = {
  display: "Display",
  processor: "Processor",
  ram: "RAM",
  storage: "Storage",
  rearCamera: "Rear camera",
  frontCamera: "Front camera",
  battery: "Battery",
};

export const specsFor = (id) => specs[id] || null;

export default specs;
