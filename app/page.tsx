import { ArrowUpRight, Clock3, MapPin, MessageCircle, Phone, Plus, Truck } from "lucide-react";
import Image from "next/image";
import { CategoryGrid } from "@/components/CategoryGrid";
import { CopyAddress } from "@/components/CopyAddress";
import { HeroTitle } from "@/components/HeroMotion";
import { KineticButton } from "@/components/KineticButton";
import { OrderSteps } from "@/components/OrderSteps";
import { PrescriptionProvider, PrescriptionTrigger } from "@/components/PrescriptionDrawer";
import { ScrollReveals } from "@/components/ScrollReveals";
import { SmartHeader } from "@/components/SmartHeader";
import { StoreStatus } from "@/components/StoreStatus";
import { address, directionsUrl, mapEmbedUrl, mapsUrl } from "@/lib/pharmacy";
import { hours, orderLink, phone, phoneLink, whatsapp } from "@/lib/store-config";
import shopImage from "./shop.png";

const ticker = [
  "100% Authentic Medicines",
  "Licensed Pharmacist",
  "Prescription & OTC",
  "Davangere Doorstep Delivery",
  "Schedule H Verified",
];

function Hero() {
  return (
    <section className="hero frame" aria-labelledby="hero-title">
      <span className="hero-rule" data-grid-draw aria-hidden="true" />
      <div className="hero-copy">
        <p className="eyebrow hero-kicker"><MapPin size={16} strokeWidth={1.5} aria-hidden="true" /> Shivaji Nagar, Davangere <span>·</span> 14.47° N, 75.92° E</p>
        <HeroTitle />
        <p className="hero-description">Prescription medicines and everyday health essentials, with pharmacist support right here on Budihal Road.</p>
        <div className="hero-actions">
          <PrescriptionTrigger />
          <KineticButton variant="outline" href={phoneLink} icon={<Phone size={17} strokeWidth={1.5} aria-hidden="true" />}>
            Call Pharmacy
          </KineticButton>
        </div>
      </div>

      <aside className="dossier" aria-labelledby="dossier-title">
        <div className="dossier-top">
          <h2 className="eyebrow" id="dossier-title">Live Pharmacy Dossier</h2>
          <StoreStatus hours={hours} />
        </div>
        <Image
          className="dossier-image"
          src={shopImage}
          alt="Amogha Medicals storefront with its bilingual sign and shelves visible from the entrance"
          sizes="(max-width: 767px) 90vw, (max-width: 900px) 37vw, (max-width: 1440px) 33vw, 455px"
          loading="eager"
          fetchPriority="high"
        />
        <div className="dossier-details">
          <MapPin size={22} strokeWidth={1.5} aria-hidden="true" />
          <div><strong>Budihal Road</strong><p>Shivaji Nagar, Davangere 577001</p></div>
        </div>
        <div className="dossier-bottom">
          <span className="delivery-badge eyebrow"><Truck size={16} strokeWidth={1.5} aria-hidden="true" /> Local delivery</span>
          <a href={directionsUrl} target="_blank" rel="noreferrer" className="directions-link">
            Get Directions <ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </aside>
    </section>
  );
}

function Marquee() {
  return (
    <div className="marquee">
      <span className="marquee-line marquee-line--top" data-grid-draw aria-hidden="true" />
      <span className="marquee-line marquee-line--bottom" data-grid-draw aria-hidden="true" />
      <span className="sr-only">{ticker.join(" · ")}</span>
      <div className="marquee-track" aria-hidden="true">
        {[0, 1, 2, 3].map((copy) => (
          <div className="marquee-group eyebrow" key={copy}>
            {ticker.map((item) => <span key={item}>{item} <Plus size={14} strokeWidth={1.5} /></span>)}
          </div>
        ))}
      </div>
    </div>
  );
}

function Location() {
  return (
    <section className="location-section frame" id="visit" aria-labelledby="location-title">
      <div className="location-copy" data-location-reveal>
        <p className="eyebrow section-kicker"><span /> Location & hours</p>
        <h2 id="location-title">Visit the pharmacy.</h2>
        <address>{address}</address>
        <CopyAddress />
        <dl className="store-details" id="store-details">
          <div>
            <dt><Phone size={17} strokeWidth={1.5} aria-hidden="true" /> Phone</dt>
            <dd>{phone ? <a href={phoneLink}>+{phone}</a> : "Awaiting confirmation"}</dd>
          </div>
          <div>
            <dt><Clock3 size={17} strokeWidth={1.5} aria-hidden="true" /> Store Hours</dt>
            <dd>{hours || "Awaiting confirmation"}</dd>
          </div>
          {!whatsapp && (
            <div>
              <dt><MessageCircle size={17} strokeWidth={1.5} aria-hidden="true" /> WhatsApp</dt>
              <dd>Awaiting confirmation</dd>
            </div>
          )}
        </dl>
        <KineticButton href={mapsUrl} target="_blank" icon={<MapPin size={17} strokeWidth={1.5} aria-hidden="true" />}>
          Open in Google Maps
        </KineticButton>
      </div>
      <div className="map-frame" data-location-reveal>
        <iframe title="Google Maps showing Amogha Medicals in Davangere" src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        <span className="map-corner map-corner--tl" aria-hidden="true">+</span>
        <span className="map-corner map-corner--tr" aria-hidden="true">+</span>
        <span className="map-corner map-corner--bl" aria-hidden="true">+</span>
        <span className="map-corner map-corner--br" aria-hidden="true">+</span>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="frame">
        <div className="footer-top">
          <div>
            <p className="eyebrow">Amogha Medicals</p>
            <p>Budihal Road, Shivaji Nagar<br />Davangere, Karnataka 577001</p>
          </div>
          <nav aria-label="Footer navigation">
            <a href="#medicines">Medicines</a>
            <a href="#how-to-order">How to Order</a>
            <a href="#visit">Visit Us</a>
          </nav>
          <div className="footer-notice">
            <p className="eyebrow">Schedule H / H1</p>
            <p>Schedule H and H1 medicines are dispensed only against a valid prescription from a registered medical practitioner.</p>
          </div>
        </div>
        <div className="footer-wordmark" aria-hidden="true"><span data-footer-reveal>AMOGHA MEDICALS</span></div>
        <div className="footer-bottom"><span>© Amogha Medicals</span><a href="#top">Back to top <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" /></a></div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <PrescriptionProvider whatsapp={whatsapp}>
      <div id="top" />
      <a className="skip-link" href="#main">Skip to content</a>
      <SmartHeader orderLink={orderLink} />
      <main id="main">
        <Hero />
        <Marquee />
        <section className="categories-section frame" id="medicines" aria-labelledby="category-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow section-kicker"><span /> Pharmacy essentials</p>
              <h2 id="category-title">Medicines &amp; care.</h2>
            </div>
            <p>Explore our categories and ask the pharmacy to confirm availability before your visit.</p>
          </div>
          <CategoryGrid whatsapp={whatsapp} />
        </section>
        <OrderSteps />
        <Location />
      </main>
      <Footer />
      <nav className="mobile-dock" aria-label="Pharmacy actions">
        <KineticButton variant="outline" href={phoneLink} icon={<Phone size={17} strokeWidth={1.5} aria-hidden="true" />}>Call</KineticButton>
        <KineticButton href={orderLink} icon={<MessageCircle size={17} strokeWidth={1.5} aria-hidden="true" />}>WhatsApp Order</KineticButton>
      </nav>
      <ScrollReveals />
    </PrescriptionProvider>
  );
}
