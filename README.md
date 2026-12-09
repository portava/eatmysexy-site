# Eat My Sexy: new site (design preview)

A redesign of eatmysexy.com in a luxury fashion-house direction: ivory, ink and champagne with blush accents, square edges, a light editorial serif (Cormorant Garamond) with a widely letterspaced sans (Jost), full-bleed campaign photography and your script logo as the hero.

Nothing on the live store has been changed.

## View the preview

```bash
cd ~/eatmysexy-site/preview && python3 -m http.server 4321
```

Then open http://localhost:4321.

| Page | File |
|---|---|
| Home | `preview/index.html` |
| Shop (All / Tops / Robes / Intimates) | `preview/shop.html` |
| Product page (gallery, colour + size, size-guide popup, Shop Pay) | `preview/product.html?p=signature-satin-robe` |
| Lookbook (shop the look) | `preview/lookbook.html` |
| Our story | `preview/about.html` |
| Size guide (tees, tank, robe, in/cm) | `preview/size-guide.html` |
| Contact + FAQ | `preview/contact.html` |

The products, prices, options, descriptions, photos and size charts all come from your live store. The bag works in the preview, but checkout, search, account and the email forms are placeholders. In the real Shopify theme these become the real things.

## Flagship features
- **Predictive search**: the search icon, or press `/`. Live results with photos as you type, plus popular searches.
- **Mega menu**: hover Shop all / Tops / Robes / Intimates on desktop.
- **Wishlist**: the heart on every piece and in the header (saved on the device in the preview; follows the account in the live store).
- **One-tap sizes**: hover a tee or tank card and tap a size to add it.
- **Bag**: free-shipping progress meter, "Pairs beautifully with" suggestions, gift note.
- **Fit finder**: "Find my size" on tee, tank and robe pages and on the size guide.
- **Sticky buy bar** on phones once you scroll past Add to bag.
- **Shop the look**: tap the glowing dots on the two model photos on the home page.
- **Recently viewed** on product and shop pages, smooth page transitions, rotating announcement bar.

**Placeholder to set:** the free-shipping threshold is $75 in `assets/data.js` (`EMS_SETTINGS.freeShipping`). Change it to your real number or remove the meter. The fit-finder rules are a starting point; tune them with real fit feedback.

## Loading screen
"The Kiss", an original character (blush satin body, glossy lips, satin bow, scalloped lace trim), chomps through the logo from left to right, then the page fades in. It plays on every homepage visit and on the first page of a visit elsewhere; tap **Skip** or anywhere to dismiss. Add `?intro` to any page address to replay it. Visitors who turn on "reduce motion" see a still logo instead. Code: `assets/loader.js`.

## 360° view
Product pages have a **360° view** button (and shop cards show a small "360°" tag). It opens a full-screen viewer: drag or swipe to turn the piece, use the arrow keys or buttons, jump to Front or Back, or let it auto-spin.

- **Today** it turns between the front and back photos you already have: tees, tank, all three robe colours, and the blush and black cheeky. The thong, the beige cheeky and the trio have no back photo, so the button is hidden for them.
- **For a true 360°**, photograph each piece on a turntable or mannequin every 10–15° (24–36 photos, same light and distance), then list them in order in `assets/data.js` under `spin`. The viewer switches to a full frame-by-frame spin automatically; no code changes needed.
- On Shopify these frames can live as product media or a metafield, and the theme reads them the same way.

## Things only you can fill in (marked with yellow "draft" tags)
- **Our story**: a few lines about who started Eat My Sexy and why.
- **Contact**: your support email, Instagram/TikTok handles and how quickly you reply.
- **Shipping and returns policy** for tees, tanks and robes. Intimates are already listed as final sale, as on your product pages.
- **Intimates size chart**: the store has no measurements for the thong or cheeky yet.

## Going live (once the design is approved)
1. **Convert to a Shopify theme.** Turn these pages into an Online Store 2.0 theme (Liquid sections, so you can still edit text and images in the Shopify editor). Products, cart, checkout, Shop Pay, discounts and orders keep working as they do today, because they stay in Shopify.
2. **Upload as an unpublished theme.** You add it under Online Store → Themes (or I push it with the Shopify CLI after you log in). Your current Horizon theme stays live the whole time.
3. **Preview it on the real store** using Shopify's theme preview link. Check it on your phone and place a test order.
4. **Create the new pages in Shopify admin**: Size guide, Our story, Lookbook, FAQ. Point the main menu and footer menu at them.
5. **Publish.** It's one click, and your old theme stays in the theme library, so rolling back is also one click.
6. **Afterwards**: connect the inner-circle signup to Shopify Email or Klaviyo with the 10% code, and add the Instagram/TikTok links in the theme settings.

None of steps 2 to 5 happen without your OK.
