/**
 * The printed book — catalogue data. Facts as published on gangatiram.in.
 */
export const bookHeading = ["The Book", "Hold all 2,525 kilometres in your hands"];

export const bookBlurb =
  "Not a photo album — a pilgrimage. The author walks her whole length, Gomukh to Gangasagar, and tells the journey place by place: the people met, the festivals stumbled into, the stories the river gave up along the way — carried by 75 photographs of 75 places.";

export const bookPrice = "₹999";
export const bookShippingNote = "free shipping pan-India · direct UPI · tracking in 24 hours";
export const bookBuyHref = "/buy";

/** The turntable film: a WebGL render of the print files (front, spine,
 *  back, then laid down and opened on the Prayagraj spread, pp. 104–105).
 *  Made by scripts/make-book-media.mjs. */
export const bookFilm = {
  src: "/book/film/turntable.mp4",
  poster: "/book/film/turntable.jpg",
  label: "Turn the book: front, spine, back, then open to the Prayagraj spread",
} as const;

/** Mockup photographs, in catalogue order. `position` is the crop focus for
 *  the 16:9 stage (the photos are 4:3). */
export const bookPhotos = [
  {
    src: "/book/gallery/standing.jpg",
    alt: "Ganga Tiram standing on an ochre stool, front cover and spine in view",
    label: "Standing",
    position: "50% 42%",
  },
  {
    src: "/book/gallery/open-spread.jpg",
    alt: "A reader holding Ganga Tiram open at the Kannauj chapter, text left and a river photograph right",
    label: "Open spread",
    position: "50% 50%",
  },
  {
    src: "/book/gallery/front.jpg",
    alt: "Front cover of Ganga Tiram on a stand: Himalayan peaks, a river bridge and the gold title",
    label: "Front",
    position: "50% 50%",
  },
  {
    src: "/book/gallery/back.jpg",
    alt: "Back cover of Ganga Tiram on a stand: Jagannath, Balabhadra and Subhadra above an evening aarti",
    label: "Back",
    position: "50% 50%",
  },
  {
    src: "/book/gallery/stack.jpg",
    alt: "A stack of Ganga Tiram copies on an office desk with one copy standing on top",
    label: "Copies",
    position: "50% 55%",
  },
] as const;

export const bookSpecs = [
  { label: "What it is", value: "A pilgrimage travelogue — journey, stories, photographs" },
  { label: "Pages", value: "220" },
  { label: "Photographs", value: "75" },
  { label: "Places", value: "75, in river order" },
  { label: "Route", value: "Gomukh → Gangasagar, 2,525 km" },
  { label: "Payment", value: "Direct UPI" },
  { label: "Delivery", value: "Pan-India · tracking in 24 hours" },
] as const;

export const bookMissionLine =
  "Every copy carries the mission — each order helps fund ghat cleanups and keeps weaver looms running.";
