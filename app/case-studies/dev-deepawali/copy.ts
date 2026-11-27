/**
 * Copy for the Dev Deepawali case study. Dates and reasons come from the
 * commit history of the retired /dev-deepawali and /diya pages (Aug–Sep 2026).
 */

export const hero = {
  tags: ["Festivals", "Mobile checkout", "UPI"],
  titleLead: "A ₹10 diya, booked from a poster.",
  titleTail: "How we ran Dev Deepawali 2026",
  intro:
    "On Kartik Purnima, Varanasi lights its ghats for the gods. We wanted anyone, anywhere, to be able to put a name on one of those lamps for ten rupees, from their phone. This is what we built over six weeks, what broke, and what we changed.",
};

export const facts = [
  { label: "Occasion", value: "Dev Deepawali, Kartik Purnima" },
  { label: "The night", value: "24 November 2026" },
  { label: "Where", value: "The ghats of Kashi" },
  { label: "Built", value: "18 Aug – 29 Sep 2026" },
  { label: "Price", value: "₹10 a diya, up to 21 names" },
];

export const brief = {
  lead: "Put a name on a lamp in Kashi for anyone who asks, for ten rupees, from a phone.",
  constraints: [
    {
      title: "No gateway",
      body: "A gateway's fee would take a real share of ten rupees, so payments went straight to our UPI ID.",
    },
    {
      title: "No automatic confirmation",
      body: "Without a gateway, nothing tells you a payment landed. A person had to match each one by hand.",
    },
    {
      title: "Phones first",
      body: "Most people would arrive from a printed poster or a WhatsApp forward, so the checkout had to work one-handed on a small screen.",
    },
    {
      title: "The name is the product",
      body: "Whatever is typed is what the priest writes beside the flame. It has to arrive exactly as entered.",
    },
  ],
};

export const pieces = [
  {
    title: "The offering page",
    body: "gangatiram.in/dev-deepawali told the story of the night and took offerings in one form: names, gotra, a contact number, the UPI payment and its screenshot. A row of name chips showed the latest lamps pledged, fed by a public count that left unpaid checkouts out.",
  },
  {
    title: "The poster and its QR",
    body: "Printed and forwarded posters carried a QR code to gangatiram.in/diya, a one-page checkout built for phones. Names were saved before the UPI app opened, so switching apps never lost them.",
  },
  {
    title: "The diya card",
    body: "Every lamp got a card: the name, a diya number and the date, in one of four festival colours by number. It had its own page, and the image was drawn on the phone itself, so saving it worked even offline.",
  },
  {
    title: "The payment check",
    body: "Each offering moved through four states in the admin panel: not paid yet, received, lit on ghat, clip sent. The GT reference in the UPI note tied a payment to its names; the screenshot proved it.",
  },
];

export const statuses = ["Not paid yet", "Received", "Lit on ghat", "Clip sent"];

export const timeline = [
  {
    date: "18–19 Aug",
    title: "The first version",
    body: "The event page, the offering form with a live card preview, the public count with name chips, and the four-colour diya cards with image download. The form asked for the screenshot up front.",
  },
  {
    date: "20 Sep",
    title: "A new UPI recipient",
    body: "The payment account changed, and the QR, UPI ID and proof flow on every page changed with it.",
  },
  {
    date: "25 Sep",
    title: "A checkout for the poster",
    body: "Posters needed a shorter path than the full event page. /diya saved the offering first, marked awaiting payment, gave it a GT reference for the payment note, and kept it off the public count until paid.",
  },
  {
    date: "26 Sep",
    title: "No more “Open in UPI app”",
    body: "UPI apps blocked payments started from a link to this account. The pay step switched to Copy UPI ID on phones and the QR on laptops, with a pinned “I’ve paid” bar.",
  },
  {
    date: "29 Sep",
    title: "Proof before “I’ve paid”",
    body: "Both forms asked for the same three things: name, optional gotra, and a contact number, since the clip goes to WhatsApp. The server stopped accepting “I’ve paid” without a screenshot, so every alert arrived with proof attached.",
  },
];

/**
 * Results from the night. Left empty on purpose: fill in only numbers that
 * have been checked (the admin panel has every count). The section stays
 * hidden while this is empty.
 */
export const outcomes: { value: string; label: string }[] = [];

export const lessons = [
  {
    title: "Ask for proof where the payment happens",
    body: "With the screenshot optional, an alert could arrive with nothing to check it against. Requiring it before “I’ve paid” meant every alert came with proof.",
  },
  {
    title: "Save before you send people away",
    body: "A UPI payment means leaving the page. Saving the names first, with a reference to quote, meant coming back found the offering waiting.",
  },
  {
    title: "Test the payment path on real apps early",
    body: "Links that open a UPI app looked like the easy path, but the apps blocked link-started payments to this account. Copying the ID or scanning the QR goes through in any UPI app.",
  },
];
