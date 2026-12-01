// Generates the static service and area pages from the data below.
// Run: npm run pages   (then npm run build to refresh Tailwind CSS)
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://www.goodhands.co.za';
const WA = 'https://wa.me/27742668491';
const PHONE_DISPLAY = '074 266 8491';
const UPDATED = '2026-12-01';
const UPDATED_LABEL = 'December 2026';

// ── DATA: SERVICES ────────────────────────────────────────────
const services = [
  {
    slug: 'battery-replacement',
    card: "Flat or dead battery? We test the charging system and fit a new battery on the spot.",
    name: 'Battery Replacement',
    title: 'Mobile Car Battery Replacement Cape Town | GoodHands',
    description: 'Flat or dead car battery in Cape Town? GoodHands replaces it at your home or office, Mon–Sat 7am–6pm. No tow truck. Callouts from R450. WhatsApp 074 266 8491.',
    h1: 'Mobile Car Battery Replacement in Cape Town',
    answer: 'GoodHands is a mobile mechanic that replaces car batteries on-site in Cape Town\'s Southern Suburbs and Southern Peninsula. A mechanic comes to your home, office or wherever the car is parked, tests the battery and charging system, fits a new battery and checks that the car starts and charges properly. Callouts start from R450.',
    signsHeading: 'Signs your battery needs replacing',
    signs: [
      'The engine turns over slowly or only clicks when you turn the key',
      'Dashboard lights dim or flicker when you start the car',
      'You have needed a jump-start more than once in a few weeks',
      'The battery is older than about three to five years',
      'White or green corrosion is building up on the terminals',
      'The battery warning light is on while driving',
    ],
    sections: [
      {
        h2: 'Is it the battery or the alternator?',
        html: '<p>A new battery will not fix a car whose alternator is not charging. If a battery keeps going flat, the cause can be the alternator, a faulty starter motor or something draining power while the car is parked. Before fitting a new battery we test the charging system, so you only pay for the part that has actually failed.</p>',
      },
      {
        h2: 'How a mobile battery replacement works',
        html: '<ol class="list-decimal pl-5 space-y-2"><li>WhatsApp us your car make, model, year and location.</li><li>We confirm the callout and the battery price before we come out.</li><li>The mechanic tests the battery, alternator and starter on-site.</li><li>If the battery is the problem, we fit the correct size and type for your car.</li><li>We check the car starts and charges, and you pay once the job is done.</li></ol>',
      },
    ],
    faqs: [
      ['How long does a mobile battery replacement take?', 'Once the mechanic arrives, a straightforward battery swap usually takes under an hour, including testing the charging system. Cars that need the radio code or electronics reset can take a little longer.'],
      ['Do you carry batteries with you?', 'We carry the most common battery sizes. For less common sizes we can usually source the right battery the same day or the next morning.'],
      ['My car won\'t start at all. Can you still help?', 'Yes. A car that will not start is exactly what a mobile mechanic is for. We come to the car, find out why it won\'t start and fix it on the spot where possible, so you don\'t need a tow truck.'],
    ],
  },
  {
    slug: 'brake-repair',
    card: "Brake pads, discs and callipers replaced in your driveway or parking bay.",
    name: 'Brake Repair',
    title: 'Mobile Brake Repair Cape Town | Pads & Discs | GoodHands',
    description: 'Squeaking or grinding brakes? GoodHands replaces brake pads and discs at your home or office in Cape Town\'s Southern Suburbs and Peninsula. Callouts from R450.',
    h1: 'Mobile Brake Repair in Cape Town',
    answer: 'GoodHands replaces brake pads, discs and callipers at your home or office in Cape Town\'s Southern Suburbs and Southern Peninsula. A qualified mechanic inspects the brakes on-site, confirms the quote with you on WhatsApp before starting, and completes most pad and disc jobs in the same visit. Callouts start from R450.',
    signsHeading: 'Signs your brakes need attention',
    signs: [
      'Squealing or squeaking when you brake',
      'A grinding or metal-on-metal sound',
      'The car pulls to one side under braking',
      'The brake pedal feels soft, spongy or sinks further than usual',
      'Vibration through the pedal or steering wheel when braking',
      'The brake warning light is on',
    ],
    sections: [
      {
        h2: 'Why brakes wear faster on the Peninsula',
        html: '<p>Steep roads such as Boyes Drive, Ou Kaapse Weg and the hills above Fish Hoek and Simon\'s Town put more load on brakes than flat city driving. Stop-start traffic on Main Road adds to that wear. If you drive these roads every day, it is worth having your pads checked at every service rather than waiting for them to squeal.</p>',
      },
      {
        h2: 'What we can do on-site',
        html: '<ul class="list-disc pl-5 space-y-2"><li>Brake pad replacement (front and rear)</li><li>Brake disc replacement</li><li>Calliper inspection and replacement</li><li>Brake fluid check and top-up</li><li>A full brake inspection with an honest report on what needs doing now and what can wait</li></ul><p class="mt-4">Work that needs a hoist or specialist equipment is rare for brakes. If it is needed, we tell you upfront before any work starts.</p>',
      },
    ],
    faqs: [
      ['Can brake pads really be replaced at my house?', 'Yes. Brake pad and disc replacement only needs a level surface, a jack and the right tools, all of which the mechanic brings. Most brake jobs are done in a driveway, garage or office parking bay.'],
      ['Do you carry brake pads?', 'We carry brake pads for the most common cars. For other models we confirm the part and price on WhatsApp and source it before the visit.'],
      ['Is it safe to drive with squeaking brakes?', 'Squeaking is often the wear indicator telling you the pads are getting low. It is usually safe to drive carefully for a short time, but grinding, pulling or a soft pedal means you should stop driving and have the brakes checked first.'],
    ],
  },
  {
    slug: 'car-diagnostics',
    card: "Check engine light on? We scan, find the cause and explain it in plain language.",
    name: 'Diagnostics',
    title: 'Check Engine Light? Mobile Diagnostics Cape Town | GoodHands',
    description: 'Check engine light on? GoodHands runs a full diagnostic scan at your home or office in Cape Town and explains the results in plain language. Callouts from R450.',
    h1: 'Mobile Car Diagnostics in Cape Town',
    answer: 'GoodHands runs on-site diagnostic scans for cars in Cape Town\'s Southern Suburbs and Southern Peninsula. A mechanic connects a diagnostic scanner to your car\'s computer, reads the fault codes, checks the likely causes in person and explains what is wrong and what it will cost to fix before any work starts. Callouts start from R450.',
    signsHeading: 'When to book a diagnostic',
    signs: [
      'The check engine (engine management) light is on or flashing',
      'The car feels down on power or hesitates when accelerating',
      'Rough idle, stalling or misfiring',
      'Fuel consumption has suddenly gone up',
      'A new warning light you don\'t recognise',
      'You are buying a used car and want it checked first',
    ],
    sections: [
      {
        h2: 'A fault code is a clue, not a diagnosis',
        html: '<p>A scanner reports a fault code, for example a misfire on one cylinder. It does not say whether the cause is a spark plug, an ignition coil, an injector or a wiring fault. Our mechanics use the code as a starting point, then test the likely parts on the car. That way you are not paying for parts you didn\'t need.</p>',
      },
      {
        h2: 'What happens after the scan',
        html: '<p>You get a plain-language explanation of what we found. Many common faults can be fixed in the same visit. If the repair needs parts we don\'t carry, or workshop equipment, we tell you upfront, confirm the price on WhatsApp and let you decide.</p>',
      },
    ],
    faqs: [
      ['Is it safe to drive with the check engine light on?', 'A steady light usually means a fault that should be checked soon but is not an emergency. A flashing light usually means a serious misfire that can damage the catalytic converter, so stop driving and have it checked first.'],
      ['Will clearing the fault code fix the problem?', 'No. Clearing a code switches the light off, but if the fault is still there it will come back. We find and fix the cause, then clear the code.'],
      ['Can you do a check on a car I\'m thinking of buying?', 'Yes. We can scan a used car for stored fault codes and look it over before you commit to buying it. WhatsApp us the car details and where it is parked.'],
    ],
  },
  {
    slug: 'car-service',
    card: "Oil changes and minor or major services at your home or office.",
    name: 'Car Service & Oil Change',
    title: 'Mobile Car Service & Oil Change Cape Town | GoodHands',
    description: 'Car service and oil change at your home or office in Cape Town\'s Southern Suburbs and Peninsula. Minor and major services, Mon–Sat 7am–6pm. Callouts from R450.',
    h1: 'Mobile Car Service & Oil Change in Cape Town',
    answer: 'GoodHands does minor and major car services and oil changes at your home or office in Cape Town\'s Southern Suburbs and Southern Peninsula. A qualified mechanic brings the oil, filters and tools, services the car where it is parked and confirms the price with you on WhatsApp before starting. Callouts start from R450.',
    signsHeading: 'When your car is due for a service',
    signs: [
      'It has been about 10,000 to 15,000 km, or 12 months, since the last service (check your service book)',
      'The service or oil-change reminder is showing on the dashboard',
      'The oil is dark and gritty, or below the minimum mark on the dipstick',
      'The car is out of warranty and you want to avoid dealership labour rates',
    ],
    sections: [
      {
        h2: 'Minor service vs. major service',
        html: '<p>A <strong>minor service</strong> covers an oil and oil-filter change plus a check of fluids, tyres, lights, wipers, brakes and belts. A <strong>major service</strong> adds parts that are changed less often, such as the air filter, fuel filter, spark plugs and cabin filter, depending on what your manufacturer\'s schedule calls for at that mileage. Send us your car details and kilometres on WhatsApp and we\'ll tell you which one is due.</p>',
      },
      {
        h2: 'Why have your car serviced at home?',
        html: '<p>South Africa\'s passenger cars are getting older. The average age is now over 10 years, according to <a href="https://lightstone.co.za/newsletters/auto/april/average-vehicle-age" class="text-green-700 underline" target="_blank" rel="noopener">Lightstone Auto</a>, which means most cars are out of warranty. Out of warranty, you can use an independent mechanic instead of a dealership. A mobile service also saves you the drop-off and collection trips, which can take half a day from the Southern Peninsula.</p>',
      },
    ],
    faqs: [
      ['Will a mobile service affect my car\'s warranty?', 'If your car is still under a manufacturer warranty or service plan, check its terms first, because some require dealership servicing. Most of our customers drive cars that are out of warranty.'],
      ['How long does a service take?', 'An oil change takes under an hour. A minor service usually takes one to two hours and a major service two to three hours, depending on the car.'],
      ['What do I need to provide?', 'Just access to the car on a reasonably level surface, such as a driveway, garage or parking bay. The mechanic brings the oil, filters and tools.'],
    ],
  },
  {
    slug: 'breakdown-assistance',
    card: "Car won't start? We come to you and fix it where it's parked when possible.",
    name: 'Breakdown Assistance',
    title: 'Car Won\'t Start? Mobile Mechanic Cape Town | GoodHands',
    description: 'Car won\'t start or broke down in Cape Town\'s Southern Suburbs or Peninsula? GoodHands sends a mechanic to you, Mon–Sat 7am–6pm. No tow truck. WhatsApp 074 266 8491.',
    h1: 'Car Won\'t Start? Mobile Breakdown Mechanic in Cape Town',
    answer: 'If your car won\'t start or has broken down in Cape Town\'s Southern Suburbs or Southern Peninsula, GoodHands sends a mechanic to you, Monday to Saturday, 7am to 6pm. The mechanic diagnoses the problem where the car is and fixes it on the spot when possible, which often avoids the cost of a tow truck. Callouts start from R450.',
    signsHeading: 'Common reasons a car won\'t start',
    signs: [
      'A flat or failed battery (the most common cause)',
      'A faulty starter motor: you hear a single click, or nothing at all',
      'An alternator that has stopped charging the battery',
      'Fuel delivery problems: the engine cranks but won\'t fire',
      'Corroded or loose battery terminals',
      'Immobiliser or key problems',
    ],
    sections: [
      {
        h2: 'Skip the tow truck where you can',
        html: '<p>Towing a car to a workshop within Cape Town typically costs anywhere from R500 to R1,500, and then you still pay for the repair. Many breakdowns, such as batteries, terminals, starters and alternators, can be fixed where the car is parked. If the car does need a workshop, we tell you honestly so you only arrange a tow when it\'s really needed.</p>',
      },
      {
        h2: 'What to send us on WhatsApp',
        html: '<ul class="list-disc pl-5 space-y-2"><li>Your location (a WhatsApp pin is perfect)</li><li>Car make, model and year</li><li>What happens when you turn the key: clicking, slow cranking, cranking but not firing, or nothing at all</li><li>Any warning lights on the dashboard</li></ul><p class="mt-4">This helps the mechanic bring the right parts the first time.</p>',
      },
    ],
    faqs: [
      ['How quickly can you get to me?', 'We aim for same-day callouts, Monday to Saturday, 7am to 6pm, and often within a few hours. WhatsApp us your location and we\'ll confirm the earliest slot.'],
      ['Do you work after hours or on Sundays?', 'Our hours are Monday to Saturday, 7am to 6pm. We are closed on Sundays.'],
      ['I\'m stuck at work. Can you come to my office?', 'Yes. Office car parks are one of the most common places we work. Let us know about any access arrangements, such as a gate code or a parking bay number.'],
    ],
  },
];

// ── DATA: AREAS ───────────────────────────────────────────────
const areas = [
  {
    slug: 'fish-hoek',
    name: 'Fish Hoek',
    title: 'Mobile Mechanic Fish Hoek | We Come To You | GoodHands',
    description: 'Mobile mechanic in Fish Hoek, Clovelly and Sun Valley. Battery, brakes, services and diagnostics at your home. Mon–Sat 7am–6pm, callouts from R450.',
    answer: 'GoodHands is a mobile mechanic serving Fish Hoek and the surrounding valley, including Clovelly, Sun Valley and Capri. A qualified mechanic comes to your home or workplace to do battery replacements, brake repairs, services, oil changes and diagnostics on-site, Monday to Saturday, 7am to 6pm. Callouts start from R450.',
    local: '<p>For Fish Hoek drivers, the nearest workshop can mean a long round trip along Main Road or over Ou Kaapse Weg, plus the time to get home again while the car is in. A mobile mechanic fixes the car in your driveway instead. The sea air along the False Bay coast also speeds up corrosion on battery terminals and brake parts, so regular checks are worth it here.</p>',
    nearby: ['Clovelly', 'Sun Valley', 'Capri', 'Noordhoek', 'Glencairn', 'Kalk Bay'],
    neighbours: ['noordhoek', 'simons-town', 'kommetjie', 'muizenberg'],
    faqs: [
      ['Do you cover all of Fish Hoek?', 'Yes. We cover Fish Hoek town, the Fish Hoek valley, Clovelly and Sun Valley, plus neighbouring Noordhoek, Glencairn and Kalk Bay.'],
      ['Can you service my car at home in Fish Hoek?', 'Yes. Oil changes and minor and major services can all be done in your driveway or garage. The mechanic brings the oil, filters and tools.'],
    ],
  },
  {
    slug: 'noordhoek',
    name: 'Noordhoek',
    title: 'Mobile Mechanic Noordhoek | We Come To You | GoodHands',
    description: 'Mobile mechanic in Noordhoek and Sun Valley. Car services, batteries, brakes and diagnostics done at your home or smallholding. Mon–Sat 7am–6pm, from R450.',
    answer: 'GoodHands is a mobile mechanic serving Noordhoek, including Sun Valley, Sunnydale and the Noordhoek smallholdings. A qualified mechanic comes to your home, farm or business to do battery replacements, brake repairs, services and diagnostics on-site, Monday to Saturday, 7am to 6pm. Callouts start from R450.',
    local: '<p>Many Noordhoek homes are on smallholdings or long, unpaved driveways, so getting a car to a workshop means more than a quick drive down the road. A mobile mechanic works on the car where it is parked. Gravel roads and the climb over Chapman\'s Peak or Ou Kaapse Weg are also hard on suspension, tyres and brakes, which we check at every service.</p>',
    nearby: ['Sun Valley', 'Sunnydale', 'Fish Hoek', 'Kommetjie', 'Capri', 'Masiphumelele'],
    neighbours: ['kommetjie', 'fish-hoek', 'simons-town', 'muizenberg'],
    faqs: [
      ['Can you get to smallholdings and farms in Noordhoek?', 'Yes. Just send us a WhatsApp location pin and any gate or access details, and we\'ll come to the car.'],
      ['Do you also work on bakkies and SUVs?', 'Yes. Send us the make, model and year on WhatsApp and we\'ll confirm we have the parts and tools before we come out.'],
    ],
  },
  {
    slug: 'kommetjie',
    name: 'Kommetjie',
    title: 'Mobile Mechanic Kommetjie | We Come To You | GoodHands',
    description: 'Mobile mechanic in Kommetjie, Imhoff\'s Gift and Ocean View. Batteries, brakes, services and diagnostics at your home. Mon–Sat 7am–6pm, callouts from R450.',
    answer: 'GoodHands is a mobile mechanic serving Kommetjie, including Imhoff\'s Gift, Ocean View and Misty Cliffs. A qualified mechanic comes to your home or workplace to do battery replacements, brake repairs, services, oil changes and diagnostics on-site, Monday to Saturday, 7am to 6pm. Callouts start from R450.',
    local: '<p>Kommetjie sits at the end of Kommetjie Road, one of the furthest points of the Peninsula from a workshop. A round trip for a service can easily take up most of a morning. A mobile mechanic saves you that drive. Living right on the Atlantic also means salt air, which corrodes battery terminals and brake components faster than inland, so we keep an eye on both.</p>',
    nearby: ['Imhoff\'s Gift', 'Ocean View', 'Misty Cliffs', 'Scarborough', 'Noordhoek', 'Sun Valley'],
    neighbours: ['noordhoek', 'fish-hoek', 'simons-town', 'muizenberg'],
    faqs: [
      ['Do you come out to Scarborough and Misty Cliffs?', 'Yes. We cover Kommetjie, Imhoff\'s Gift, Ocean View, Misty Cliffs and Scarborough. WhatsApp us your location to confirm the earliest slot.'],
      ['Why do car batteries fail more often near the sea?', 'Salt air speeds up corrosion on the battery terminals, which weakens the connection and can stop the car from starting. Cleaning and protecting the terminals during a service helps prevent it.'],
    ],
  },
  {
    slug: 'muizenberg',
    name: 'Muizenberg',
    title: 'Mobile Mechanic Muizenberg | We Come To You | GoodHands',
    description: 'Mobile mechanic in Muizenberg, Lakeside, Marina da Gama and Kalk Bay. Batteries, brakes, services and diagnostics at your door. Mon–Sat 7am–6pm, from R450.',
    answer: 'GoodHands is a mobile mechanic serving Muizenberg, including Lakeside, Marina da Gama, St James and Kalk Bay. A qualified mechanic comes to your home or workplace to do battery replacements, brake repairs, services, oil changes and diagnostics on-site, Monday to Saturday, 7am to 6pm. Callouts start from R450.',
    local: '<p>Muizenberg traffic along Main Road and Boyes Drive is stop-start for much of the day, which wears brakes faster than open-road driving. The steep climb up Boyes Drive adds to it. Being close to the sea, battery terminals also corrode faster here. A mobile mechanic lets you deal with these jobs at home, without losing a morning to a workshop visit.</p>',
    nearby: ['Lakeside', 'Marina da Gama', 'St James', 'Kalk Bay', 'Vrygrond', 'Steenberg'],
    neighbours: ['fish-hoek', 'southern-suburbs', 'noordhoek', 'simons-town'],
    faqs: [
      ['Do you cover Lakeside and Marina da Gama?', 'Yes. We cover Muizenberg, Lakeside, Marina da Gama, St James and Kalk Bay, and the Southern Suburbs beyond.'],
      ['Can you come to a block of flats or a complex?', 'Yes, as long as there is a parking bay or space next to the car. Let us know the gate or access arrangements when you book.'],
    ],
  },
  {
    slug: 'simons-town',
    name: 'Simon\'s Town',
    title: 'Mobile Mechanic Simon\'s Town | We Come To You | GoodHands',
    description: 'Mobile mechanic in Simon\'s Town, Glencairn and Scarborough. Batteries, brakes, services and diagnostics at your home. Mon–Sat 7am–6pm, callouts from R450.',
    answer: 'GoodHands is a mobile mechanic serving Simon\'s Town, including Glencairn, Da Gama Park, Murdoch Valley and Scarborough. A qualified mechanic comes to your home or workplace to do battery replacements, brake repairs, services, oil changes and diagnostics on-site, Monday to Saturday, 7am to 6pm. Callouts start from R450.',
    local: '<p>Simon\'s Town is at the far end of the False Bay coast road, so a workshop visit often means a long drive each way and a lift home. A mobile mechanic saves you both trips. The steep streets above the town are hard on brakes, and the sea air is hard on batteries, so these are two of the jobs we do most often in the area.</p>',
    nearby: ['Glencairn', 'Da Gama Park', 'Murdoch Valley', 'Scarborough', 'Fish Hoek', 'Kommetjie'],
    neighbours: ['fish-hoek', 'kommetjie', 'noordhoek', 'muizenberg'],
    faqs: [
      ['Do you cover Glencairn and Da Gama Park?', 'Yes. We cover Simon\'s Town, Glencairn, Da Gama Park, Murdoch Valley and Scarborough.'],
      ['Is a mobile mechanic more expensive for Simon\'s Town?', 'Callouts start from R450. WhatsApp us your location and the job, and we\'ll confirm the full price before we come out.'],
    ],
  },
  {
    slug: 'southern-suburbs',
    name: 'the Southern Suburbs',
    shortName: 'Southern Suburbs',
    title: 'Mobile Mechanic Southern Suburbs Cape Town | GoodHands',
    description: 'Mobile mechanic in Claremont, Rondebosch, Kenilworth, Wynberg, Constantia, Tokai and more. Services, batteries, brakes and diagnostics at home or work. From R450.',
    answer: 'GoodHands is a mobile mechanic serving Cape Town\'s Southern Suburbs, including Constantia, Tokai, Claremont, Kenilworth, Wynberg, Rondebosch, Observatory, Retreat and Steenberg. A qualified mechanic comes to your home or office to do battery replacements, brake repairs, services, oil changes and diagnostics on-site, Monday to Saturday, 7am to 6pm. Callouts start from R450.',
    local: '<p>In the Southern Suburbs, the biggest cost of a workshop visit is usually time: dropping the car off before work, finding a lift, and collecting it in M3 or M5 traffic. With a mobile mechanic, the car is serviced in your driveway or your office parking bay while you get on with your day.</p>',
    nearby: ['Constantia', 'Tokai', 'Claremont', 'Kenilworth', 'Wynberg', 'Rondebosch', 'Observatory', 'Retreat', 'Steenberg', 'Bergvliet', 'Plumstead', 'Diep River'],
    neighbours: ['muizenberg', 'fish-hoek', 'noordhoek', 'kommetjie'],
    faqs: [
      ['Can you service my car at my office?', 'Yes. Office car parks are one of the most common places we work. Let us know the building\'s access details and which bay the car is in.'],
      ['Which Southern Suburbs do you cover?', 'We cover Constantia, Tokai, Bergvliet, Plumstead, Diep River, Wynberg, Kenilworth, Claremont, Rondebosch, Observatory, Retreat and Steenberg. If your suburb isn\'t listed, WhatsApp us and ask.'],
    ],
  },
];

// ── HELPERS ───────────────────────────────────────────────────
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const PHONE_ICON = '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
const CHECK = '<span class="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-green-600 flex items-center justify-center"><svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></span>';
const CHEVRON = '<svg class="w-5 h-5 text-gray-400 flex-shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';
const LOGO_PATH = 'M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z';
const areaLabel = (a) => a.shortName || a.name;

function faqHtml(faqs) {
  return faqs.map(([q, a]) => `
        <details class="bg-white border border-gray-100 rounded-2xl p-6 group">
          <summary class="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between gap-4">
            ${esc(q)}
            ${CHEVRON}
          </summary>
          <p class="text-gray-600 text-sm mt-4 leading-relaxed">${esc(a)}</p>
        </details>`).join('');
}

function faqSchema(faqs) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
}

function breadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url })),
  };
}

function page({ path, title, description, jsonld, crumbs, body }) {
  const url = SITE + path;
  return `<!DOCTYPE html>
<html lang="en-ZA">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#16a34a" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />

  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${url}" />

  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE}/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:site_name" content="GoodHands Mobile Mechanics" />
  <meta property="og:locale" content="en_ZA" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="${SITE}/og-image.png" />

  <!-- Google Tag Manager -->
  <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','GTM-WSTKD2QJ');</script>

  <!-- Google Ads Conversion Tracking -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=AW-17948840298"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'AW-17948840298');
  </script>

  <link rel="stylesheet" href="/css/style.css" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />

  <script type="application/ld+json">
${JSON.stringify({ '@context': 'https://schema.org', '@graph': [...jsonld, breadcrumbSchema(crumbs)] }, null, 2)}
  </script>
</head>
<body class="font-sans antialiased text-gray-900 bg-white">
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WSTKD2QJ" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>

  <header class="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
    <div class="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
      <a href="/" class="flex items-center gap-3 no-underline">
        <span class="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center flex-shrink-0">
          <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="${LOGO_PATH}"/></svg>
        </span>
        <span>
          <span class="font-extrabold text-gray-900 text-lg leading-none">GoodHands</span>
          <span class="hidden sm:inline text-gray-500 font-medium text-base"> Mobile Mechanics</span>
        </span>
      </a>
      <a href="${WA}" target="_blank" rel="noopener noreferrer" data-gtm="call-header"
         class="btn bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 text-sm shadow-sm">
        ${PHONE_ICON.replace('w-5 h-5', 'w-4 h-4')}
        WhatsApp Us
      </a>
    </div>
  </header>

  <nav aria-label="Breadcrumb" class="bg-gray-50 border-b border-gray-100">
    <ol class="max-w-6xl mx-auto px-5 py-3 flex flex-wrap gap-2 text-sm text-gray-500">
      ${crumbs.map(([name, u], i) => i < crumbs.length - 1
        ? `<li><a href="${u.replace(SITE, '') || '/'}" class="hover:text-green-700 hover:underline">${esc(name)}</a> <span aria-hidden="true">/</span></li>`
        : `<li aria-current="page" class="text-gray-700 font-medium">${esc(name)}</li>`).join('\n      ')}
    </ol>
  </nav>
${body}
${footer()}
  <script src="/js/main.js?v=20261201"></script>
</body>
</html>
`;
}

function hero({ eyebrow, h1, answer, gtm }) {
  return `
  <section id="hero" class="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white">
    <div class="max-w-4xl mx-auto px-5 py-14 lg:py-20">
      <span class="inline-block bg-green-600 text-white text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full mb-5">${esc(eyebrow)}</span>
      <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-6">${esc(h1)}</h1>
      <p class="text-lg text-slate-300 mb-8 leading-relaxed">${esc(answer)}</p>
      <div class="flex flex-col sm:flex-row gap-3">
        <a href="${WA}" target="_blank" rel="noopener noreferrer" data-gtm="${gtm}"
           class="btn bg-green-600 hover:bg-green-700 text-white px-7 py-4 text-base shadow-lg justify-center">
          ${PHONE_ICON}
          WhatsApp Us: ${PHONE_DISPLAY}
        </a>
        <a href="/#book" class="btn border-2 border-white/40 hover:border-white hover:bg-white/10 text-white px-7 py-4 text-base justify-center">Get a Quote Online</a>
      </div>
      <p class="text-sm text-slate-400 mt-6">Monday to Saturday, 7am to 6pm · Callouts from R450 · Qualified, vetted mechanics</p>
    </div>
  </section>`;
}

function cta(gtm) {
  return `
  <section class="bg-gradient-to-br from-green-700 to-green-900 text-white py-16">
    <div class="max-w-6xl mx-auto px-5 flex flex-col lg:flex-row items-center justify-between gap-8">
      <div>
        <h2 class="text-3xl font-extrabold mb-2">Ready to book your mobile mechanic?</h2>
        <p class="text-green-200 text-lg">Monday to Saturday · 7am to 6pm · Callouts from R450</p>
      </div>
      <div class="flex flex-col sm:flex-row gap-3 flex-shrink-0">
        <a href="${WA}" target="_blank" rel="noopener noreferrer" data-gtm="${gtm}"
           class="btn bg-white hover:bg-green-50 text-green-800 px-7 py-4 text-base shadow-lg justify-center">
          ${PHONE_ICON}
          WhatsApp Us: ${PHONE_DISPLAY}
        </a>
        <a href="/#book" class="btn border-2 border-white/50 hover:border-white hover:bg-white/10 text-white px-7 py-4 text-base justify-center">Book Online</a>
      </div>
    </div>
  </section>`;
}

function footer() {
  return `
  <footer class="bg-slate-900 text-slate-400 pt-12">
    <div class="max-w-6xl mx-auto px-5 pb-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      <div>
        <a href="/" class="text-white font-bold">GoodHands Mobile Mechanics</a>
        <p class="text-sm leading-relaxed mt-3">Cape Town's mobile mechanic service. We come to you: no towing, no workshop, no hassle.</p>
        <a href="${WA}" target="_blank" rel="noopener noreferrer" data-gtm="call-footer" class="inline-block mt-4 text-green-400 font-semibold hover:text-green-300">${PHONE_DISPLAY}</a>
      </div>
      <div>
        <p class="text-white font-semibold mb-4">Services</p>
        <ul class="space-y-2 text-sm">
          ${services.map((s) => `<li><a href="/services/${s.slug}" class="hover:text-white">${esc(s.name)}</a></li>`).join('\n          ')}
        </ul>
      </div>
      <div>
        <p class="text-white font-semibold mb-4">Areas</p>
        <ul class="space-y-2 text-sm">
          ${areas.map((a) => `<li><a href="/areas/${a.slug}" class="hover:text-white">${esc(areaLabel(a))}</a></li>`).join('\n          ')}
        </ul>
      </div>
      <div>
        <p class="text-white font-semibold mb-4">Hours</p>
        <p class="text-sm">Monday to Saturday<br />7:00 AM to 6:00 PM</p>
        <p class="text-sm mt-2 text-slate-500">Sunday: Closed</p>
      </div>
    </div>
    <div class="border-t border-slate-800 py-5">
      <p class="text-center text-xs text-slate-500">© 2026 GoodHands Mobile Mechanics · Cape Town · Page updated ${UPDATED_LABEL}</p>
    </div>
  </footer>`;
}

const providerRef = { '@id': `${SITE}/#business` };
const allAreaNames = ['Fish Hoek', 'Noordhoek', 'Kommetjie', 'Muizenberg', "Simon's Town", 'Glencairn', 'Sun Valley', 'Constantia', 'Tokai', 'Claremont', 'Kenilworth', 'Wynberg', 'Rondebosch', 'Observatory', 'Retreat', 'Steenberg'];

// ── SERVICE PAGES ─────────────────────────────────────────────
for (const s of services) {
  const path = `/services/${s.slug}`;
  const body = `${hero({ eyebrow: 'Mobile Mechanic · Cape Town', h1: s.h1, answer: s.answer, gtm: `call-svc-${s.slug}` })}

  <main>
    <section class="py-16 bg-white">
      <div class="max-w-4xl mx-auto px-5">
        <h2 class="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-6">${esc(s.signsHeading)}</h2>
        <ul class="grid sm:grid-cols-2 gap-3">
          ${s.signs.map((x) => `<li class="flex items-start gap-3 text-gray-700">${CHECK}<span>${esc(x)}</span></li>`).join('\n          ')}
        </ul>
      </div>
    </section>
${s.sections.map((sec, i) => `
    <section class="py-14 ${i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}">
      <div class="max-w-4xl mx-auto px-5 text-gray-700 leading-relaxed">
        <h2 class="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-5">${esc(sec.h2)}</h2>
        ${sec.html}
      </div>
    </section>`).join('')}

    <section class="py-14 bg-white">
      <div class="max-w-4xl mx-auto px-5">
        <h2 class="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">Where we do ${esc(s.name.toLowerCase())}</h2>
        <p class="text-gray-600 mb-6">We come to you anywhere in Cape Town's Southern Suburbs and Southern Peninsula.</p>
        <div class="flex flex-wrap gap-3">
          ${areas.map((a) => `<a href="/areas/${a.slug}" class="bg-gray-50 border border-gray-200 hover:border-green-600 hover:text-green-700 rounded-full px-4 py-2 text-sm font-medium text-gray-700">${esc(areaLabel(a))}</a>`).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="py-16 bg-gray-50">
      <div class="max-w-3xl mx-auto px-5">
        <h2 class="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-8 text-center">${esc(s.name)}: common questions</h2>
        <div class="space-y-4">${faqHtml(s.faqs)}
        </div>
      </div>
    </section>

    <section class="py-14 bg-white">
      <div class="max-w-4xl mx-auto px-5">
        <h2 class="text-xl font-extrabold text-gray-900 mb-4">Other mobile mechanic services</h2>
        <ul class="grid sm:grid-cols-2 gap-2">
          ${services.filter((o) => o.slug !== s.slug).map((o) => `<li><a href="/services/${o.slug}" class="text-green-700 font-semibold hover:underline">${esc(o.name)} →</a></li>`).join('\n          ')}
        </ul>
      </div>
    </section>
  </main>
${cta(`call-svc-${s.slug}-bottom`)}`;

  const jsonld = [
    {
      '@type': 'Service',
      '@id': `${SITE}${path}#service`,
      name: `Mobile ${s.name}`,
      serviceType: s.name,
      description: s.answer,
      url: SITE + path,
      provider: providerRef,
      areaServed: allAreaNames.map((n) => ({ '@type': 'Place', name: `${n}, Cape Town` })),
      offers: { '@type': 'Offer', priceCurrency: 'ZAR', price: '450', description: 'Callouts from R450. Parts and labour quoted on WhatsApp before work starts.' },
    },
    { ...faqSchema(s.faqs) },
    { '@type': 'WebPage', '@id': `${SITE}${path}`, url: SITE + path, name: s.title, dateModified: UPDATED, about: { '@id': `${SITE}${path}#service` } },
  ];

  write(`services/${s.slug}.html`, page({
    path, title: s.title, description: s.description, jsonld,
    crumbs: [['Home', `${SITE}/`], ['Services', `${SITE}/#services`], [s.name, SITE + path]],
    body,
  }));
}

// ── AREA PAGES ────────────────────────────────────────────────
for (const a of areas) {
  const path = `/areas/${a.slug}`;
  const label = areaLabel(a);
  const h1 = `Mobile Mechanic in ${a.name}`;
  const neighbours = a.neighbours.map((slug) => areas.find((x) => x.slug === slug));
  const body = `${hero({ eyebrow: `${label} · Cape Town`, h1, answer: a.answer, gtm: `call-area-${a.slug}` })}

  <main>
    <section class="py-16 bg-white">
      <div class="max-w-4xl mx-auto px-5 text-gray-700 leading-relaxed">
        <h2 class="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-5">Why ${esc(label)} drivers use a mobile mechanic</h2>
        ${a.local}
      </div>
    </section>

    <section class="py-16 bg-gray-50">
      <div class="max-w-6xl mx-auto px-5">
        <h2 class="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-8">What we fix in ${esc(label)}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          ${services.map((s) => `<a href="/services/${s.slug}" class="block bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-md hover:border-green-600 transition">
            <h3 class="font-bold text-lg mb-2 text-gray-900">${esc(s.name)}</h3>
            <p class="text-gray-600 text-sm">${esc(s.card)}</p>
            <span class="inline-block mt-3 text-green-700 text-sm font-semibold">Learn more →</span>
          </a>`).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="py-14 bg-white">
      <div class="max-w-4xl mx-auto px-5">
        <h2 class="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">Areas we cover around ${esc(label)}</h2>
        <p class="text-gray-600 mb-6">${a.nearby.map(esc).join(', ')}.</p>
        <p class="text-gray-600 mb-4">We also cover:</p>
        <div class="flex flex-wrap gap-3">
          ${neighbours.map((n) => `<a href="/areas/${n.slug}" class="bg-gray-50 border border-gray-200 hover:border-green-600 hover:text-green-700 rounded-full px-4 py-2 text-sm font-medium text-gray-700">Mobile mechanic ${esc(areaLabel(n))}</a>`).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="py-16 bg-gray-50">
      <div class="max-w-3xl mx-auto px-5">
        <h2 class="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-8 text-center">Mobile mechanic ${esc(label)}: common questions</h2>
        <div class="space-y-4">${faqHtml(a.faqs)}
        </div>
      </div>
    </section>
  </main>
${cta(`call-area-${a.slug}-bottom`)}`;

  const jsonld = [
    {
      '@type': 'Service',
      '@id': `${SITE}${path}#service`,
      name: `Mobile Mechanic ${label}`,
      serviceType: 'Mobile mechanic',
      description: a.answer,
      url: SITE + path,
      provider: providerRef,
      areaServed: [label, ...a.nearby].map((n) => ({ '@type': 'Place', name: `${n}, Cape Town` })),
      offers: { '@type': 'Offer', priceCurrency: 'ZAR', price: '450', description: 'Callouts from R450. Parts and labour quoted on WhatsApp before work starts.' },
    },
    { ...faqSchema(a.faqs) },
    { '@type': 'WebPage', '@id': `${SITE}${path}`, url: SITE + path, name: a.title, dateModified: UPDATED, about: { '@id': `${SITE}${path}#service` } },
  ];

  write(`areas/${a.slug}.html`, page({
    path, title: a.title, description: a.description, jsonld,
    crumbs: [['Home', `${SITE}/`], ['Areas', `${SITE}/#areas`], [label, SITE + path]],
    body,
  }));
}

// ── SITEMAP ───────────────────────────────────────────────────
const urls = ['/', ...services.map((s) => `/services/${s.slug}`), ...areas.map((a) => `/areas/${a.slug}`)];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
    <loc>${SITE}${u}</loc>
    <lastmod>${UPDATED}</lastmod>
  </url>`).join('\n')}
</urlset>
`);

function write(rel, content) {
  const p = join(ROOT, rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, content);
  console.log('wrote', rel);
}
