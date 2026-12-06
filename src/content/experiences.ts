import type { Experience } from "./types";
import { photos } from "./photos";

export const experiences: Experience[] = [
  {
    id: "star-gazing",
    title: "Star gazing",
    summary: "Dark Sky skies, not a light to be seen after dark.",
    body: [
      "Upper House Cottages & Spa lies on the edge of Bannau Brycheiniog (Brecon Beacons) National Park, an International Dark Sky Reserve and the hub for Dark Sky Wales, which runs guided stargazing sessions, astronomy courses, and astrophotography experiences across the park.",
      "After sun down, enjoy the total darkness and twinkling skies. We also have a telescope available on request.",
    ],
    link: { label: "More about Dark Sky Wales", href: "https://bannaubrycheiniog.org/businesses/dark-sky-wales/" },
    photo: photos.starsChimney,
  },
  {
    id: "walking",
    title: "Walking",
    summary: "The Black Mountains and Offa's Dyke from your door.",
    body: [
      "Upper House & Spa is ideal for walking holidays because of its position directly at the foot of the Black Mountains, on the edge of the Brecon Beacons National Park. Offa's Dyke is one of the many walking routes available.",
      "For many walks, you can start right on your doorstep, without having to drive your car a single minute. Being nestled underneath Black Hill, of Bruce Chatwin fame, we have created a number of walks: the Red, Blue and Yellow routes around the farm.",
    ],
    photo: photos.boots,
  },
  {
    id: "cycling",
    title: "Cycling & mountain biking",
    summary: "Epic road and off-road riding, Gospel Pass included.",
    body: [
      "Epic off road and road riding in the Black Mountains and Brecon Beacons. Bring your own or hire a bike and let a local guide show you the hidden gems and famous routes and climbs.",
      "If biking is your thing, make the most of your visit and explore the wonders of the Black Mountains and Brecon Beacons on two wheels. Bring your own bikes or, better still, hire them through our local bike hire, Drover Cycles in Hay-on-Wye, who can deliver your hire bikes to our doorstep and collect them. They also offer guided bike rides for a tailored experience to your level, so you can make the most of your time.",
      "The riding here is out of this world. The famous Gap ride and Black Mountains Loop are within a short distance, and there are hidden gems of tracks and ancient bridleways accessible from our back door.",
      "If you prefer your cycling adventure to be on the road, the Gospel Pass, the highest tarmacked road in Wales, is a breath away, as well as many other famous road climbs: the Iron Mountain or 'Tumble' and the Llangynidr Mountain. Slightly further afield you will find the epic Rhigos and Bwlch climbs.",
    ],
    photo: photos.barnExterior,
  },
  {
    id: "craswall",
    title: "Craswall & the Marches",
    summary: "An authentic border village on the River Monnow.",
    body: [
      "Craswall is an authentic rural village set along the Monnow River in the old border area between Wales and England, known as the Marches, a free zone where local yeomen ruled until the 16th century. Hay-on-Wye's famous bookshops, the farmers' market and the Hay Festival are about twenty minutes away.",
    ],
    photo: photos.blackHill,
  },
];
