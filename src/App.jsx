import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  BedDouble,
  CalendarDays,
  Car,
  CheckCircle2,
  Clock3,
  Coffee,
  ExternalLink,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Star,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Dining', href: '#menu' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Offers', href: '#offers' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

const offers = [
  {
    title: 'Family Veg Meals',
    image: 'https://images.unsplash.com/photo-1613292443284-8d10ef9383fe?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Fresh Tiffin Specials',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Highway Coffee Break',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80',
  },
]

const menuItems = [
  { name: 'Veg Meals', price: 'Rs.140', desc: 'Banana leaf meals with rotating daily sides.', image: 'https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Pongal', price: 'Rs.90', desc: 'Ghee pongal with chutney and sambar.', image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Dosa Varieties', price: 'From Rs.80', desc: 'Crispy dosas with classic fillings.', image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Sambar Idly', price: 'Rs.95', desc: 'Steamed idly dipped in signature sambar.', image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Mushroom Chukka', price: 'Rs.180', desc: 'Spicy mushroom roast with South Indian notes.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80' },
  { name: 'Filter Coffee', price: 'Rs.40', desc: 'Strong and aromatic brass-filter coffee.', image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1000&q=80' },
]

const gallery = [
  'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e83?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1000&q=80',
]

const testimonials = [
  { name: 'Naveen R', review: 'Excellent food quality, clean restrooms, and quick service even during peak hours.', rating: 5 },
  { name: 'Sheethal H', review: 'Perfect highway stop for families. Very hygienic and the staff is courteous.', rating: 5 },
  { name: 'Amlan B', review: 'Loved the dosa and coffee combo. Parking is spacious and easy to access.', rating: 4 },
]

const amenities = [
  'Clean, hygienic family dining hall',
  'Spacious parking and easy highway access',
  'Drive-through and no-contact delivery',
  'Fast table service for travelers',
  'Pure vegetarian kitchen',
  'Clean restrooms and wash area',
]

const nearbyHubs = [
  { name: 'Melur Bus Stand', distance: '4.5 km / 10 mins' },
  { name: 'NH 38 Highway Entry', distance: '0.3 km / 1 min' },
  { name: 'Madurai City Junction', distance: '27 km / 45 mins' },
  { name: 'Family Travel Stop Zone', distance: '2.1 km / 6 mins' },
]

const fallbackImage = 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=80'

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0 },
}

function SectionHeading({ title, subtitle }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      transition={{ duration: 0.5 }}
      className="mb-10"
    >
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary/65">{subtitle}</p>
      <h2 className="font-heading text-3xl text-brand-primary sm:text-4xl">{title}</h2>
    </motion.div>
  )
}

function BrandMark() {
  return (
    <div className="leading-none text-white">
      <div className="flex items-end gap-2">
        <div className="hidden sm:block">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#12a58f] shadow-[2px_3px_0_#0a5a4f]">
            <div className="absolute h-5 w-5 rounded-full bg-[#f2b64b]" />
            <span className="relative -mt-0.5 text-[12px] font-black text-[#16362e]">R</span>
          </div>
        </div>
        <div>
          <div className="flex items-end gap-3">
            <div>
              <p
                className="text-[11px] font-black lowercase italic tracking-[0.08em] text-[#1ec3aa] sm:text-[15px]"
                style={{ textShadow: '1px 1px 0 #10312b' }}
              >
                raavan
              </p>
              <p className="text-[7px] uppercase tracking-[0.34em] text-white/85 sm:text-[8px]">
                RESIDENCY
              </p>
            </div>
            <p className="text-[14px] font-black uppercase tracking-[0.09em] text-[#12aa94] sm:text-[24px]">
              AC ROOMS
            </p>
          </div>
          <div className="mt-0.5 flex items-end gap-2 sm:gap-3">
            <p className="pb-0.5 text-[8px] font-semibold uppercase tracking-[0.2em] text-white/90 sm:text-[11px]">
              HOTEL
            </p>
            <p className="font-heading text-[22px] text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.45)] sm:text-[52px]">
              Sree Sabarees
            </p>
            <p className="pb-1 text-[8px] font-bold uppercase tracking-[0.16em] text-white/95 sm:text-[13px]">
              PURE VEG.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

const roomsData = [
  {
    type: 'Deluxe Room',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80',
    features: ['AC', 'Free WiFi', 'Queen Bed', 'Attached Bathroom'],
    btnText: 'Book Now',
  },
  {
    type: 'Standard Room',
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80',
    features: ['Fan / AC optional', 'Comfortable Bed', 'Clean Bathroom'],
    btnText: 'Book Now',
  },
  {
    type: 'Family Room',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80',
    features: ['Multiple beds', 'Spacious interior', 'Ideal for families'],
    btnText: 'Book Now',
  },
]

function RoomCard({ room, index }) {
  return (
    <motion.article
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      className="group overflow-hidden rounded-xl border border-brand-primary/10 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="overflow-hidden">
        <img
          src={room.image}
          alt={room.type}
          onError={(e) => {
            e.currentTarget.src = fallbackImage
          }}
          className="h-56 w-full object-cover transition duration-700 group-hover:scale-110"
        />
      </div>
      <div className="p-6">
        <h3 className="mb-4 font-heading text-2xl text-brand-primary">{room.type}</h3>
        <ul className="mb-6 space-y-2">
          {room.features.map((feature, idx) => (
            <li key={idx} className="flex items-center gap-2 text-sm text-brand-text/80">
              <CheckCircle2 size={16} className="shrink-0 text-brand-accent" />
              {feature}
            </li>
          ))}
        </ul>
        <a
          href="tel:09150365566"
          className="inline-flex items-center gap-2 rounded-md bg-brand-primary px-5 py-2.5 text-sm font-semibold text-brand-secondary transition-colors hover:bg-brand-primary/92"
        >
          {room.btnText}
          <ArrowRight size={15} />
        </a>
      </div>
    </motion.article>
  )
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-brand-secondary text-brand-text">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/15 bg-black/35 backdrop-blur-lg">
        <nav className="flex w-full items-center justify-between px-3 py-4 sm:px-5 lg:px-6">
          <a href="#home" className="shrink-0">
            <BrandMark />
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-white/90 hover:text-brand-accent"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="tel:09150365566"
              className="inline-flex items-center gap-2 rounded-none border border-white/40 px-6 py-2.5 text-sm font-semibold text-white hover:border-brand-accent hover:text-brand-accent"
            >
              <Phone size={14} />
              Book Now
            </a>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-md border border-white/25 p-2 text-white lg:hidden"
          >
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="section-shell pb-4 lg:hidden"
            >
              <div className="rounded-xl border border-white/20 bg-black/70 p-4">
                <div className="flex flex-col gap-2">
                  {navItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="rounded-md px-3 py-2 text-sm font-medium text-white/90 hover:bg-white/10"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <div className="fixed left-0 top-1/2 z-40 hidden -translate-y-1/2 md:block">
          <a
            href="#offers"
            className="mb-2 block bg-[#161616] px-3 py-7 text-xs font-semibold uppercase tracking-[0.2em] text-white [writing-mode:vertical-rl]"
          >
            Offers
          </a>
          <a
            href="#contact"
            className="block bg-[#161616] px-3 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white [writing-mode:vertical-rl]"
          >
            Contact
          </a>
        </div>

        <section
          id="home"
          className="relative min-h-[96vh] bg-[linear-gradient(180deg,rgba(0,0,0,0.48),rgba(0,0,0,0.58)),url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center pt-28"
        >
          <div className="section-shell relative flex min-h-[72vh] items-center py-14">
            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="max-w-3xl text-white"
            >
              <p className="mb-4 inline-flex items-center gap-2 border border-white/30 px-4 py-2 text-xs uppercase tracking-[0.2em]">
                <UtensilsCrossed size={14} />
                Authentic South Indian Taste on Every Plate
              </p>
              <h1 className="font-heading text-4xl leading-tight sm:text-5xl lg:text-6xl">
                A Healthy Stop on Your Journey
              </h1>
              <p className="mt-5 max-w-2xl text-base text-white/90 sm:text-lg">
                Delicious, hygienic vegetarian meals that feel like home - every single time.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#menu"
                  className="inline-flex items-center gap-2 bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-primary hover:bg-brand-accent-soft"
                >
                  Explore Menu
                  <ArrowRight size={16} />
                </a>
                <a
                  href="https://maps.google.com/?q=Door+no+1/495+Trichy+to+Madurai+NH+38+Ganeshapuram+Navinipatti+Melur+Madurai+Tamil+Nadu+625106"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-white/35 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Get Directions
                </a>
              </div>
            </motion.div>
          </div>

          <div className="section-shell relative -mb-20">
            <div className="grid gap-3 border border-white/15 bg-black/55 p-4 backdrop-blur-md sm:grid-cols-2 lg:grid-cols-5">
              <div className="space-y-1 border border-white/10 px-3 py-3">
                <p className="text-[11px] uppercase tracking-[0.15em] text-white/70">Dining Type</p>
                <p className="text-sm font-medium text-white">Family Dine-In</p>
              </div>
              <div className="space-y-1 border border-white/10 px-3 py-3">
                <p className="text-[11px] uppercase tracking-[0.15em] text-white/70">Visit Date</p>
                <p className="inline-flex items-center gap-2 text-sm font-medium text-white"><CalendarDays size={14} /> Today</p>
              </div>
              <div className="space-y-1 border border-white/10 px-3 py-3">
                <p className="text-[11px] uppercase tracking-[0.15em] text-white/70">Guests</p>
                <p className="inline-flex items-center gap-2 text-sm font-medium text-white"><Users size={14} /> 2 Adults</p>
              </div>
              <div className="space-y-1 border border-white/10 px-3 py-3">
                <p className="text-[11px] uppercase tracking-[0.15em] text-white/70">Service</p>
                <p className="inline-flex items-center gap-2 text-sm font-medium text-white"><BedDouble size={14} /> Quick Table</p>
              </div>
              <a
                href="tel:09150365566"
                className="inline-flex items-center justify-center gap-2 bg-brand-accent px-5 py-3 text-sm font-semibold text-brand-primary hover:bg-brand-accent-soft"
              >
                Book Now
              </a>
            </div>
          </div>
        </section>

        <section id="offers" className="section-shell pt-28 pb-18">
          <SectionHeading
            title="Where Comfort Meets Convenience"
            subtitle="Signature Highlights"
          />
          <div className="grid gap-5 md:grid-cols-3">
            {offers.map((offer, index) => (
              <motion.article
                key={offer.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="group overflow-hidden rounded-xl border border-brand-primary/10 bg-white"
              >
                <img
                  src={offer.image}
                  alt={offer.title}
                  onError={(e) => {
                    e.currentTarget.src = fallbackImage
                  }}
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="p-5">
                  <h3 className="font-heading text-2xl text-brand-primary">{offer.title}</h3>
                  <p className="mt-2 text-sm text-brand-text/80">
                    Premium vegetarian experience with consistent taste, quality, and quick service.
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="bg-[#f6f4ef] py-18">
          <div className="section-shell">
            <SectionHeading title="Experience The Sabarees Way of Hospitality" subtitle="Refined and Reliable" />
            <p className="max-w-5xl text-sm leading-relaxed text-brand-text/80 sm:text-base">
              Inspired by local culture and traditional food values, Hotel Sree Sabarees delivers
              comfort, sophistication, and dependable quality for every guest. From fast service and
              clean seating to fresh vegetarian meals prepared with care, every touchpoint is designed
              to make your highway break memorable.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1000&q=80',
                'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80',
                'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80',
              ].map((src) => (
                <img
                  key={src}
                  src={src}
                  alt="Sabarees hospitality moments"
                  onError={(e) => {
                    e.currentTarget.src = fallbackImage
                  }}
                  className="h-58 w-full rounded-xl object-cover"
                />
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="bg-white py-18">
          <div className="section-shell grid gap-10 lg:grid-cols-2">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
            >
              <SectionHeading
                title="Hotel Sree Sabarees, Madurai"
                subtitle="About The Restaurant"
              />
              <p className="text-sm leading-relaxed text-brand-text/85 sm:text-base">
                Hotel Sree Sabarees is a trusted vegetarian restaurant on the Trichy-Madurai
                highway, known for hygiene, authentic recipes, and family-friendly comfort.
                It is an ideal stop for travelers who want dependable taste without compromise.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-brand-primary/15 bg-brand-secondary p-4">
                  <p className="text-xs uppercase tracking-[0.15em] text-brand-primary/70">Open Daily</p>
                  <p className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-brand-primary">
                    <Clock3 size={14} /> Closes at 10:30 PM
                  </p>
                </div>
                <div className="rounded-lg border border-brand-primary/15 bg-brand-secondary p-4">
                  <p className="text-xs uppercase tracking-[0.15em] text-brand-primary/70">Customer Rating</p>
                  <p className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-brand-primary">
                    <Star size={14} fill="currentColor" /> 4.5 / 5
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              variants={fadeUp}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="grid grid-cols-2 gap-3"
            >
              {[
                'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1000&q=80',
                'https://images.unsplash.com/photo-1516684669134-de6f7c473a2a?auto=format&fit=crop&w=1000&q=80',
                'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1000&q=80',
                'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1000&q=80',
              ].map((src, idx) => (
                <img
                  key={src}
                  src={src}
                  alt="Restaurant ambience"
                  onError={(e) => {
                    e.currentTarget.src = fallbackImage
                  }}
                  className={`h-44 w-full rounded-xl object-cover ${idx === 0 ? 'col-span-2 h-56' : ''}`}
                />
              ))}
            </motion.div>
          </div>
        </section>

        <section id="menu" className="section-shell py-18">
          <SectionHeading title="Freshly Prepared Menu" subtitle="Vegetarian Specials" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {menuItems.map((item, index) => (
              <motion.article
                key={item.name}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="group overflow-hidden rounded-xl border border-brand-primary/10 bg-white shadow-sm hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.src = fallbackImage
                  }}
                  className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-heading text-2xl text-brand-primary">{item.name}</h3>
                    <p className="text-sm font-semibold text-brand-primary">{item.price}</p>
                  </div>
                  <p className="mt-2 text-sm text-brand-text/80">{item.desc}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="rooms" className="section-shell py-18">
          <SectionHeading title="Stay in Comfort & Relaxation" subtitle="Rooms & Stay" />
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="-mt-6 mb-10 max-w-2xl text-sm leading-relaxed text-brand-text/80 sm:text-base"
          >
            Experience clean, comfortable, and well-maintained rooms designed for a peaceful stay.
          </motion.p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {roomsData.map((room, index) => (
              <RoomCard key={room.type} room={room} index={index} />
            ))}
          </div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-12 flex justify-center"
          >
            <a
              href="tel:09150365566"
              className="inline-flex items-center gap-2 border border-brand-primary/20 bg-transparent px-8 py-3 text-sm font-semibold text-brand-primary transition-colors hover:bg-brand-primary hover:text-brand-secondary"
            >
              View All Rooms
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </section>

        <section id="gallery" className="bg-white py-18">
          <div className="section-shell">
            <SectionHeading title="A Glimpse of the Experience" subtitle="Gallery" />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {gallery.map((src, idx) => (
                <motion.div
                  key={src}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className={`group overflow-hidden rounded-xl ${idx === 0 || idx === 3 ? 'col-span-2' : ''}`}
                >
                  <img
                    src={src}
                    alt="Hotel Sree Sabarees dining and food"
                    onError={(e) => {
                      e.currentTarget.src = fallbackImage
                    }}
                    className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="section-shell py-18">
          <SectionHeading title="Guest Reviews" subtitle="What Visitors Say" />
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((item, idx) => (
              <motion.article
                key={item.name}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="rounded-xl border border-brand-primary/10 bg-white p-5"
              >
                <div className="mb-2 flex gap-1 text-brand-accent">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={`${item.name}-${i}`} size={15} fill="currentColor" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-brand-text/80">"{item.review}"</p>
                <p className="mt-4 text-sm font-semibold text-brand-primary">{item.name}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden bg-brand-primary py-22 text-brand-secondary">
          <div className="pointer-events-none absolute -left-16 top-10 h-44 w-44 rounded-full bg-brand-accent/10 blur-3xl" />
          <div className="pointer-events-none absolute -right-16 bottom-8 h-52 w-52 rounded-full bg-brand-accent/10 blur-3xl" />
          <div className="section-shell grid gap-10 lg:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-secondary/65">Why Choose Us</p>
              <h2 className="mb-4 font-heading text-3xl text-brand-secondary sm:text-5xl">Hotel Amenities</h2>
              <p className="mb-10 max-w-xl text-sm leading-relaxed text-brand-secondary/75 sm:text-base">
                Designed for families and travelers, our amenities combine comfort, cleanliness, and convenience for a dependable premium stop on the highway.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {amenities.map((item) => (
                  <p key={item} className="inline-flex items-start gap-2.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-brand-secondary/92">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand-accent" strokeWidth={2.2} />
                    {item}
                  </p>
                ))}
              </div>
            </div>
            <div className="grid gap-3">
              {[
                { icon: ShieldCheck, label: 'Hygienic Kitchen Standards' },
                { icon: Car, label: 'Spacious Parking Access' },
                { icon: Leaf, label: 'Pure Vegetarian Menu' },
                { icon: Coffee, label: 'Authentic Filter Coffee' },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="group flex items-center gap-3 rounded-lg border border-white/20 bg-white/[0.03] px-4 py-3.5 transition hover:bg-white/[0.06]">
                    <div className="rounded-md border border-white/15 bg-black/10 p-2">
                      <Icon size={17} className="text-brand-accent" />
                    </div>
                    <span className="text-sm font-medium tracking-wide text-brand-secondary/95">{item.label}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="relative section-shell py-22">
          <SectionHeading title="Visit Hotel Sree Sabarees Today" subtitle="Location & Contact" />
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-brand-primary/10 bg-white p-6 shadow-sm shadow-brand-primary/10 sm:p-8">
              <p className="inline-flex items-start gap-3 text-sm leading-relaxed text-brand-text/85 sm:text-base">
                <span className="mt-0.5 rounded-full bg-brand-primary/8 p-2">
                  <MapPin size={16} className="shrink-0 text-brand-primary" />
                </span>
                Door no 1/495 Trichy to Madurai (NH 38), Ganeshapuram Navinipatti, TK,
                Melur, Madurai, Tamil Nadu 625106
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href="tel:09150365566" className="inline-flex items-center gap-2 rounded-full border border-brand-primary/15 bg-brand-secondary px-4 py-2 text-sm font-semibold text-brand-primary hover:bg-brand-primary hover:text-brand-secondary">
                  <Phone size={15} />
                  091503 65566
                </a>
                <p className="inline-flex items-center gap-2 rounded-full border border-brand-primary/15 bg-brand-secondary px-4 py-2 text-sm text-brand-text/85">
                  <Mail size={15} className="text-brand-primary" />
                  hello@sreesabarees.in
                </p>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-brand-primary/10 bg-brand-secondary p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-brand-primary/60">Open Daily</p>
                  <p className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-brand-primary">
                    <Clock3 size={14} /> Till 10:30 PM
                  </p>
                </div>
                <div className="rounded-xl border border-brand-primary/10 bg-brand-secondary p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-brand-primary/60">Best For</p>
                  <p className="mt-1 text-sm font-semibold text-brand-primary">Families & Highway Travelers</p>
                </div>
              </div>
              <div className="mt-6">
                <a
                  href="https://maps.google.com/?q=Door+no+1/495+Trichy+to+Madurai+NH+38+Ganeshapuram+Navinipatti+Melur+Madurai+Tamil+Nadu+625106"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-brand-secondary shadow-md shadow-brand-primary/25 hover:-translate-y-0.5 hover:bg-brand-primary/92"
                >
                  Get Directions
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-brand-primary/15 bg-white p-2 shadow-sm shadow-brand-primary/10">
              <iframe
                title="Hotel Sree Sabarees map"
                src="https://maps.google.com/maps?q=Door%20no%201/495%20Trichy%20to%20Madurai%20(NH%2038),%20Ganeshapuram%20Navinipatti,%20Melur,%20Madurai,%20Tamil%20Nadu%20625106&z=15&output=embed"
                className="min-h-[360px] w-full rounded-xl"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        <section className="bg-white py-18">
          <div className="section-shell">
            <SectionHeading title="Popular Locations Near Sabarees" subtitle="Travel Convenience" />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {nearbyHubs.map((hub) => (
                <div key={hub.name} className="rounded-lg border border-brand-primary/10 bg-brand-secondary p-4">
                  <p className="font-semibold text-brand-primary">{hub.name}</p>
                  <p className="mt-1 text-sm text-brand-text/75">{hub.distance}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#102217] py-10 text-white/85">
        <div className="section-shell grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-heading text-2xl text-white">Hotel Sree Sabarees</p>
            <p className="mt-1 text-sm text-white/70">Authentic South Indian Taste on Every Plate</p>
            <p className="mt-3 inline-flex items-start gap-2 text-sm text-white/70">
              <MapPin size={14} className="mt-0.5 shrink-0" />
              Door no 1/495 Trichy to Madurai (NH 38), Melur, Madurai
            </p>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Quick Links</p>
            <div className="flex flex-wrap gap-4 text-sm">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="hover:text-brand-accent">
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Get In Touch</p>
            <div className="space-y-2 text-sm">
              <a href="tel:09150365566" className="inline-flex items-center gap-2 hover:text-brand-accent">
                <Phone size={14} />
                091503 65566
              </a>
              <a href="#contact" className="block inline-flex items-center gap-2 hover:text-brand-accent">
                <Mail size={14} />
                hello@sreesabarees.in
              </a>
              <a
                href="https://maps.google.com/?q=Door+no+1/495+Trichy+to+Madurai+NH+38+Ganeshapuram+Navinipatti+Melur+Madurai+Tamil+Nadu+625106"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-brand-accent"
              >
                Locate Us
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
