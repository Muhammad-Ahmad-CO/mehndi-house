import React from "react";
import MehndiAtelierTemplate, {
  type MehndiBagItem,
} from "./components/ui/mehndi-atelier-template";
import Preloader from "./Preloader";
import { useCardFx } from "./effects";

const fmt = (n: number) => "Rs. " + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

const CITIES =
  "Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Hyderabad, Peshawar and Quetta";

type CheckoutState = { bag: MehndiBagItem[]; total: number } | null;

// The template's navigation is a stub by design: every nav link, hero CTA,
// "Book this design", collection CTA and footer link calls onNavigate and
// nothing else. The demo passed a no-op, so every one of those buttons
// visibly did nothing (reported 3 Dec ~21:33 PKT: "koi bhi button kaam
// nahi kar raha"). This map gives each target a real destination on the
// page; targets with no section get a short demo note instead.
const NAV_TARGETS: Record<string, string> = {
  shop: ".mat-sellers",
  "henna powder": ".mat-sellers",
  cones: ".mat-sellers",
  aftercare: ".mat-sellers",
  "gift boxes": ".mat-sellers",
  powder: ".mat-sellers",
  bridal: ".mat-designs",
  "book an artist": ".mat-designs",
  "trousseau sets": ".mat-edit",
  consultation: ".mat-designs",
  "bridal booking": ".mat-designs",
  trousseau: ".mat-edit",
  tattoos: ".mat-plates",
  stencils: ".mat-plates",
  "jagua gel": ".mat-plates",
  kits: ".mat-plates",
  "temporary mehndi kits": ".mat-plates",
  "natural henna cones": ".mat-sellers",
  atelier: ".mat-heritage",
  story: ".mat-heritage",
  "find an artist": ".mat-heritage",
  workshops: ".mat-heritage",
  journal: ".mat-footer",
  shipping: ".mh-extra",
  "stain care": ".mat-studysec",
  returns: ".mh-extra",
  contact: ".mh-extra",
  search: ".mat-sellers",
};

const DESIGNS = [
  { name: "Arabic vine", time: "40 min", price: 2500 },
  { name: "Traditional full hand", time: "3 h", price: 12000 },
  { name: "Bridal feet", time: "2 h", price: 8000 },
  { name: "Minimal finger caps", time: "15 min", price: 1000 },
];

export default function App() {
  const [checkout, setCheckout] = React.useState<CheckoutState>(null);
  const [placed, setPlaced] = React.useState(false);
  const [note, setNote] = React.useState<string | null>(null);
  const noteTimer = React.useRef(0);
  useCardFx();

  const showNote = (text: string) => {
    setNote(text);
    if (noteTimer.current) window.clearTimeout(noteTimer.current);
    noteTimer.current = window.setTimeout(() => setNote(null), 3000);
  };

  // Every template navigation target now does something visible: scroll to
  // its section, or a short demo note when there is no section for it.
  const handleNavigate = (target: string) => {
    if (target.startsWith("book:")) {
      const name = target.slice(5);
      const d = DESIGNS.find((x) => x.name === name);
      document.querySelector(".mat-designs")?.scrollIntoView({ behavior: "smooth", block: "start" });
      showNote(
        d
          ? `${d.name} · ${d.time} · ${fmt(d.price)} — bookings are confirmed by email (demo)`
          : "Design noted — bookings are confirmed by email (demo)",
      );
      return;
    }
    if (target.startsWith("search:")) {
      document.querySelector(".mat-sellers")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (target === "newsletter") {
      showNote("Shukriya — you're on the list (demo). One letter a month.");
      return;
    }
    if (target === "account") {
      showNote("Accounts aren't part of this demo shop.");
      return;
    }
    if (target === "wishlist") {
      showNote("Wishlist isn't part of this demo shop.");
      return;
    }
    if (target === "gift cards") {
      showNote("Gift cards aren't part of this demo shop.");
      return;
    }
    if (target === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const sel = NAV_TARGETS[target] ?? ".mat-sellers";
    document.querySelector(sel)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  React.useEffect(() => {
    if (!checkout) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCheckout();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [checkout]);

  React.useEffect(() => () => window.clearTimeout(noteTimer.current), []);

  const shipping = checkout ? (checkout.total >= 2000 ? 0 : 200) : 0;
  const grandTotal = checkout ? checkout.total + shipping : 0;

  const closeCheckout = () => {
    setCheckout(null);
    setPlaced(false);
  };

  return (
    <div className="w-full">
      <Preloader />
      <MehndiAtelierTemplate
        preset="heirloom"
        seed={7}
        currency="Rs. "
        fontHref="assets/fonts.css"
        images={{
          hero: { src: "assets/hero.jpg", alt: "Two hands with intricate henna held together against a dark green ground", focus: "74% 50%" },
          feature: { src: "assets/feature.jpg", alt: "Hands covered in bridal henna resting on a red and gold carpet", focus: "50% 45%" },
        }}
        brand={{ name: "Mehndi House", tagline: "Organic Henna Atelier", est: "Est. 2012 · Lahore" }}
        announcements={[
          "Free delivery across Pakistan on orders over Rs. 2,000",
          "Cash on Delivery available nationwide",
          "Bridal bookings open for the wedding season",
          "100% natural henna, lab-tested, never PPD",
          "Fresh cones rolled every Monday",
        ]}
        hero={{
          kicker: "Hand-sifted · Sindh leaf",
          title: ["Organic", "Henna"],
          sub: "Cones rolled by hand from this season's leaf, for a stain that deepens to wine over two days.",
          cta: "Shop the collection",
          photoKicker: "The wedding season",
          photoTitle: "Bridal Collections",
          photoCta: "Book an artist",
          seal: "100% natural henna · Sindh leaf · rolled by hand · ",
        }}
        sellers={{
          lead: "Organic Henna",
          title: "Best Sellers",
          blurb:
            "What leaves the atelier fastest: the cones and the powder, then everything that keeps the stain dark.",
        }}
        products={[
          {
            id: "powder",
            name: "Sindh Henna Powder",
            note: "100 g · triple-sifted",
            price: 450,
            image: { src: "assets/powder.jpg", alt: "Henna powder heaped in a silver bowl", focus: "55% 50%" },
            badge: "Bestseller",
          },
          {
            id: "cones",
            name: "Bridal Cones",
            note: "Set of 12 · fresh-rolled",
            price: 1200,
            image: { src: "assets/cones.jpg", alt: "Henna piped onto a hand from a cone", focus: "42% 55%" },
            badge: "Bridal",
          },
          {
            id: "trousseau",
            name: "Mehndi Night Set",
            note: "Cones, oil, seal · boxed",
            price: 2499,
            image: { src: "assets/trousseau.jpg", alt: "Two hennaed palms with flower bracelets", focus: "50% 55%" },
          },
          {
            id: "seal",
            name: "Sugar-Lemon Seal",
            note: "60 ml · aftercare",
            price: 350,
            image: { src: "assets/seal.jpg", alt: "An artist drawing henna on a palm", focus: "50% 40%" },
            badge: "New",
          },
        ]}
        feature={{
          kicker: "The trousseau",
          title: "Bridal Trousseau",
          blurb:
            "Powder, twelve cones, eucalyptus oil, the sugar-lemon seal and three stencil sheets, in a hand-stitched box.",
          cta: "Discover the set",
        }}
        highlights={[
          { title: "Natural Henna Cones", blurb: "Rolled the week they ship. Dark in a day.", cta: "Shop cones" },
          { title: "Temporary Mehndi Kits", blurb: "Stencils and jagua for a fortnight's wear.", cta: "Shop kits" },
        ]}
        designs={{
          kicker: "Book a design",
          title: "Mehndi Designs",
          blurb: "Choose a style; an atelier artist comes to you.",
          cta: "Book this design",
          items: DESIGNS,
        }}
        collectionsHead={{ kicker: "Shop by ritual", title: "The Mehndi Edit" }}
        collections={[
          {
            id: "natural",
            title: "Natural Henna",
            blurb: "Single-origin leaf, ground fresh and sifted three times. Nothing added, nothing hidden.",
            cta: "Shop powder",
            tone: "sand",
          },
          {
            id: "bridal",
            title: "Bridal Mehndi",
            blurb: "Cones, consultations and artists for the ceremony, so the stain peaks for the vows.",
            cta: "Book bridal",
            tone: "rose",
          },
          {
            id: "tattoos",
            title: "Temporary Tattoos",
            blurb: "Jagua and henna stencils that last a fortnight. Festival-ready in twenty minutes.",
            cta: "Shop tattoos",
            tone: "maroon",
          },
          {
            id: "diy",
            title: "DIY Kits",
            blurb: "Everything a first cone needs, with a practice sheet and the atelier's recipe card.",
            cta: "Shop kits",
            tone: "plum",
          },
        ]}
        heritage={{
          kicker: "Heritage & Art",
          title: "Three generations of leaf",
          body: [
            "The atelier began as a single stall in Lahore's Akbari Mandi, where our grandmother ground henna for the brides of the old city. The leaf still comes from the same Sindh farms, dried in shade so the lawsone stays strong.",
            "Every cone is rolled by hand the week it ships. We add only eucalyptus oil, sugar and lemon, which is why a Mehndi House stain starts as pumpkin and finishes as wine.",
          ],
          cta: "Our story",
        }}
        study={{
          kicker: "The stain study",
          title: "Watch it deepen",
          blurb:
            "A fresh stain is orange. It oxidises for forty-eight hours before settling into its final colour. Pick a shade and drag the hours.",
        }}
        shades={[
          { id: "cherry", name: "Cherry brown", hex: "#8c3b1e" },
          { id: "burgundy", name: "Burgundy", hex: "#6e2229" },
          { id: "mahogany", name: "Deep mahogany", hex: "#4e1f14" },
          { id: "jagua", name: "Jagua black", hex: "#1f1b2a" },
        ]}
        onCheckout={(bag, total) => setCheckout({ bag, total })}
        onNavigate={handleNavigate}
        onAddToCart={() => undefined}
      />

      {/* Delivery & contact — App-level companion section (the template has no props for this) */}
      <section className="mh-extra" aria-label="Delivery and contact">
        <h2>Delivery &amp; Visit the Studio</h2>
        <p className="mh-sub">
          Everything on this page is a demonstration. The studio details below are
          illustrative, in the style of a real Lahore henna house.
        </p>
        <div className="mh-cards">
          <article className="mh-card">
            <h3>Visit the Studio</h3>
            <p>
              Mehndi House
              <br />
              Liberty Market, Gulberg III
              <br />
              Lahore, Pakistan
            </p>
            <p className="mh-small">Open Monday to Saturday, 11am – 9pm</p>
          </article>
          <article className="mh-card">
            <h3>Delivery Across Pakistan</h3>
            <p>
              By TCS and Leopards Courier, 2–4 working days nationwide — {CITIES}.
            </p>
            <p className="mh-small">Delivery Rs. 200 · Free on orders over Rs. 2,000</p>
          </article>
          <article className="mh-card">
            <h3>Pay Your Way</h3>
            <p>Cash on Delivery, JazzCash, Easypaisa or bank transfer.</p>
            <p>
              <a href="mailto:hello@mehndihouse.pk">hello@mehndihouse.pk</a>
            </p>
            <p className="mh-small">Write to us for bridal bookings and bulk orders.</p>
          </article>
        </div>
        <p className="mh-demo-note">
          Demo shop — no real orders are taken and no payment is collected.
        </p>
      </section>

      {/* Checkout dialog — backdrop click closes it, Escape closes it too. */}
      {checkout && (
        <div className="mh-modal-wrap" role="dialog" aria-modal="true" aria-label="Checkout" onClick={closeCheckout}>
          <div className="mh-modal" onClick={(e) => e.stopPropagation()}>
            {placed ? (
              <div className="mh-confirm">
                <h2>Shukriya — Order Noted</h2>
                <p>
                  This is a demonstration, so no order was placed and no payment was
                  taken. In a live shop, your order would travel by TCS or Leopards
                  Courier and arrive in 2–4 working days.
                </p>
                <div className="mh-actions">
                  <button type="button" className="mh-primary" onClick={closeCheckout}>
                    Continue Shopping
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2>Checkout</h2>
                <p>Review your bag, then choose how you would like to pay.</p>
                {checkout.bag.map((item) => (
                  <div className="mh-line" key={item.id}>
                    <span>
                      {item.name} × {item.qty}
                    </span>
                    <b>{fmt(item.price * item.qty)}</b>
                  </div>
                ))}
                <div className="mh-line">
                  <span>Delivery (TCS / Leopards Courier, 2–4 working days)</span>
                  <b>{shipping === 0 ? "Free" : fmt(shipping)}</b>
                </div>
                <div className="mh-line mh-total">
                  <span>Total</span>
                  <b>{fmt(grandTotal)}</b>
                </div>
                <h3>Delivery</h3>
                <p>
                  Nationwide across Pakistan — {CITIES}. Delivery Rs. 200, free on
                  orders over Rs. 2,000.
                </p>
                <h3>Payment</h3>
                <ul>
                  <li>Cash on Delivery</li>
                  <li>JazzCash</li>
                  <li>Easypaisa</li>
                  <li>Bank transfer</li>
                </ul>
                <div className="mh-actions">
                  <button type="button" className="mh-primary" onClick={() => setPlaced(true)}>
                    Place Order (Demo)
                  </button>
                  <button type="button" className="mh-ghost" onClick={closeCheckout}>
                    Keep Shopping
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Short demo note for navigation targets that have no section. */}
      {note && (
        <div className="mh-note" role="status">
          {note}
        </div>
      )}
    </div>
  );
}
