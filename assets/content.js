/*
  Yo! BFF site content. Edit this file to update prices, menu, hours and other details.
  Every page reads from it, so a change here shows everywhere.
  Keep the quotes and commas as they are. After editing, commit to the main branch and the site redeploys.
*/
window.YOBFF = {
  name: 'Yo! BFF Snooker Lounge',
  phone: '+91 99101 46925',
  phoneRaw: '919910146925',           // used for tel: and WhatsApp links (country code, no +)
  instagram: 'yobff.snookerlounge',
  address: '457, Sector 22A Rd, Cartarpuri Alias Daulatpur Nas, Sector 22, Gurugram, Haryana 122015',
  addressShort: 'Sector 22, Gurugram',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Yo+BFF+Snooker+Lounge+Sector+22+Gurugram',
  mapsEmbed: 'https://www.google.com/maps?q=Yo+BFF+Snooker+Lounge+Sector+22+Gurugram&output=embed',
  hours: { text: 'Every day, 10:00 AM to 11:30 PM', open: '10:00', close: '23:30' },

  // Google rating: update these two numbers when they change
  rating: { score: 4.7, count: 170 },

  // Tables: name, details, price per minute, price per hour, type, photo
  // Billing rule used by the calculator: full hours at the hourly rate, extra minutes per minute,
  // never more than one hour's rate for the extra minutes.
  tables: [
    { id: 't1', name: 'Snooker Table 1', detail: 'Wiraka M1', perMin: 6, perHour: 360, game: 'Snooker', img: 'card-snooker.webp' },
    { id: 't2', name: 'Snooker Table 2', detail: 'Star Italian Slate', perMin: 5, perHour: 300, game: 'Snooker', img: 'card-match.webp' },
    { id: 't3', name: 'Snooker Table 3', detail: 'Bangalore Slate', perMin: 4, perHour: 240, game: 'Snooker', img: 'card-group.webp' },
    { id: 't4', name: 'Pool Table 4', detail: 'Blue', perMin: 3, perHour: 180, game: 'Pool', img: 'card-pool.webp' },
    { id: 't5', name: 'Pool Table 5', detail: 'Green', perMin: 3, perHour: 160, game: 'Pool', img: 'card-pool.webp' },
    { id: 'p1', name: 'PS4', detail: 'Single player', perMin: 3, perHour: 150, game: 'PS4 gaming', img: '' },
    { id: 'p2', name: 'PS4', detail: 'Double player', perMin: 3.5, perHour: 180, game: 'PS4 gaming', img: '' }
  ],

  menu: [
    ['Plain Maggi', 40], ['Masala Maggi', 50],
    ['Veg momos, 8 pcs', 100], ['Paneer momos, 8 pcs', 120], ['Chicken momos, 8 pcs', 120],
    ['2 egg omelette', 50], ['3 egg omelette', 80]
  ],

  // Membership: only confirmed details. Add plans as { name: 'Gold', price: '₹...', perks: ['...'] }
  membership: {
    benefits: ['Member rates for regular players'],
    plans: []
  },

  // Events: add an event only when the details are final, e.g.
  // { date: '2027-01-15', title: 'Winter snooker league', text: 'Doubles format, 16 teams', cta: 'Register' }
  events: [],

  // Lounge videos shown in the cinematic player
  clips: [
    ['reel1', 'Building focus, one shot at a time', 'Player POV'],
    ['reel2', 'The challenge match', 'Crowd at the table'],
    ['reel3', 'Trick shot under the lights', 'Pool'],
    ['reel4', 'Frames at the lounge', 'Snooker']
  ],

  // Founder statement: shown on the home page. Keep it as Aman approves it.
  founderQuote: 'Our vision is to build more than a place to play. We want to create destinations where people connect, compete and create memories, supported by technology and designed for sustainable growth.'
};

/*
  Investor metrics are NOT in this public file on purpose.
  When figures are approved, add them to assets/metrics.js as:
  window.YOBFF_METRICS = [ { label: 'Monthly footfall', value: '...', note: 'Nov 2026' } ];
  The investor page shows the metrics panel only when that list has entries.
*/
