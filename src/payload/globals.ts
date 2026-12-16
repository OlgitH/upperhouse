import type { GlobalConfig } from "payload";
import { previewUrl } from "./drafts";
import { area, group, hero, image, imagePosition, lines, mobileImage, page, paragraphs, seo, text, titleSize } from "./fields";

const settings: GlobalConfig = {
  ...page("settings", "Site settings", "/", []),
  admin: { group: "Settings", preview: () => previewUrl("/") },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "General",
          fields: [
            text("name", "Site name"),
            text("titleSuffix", "Home page title (after the site name)"),
            area("description", "Search description"),
            image("logo", "Logo (replaces the built-in one)", { required: false, admin: { hidden: true } }),
          ],
        },
        {
          label: "Contact",
          fields: [
            text("email"),
            text("enquiryEmail", "Send booking requests to (if different)", { required: false }),
            text("phone"),
            lines("address"),
            text("what3words"),
            { name: "lat", type: "number", required: true, label: "Map latitude" },
            { name: "lng", type: "number", required: true, label: "Map longitude" },
          ],
        },
        {
          label: "Menu & footer",
          fields: [
            {
              name: "nav",
              type: "array",
              label: "Menu",
              fields: [text("label"), text("href", "Link"), { name: "showCottages", type: "checkbox", label: "Drop down listing the cottages" }],
            },
            text("menuEmailLabel", "Phone menu email button"),
            text("footerEmailLabel", "Footer email label"),
            text("footerPhoneLabel", "Footer phone label"),
            text("footerOwnerLabel", "Footer owner heading (red)", { required: false, admin: { description: "e.g. Owner. Shown in red above the name below." } }),
            text("footerManagedBy", "Footer owner name", { required: false, admin: { description: "e.g. Marnie Black. Leave empty to hide the owner block." } }),
            text("footerNote", "Footer note (under the phone number)"),
            text("footerTermsLabel", "Footer terms link"),
            text("footerDownloadsLabel", "Footer downloads link", { admin: { description: "Only shown once at least one download has been uploaded." } }),
            text("copyright", "Copyright line (after the site name)", { required: false, admin: { description: "Optional extra words after \"© Upper House and Spa.\" Leave empty for just the name." } }),
            text("footerCredit", "Website credit (bottom of the footer)", { required: false, admin: { description: "e.g. Website by Greencrown Studio. Leave empty to hide it." } }),
            text("footerCreditUrl", "Website credit link", { required: false }),
            text("bookNowLabel", "Floating button"),
            text("checkAvailabilityLabel", "Floating button on cottage pages"),
          ],
        },
        {
          label: "Optional extras",
          fields: [
            group("extras", [
              text("eyebrow", "Small heading"),
              text("heading"),
              area("textBefore", "Text before the contact link"),
              text("linkText", "Contact link text"),
              text("textAfter", "Text after the contact link"),
              lines("items"),
            ]),
          ],
        },
      ],
    },
  ],
};

const home = page("home", "Home", "/", [
  group("hero", [
    image("image"),
    mobileImage(),
    ...imagePosition(),
    text("title"),
    titleSize,
    text("cottagesButton"),
    text("spaButton"),
  ], "Top of page"),
  group("cottages", [area("statement"), text("cardLink", "Link text on each cottage card")]),
  group("spa", [
    image("image"),
    text("eyebrow", "Small heading"),
    text("heading"),
    area("text"),
    text("offer", "Offer line (optional)", { required: false, admin: { description: "A highlighted line under the text, e.g. the free spa session. Leave empty to hide it." } }),
    text("button"),
  ]),
  group("about", [
    area("heading"),
    paragraphs("body"),
    text("button"),
    image("images", "Photos (up to 3)", {
      hasMany: true,
      maxRows: 3,
      admin: { description: "Stacked in the right-hand column, in this order. Phones and tablets show only the first." },
    }),
  ]),
  { name: "tiles", type: "array", label: "Photo tiles", maxRows: 3, fields: [text("title"), text("text"), image("image"), text("href", "Link")] },
  group("packages", [
    text("heading"),
    area("text"),
    text("button"),
    text("documentsButton", "Useful documents button", { admin: { description: "Sits under the packages button and opens the Downloads page. Hidden until at least one download has been uploaded." } }),
  ]),
  group("quote", [
    { name: "review", type: "relationship", relationTo: "reviews", label: "Featured review" },
    text("attribution", "Words before the cottage name"),
    text("button"),
  ]),
  image("bottomImage"),
]);

const cottagePages = page("cottage-pages", "Cottage pages", "/cottages", [
  seo(),
  {
    type: "tabs",
    tabs: [
      {
        label: "Listing & page headings",
        fields: [
          text("listHeading", "List page heading (screen readers)"),
          text("exploreLabel", "Explore link"),
          text("availabilityLabel", "Availability link"),
          group("facts", [text("sleeps"), text("sleepsExtra", "Words after the extra guest number"), text("bedrooms"), text("bathrooms"), text("dogs")], "Fact bar labels"),
          text("floorPlanLabel"),
          text("facilitiesHeading"),
          text("outdoorHeading"),
          text("accessibilityHeading"),
          group("reviews", [text("eyebrow", "Small heading"), text("heading", "Heading (before the cottage name)"), text("button")]),
          group("crossSell", [text("bigger", "Question when the other cottage is bigger"), text("smaller", "Question when it is smaller"), text("link", "Words before the cottage name")]),
        ],
      },
      {
        label: "Booking form",
        fields: [
          group("booking", [
            text("heading", "Heading", { admin: { description: "{name} is replaced with the cottage name." } }),
            area("intro"),
            lines("extras", "Tick box extras"),
            text("terms", "Terms tick box"),
            text("submit", "Send button"),
            text("reassurance", "Note under the button"),
            text("thanksTitle"),
            area("thanksText", "Thank you message", "{name}, {arrival} and {departure} are filled in automatically."),
          ]),
        ],
      },
      {
        label: "Rates table",
        fields: [
          group("rates", [
            text("eyebrow", "Small heading"),
            text("heading", "Heading", { admin: { description: "{name} is replaced with the cottage name." } }),
            area("intro", "Introduction", "{sleeps} and {extra} are replaced with the guest numbers."),
            text("nights", "Nights column"),
            text("low", "Low season column"),
            text("mid", "Mid season column"),
            text("high", "High season column"),
            area("footnote"),
          ]),
        ],
      },
    ],
  },
]);

const experiencePage = page("experience-page", "Experience", "/experience", [
  seo(),
  hero(),
  area("intro"),
  text("readMore", "Read more link"),
  image("bottomImage"),
  group("detail", [text("moreInfo", "Links box heading"), text("allButton", "Back button"), text("moreHeading", "Other experiences heading")], "Individual experience pages"),
]);

const optionalLink = [
  text("linkLabel", "Link text", { required: false }),
  text("linkUrl", "Link address", { required: false, admin: { description: "e.g. an Instagram page. The link is hidden while either box is empty." } }),
];

const spaPage = page("spa-page", "Spa", "/spa", [
  seo(),
  hero(),
  area("lead", "Large opening line"),
  paragraphs("body"),
  image("image"),
  group("sauna", [
    text("title"),
    text("subtitle"),
    { name: "prices", type: "array", fields: [text("label"), text("price")] },
    area("included"),
    area("note"),
  ], "Sauna box"),
  group("treatments", [text("title"), paragraphs("body"), text("linkLabel"), text("linkUrl")], "Treatments box"),
  group("yoga", [text("title"), paragraphs("body"), ...optionalLink], "Yoga box"),
  group("movement", [text("title"), paragraphs("body"), ...optionalLink], "Dance, pilates & movement box"),
  image("photos", "Full-width photos", { hasMany: true }),
  group("banner", [area("text"), text("contactButton"), text("emailButton")], "Booking banner"),
]);

const packagesPage = page("packages-page", "Packages", "/packages", [
  seo(),
  hero(),
  area("intro"),
  { name: "groups", type: "array", label: "Package boxes", fields: [text("title"), area("text"), lines("items")] },
  group("document", [
    text("heading"),
    area("text"),
    text("url", "Packages document link", { required: false, admin: { description: "Word or Google Doc link. The view button is hidden while empty." } }),
    text("viewButton"),
    text("emailButton"),
  ]),
  image("bottomImage"),
]);

const locationPage = page("location-page", "Location", "/location", [
  seo(),
  hero(),
  area("lead", "Large opening line"),
  group("satnav", [text("label"), text("postcode"), text("note"), text("what3wordsLabel")]),
  { name: "driving", type: "array", label: "Driving directions", fields: [text("title"), area("text")] },
  group("train", [text("title"), area("text")]),
  image("bottomImage"),
]);

const reviewsPage = page("reviews-page", "Reviews", "/reviews", [seo(), hero(), text("allFilter", "Show-all filter label")]);

const contactPage = page("contact-page", "Contact", "/contact", [
  seo(),
  hero(),
  area("intro"),
  group("labels", [text("email"), text("phone"), text("address"), text("what3words"), text("googleMaps", "Google Maps link"), text("what3wordsLink", "what3words link")]),
  group("booking", [text("heading"), area("text"), text("packagesButton")], "Ready to book box"),
  image("bottomImage"),
]);

const downloadsPage = page("downloads-page", "Downloads", "/downloads", [
  seo(),
  hero(),
  area("intro", "Introduction", undefined, { required: false }),
  text("empty", "Message when there are no downloads"),
  text("viewLabel", "Link text on each download"),
  text("downloadButton", "Download button"),
  text("backButton", "Back link"),
  text("fallback", "Message if the PDF cannot be shown"),
]);

const termsPage = page("terms-page", "Terms & conditions", "/terms", [
  seo(),
  text("title"),
  {
    name: "clauses",
    type: "array",
    label: "Clauses",
    admin: { description: "Shown in this order. The heading is the bold word or phrase at the start of the clause; leave it empty for plain paragraphs." },
    fields: [text("heading", "Heading", { required: false }), paragraphs("text")],
  },
]);

export const globals = [home, cottagePages, experiencePage, spaPage, packagesPage, locationPage, reviewsPage, contactPage, termsPage, downloadsPage, settings];
