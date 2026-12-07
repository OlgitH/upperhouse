import type { Cottage } from "./types";
import { photos } from "./photos";

export const cottages: Cottage[] = [
  {
    slug: "starlight-cottage",
    name: "Starlight Cottage",
    strapline: "A secluded bolthole for one or two, with the darkest skies in Wales.",
    audience: "A retreat for one or two",
    sleeps: 2,
    sleepsExtra: 2,
    bedrooms: "1 super king bedroom + day beds",
    bathrooms: "1 bathroom with bath and shower",
    hero: photos.bedroom,
    heroPosition: "40% 50%",
    heroMobilePosition: "40% 50%",
    heroTitleFit: 13.1,
    card: photos.starlightExterior,
    gallery: [photos.starlightLiving, photos.starlightKitchen, photos.starlightBedroom, photos.starlightBathroom],
    splash: [photos.starsWide],
    intro: [
      "Starlight Cottage is perched on the slopes of Black Hill and offers sublime views both day and night. There is a deep sense of tranquillity stemming from its ancient origins.",
      "Inside, it is welcoming and sympathetically renovated, with a blend of contemporary style and historic character. The spa is a fabulous modern addition, with sauna and treatments available as an optional extra.",
      "Originally the hay loft for the farm, the living space now houses a smart, fully equipped kitchen with a dining table, perfect for two yet large enough to invite a couple of friends to dine too. A couple of steps lead to the sitting room with a large wood burning stove, a generous basket of wood, a Smart TV and Wi-Fi throughout.",
      "Upstairs, a large landing leads to a spacious bedroom with a super king size bed and extraordinary views over the rolling landscape of the Welsh Marches. The modern bathroom has a bath with a shower over, to soak away the tiredness after a long walk. On the airy landing a day bed for lounging with a book from our small library can fold out to single beds, perfect if you have little ones in tow.",
      "Our cottages are a perfect getaway to share with your dogs. We welcome well behaved dogs but ask they are kept on leads outside and in the living space of the cottages (not in the bedrooms).",
    ],
    layout: [
      { title: "Ground floor", items: [
        "Fully equipped contemporary kitchen with dishwasher and microwave; washing machine in a separate cupboard",
        "Cosy living space with large sofa and chaise longue in front of the wood burner",
        "Original artwork and stone floors throughout",
        "Large oak staircase to the first floor",
      ] },
      { title: "First floor", items: [
        "Large bedroom with super king-size bed and views over the Welsh Marches",
        "Day beds to read and relax; they fold out to single beds for two further guests by arrangement",
        "Marble-tiled bathroom with oak floor, bath, shower, skylight and towel radiator",
      ] },
    ],
    facilities: [
      [
        "Satin Egyptian cotton bed linen and summer/winter duvets",
        "Fluffy cotton towels",
        "Travel cot and high chair on request",
      ],
      [
        "Free Wi-Fi, Smart TV, Bluetooth music player, DVD player, hairdryer",
        "Complimentary first basket of firewood and kindling",
        "Gas fired central heating",
        "Walking maps and a library of books",
      ],
      [
        "Spa and sauna facility",
        "Spring water from Hollywell Spring, straight from the tap",
        "EV charging point",
      ],
    ],
    outdoor: [
      "Private enclosed 40 m² stone terrace with dining set, parasol and Weber barbecue",
      "Access to the formal garden and 50 acres of grounds",
      "Direct walking access to the Black Mountains from your door",
      "International Dark Sky stargazing on your doorstep",
    ],
    accessibility: [
      "Outside: gravel paths, with steps leading down to the cottage",
      "Inside: 3 steps from the kitchen/dining area to the living area",
    ],
    rates: [
      { nights: 3, low: 520, mid: 580, high: 920 },
      { nights: 4, low: 600, mid: 660, high: 920 },
      { nights: 7, low: 660, mid: 760, high: 920 },
    ],
  },
  {
    slug: "black-hill-barn",
    name: "Black Hill Barn",
    strapline: "Oak beams, big light and a terrace made for long family lunches.",
    audience: "Families and small groups",
    sleeps: 4,
    sleepsExtra: 2,
    bedrooms: "2 bedrooms + mezzanine day bed",
    bathrooms: "2 bathrooms (one en suite)",
    hero: photos.barnExterior,
    heroPosition: "50% 55%",
    heroMobilePosition: "50% 55%",
    heroTitleFit: 11,
    gallery: [photos.living, photos.kitchen, photos.bedroomBlue, photos.barnBathroom],
    splash: [photos.gardenView, photos.snowBarn],
    intro: [
      "Are you looking for an exceptional holiday with your family or friends in a converted mountain barn combining comfort, sophistication and the fun of the great outdoors? Dark skies, absolute quiet, and a place to wake up to wildlife and the murmur of mountain streams? Then Black Hill Barn is the place for you.",
      "Inside, it's a blissful fusion of classic and contemporary design, with high oak beamed ceilings and thoughtful, personal touches. The large glazed barn doors flood the living space with light.",
      "After a morning on Black Hill, an afternoon in the spa or a day exploring the local market towns, resting your head has never felt so good. There are two beautifully furnished bedrooms: an en suite double and a twin with its own bathroom.",
      "Outside, a splendid stone terrace with Weber barbecue, large dining table and parasol. On the other side, the lawned garden is perfect for children, unless you prefer the acres of private farmland and three walks through our grounds.",
      "Our cottages are a perfect getaway to share with your dogs. We welcome well behaved dogs but ask they are kept on leads outside and in the living space of the cottages (not in the bedrooms).",
    ],
    layout: [
      { title: "The barn", items: [
        "Split levels with a spacious open-plan living area around the wood stove",
        "Mezzanine sitting and play room with sofa and day bed (converts to a double on request)",
        "En suite bedroom with double bed",
        "Second bedroom with twin beds that can be pushed together",
        "Second bathroom",
        "Fully equipped contemporary kitchen with dishwasher and a large dining area",
        "Gas fired central heating and a Scandinavian wood stove",
      ] },
    ],
    facilities: [
      [
        "Egyptian satin cotton bed linen and summer/winter duvets",
        "Fluffy cotton towels",
        "Travel cot and high chair on request",
      ],
      [
        "Wi-Fi, Smart TV, Bluetooth music player, DVD player, hairdryer in every bedroom",
        "Complimentary first basket of firewood and kindling",
        "Walking maps supplied",
      ],
      [
        "Sauna and spa facility",
        "Spring water from Hollywell Spring, straight from the tap",
      ],
    ],
    outdoor: [
      "Private 50 m² stone terrace with dining set, parasol and Weber barbecue",
      "Second smaller terrace and private garden",
      "Formal garden and 50 acres, with three walking routes through planted woodland and ancient sites",
      "Direct walking access to the Black Mountains from your door",
      "International Dark Sky stargazing on your doorstep",
    ],
    accessibility: [
      "Outside: gravel paths, with steps leading down to the barn",
      "Inside: 3 steps up to the first bedroom from the kitchen/dining/living area, and 3 steps down to the second (twin) bedroom",
    ],
    rates: [
      { nights: 3, low: 650, mid: 800, high: 1200 },
      { nights: 4, low: 730, mid: 900, high: 1200 },
      { nights: 7, low: 800, mid: 1050, high: 1200 },
    ],
  },
];
