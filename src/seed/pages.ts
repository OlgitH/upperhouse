import { photos } from "./photos";
import { terms } from "./terms";

export const downloadsPage = {
  seo: { title: "Downloads", description: "Guides, packages and other documents from Upper House & Spa." },
  title: "Downloads.",
  intro: "Guides, packages and other documents to read online or save.",
  empty: "There are no downloads just now.",
  viewLabel: "View",
  downloadButton: "Download PDF",
  backButton: "All downloads",
  fallback: "Your browser cannot show this PDF here. Open it instead:",
};

export const settings = {
  name: "Upper House & Spa",
  titleSuffix: "Luxury holiday cottages near Hay-on-Wye",
  description: "Two luxury converted barns and a private sauna and spa, high on Black Hill in Craswall near Hay-on-Wye, on the Herefordshire and Wales border.",
  email: "upperhousefarmuk@gmail.com",
  phone: "07871 766500",
  address: "Upper House Farm\nCraswall\nHerefordshire\nHR2 0PN",
  what3words: "rigs.bumps.pothole",
  lat: 52.013271,
  lng: -3.041781,
  nav: [
    { label: "Cottages", href: "/cottages", showCottages: true },
    { label: "Experience", href: "/experience" },
    { label: "Spa", href: "/spa" },
    { label: "Reviews", href: "/reviews" },
    { label: "Location", href: "/location" },
    { label: "Contact", href: "/contact" },
  ],
  menuEmailLabel: "Email us",
  footerEmailLabel: "Email",
  footerPhoneLabel: "Phone",
  footerOwnerLabel: "Owner",
  footerManagedBy: "Marnie Black",
  footerNote: "Well behaved dogs welcome.",
  footerCredit: "Website by Greencrown Studio",
  footerCreditUrl: "https://greencrown.studio",
  footerTermsLabel: "Terms & conditions",
  footerDownloadsLabel: "Downloads",
  copyright: "",
  bookNowLabel: "Book now",
  checkAvailabilityLabel: "Check availability & rates",
  extras: {
    eyebrow: "Optional extras",
    heading: "Make your stay extra special.",
    textBefore: "Beyond the spa and treatments, we can arrange a few thoughtful additions for your arrival. Just",
    linkText: "ask us",
    textAfter: "when you book.",
    items: "Basic local food package\nGourmet local food package\nLocal beverage package (beers & wines)\nFlowers\nBirthday cake",
  },
};

/** Every page's starting copy, keyed by global slug. */
/** Wording changed on the live site by a one-off data migration, kept here so a fresh install matches. */
export const ratesIntro = {
  old: "Prices are per stay for up to {sleeps} guests ({extra} more by arrangement) and are guidelines. Rates vary according to dates and number of nights, so please contact us to find your exact price. Different dates are available by request.",
  next: "Guideline prices per stay for up to {sleeps} guests ({extra} more by arrangement) which vary according to dates and number of nights. Stays outside of 3, 5 or 7 nights are available by request. Please contact us to find your exact price.",
};

export const spaOffer = "Stays of 3 to 7 nights include one complimentary 2-hour sauna and spa session.";

export const spaBoxes = {
  yoga: {
    title: "Yoga",
    body: "Seren Berry offers yoga.\n\nYoga sessions are booked directly with Seren.",
    linkLabel: "Seren on Instagram",
    linkUrl: "https://www.instagram.com/serenberry10/",
  },
  movement: {
    oldTitle: "Yoga, movement & pilates",
    title: "Dance, pilates & movement",
    body: "Jill Hollingsworth offers ballet and movement sessions including pilates; she trained in classical ballet with the Royal Ballet School and has taught dance and choreography.\n\nBallet and pilates sessions are booked directly with Jill.",
  },
};

export const pages = (img: (p: object) => number, featuredReview?: number) => ({
  home: {
    hero: { image: img(photos.blackHill), title: "Tranquility & Revival on a Mountainside Retreat", phoneTitleSize: 9.8, cottagesButton: "The cottages", spaButton: "The spa" },
    cottages: { statement: "Two luxury dog-friendly converted barns, a private sauna and spa, and 50 acres of your own hillside to explore.", cardLink: "View & check dates" },
    spa: {
      image: img(photos.spa),
      eyebrow: "Sauna & spa",
      heading: "Slow. Gaze. Breathe. Steam.",
      text: "A custom-built Finnish sauna for up to four, a lounger room with floor-to-ceiling valley views, and local therapists for massage, reflexology, reiki, yoga, dance and pilates.",
      offer: spaOffer,
      button: "See the spa",
    },
    about: {
      heading: "Immerse yourself in nature and unwind in total peace on this unique country estate with adventure and an array of experiences on your doorstep.",
      body: [
        "Arriving at Upper House Cottages, the spirit of this unique location transports you into a different world, where the past meets the present. The views take your breath away. You immediately feel a sense of calm.",
        "High on Black Hill, the landmark that forms the border between Wales and Herefordshire overlooking the Monnow Valley, it is a retreat to escape in style and comfort. Contemporary interiors are set in traditional stone barns. Landscaped gardens and terraces nestled in 50 acres of woods and grazing farmland with ancient springs, old drovers’ roads and a Bronze Age tumulus.",
        "A retreat offering endless opportunities for exploration, adventure and enrichment for both you and your dogs. Beneath some of the darkest skies in Wales, with the Black Mountains and Offa’s Dyke Path on your doorstep and the Rivers Wye and Monnow nearby, a wonderful landscape awaits to be discovered on foot, by bike or in canoe.",
        "A 20-minute drive away, the world famous book town of Hay-on-Wye awaits, renowned for its independent bookshops, artisan crafts and vibrant markets; discover local culinary delights in the country and gastropubs a few miles away.",
      ].join("\n\n"),
      button: "Discover the area",
      images: [img(photos.cottagesFromCarPark), img(photos.hydrangeaBarn), img(photos.gardenView)],
    },
    tiles: [
      { title: "Walk", text: "Black Mountains & Offa’s Dyke from the door", image: img(photos.walkBlackMountains), href: "/experience/walking" },
      { title: "Stargaze", text: "International Dark Sky skies", image: img(photos.aurora), href: "/experience/stargazing" },
      { title: "Explore", text: "Hay-on-Wye, Abergavenny & the Marches", image: img(photos.riverWye), href: "/experience/craswall" },
    ],
    packages: {
      heading: "Stay packages for special occasions.",
      text: "Anniversary, Valentine’s, birthday or honeymoon stays, and spa and therapy packages to help you revive. Take a look at what’s on offer, or tell us what you have in mind.",
      button: "See packages",
      documentsButton: "Useful documents",
    },
    quote: { review: featuredReview, attribution: "Guest at", button: "Read all reviews" },
    bottomImage: img(photos.patioView),
  },

  "cottage-pages": {
    seo: { title: "Luxury holiday cottages", description: "Starlight Cottage (sleeps 2) and Black Hill Barn (sleeps 4): two converted stone barns on Black Hill, Craswall." },
    listHeading: "Our cottages",
    exploreLabel: "Explore",
    availabilityLabel: "Check availability",
    facts: { sleeps: "Sleeps", sleepsExtra: "by arrangement", bedrooms: "Bedrooms", bathrooms: "Bathrooms", dogs: "Dogs" },
    floorPlanLabel: "Floor plan",
    facilitiesHeading: "Facilities & features",
    outdoorHeading: "Outdoor living",
    accessibilityHeading: "Accessibility",
    reviews: { eyebrow: "Guest reviews", heading: "What guests say about", button: "All reviews" },
    crossSell: { bigger: "Looking for something bigger?", smaller: "Looking for something more intimate?", link: "See" },
    booking: {
      heading: "Check {name} and request your dates",
      intro: "Pick your arrival and departure days to see what’s free. Nothing is charged online — send us a request and we’ll confirm availability, price and payment personally.",
      extras: "Cot\nHighchair\nSauna session",
      terms: "I have read and agree to the terms and conditions.",
      submit: "Send reservation request",
      reassurance: "No payment taken online. We reply personally.",
      thanksTitle: "Thank you.",
      thanksText: "Your request for {name}, {arrival} to {departure}, is with us. We’ll be in touch shortly to confirm availability and arrange payment.",
    },
    rates: {
      eyebrow: "Rates",
      heading: "{name} prices",
      intro: ratesIntro.next,
      nights: "Nights",
      low: "Low season",
      mid: "Mid season",
      high: "High season",
      footnote: "Stays of 3 to 7 nights include one complimentary 2-hour sauna and spa session.",
    },
  },

  "experience-page": {
    seo: { title: "Experience", description: "Stargazing, walking, cycling and the Marches: adventures on the doorstep of Upper House & Spa." },
    hero: { image: img(photos.cabinView), title: "The Great Outdoors on your doorstep", phoneTitleSize: 14.4 },
    intro: "Stargazing, walking, mountain biking, kayaking and canoeing, to name but a few. The Black Mountains and Brecon Beacons lie right on the doorstep.",
    readMore: "Read more",
    bottomImage: img(photos.bikeHeather),
    detail: { moreInfo: "More information", allButton: "All experiences", moreHeading: "More to explore" },
  },

  "spa-page": {
    seo: { title: "Sauna & spa", description: "A custom-built Finnish sauna, relaxation studio and local therapists overlooking the Monnow Valley." },
    hero: { image: img(photos.spa), title: "Sauna, treatments & studio." },
    lead: "A chic, contemporary space overlooking the Monnow Valley to help you unwind, relax and revive.",
    body: [
      "The sauna is in our studio building, a small peaceful multi-purpose space which you are welcome to use to relax, for your own movement exercises or for a personalised movement or pilates session.",
      "Our Finnish sauna has been custom built and accommodates up to four people. After your sauna, rest in a lounger facing the beautiful Monnow Valley. In summer, enjoy the large wooden deck with 360 degree views of the rolling Herefordshire hills and Black Mountains.",
      "The studio is a shared space for guests of both Starlight Cottage and Black Hill Barn, with showering and rest room facilities as well as loungers.",
    ].join("\n\n"),
    image: img(photos.spa),
    sauna: {
      title: "Sauna",
      subtitle: "Open by appointment only.",
      prices: [{ label: "Couple · 2 hours", price: "£70" }, { label: "Up to 4 guests · 2 hours", price: "£100" }],
      included: "Includes towels, slippers, Nespresso coffee, tea and snacks.",
      note: "Stays of 3 to 7 nights include one complimentary 2-hour spa session. The sauna and studio are booked directly with us.",
    },
    treatments: {
      title: "Treatments",
      body: "Kelly Watkins is our local holistic therapist, offering reflexology, facial reflexology, a wide range of massages and reiki, alone or combined, including group bookings.\n\nTreatments are booked directly with Kelly, who will reserve the studio for you.",
      linkLabel: "Kelly Watkins Holistic",
      linkUrl: "https://www.kellywatkinsholistic.com/",
    },
    yoga: spaBoxes.yoga,
    movement: spaBoxes.movement,
    photos: [img(photos.spaTerrace), img(photos.spaSauna)],
    banner: { text: "To book the sauna or studio, just ask. Treatments and classes are booked with the provider.", contactButton: "Contact us", emailButton: "Email us" },
  },

  "terms-page": terms,

  "downloads-page": (({ title, ...rest }) => ({ ...rest, hero: { image: img(photos.valleyHeather), title } }))(downloadsPage),

  "packages-page": {
    seo: { title: "Stay packages", description: "Special occasion, spa and therapy packages at Upper House & Spa, Craswall." },
    hero: { image: img(photos.spaTerrace), title: "Stay packages.", phoneTitleSize: 9.8 },
    intro: "Special occasions, spa days and therapy breaks, arranged around your stay.",
    groups: [
      { title: "Special occasions", text: "Mark the moment with a stay built around it, with the cottage, sauna and a few thoughtful touches arranged for you.", items: "Anniversary\nValentine’s\nBirthday\nHoneymoon" },
      { title: "Spa & therapy", text: "Combine your stay with the sauna and treatments from our local therapists, to slow down and revive.", items: "Spa packages\nTherapy packages" },
    ],
    document: {
      heading: "Current packages & prices",
      text: "Full details are kept in one document so they are always up to date. Or email us and we’ll tailor a package to your stay.",
      viewButton: "View packages",
      emailButton: "Email us",
    },
    bottomImage: img(photos.valleyHeather),
  },

  "location-page": {
    seo: { title: "Location & directions", description: "Find Upper House & Spa in Craswall, HR2 0PN: directions from London, Hay-on-Wye and Abergavenny station." },
    hero: { image: img(photos.craswallSign), title: "How to find us.", phoneTitleSize: 10.6 },
    lead: "Located on Black Hill in Craswall, where Herefordshire meets Wales. Hay-on-Wye is 20 minutes away.",
    satnav: { label: "Sat nav", postcode: "HR2 0PN", note: "The address is “Hill Road”.", what3wordsLabel: "what3words" },
    driving: [
      { title: "Driving from London (3½ hours)", text: "Take the M4 west to Newport (junction 24). At the roundabout, pass under the M4 and take the A449 towards the Midlands and Monmouth. Exit towards Raglan and Abergavenny onto the A40. At the double roundabout on the outskirts of Abergavenny, follow the A465 towards Hereford. After approximately 6 miles, turn left at the Old Pandy Inn, signposted “Longtown”. Continue along the Monnow Valley. In Longtown take the left lane at the fork. After several miles you enter Craswall, the longest village in England. After White Haywood Farm, look for the sign and left turn to Upper House & Spa." },
      { title: "From Hay-on-Wye (20 minutes)", text: "Go up Forest Road towards Capel-y-Ffin. At the Y-junction turn left towards Craswall. Once you pass the Bull’s Head pub you will find Hill Road, a right turn and dead-end lane, after about a mile. Follow the signs." },
    ],
    train: { title: "By train", text: "The nearest station is Abergavenny, Wales, 30 minutes by car. We can organise a taxi transfer (about £30)." },
    bottomImage: img(photos.blackHill),
  },

  "reviews-page": {
    seo: { title: "Guest reviews", description: "What guests say about Starlight Cottage and Black Hill Barn at Upper House & Spa." },
    hero: { image: img(photos.barnInterior), title: "In our guests’ words.", phoneTitleSize: 10.1 },
    allFilter: "All reviews",
  },

  "contact-page": {
    seo: { title: "Contact", description: "Contact Upper House & Spa in Craswall, Herefordshire, to reserve a cottage, the sauna or a treatment." },
    hero: { image: img(photos.cabinView), title: "We’d love to hear from you.", phoneTitleSize: 10.4 },
    intro: "All the details you need to reach us, and a quick way in to check dates.",
    labels: { email: "Email (best first point of contact)", phone: "Phone", address: "Address", what3words: "what3words", googleMaps: "Open in Google Maps", what3wordsLink: "Open in what3words" },
    booking: { heading: "Ready to book? Choose your cottage.", text: "Each cottage has its own live availability calendar and enquiry form.", packagesButton: "Stay packages" },
    bottomImage: img(photos.valleyHeather),
  },
});
