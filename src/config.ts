// Business details used across the site.
// Fill in the empty values; anything left empty is hidden on the site.

export const site = {
  name: 'Verplex',
  // Your public domain, used for SEO tags, e.g. 'https://verplex.co.za'
  url: '',
  // Calendly (or similar) booking link. When set, every "Book" button opens it
  // and the Book page embeds it. When empty, visitors use the contact form.
  bookingUrl: '',
  email: '',
  phone: '',
  city: '',
  linkedin: '',
  // Optional: name of the Information Officer for the POPIA privacy page.
  informationOfficer: '',
};

// Free-to-use photos from Unsplash (https://unsplash.com/license).
// Swap for your own photos any time.
const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const images = {
  team: u('1531482615713-2afd69097998', 1400),
  office: u('1551836022-d5d88e9218df'),
  port: u('1494412574643-ff11b0a5c1c3'),
  warehouse: u('1586528116311-ad8dd3c8310d'),
  construction: u('1504307651254-35680f356dfd'),
  accounting: u('1554224155-6726b3ff858f'),
  medical: u('1576091160550-2173dba999ef'),
  property: u('1560518883-ce09059eeffa'),
  meeting: u('1600880292203-757bb62b4baf'),
};
