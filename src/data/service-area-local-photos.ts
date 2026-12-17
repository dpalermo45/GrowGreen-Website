/**
 * Real, city-specific photos for /service-areas/{slug}/ pages.
 *
 * Until a city has entries here, its page uses the shared stock lawn-care pool from
 * service-area-images.ts (see docs/service-area-photo-requests.md for what to shoot).
 *
 * To add photos for a city:
 *   1. Run the optimizer so each photo becomes `{name}.webp` (1024 wide) + `{name}-640.webp`
 *      in public/images/service-areas/local/.
 *   2. Add an entry below. `alt` must describe only what is visible in the photo
 *      (no city names unless the city is actually identifiable in frame).
 *
 * Example:
 *   reserve: [
 *     {
 *       src: "/images/service-areas/local/reserve-01.webp",
 *       srcSm: "/images/service-areas/local/reserve-01-640.webp",
 *       alt: "Grow Green Weed Control technician treating a front lawn beside a brick home",
 *       width: 1024,
 *       height: 768,
 *     },
 *   ],
 */
export type LocalServiceAreaPhoto = {
  src: string;
  srcSm?: string;
  alt: string;
  width: number;
  height: number;
};

export const localServiceAreaPhotos: Record<string, LocalServiceAreaPhoto[]> = {
  "bedico": [
    {
      src: "/images/service-areas/local/bedico-01.webp",
      srcSm: "/images/service-areas/local/bedico-01-640.webp",
      alt: "Sloping green lawn beside a concrete driveway with tall trees and shrubs around a brick home",
      width: 480,
      height: 640,
    },
    {
      src: "/images/service-areas/local/bedico-02.webp",
      srcSm: "/images/service-areas/local/bedico-02-640.webp",
      alt: "Green backyard lawn bordered by a wooden privacy fence",
      width: 480,
      height: 640,
    },
  ],
  "coburn": [
    {
      src: "/images/service-areas/local/coburn-01.webp",
      srcSm: "/images/service-areas/local/coburn-01-640.webp",
      alt: "Yellow treatment hose across a front lawn near the curb with a white Grow Green truck in the street",
      width: 480,
      height: 640,
    },
    {
      src: "/images/service-areas/local/coburn-02.webp",
      srcSm: "/images/service-areas/local/coburn-02-640.webp",
      alt: "Thick green lawn beside a white brick home and a shrub bed",
      width: 480,
      height: 640,
    },
  ],
  "colyell": [
    {
      src: "/images/service-areas/local/colyell-01.webp",
      srcSm: "/images/service-areas/local/colyell-01-640.webp",
      alt: "Green lawn sloping to a pond with a fountain and trees along the far bank",
      width: 480,
      height: 640,
    },
    {
      src: "/images/service-areas/local/colyell-02.webp",
      srcSm: "/images/service-areas/local/colyell-02-640.webp",
      alt: "Fenced backyard lawn with a potted plant beside a patio edge",
      width: 480,
      height: 640,
    },
  ],
  "destrehan": [
    {
      src: "/images/service-areas/local/destrehan-01.webp",
      srcSm: "/images/service-areas/local/destrehan-01-640.webp",
      alt: "Sloped front lawn in dappled shade from a large oak beside a residential street",
      width: 480,
      height: 640,
    },
    {
      src: "/images/service-areas/local/destrehan-02.webp",
      srcSm: "/images/service-areas/local/destrehan-02-640.webp",
      alt: "Front lawn around a large oak tree with a mulch ring beside a brick walkway",
      width: 480,
      height: 640,
    },
  ],
  "frost": [
    {
      src: "/images/service-areas/local/frost-01.webp",
      srcSm: "/images/service-areas/local/frost-01-640.webp",
      alt: "Lawn with brown, thin patches beside a yellow treatment hose and a spray truck down the street",
      width: 480,
      height: 640,
    },
    {
      src: "/images/service-areas/local/frost-02.webp",
      srcSm: "/images/service-areas/local/frost-02-640.webp",
      alt: "Street lined with crape myrtles over turf with yellow-brown patches beside a brick home",
      width: 480,
      height: 640,
    },
  ],
  "galvez": [
    {
      src: "/images/service-areas/local/galvez-01.webp",
      srcSm: "/images/service-areas/local/galvez-01-640.webp",
      alt: "Technician walking a front lawn with a yellow treatment hose across the grass beside a mulch bed",
      width: 480,
      height: 640,
    },
    {
      src: "/images/service-areas/local/galvez-02.webp",
      srcSm: "/images/service-areas/local/galvez-02-640.webp",
      alt: "Side-yard lawn between a brick home with air conditioners and a driveway with a Grow Green truck on the street",
      width: 480,
      height: 640,
    },
  ],
  "greenwell-springs": [
    {
      src: "/images/service-areas/local/greenwell-springs-01.webp",
      srcSm: "/images/service-areas/local/greenwell-springs-01-640.webp",
      alt: "Front lawn in dappled shade beside a brick home and a trimmed hedge",
      width: 480,
      height: 640,
    },
    {
      src: "/images/service-areas/local/greenwell-springs-02.webp",
      srcSm: "/images/service-areas/local/greenwell-springs-02-640.webp",
      alt: "Grow Green flatbed spray truck on a driveway with a yellow hose across a shaded lawn under tall trees",
      width: 480,
      height: 640,
    },
  ],
  "harahan": [
    {
      src: "/images/service-areas/local/harahan-01.webp",
      srcSm: "/images/service-areas/local/harahan-01-640.webp",
      alt: "Front lawn along a sidewalk with a black mailbox post and a trimmed hedge beside a brick home",
      width: 480,
      height: 640,
    },
    {
      src: "/images/service-areas/local/harahan-02.webp",
      srcSm: "/images/service-areas/local/harahan-02-640.webp",
      alt: "Concrete sidewalk between two shaded lawns lined with crape myrtle trees",
      width: 480,
      height: 640,
    },
    {
      src: "/images/service-areas/local/harahan-03.webp",
      srcSm: "/images/service-areas/local/harahan-03-640.webp",
      alt: "Small side-yard lawn beside a gravel bed with stepping stones and a brick-edged border",
      width: 480,
      height: 640,
    },
  ],
  "holden": [
    {
      src: "/images/service-areas/local/holden-01.webp",
      srcSm: "/images/service-areas/local/holden-01-640.webp",
      alt: "Trimmed boxwood hedge and red flowering shrubs in a pine straw bed beside a concrete walkway",
      width: 480,
      height: 640,
    },
    {
      src: "/images/service-areas/local/holden-02.webp",
      srcSm: "/images/service-areas/local/holden-02-640.webp",
      alt: "Pine straw bed with gravel beside a wooden fence next to a curved lawn edge",
      width: 480,
      height: 640,
    },
    {
      src: "/images/service-areas/local/holden-03.webp",
      srcSm: "/images/service-areas/local/holden-03-640.webp",
      alt: "Green lawn with curved mulch beds and trimmed boxwood hedges in front of a modern home",
      width: 480,
      height: 640,
    },
  ],
  "lemannville": [
    {
      src: "/images/service-areas/local/lemannville-01.webp",
      srcSm: "/images/service-areas/local/lemannville-01-640.webp",
      alt: "Wide green lawn with mature shade trees beside a long concrete driveway with a brick edge",
      width: 480,
      height: 640,
    },
    {
      src: "/images/service-areas/local/lemannville-02.webp",
      srcSm: "/images/service-areas/local/lemannville-02-640.webp",
      alt: "Two strips of green lawn separated by a concrete walkway in front of brick homes",
      width: 480,
      height: 640,
    },
  ],
  "oak-grove": [
    {
      src: "/images/service-areas/local/oak-grove-01.webp",
      srcSm: "/images/service-areas/local/oak-grove-01-640.webp",
      alt: "Brick home with an arched entry behind a green front lawn, crape myrtles, and a black mailbox post",
      width: 480,
      height: 640,
    },
    {
      src: "/images/service-areas/local/oak-grove-02.webp",
      srcSm: "/images/service-areas/local/oak-grove-02-640.webp",
      alt: "Green lawn with a yellow treatment hose across it in front of a home flying an American flag",
      width: 480,
      height: 640,
    },
  ],
  "palo-alto": [
    {
      src: "/images/service-areas/local/palo-alto-01.webp",
      srcSm: "/images/service-areas/local/palo-alto-01-640.webp",
      alt: "Narrow side-yard lawn beside a brick wall with an air conditioner and a truck parked in the distance",
      width: 480,
      height: 640,
    },
    {
      src: "/images/service-areas/local/palo-alto-02.webp",
      srcSm: "/images/service-areas/local/palo-alto-02-640.webp",
      alt: "Short green lawn with a crisp edge along a concrete sidewalk in front of a home with white columns",
      width: 480,
      height: 640,
    },
  ],
  "reserve": [
    {
      src: "/images/service-areas/local/reserve-01.webp",
      srcSm: "/images/service-areas/local/reserve-01-640.webp",
      alt: "Backyard lawn along a wooden privacy fence with thin, dormant turf in low winter light",
      width: 480,
      height: 640,
    },
    {
      src: "/images/service-areas/local/reserve-02.webp",
      srcSm: "/images/service-areas/local/reserve-02-640.webp",
      alt: "Fenced backyard lawn beside a brick wall with thin, patchy turf under an overcast sky",
      width: 480,
      height: 640,
    },
  ],
  "springville": [
    {
      src: "/images/service-areas/local/springville-01.webp",
      srcSm: "/images/service-areas/local/springville-01-640.webp",
      alt: "Young tree in a dark mulch ring on a front lawn beside a sidewalk",
      width: 480,
      height: 640,
    },
    {
      src: "/images/service-areas/local/springville-02.webp",
      srcSm: "/images/service-areas/local/springville-02-640.webp",
      alt: "Corner of a brick home with a shrub bed and a green lawn",
      width: 480,
      height: 640,
    },
  ],
  "verdun": [
    {
      src: "/images/service-areas/local/verdun-01.webp",
      srcSm: "/images/service-areas/local/verdun-01-640.webp",
      alt: "Side-yard lawn beside a home with a brick-edged flower bed, a wooden gate, and a boat parked at the back",
      width: 480,
      height: 640,
    },
    {
      src: "/images/service-areas/local/verdun-02.webp",
      srcSm: "/images/service-areas/local/verdun-02-640.webp",
      alt: "Brick home with a covered entry behind a green front lawn and a curving concrete driveway",
      width: 480,
      height: 640,
    },
  ],
  "wadesboro": [
    {
      src: "/images/service-areas/local/wadesboro-01.webp",
      srcSm: "/images/service-areas/local/wadesboro-01-640.webp",
      alt: "Backyard lawn beside a covered patio with chairs at a white two-story house with a black fence",
      width: 480,
      height: 640,
    },
    {
      src: "/images/service-areas/local/wadesboro-02.webp",
      srcSm: "/images/service-areas/local/wadesboro-02-640.webp",
      alt: "Wide lawn beside a curved sidewalk with a spray truck and a bare soil patch at the far edge",
      width: 480,
      height: 640,
    },
  ],
};
