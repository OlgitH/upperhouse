import type { Experience } from "./types";
import { photos } from "./photos";

export const experiences: Experience[] = [
  {
    slug: "stargazing",
    title: "Star gazing",
    summary: "Dark Sky skies, not a light to be seen after dark.",
    body: [
      "Upper House Cottages & Spa lies on the edge of Bannau Brycheiniog (Brecon Beacons) National Park, an International Dark Sky Reserve and the hub for Dark Sky Wales, which runs guided stargazing sessions, astronomy courses, and astrophotography experiences across the park.",
      "After sun down, enjoy the total darkness and twinkling skies. We also have a telescope available on request.",
    ],
    links: [
      { label: "Dark Sky Wales", href: "https://bannaubrycheiniog.org/businesses/dark-sky-wales/" },
    ],
    photo: photos.starsChimney,
  },
  {
    slug: "walking",
    title: "Walking",
    summary: "The Black Mountains and Offa’s Dyke from your door.",
    body: [
      "Upper House Farm & Spa is a paradise for walkers, with some of the most spectacular walking country in the Welsh Borders right on the doorstep. Set beneath the dramatic ridge of the Black Mountains, the farm is surrounded by a wonderful network of footpaths, ancient tracks and open countryside, offering endless opportunities to explore on foot.",
      "Step straight out from the farm and discover the beautiful landscape of Black Hill and the iconic Cat’s Back ridge, with its breathtaking panoramic views across Herefordshire and into Wales. Wander along ancient drovers’ roads, explore secluded valleys and enjoy the tranquillity of unspoilt countryside, where you can walk for miles without seeing another soul.",
      "For those looking for a more challenging adventure, the magnificent Black Mountains, Hay Bluff and the renowned Offa’s Dyke Path offer some of the finest hill walking in the region. Whether you prefer a gentle countryside stroll, a longer circular walk or a full day exploring the mountains, there is something to suit every ability.",
      "We have also created a number of walks of our own: the Red, Blue and Yellow routes around the farm.",
      "With spectacular scenery, big open skies and beautiful walks starting right from the doorstep, Upper House Farm & Spa is the perfect base for discovering this remarkable corner of the countryside.",
    ],
    links: [
      { label: "Walks around Craswall (OS Maps)", href: "https://osmaps.com/place/united-kingdom/england/herefordshire/craswall" },
      { label: "Trails at Twyn Llech (AllTrails)", href: "https://www.alltrails.com/en-gb/poi/united-kingdom/wales/twyn-llech" },
    ],
    photo: photos.boots,
  },
  {
    slug: "cycling",
    title: "Cycling & mountain biking",
    summary: "Epic road and off-road riding, Gospel Pass included.",
    body: [
      "Explore the wonders of the Black Mountains and Brecon Beacons on two wheels. Bring your own bikes or hire them through Drover Cycles in Hay-on-Wye, who deliver and collect your hire bikes and offer guided rides tailored to your level.",
      "There is an abundance of road and off-road routes accessible from Upper House Cottages, as well as bridle paths and tracks waiting to be discovered.",
      "The riding here is out of this world. The famous Gap ride and Black Mountains Loop are within a short distance, and there are hidden gems of tracks and ancient bridleways accessible from our back door.",
      "If you prefer your cycling adventure to be on the road, the Gospel Pass, the highest tarmacked road in Wales, is a breath away, as well as many other famous road climbs: the Iron Mountain or 'Tumble' and the Llangynidr Mountain. Slightly further afield you will find the epic Rhigos and Bwlch climbs.",
    ],
    links: [
      { label: "Drover Cycles", href: "https://drovercycles.co.uk/" },
      { label: "Cycling routes around Craswall (Komoot)", href: "https://www.komoot.com/guide/1679266/cycling-around-craswall" },
    ],
    photo: photos.barnExterior,
  },
  {
    slug: "canoeing",
    title: "Canoeing & kayaking",
    summary: "Britain’s favourite river, from Hay-on-Wye to Symonds Yat.",
    body: [
      "Known as Britain’s favourite river, the River Wye is navigable by canoe or kayak for over 100 miles, including our stretch from Hay-on-Wye to Symonds Yat.",
      "There are many local providers who will kit you out and arrange your trip. They also offer training, taster sessions and guided wildlife safaris on the river.",
    ],
    links: [
      { label: "Black Mountain: canoe hire", href: "https://www.blackmountain.co.uk/tours/multi-day-canoe-hire/" },
      { label: "Outdoors@Hay: canoeing", href: "https://www.outdoorsathay.com/canoeing" },
      { label: "Ultimate Canoe & Kayak", href: "https://www.ultimate-canoeandkayak.co.uk/canoe-hire-hay-on-wye" },
    ],
    photo: photos.riverWye,
  },
  {
    slug: "gastro",
    title: "Gastro experiences",
    summary: "From fine dining to welcoming country inns.",
    body: [
      "The area surrounding Craswall and Hay-on-Wye offers a wonderful choice of places to eat, from award-winning fine dining and stylish bistros to welcoming gastropubs and traditional country inns.",
      "There are several Michelin and AA Rosette-recognised restaurants nearby, including gastro farm-to-table pub The Bull’s Head, just 1.5 miles away, and FIR and The Black Lion in the heart of Hay-on-Wye.",
      "You’ll also find a lovely selection of traditional country pubs in the surrounding villages, including The Bridge Inn at Michaelchurch Escley, The Pandy Inn at Dorstone and The Crown at Longtown. Hay-on-Wye itself offers a further variety of cafés, restaurants and independent eateries, providing plenty of choice for every taste and occasion.",
    ],
    links: [
      { label: "Michelin Guide: Hay-on-Wye", href: "https://guide.michelin.com/gb/en/powys/hay-on-wye/restaurants" },
      { label: "Where to eat in Hay-on-Wye (PDF)", href: "https://www.hay-on-wye.co.uk/storage/pdf/food.pdf" },
    ],
    photo: photos.patioView,
  },
  {
    slug: "craswall",
    title: "Craswall & the Marches",
    summary: "An authentic border village on the River Monnow.",
    body: [
      "Craswall is an authentic rural village set along the Monnow River in the old border area between Wales and England, known as the Marches, a free zone where local yeomen ruled until the 16th century. Hay-on-Wye's famous bookshops, the farmers' market and the Hay Festival are about twenty minutes away.",
    ],
    photo: photos.blackHill,
  },
];
