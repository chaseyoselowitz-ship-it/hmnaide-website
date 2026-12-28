// Checks that every location can be booked on the live site: its Calendly
// event exists, is on, and has open times. The server does the lookup, because
// the Calendly links are kept off the public site.
//
//   node scripts/check-booking-link.mjs https://www.hmnaide.clinic
//
// Exits 1 with a plain-English reason if any location fails.
const site = process.argv[2] ?? 'https://www.hmnaide.clinic';

const res = await fetch(new URL('/api/locations', site));
if (!res.ok) {
  console.log(`✗ ${site}: the booking check did not load (HTTP ${res.status}).`);
  process.exit(1);
}
const { locations } = await res.json();
for (const { name, problem } of locations) {
  console.log(problem ? `✗ ${name}: ${problem}` : `✓ ${name}: open times to book`);
}
process.exit(locations.some((l) => l.problem) ? 1 : 0);
