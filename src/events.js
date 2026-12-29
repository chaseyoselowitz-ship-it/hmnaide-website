// Every workshop, upcoming and past, in one list. The Workshops page (/events)
// shows anything dated today or later under "Upcoming" and everything earlier
// under "Past", so an upcoming workshop moves itself to Past the day after.
//
//   date     'YYYY-MM-DD', or null while the date is still being confirmed
//   time     'HH:MM' 24h local (South Florida), or null for "time TBA"
//   endTime  optional 'HH:MM' for events that run a set window
//   access   'open' (anyone can come), 'members' (host gym's members only),
//            or 'ticketed' (needs a ticket; set ticketUrl)
//   city     shown under the venue and used for the directions link
//   address  optional street address, used for the directions link
//   note     optional short line under the venue (how to save a spot)
//   post     the Instagram post for this workshop
//   image    cover from that post, saved in public/workshops/ (4:5, 800x1000)
//   reel     true when the post is a reel (shows a play mark on the card)
//
// Past workshops show as cards only when they have an image and a post;
// past ones without are kept here for the record but not shown.
//
// To add a workshop from Instagram: copy the post link into `post`, save the
// cover as public/workshops/<id>.jpg (800x1000), and set `image`.
export const EVENTS = [
  // Upcoming
  {
    id: 'coral-springs-jan',
    title: 'Mobility for BJJ',
    venue: 'Coral Springs BJJ',
    city: 'Coral Springs',
    date: '2027-01-24',
    time: '10:00',
    access: 'open',
    note: 'Open mat after.',
    post: 'https://www.instagram.com/hmnaide.clinic/p/DhgPLEyA5Z8/',
    image: '/workshops/coral-springs-jan.jpg',
  },
  {
    id: 'silverfox-jan',
    title: 'Mobility for Jiu-Jitsu',
    venue: 'Silverfox BJJ 561',
    city: 'West Palm Beach',
    address: '3650 Shawnee Ave #4',
    date: '2027-01-16',
    time: '11:30',
    access: 'open',
    note: 'DM @hmnaide.clinic to save your spot.',
    post: 'https://www.instagram.com/hmnaide.clinic/p/Dg8IGraAXmI/',
    image: '/workshops/silverfox-jan.jpg',
  },

  // Past, with Instagram posts
  {
    id: 'coral-springs-nov',
    title: 'Mobility for Jiu-Jitsu',
    venue: 'Coral Springs BJJ',
    city: 'Coral Springs',
    date: '2026-11-29',
    time: '10:00',
    access: 'open',
    post: 'https://www.instagram.com/hmnaide.clinic/p/DfzSJI4g7Mq/',
    image: '/workshops/coral-springs-nov.jpg',
  },
  {
    id: 'a1a-beach-club',
    title: 'Mobility for Jiu-Jitsu',
    venue: 'A1A Beach Club',
    city: 'Little River',
    date: '2026-11-21',
    time: '10:30',
    access: 'open',
    post: 'https://www.instagram.com/hmnaide.clinic/p/DepuxhkASB3/',
    image: '/workshops/a1a-nov.jpg',
  },
  {
    id: 'coco-market-aug',
    title: 'Free mobility sessions',
    venue: 'Coco Market',
    city: 'Delray Beach',
    date: '2026-08-02',
    time: '09:00',
    endTime: '15:00',
    access: 'open',
    post: 'https://www.instagram.com/hmnaide.clinic/reel/DbguhudA_UC/',
    image: '/workshops/coco-market-aug.jpg',
    reel: true,
  },
  {
    id: 'boca-market-jul-recap',
    title: 'Mobility at the Market',
    venue: 'Boca Farmers Market',
    city: 'Boca Raton',
    date: '2026-07-19',
    time: '09:30',
    access: 'open',
    post: 'https://www.instagram.com/hmnaide.clinic/reel/Da-37uWxiEf/',
    image: '/workshops/boca-market-jul-recap.jpg',
    reel: true,
  },
  {
    id: 'boca-market-jul',
    title: 'Mobility at the Market',
    venue: 'Boca Farmers Market',
    city: 'Boca Raton',
    date: '2026-07-19',
    time: '09:30',
    access: 'open',
    post: 'https://www.instagram.com/hmnaide.clinic/p/DavJsamRueU/',
    image: '/workshops/boca-market-jul.jpg',
  },
  {
    id: 'ray-hotel-jun',
    title: 'Wellness Gone Wild',
    venue: 'The Ray Hotel',
    city: 'Delray Beach',
    date: '2026-06-28',
    time: null,
    access: 'ticketed',
    post: 'https://www.instagram.com/hmnaide.clinic/reel/DaJBPwDAXGo/',
    image: '/workshops/ray-hotel-jun.jpg',
    reel: true,
  },
  {
    id: 'boca-market-jun',
    title: 'Mobility at the Market',
    venue: 'Boca Farmers Market',
    city: 'Boca Raton',
    date: '2026-06-14',
    time: '09:30',
    access: 'open',
    post: 'https://www.instagram.com/hmnaide.clinic/p/DZVfiJxgA-L/',
    image: '/workshops/boca-market-jun.jpg',
  },
  {
    id: 'tenth-planet-jun',
    title: 'Mobility for Jiu-Jitsu',
    venue: '10th Planet Boca Raton',
    city: 'Boca Raton',
    date: '2026-06-12',
    time: '18:00',
    endTime: '19:00',
    access: 'open',
    post: 'https://www.instagram.com/hmnaide.clinic/p/DYNEoETEUic/',
    image: '/workshops/tenth-planet-jun.jpg',
  },
  {
    id: 'outer-heaven-jun',
    title: 'Mobility for Jiu-Jitsu',
    venue: 'Outer Heaven Jiu Jitsu',
    city: 'Fort Lauderdale',
    date: '2026-06-07',
    time: '10:00',
    endTime: '11:00',
    access: 'open',
    post: 'https://www.instagram.com/hmnaide.clinic/p/DYcN4sGEf3R/',
    image: '/workshops/outer-heaven-jun.jpg',
  },

  // Past, without posts (not shown on the page)
  {
    id: 'xcell-jiujitsu-boynton',
    title: 'Mobility Workshop',
    venue: 'Xcell Jiujitsu Academy',
    city: 'Boynton Beach',
    date: '2026-11-07',
    time: '10:00',
    endTime: '11:00',
    access: 'open',
  },
  {
    id: 'coco-market-delray',
    title: 'Mobility Sessions (Our Booth)',
    venue: 'Coco Market',
    city: 'Delray Beach',
    date: '2026-11-01',
    time: '09:00',
    endTime: '15:00',
    access: 'open',
  },
  {
    id: 'patriot-bjj',
    title: 'Mobility Workshop',
    venue: 'Patriot BJJ',
    city: 'Delray Beach',
    date: '2026-10-31',
    time: '10:00',
    access: 'open',
  },
  {
    id: 'gracie-barra-boynton',
    title: 'Mobility Workshop',
    venue: 'Gracie Barra',
    city: 'Boynton Beach',
    date: '2026-10-24',
    time: '12:00',
    access: 'members',
  },
  {
    id: 'wellness-with-purpose-lantana',
    title: 'Mobility for BJJ',
    venue: 'Combat Club',
    city: 'Lantana',
    date: '2026-10-10',
    time: '13:00',
    endTime: '13:30',
    access: 'ticketed',
    ticketUrl:
      'https://www.eventbrite.com/e/wellness-with-purpose-soflo-premier-health-wellness-experience-tickets-1998992044015?aff=oddtdtcreator',
  },
]

// Assumed length of a workshop without an endTime, used only for the
// "Add to calendar" link.
export const EVENT_MINUTES = 60
