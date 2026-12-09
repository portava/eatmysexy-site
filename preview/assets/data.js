/* Store settings used by the preview. freeShipping is a PLACEHOLDER: set it to your real free-shipping threshold, or remove the meter. */
window.EMS_SETTINGS = { freeShipping: 75 };

/* spin: front/back photo pairs per colour for the 360° viewer. Add more frames (e.g. 24 or 36 turntable shots, in order) and the viewer plays a true 360° spin automatically.
   Product data copied from the live Shopify store (eatmysexy.com/products.json), 2026-12-09.
   In the Shopify theme this file goes away: Liquid reads products straight from the store. */
window.EMS_PRODUCTS = [
  {
    handle: "eat-my-sexy-fitted-baby-tee-black",
    spin: { default: ["teeb-1.jpg", "teeb-2.jpg"] },
    title: "Fitted Baby Tee",
    shade: "Black",
    category: "tops",
    price: 28,
    images: ["teeb-1.jpg", "teeb-3.jpg", "model-tee-black.jpg", "teeb-2.jpg", "teeb-4.jpg"],
    options: { Size: ["XS", "S", "M", "L", "XL", "2XL", "3XL"] },
    swatches: [{ name: "Black", hex: "#1d1a1b", link: "eat-my-sexy-fitted-baby-tee-black" }, { name: "Pink", hex: "#f2b8cf", link: "soft-spoiled-sexy-fitted-baby-tee-pink" }],
    sizeGuide: "tee",
    lede: "A little tee. A bold introduction. Our black baby tee features signature “Eat My Sexy” embroidery and a fitted, cropped cut. A little attitude comes standard.",
    details: ["Soft cotton-blend fabric with stretch", "Fitted silhouette", "Cropped length", "Crew neckline and short sleeves", "Pink “Eat My Sexy” chest embroidery", "Small EMS embroidery at the hem"],
    fit: "Designed for a close fit. Size-guide measurements are for the unstretched garment, not your body. Compare with a similar stretchy tee that fits you comfortably."
  },
  {
    handle: "soft-spoiled-sexy-fitted-baby-tee-pink",
    spin: { default: ["teep-1.jpg", "teep-2.jpg"] },
    title: "Fitted Baby Tee",
    shade: "Pink",
    category: "tops",
    price: 28,
    images: ["teep-1.jpg", "model-tee-pink.jpg", "teep-3.jpg", "teep-2.jpg", "teep-4.jpg"],
    options: { Size: ["XS", "S", "M", "L", "XL", "2XL", "3XL"] },
    swatches: [{ name: "Black", hex: "#1d1a1b", link: "eat-my-sexy-fitted-baby-tee-black" }, { name: "Pink", hex: "#f2b8cf", link: "soft-spoiled-sexy-fitted-baby-tee-pink" }],
    sizeGuide: "tee",
    lede: "Soft. Spoiled. Sexy. Consider it your dress code. Pretty pink with a fitted, cropped cut and your standards embroidered across the chest.",
    details: ["Soft cotton-blend fabric with stretch", "Fitted silhouette", "Cropped length", "Crew neckline and short sleeves", "“Soft. Spoiled. Sexy.” chest embroidery", "Small EMS embroidery at the hem"],
    fit: "Designed for a close fit. Size-guide measurements are for the unstretched garment, not your body. Compare with a similar stretchy tee that fits you comfortably.",
    note: "The pink may look lighter in on-model photos because of flash. The front and back product images are the closest match to the shade in person."
  },
  {
    handle: "soft-spoiled-sexy-fitted-tank-pink",
    swatches: [{ name: "Pink", hex: "#f2b8cf" }],
    spin: { default: ["tank-1.jpg", "tank-3.jpg"] },
    title: "Soft. Spoiled. Sexy. Crop Tank",
    shade: "Pink",
    category: "tops",
    price: 26,
    images: ["tank-1.jpg", "tank-2.jpg", "tank-3.jpg", "teep-4.jpg"],
    options: { Size: ["XS", "S", "M", "L", "XL", "2XL", "3XL"] },
    sizeGuide: "tank",
    lede: "Soft. Spoiled. Sexy. Three words, no explanation needed. A pretty pink crop tank with a little attitude stitched right in.",
    details: ["Soft cotton fabric with stretch", "Smooth finish", "Cropped length", "Scoop neckline", "“Soft. Spoiled. Sexy.” chest embroidery", "Small EMS embroidery at the hem"],
    fit: "Made from the same fabric as the pink baby tee. Check the tank size guide and compare with a similar tank that fits you comfortably.",
    note: "The pink may look lighter in on-model photos because of flash. The product images are the closest match to the shade in person."
  },
  {
    handle: "signature-satin-robe",
    spin: { Pink: ["robe-3.jpg", "robe-4.jpg"], Black: ["robe-1.jpg", "robe-2.jpg"], White: ["robe-6.jpg", "robe-5.jpg"] },
    title: "Signature Satin Robe",
    shade: "Blush, Black or White",
    category: "robes",
    price: 54,
    images: ["robe-3.jpg", "robe-1.jpg", "robe-flat.jpg", "robe-4.jpg", "robe-2.jpg", "robe-5.jpg", "robe-6.jpg"],
    colorImages: { Pink: 0, Black: 1, White: 5 },
    options: { Color: ["Pink", "Black", "White"], Size: ["M", "L", "XL"] },
    swatches: [{ name: "Pink", hex: "#e7a9a6" }, { name: "Black", hex: "#1d1a1b" }, { name: "White", hex: "#f1ece4" }],
    sizeGuide: "robe",
    lede: "A little indulgence for your everyday. Our Signature Satin Robe pairs a silky satin feel with embroidered Eat My Sexy detailing and a matching tie belt. Slip it on for slow mornings, getting ready, or winding down.",
    details: ["Silky satin feel", "Embroidered Eat My Sexy detailing", "Contrast piping", "Matching tie belt", "Available in blush, white and black"],
    fit: "This style runs small. Size up for more room through the bust and a fuller wrap."
  },
  {
    handle: "signature-seamless-thong",
    title: "Signature Seamless Thong",
    shade: "Black, Blush or Mocha",
    category: "intimates",
    price: 14,
    images: ["thong-1.jpg", "thong-4.jpg", "thong-2.jpg", "thong-3.jpg"],
    colorImages: { Black: 0, Pink: 2, Brown: 3 },
    options: { Color: ["Black", "Pink", "Brown"], Size: ["S", "M", "L"] },
    swatches: [{ name: "Black", hex: "#1d1a1b" }, { name: "Pink", hex: "#efc0b4" }, { name: "Brown", hex: "#5a3a31" }],
    sizeGuide: "intimates",
    finalSale: true,
    lede: "Less coverage. All the confidence. A little something for your sexy era.",
    details: ["Smooth, medium-stretch fabric", "Seamless edges for a smooth finish", "Thong silhouette with minimal back coverage", "Sizes S, M and L"],
    fit: "True to size."
  },
  {
    handle: "signature-seamless-brief",
    spin: { Pink: ["cheeky-1.jpg", "cheeky-2.jpg"], Black: ["cheeky-3.jpg", "cheeky-4.jpg"] },
    title: "Seamless Cheeky Panty",
    shade: "Blush, Black or Beige",
    category: "intimates",
    price: 14,
    images: ["cheeky-1.jpg", "cheeky-3.jpg", "cheeky-2.jpg", "cheeky-4.jpg", "cheeky-beige.jpg"],
    colorImages: { Pink: 0, Black: 1, Beige: 4 },
    options: { Color: ["Pink", "Black", "Beige"], Size: ["S", "M", "L"] },
    swatches: [{ name: "Pink", hex: "#efb8a8" }, { name: "Black", hex: "#1d1a1b" }, { name: "Beige", hex: "#f2d29a" }],
    sizeGuide: "intimates",
    finalSale: true,
    lede: "Your body. Your rules. Soft on your skin. Big on confidence — every single day.",
    details: ["Smooth, medium-stretch fabric", "Seamless edges for a smooth finish", "Cheeky cut with partial back coverage", "“My Body My Sexy” logo", "Sizes S to L"],
    fit: "Shown in black, size L."
  },
  {
    handle: "the-brief-trio",
    set: true, swatches: [{ name: "Black", hex: "#1d1a1b" }, { name: "Pink", hex: "#efb8a8" }, { name: "Beige", hex: "#f2d29a" }],
    title: "The Seamless Cheeky Trio",
    shade: "Black, Blush & Beige",
    category: "intimates",
    price: 36,
    images: ["trio-1.jpg", "trio-2.jpg", "cheeky-3.jpg", "cheeky-1.jpg", "cheeky-beige.jpg"], setImages: { Black: 2, Pink: 3, Beige: 4 },
    options: { Size: ["S", "M", "L"] },
    sizeGuide: "intimates",
    finalSale: true,
    lede: "Three everyday favorites, one easy set: one black, one blush pink and one beige cheeky, all in your size.",
    details: ["Three cheekies: black, blush pink and beige", "All three come in your selected size", "Seamless edges for a smooth finish", "Cheeky cut with partial back coverage", "“My Body My Sexy” logo"],
    fit: "Sizes S, M and L."
  }
];

window.EMS_LOOKS = [
  { img: "model-tee-black.jpg", title: "After hours", caption: "Black baby tee, sheer gloves, nothing to prove.", shop: ["eat-my-sexy-fitted-baby-tee-black"] },
  { img: "model-tee-pink.jpg", title: "Miss Spoiled, speaking", caption: "Pink baby tee with a glossy mini.", shop: ["soft-spoiled-sexy-fitted-baby-tee-pink"] },
  { img: "tank-2.jpg", title: "Weekend standards", caption: "The crop tank, styled simple.", shop: ["soft-spoiled-sexy-fitted-tank-pink"] },
  { img: "teeb-3.jpg", title: "Uniform, black", caption: "The baby tee and your favourite denim.", shop: ["eat-my-sexy-fitted-baby-tee-black"] },
  { img: "thong-4.jpg", title: "Soft life, at home", caption: "Baby tee over the Signature Thong.", shop: ["eat-my-sexy-fitted-baby-tee-black", "signature-seamless-thong"] },
  { img: "teep-3.jpg", title: "Pink, on repeat", caption: "Pink baby tee, easy denim.", shop: ["soft-spoiled-sexy-fitted-baby-tee-pink"] }
];
