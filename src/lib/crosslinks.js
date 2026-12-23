/**
 * Verified cross-system links, high-demand route spotlights, city disambiguation tags,
 * and operator-specific transit context across shards.
 * Keep all text free of en-dashes and em-dashes (verify-build.mjs forbids U+2013 and U+2014).
 */
import { NETWORK_NOTES } from '../data/network-notes.js';

const SYSTEM_CITY = {
  'au/melbourne-trams': 'Melbourne',
  'au/melbourne-buses': 'Melbourne',
  'au/melbourne-trains': 'Melbourne',
  'au/skybus': 'Melbourne',
  'au/vline-trains': 'Victoria',
  'au/vline-coaches': 'Victoria',
  'au/victoria-regional-buses': 'Victoria',
  'au/brisbane': 'Brisbane',
  'au/adelaide': 'Adelaide',
  'au/canberra-light-rail': 'Canberra',
  'nz/dunedin': 'Dunedin',
  'nz/queenstown': 'Queenstown',
  'ca/toronto': 'Toronto',
  'ca/york-region': 'York Region',
  'ca/kelowna': 'Kelowna',
  'ca/victoria': 'Victoria BC',
  'ca/powell-river': 'Powell River',
  'ca/terrace-kitimat': 'Terrace',
  'ca/prince-george': 'Prince George',
  'ie/dublin-bus': 'Dublin',
  'ie/go-ahead-ireland': 'Dublin',
  'ie/luas': 'Dublin',
  'ie/irish-rail': 'Ireland',
  'ie/bus-eireann': 'Ireland',
  'us/phoenix': 'Phoenix',
  'us/sf-bay-ferry': 'San Francisco',
  'uk/east-yorkshire': 'Hull & Yorkshire',
  'uk/stagecoach-west': 'Gloucestershire',
  'uk/go-north-east': 'North East',
  'uk/brighton-hove-bus': 'Brighton',
  'uk/oxford-bus': 'Oxford',
  'uk/reading-buses': 'Reading',
  'uk/first-leeds': 'Leeds',
  'uk/first-glasgow': 'Glasgow',
  'uk/first-bristol': 'Bristol',
  'uk/cardiff-bus': 'Cardiff',
};

export function cityTag(system) {
  return SYSTEM_CITY[system.key] || '';
}

/** Curated top-demand routes verified against system JSON slugs across shards. */
export const PRIORITY_ROUTES = {
  'au/melbourne-trams': [
    { slug: 'route-86', label: 'Route 86 Tram', desc: 'Bundoora RMIT - Docklands (Night Network)' },
    { slug: 'route-96', label: 'Route 96 Tram', desc: 'East Brunswick - St Kilda Beach (Night Network)' },
    { slug: 'route-11', label: 'Route 11 Tram', desc: 'West Preston - Victoria Harbour Docklands' },
    { slug: 'route-109', label: 'Route 109 Tram', desc: 'Box Hill - Port Melbourne (Night Network)' },
    { slug: 'route-35', label: 'Route 35 Free City Circle', desc: 'Free CBD Heritage Loop (Flinders St - Docklands)' },
    { slug: 'route-16', label: 'Route 16 Tram', desc: 'Melbourne University - Kew via St Kilda' },
    { slug: 'route-78', label: 'Route 78 Tram', desc: 'North Richmond - Balaclava via Chapel St' },
    { slug: 'route-19', label: 'Route 19 Tram', desc: 'North Coburg - Flinders Street Station' },
    { slug: 'route-58', label: 'Route 58 Tram', desc: 'West Coburg - Toorak via Domain' },
    { slug: 'route-59', label: 'Route 59 Tram', desc: 'Airport West - Flinders Street Station' },
  ],
  'au/melbourne-buses': [
    { slug: 'route-513', label: 'Route 513 Bus', desc: 'Glenroy Station - Eltham via Lower Plenty' },
    { slug: 'route-841', label: 'Route 841 Bus', desc: 'Narre Warren North - Cranbourne' },
    { slug: 'route-498', label: 'Route 498 Bus', desc: 'Laverton - Hoppers Crossing via Point Cook' },
    { slug: 'route-400', label: 'Route 400 Bus', desc: 'Sunshine Station - Laverton via Derrimut' },
    { slug: 'route-251', label: 'Route 251 Bus', desc: 'City (Queen St) - Northland SC' },
    { slug: 'route-788', label: 'Route 788 Bus', desc: 'Frankston - Portsea via Mornington Peninsula' },
    { slug: 'route-900', label: 'SmartBus 900', desc: 'Rowville - Caulfield via Monash & Chadstone' },
    { slug: 'route-901', label: 'SmartBus 901', desc: 'Frankston - Melbourne Airport via Ringwood' },
    { slug: 'route-902', label: 'SmartBus 902', desc: 'Chelsea - Airport West orbital corridor' },
    { slug: 'route-903', label: 'SmartBus 903', desc: 'Altona - Mordialloc orbital corridor' },
  ],
  'au/melbourne-trains': [
    { slug: 'route-frankston', label: 'Frankston Line', desc: 'City Loop / Flinders St to Frankston' },
    { slug: 'route-pakenham', label: 'Pakenham Line', desc: 'CBD to Dandenong, Clayton & Pakenham' },
    { slug: 'route-cranbourne', label: 'Cranbourne Line', desc: 'CBD to Caulfield, Dandenong & Cranbourne' },
    { slug: 'route-craigieburn', label: 'Craigieburn Line', desc: 'CBD via North Melbourne, Broadmeadows' },
    { slug: 'route-sunbury', label: 'Sunbury Line', desc: 'CBD to Footscray, Sunshine & Watergardens' },
    { slug: 'route-werribee', label: 'Werribee Line', desc: 'CBD to Footscray, Laverton & Werribee' },
    { slug: 'route-sandringham', label: 'Sandringham Line', desc: 'Flinders St bayside rail corridor' },
    { slug: 'route-lilydale', label: 'Lilydale Line', desc: 'CBD to Richmond, Box Hill & Ringwood' },
  ],
  'au/skybus': [
    { slug: 'skybus-melbourne-airport-melbourne-city', label: 'Melbourne City Express', desc: 'Tullamarine T1/T3/T4 - Southern Cross Express' },
    { slug: 'skybus-avalon-airport-melbourne-city', label: 'Avalon City Express', desc: 'Avalon Airport - Southern Cross Station' },
    { slug: 'skybus-eastern-express', label: 'SkyBus Eastern Express', desc: 'Tullamarine - Box Hill & Blackburn' },
  ],
  'au/vline-trains': [
    { slug: 'route-geelong', label: 'Geelong Line', desc: 'Southern Cross to Wyndham Vale & Geelong' },
    { slug: 'route-ballarat', label: 'Ballarat Line', desc: 'Southern Cross to Melton, Bacchus Marsh & Ballarat' },
    { slug: 'route-bendigo', label: 'Bendigo Line', desc: 'Southern Cross to Sunbury, Kyneton & Bendigo' },
    { slug: 'route-seymour', label: 'Seymour Line', desc: 'Southern Cross to Craigieburn, Broadford & Seymour' },
    { slug: 'route-traralgon', label: 'Gippsland / Traralgon Line', desc: 'Southern Cross to Pakenham, Moe & Traralgon' },
  ],
  'au/brisbane': [
    { slug: 'route-186', label: 'Route 186 Rocket', desc: 'Wishart - Brisbane City (Creek St)' },
    { slug: 'route-272', label: 'Route 272 Bus', desc: 'Redland Bay - Redland Hospital via Thornlands' },
    { slug: 'route-325', label: 'Route 325 Express', desc: 'Boondall - Brisbane City Express' },
    { slug: 'route-426', label: 'Route 426 Bus', desc: 'Kenmore - Brisbane City via Indooroopilly' },
    { slug: 'route-445', label: 'Route 445 Bus', desc: 'Moggill - Brisbane City' },
    { slug: 'route-531', label: 'Route 531 Bus', desc: 'Springfield - Yamanto via Ripley Valley' },
    { slug: 'route-649', label: 'Route 649 Bus', desc: 'Caboolture Station - Nambour Station' },
    { slug: 'route-747', label: 'Route 747 Gold Coast', desc: 'Southport - Robina via Bundall' },
  ],
  'au/adelaide': [
    { slug: 'route-400', label: 'Route 400 Bus', desc: 'Elizabeth Interchange - Salisbury North' },
    { slug: 'route-404r', label: 'Route 404R Bus', desc: 'Salisbury - Paralowie Loop' },
    { slug: 'route-405', label: 'Route 405 Bus', desc: 'Salisbury - Paralowie Clockwise' },
    { slug: 'route-565', label: 'Route 565 Bus', desc: 'Mawson Interchange - Ingle Farm' },
    { slug: 'route-745', label: 'Route 745 Bus', desc: 'Seaford Circuit Anti-Clockwise' },
    { slug: 'route-839', label: 'Route 839 Bus', desc: 'Mt Barker West Clockwise Loop' },
    { slug: 'route-110', label: 'Route 110 Bus', desc: 'West Lakes Centre - Adelaide City' },
    { slug: 'route-991', label: 'Route 991 Bus', desc: 'Urrbrae - Marion Centre Interchange' },
  ],
  'au/canberra-light-rail': [
    { slug: 'route-1', label: 'Light Rail R1', desc: 'Gungahlin Place - Alinga Street (Civic)' },
  ],
  'nz/dunedin': [
    { slug: 'route-30', label: 'Route 30 Bus', desc: 'Helensburgh - Ocean Grove' },
    { slug: 'route-35', label: 'Route 35 Bus', desc: 'Brockville - Logan Park' },
    { slug: 'route-15', label: 'Route 15 Bus', desc: 'Ridge Runner Loop' },
    { slug: 'route-63', label: 'Route 63 Bus', desc: 'Balaclava - Logan Park' },
  ],
  'ca/toronto': [
    { slug: 'route-1', label: 'Line 1 Yonge-University', desc: 'Vaughan - Finch Subway' },
    { slug: 'route-900', label: '900 Airport Express', desc: 'Kipling Station - Pearson Airport' },
    { slug: 'route-943', label: '943 Kennedy Express', desc: 'Kennedy Station - Scarborough' },
  ],
  'uk/east-yorkshire': [
    { slug: 'route-500', label: 'Route 500 Humber', desc: 'Hull - Victoria Dock & East Hull' },
    { slug: 'route-2', label: 'Route 2 Bus', desc: 'Hull Interchange local service' },
    { slug: 'route-105', label: 'Route 105 Bus', desc: 'Hull - Cottingham' },
  ],
  'uk/stagecoach-west': [
    { slug: 'route-55', label: 'Route 55 Bus', desc: 'Swindon - Chippenham via Royal Wootton Bassett' },
    { slug: 'route-62', label: 'Route 62 Bus', desc: 'Stroud - Dursley & Gloucester' },
  ],
  'ie/go-ahead-ireland': [
    { slug: 'route-w6', label: 'Route W6 Orbital', desc: 'Maynooth - Tallaght via Hazelhatch' },
    { slug: 'route-126', label: 'Route 126 Coach', desc: 'Dublin - Naas - Newbridge - Kildare' },
  ],
};

/** Country-level high-value routes linked from /[cc] hub pages (fixes over-indexing on only 4 biggest bus fleets). */
export const COUNTRY_SPOTLIGHTS = {
  au: [
    { key: 'au/melbourne-trams', slug: 'route-86', title: 'Melbourne Tram Route 86', sub: 'Bundoora RMIT to Docklands · Night Network' },
    { key: 'au/melbourne-trams', slug: 'route-96', title: 'Melbourne Tram Route 96', sub: 'East Brunswick to St Kilda Beach · Night Network' },
    { key: 'au/melbourne-trams', slug: 'route-11', title: 'Melbourne Tram Route 11', sub: 'West Preston to Victoria Harbour Docklands' },
    { key: 'au/melbourne-trams', slug: 'route-35', title: 'Route 35 Free City Circle Tram', sub: 'Free CBD loop via Flinders St & Docklands' },
    { key: 'au/melbourne-buses', slug: 'route-513', title: 'Melbourne Bus Route 513', sub: 'Glenroy Station to Eltham via Lower Plenty' },
    { key: 'au/melbourne-buses', slug: 'route-841', title: 'Melbourne Bus Route 841', sub: 'Narre Warren North to Cranbourne' },
    { key: 'au/melbourne-buses', slug: 'route-498', title: 'Melbourne Bus Route 498', sub: 'Laverton to Hoppers Crossing via Point Cook' },
    { key: 'au/melbourne-buses', slug: 'route-900', title: 'Melbourne SmartBus 900', sub: 'Rowville to Caulfield via Monash & Chadstone' },
    { key: 'au/melbourne-trains', slug: 'route-frankston', title: 'Melbourne Frankston Train Line', sub: 'Flinders Street to Moorabbin & Frankston' },
    { key: 'au/skybus', slug: 'skybus-melbourne-airport-melbourne-city', title: 'SkyBus Melbourne Airport Express', sub: 'Tullamarine Airport to Southern Cross Station' },
    { key: 'au/brisbane', slug: 'route-186', title: 'Brisbane Bus Route 186', sub: 'Wishart to Brisbane City Rocket' },
    { key: 'au/brisbane', slug: 'route-272', title: 'Brisbane Bus Route 272', sub: 'Redland Bay to Redland Hospital' },
    { key: 'au/adelaide', slug: 'route-400', title: 'Adelaide Metro Route 400', sub: 'Elizabeth Interchange to Salisbury North' },
    { key: 'au/adelaide', slug: 'route-745', title: 'Adelaide Metro Route 745', sub: 'Seaford Circuit timetable' },
  ],
  nz: [
    { key: 'nz/dunedin', slug: 'route-30', title: 'Dunedin Orbus Route 30', sub: 'Helensburgh to Ocean Grove' },
    { key: 'nz/dunedin', slug: 'route-35', title: 'Dunedin Orbus Route 35', sub: 'Brockville to City' },
    { key: 'nz/dunedin', slug: 'route-15', title: 'Dunedin Orbus Route 15', sub: 'Ridge Runner Loop' },
    { key: 'nz/queenstown', slug: 'route-1', title: 'Queenstown Airport Route 1', sub: 'Frankton Hub, Airport & Sunshine Bay' },
    { key: 'nz/queenstown', slug: 'route-4', title: 'Queenstown Route 4', sub: 'Jacks Point to Queenstown Centre' },
    { key: 'nz/queenstown', slug: 'route-5', title: 'Queenstown Route 5', sub: 'Lake Hayes Estate & Arrowtown' },
  ],
};

/** Related city/regional networks linked across operator boundaries (all shards). */
export const RELATED_SYSTEMS = {
  'au/melbourne-trams': [
    { key: 'au/melbourne-trains', name: 'Melbourne Trains (Metro)', note: '16 suburban rail lines meeting trams at Flinders St & Southern Cross' },
    { key: 'au/melbourne-buses', name: 'Melbourne Buses & SmartBus', note: '453 metropolitan & orbital bus routes feeding tram corridors' },
    { key: 'au/skybus', name: 'Melbourne SkyBus Express', note: 'Airport coaches connecting Southern Cross & suburbs to Tullamarine' },
    { key: 'au/vline-trains', name: 'V/Line Regional Trains', note: 'Geelong, Ballarat, Bendigo, Seymour & Gippsland trains' },
  ],
  'au/melbourne-buses': [
    { key: 'au/melbourne-trams', name: 'Melbourne Trams (Yarra)', note: '24 tram routes & CBD Free Tram Zone' },
    { key: 'au/melbourne-trains', name: 'Melbourne Trains (Metro)', note: '16 electrified rail corridors linking SmartBus interchanges' },
    { key: 'au/skybus', name: 'Melbourne SkyBus', note: 'Direct airport express alternatives alongside Route 901' },
    { key: 'au/victoria-regional-buses', name: 'Regional Victoria Buses', note: 'Ballarat, Bendigo, Geelong & country town buses' },
  ],
  'au/melbourne-trains': [
    { key: 'au/melbourne-trams', name: 'Melbourne Trams', note: '24 CBD & inner-suburban tram corridors' },
    { key: 'au/melbourne-buses', name: 'Melbourne Buses & SmartBus', note: 'Station feeder routes & orbital SmartBus 900-903' },
    { key: 'au/vline-trains', name: 'V/Line Trains', note: 'Shared regional corridors out of Southern Cross Station' },
    { key: 'au/skybus', name: 'SkyBus Express', note: 'Direct Tullamarine Airport coach from Southern Cross' },
  ],
  'au/skybus': [
    { key: 'au/melbourne-trains', name: 'Melbourne Trains', note: 'Transfer onto all 16 Metro rail lines at Southern Cross Station' },
    { key: 'au/melbourne-trams', name: 'Melbourne Trams', note: 'Bourke St, Collins St & Spencer St trams outside Southern Cross' },
    { key: 'au/melbourne-buses', name: 'Melbourne Buses (Route 901)', note: 'Public bus 901 to Melbourne Airport Terminal 4 at Myki fare' },
    { key: 'au/vline-trains', name: 'V/Line Regional Trains', note: 'Direct regional rail connections from Southern Cross' },
  ],
  'au/vline-trains': [
    { key: 'au/vline-coaches', name: 'V/Line Regional Coaches', note: '46 coach lines extending beyond railheads' },
    { key: 'au/melbourne-trains', name: 'Melbourne Metro Trains', note: '16 suburban lines across Greater Melbourne' },
    { key: 'au/victoria-regional-buses', name: 'Regional Victoria Buses', note: 'Local buses in Geelong, Ballarat, Bendigo & Wodonga' },
    { key: 'au/skybus', name: 'SkyBus Airport Coaches', note: 'Direct Melbourne & Avalon Airport shuttles' },
  ],
  'au/vline-coaches': [
    { key: 'au/vline-trains', name: 'V/Line Trains', note: 'Mainline trains linking Ballarat, Bendigo, Geelong & Gippsland' },
    { key: 'au/victoria-regional-buses', name: 'Regional Victoria Buses', note: '201 country & provincial town bus timetables' },
    { key: 'au/melbourne-trains', name: 'Melbourne Metro Trains', note: 'Suburban connections at Southern Cross & outer stations' },
  ],
  'au/victoria-regional-buses': [
    { key: 'au/vline-trains', name: 'V/Line Trains', note: 'Intercity rail services to Southern Cross Station' },
    { key: 'au/vline-coaches', name: 'V/Line Coaches', note: 'Statewide regional coach timetable network' },
    { key: 'au/melbourne-buses', name: 'Melbourne Buses', note: 'Metropolitan Melbourne PTV bus routes' },
  ],
  'au/brisbane': [
    { key: 'au/adelaide', name: 'Adelaide Metro', note: 'South Australia bus, O-Bahn & rail schedules' },
    { key: 'au/melbourne-trams', name: 'Melbourne Trams', note: '24 Victorian tram routes & CBD Free Zone' },
    { key: 'au/melbourne-buses', name: 'Melbourne Buses', note: '453 metropolitan bus corridors' },
    { key: 'au/canberra-light-rail', name: 'Canberra Light Rail', note: 'ACT R1 light rail corridor' },
  ],
  'au/adelaide': [
    { key: 'au/brisbane', name: 'Brisbane Translink', note: '530 Queensland bus, rail & ferry routes' },
    { key: 'au/melbourne-trams', name: 'Melbourne Trams', note: 'Victoria Yarra Trams timetables' },
    { key: 'au/vline-coaches', name: 'V/Line Coaches', note: 'Overland regional coaches to Victoria border' },
  ],
  'au/canberra-light-rail': [
    { key: 'au/melbourne-trams', name: 'Melbourne Trams', note: 'World largest urban tram network schedules' },
    { key: 'au/brisbane', name: 'Brisbane Translink', note: 'Queensland buses, CityCat & G:link schedules' },
    { key: 'au/adelaide', name: 'Adelaide Metro', note: 'Adelaide buses, trams & O-Bahn' },
  ],
  'nz/dunedin': [
    { key: 'nz/queenstown', name: 'Queenstown Orbus', note: 'Otago Queenstown buses including Airport Route 1' },
  ],
  'nz/queenstown': [
    { key: 'nz/dunedin', name: 'Dunedin Orbus', note: 'Otago Dunedin buses including Routes 30, 35 & 15' },
  ],
  'ca/toronto': [
    { key: 'ca/york-region', name: 'York Region Transit (YRT)', note: 'One Fare cross-border buses north of Steeles Ave' },
  ],
  'ca/york-region': [
    { key: 'ca/toronto', name: 'Toronto TTC', note: 'Subway Lines 1-4, streetcars & buses (Ontario One Fare)' },
  ],
  'ie/go-ahead-ireland': [
    { key: 'ie/dublin-bus', name: 'Dublin Bus', note: 'Main Dublin city & 24-hour bus corridors (TFI 90-min fare)' },
    { key: 'ie/luas', name: 'Dublin Luas Trams', note: 'Red & Green tram lines' },
    { key: 'ie/irish-rail', name: 'Irish Rail (DART & Intercity)', note: 'Dublin DART & national rail timetables' },
  ],
  'ie/dublin-bus': [
    { key: 'ie/go-ahead-ireland', name: 'Go-Ahead Ireland', note: 'Outer Dublin orbital & commuter routes on TFI 90' },
    { key: 'ie/luas', name: 'Dublin Luas Trams', note: 'Cross-city tram lines linking Connolly & Heuston' },
    { key: 'ie/irish-rail', name: 'Irish Rail (DART)', note: 'Coastal DART & commuter trains' },
  ],
};

/** Operator-specific handbooks rendered on /[cc]/[system] system hub pages. */
export const SYSTEM_PROFILES = {
  ...NETWORK_NOTES,
  'au/melbourne-trams': {
    heading: 'Operating hours, Free Tram Zone & Myki rules',
    summary: 'Melbourne operates 24 Yarra Trams routes across the CBD and inner suburbs under Transport Victoria (PTV). Weekday services start as early as 4:11 am to 5:55 am and finish roughly between 12:01 am and 1:23 am Mon-Thu, while 6 core Friday-Saturday Night Network routes (19, 67, 75, 86, 96, and 109) run through early morning past 2:33 am to 3:28 am.',
    highlights: [
      { title: 'CBD Free Tram Zone', body: 'Trams are free inside the CBD perimeter (Queen Victoria Market, Docklands, Spring St, and Flinders St). Do not touch on if your entire tram trip starts and ends inside the signed free zone (Routes 78 & 82 stay outside the CBD).' },
      { title: 'Tram-only Zone 1 cap', body: 'All suburban Melbourne tram travel is billed at the lower Myki Zone 1 fare, even on lines that reach outer suburbs such as Box Hill (Route 109) or Bundoora (Route 86).' },
      { title: 'Touch on only on trams', body: 'When boarding outside the Free Tram Zone, touch on your Myki when entering and do not touch off, unless transferring onto rail or bus outside Zone 1.' },
      { title: 'Route 35 City Circle', body: 'Route 35 circles the CBD edge free every day between 9:39 am and 4:51 pm; after 5:00 pm regular Routes 30, 70, 75, 86, and 96 remain free inside the same CBD boundary.' },
    ],
  },
  'au/melbourne-buses': {
    heading: 'Melbourne SmartBus, local routes & Myki transfers',
    summary: 'The Melbourne Bus timetable feed covers 453 bus routes across metropolitan Melbourne plus regional urban routes in Geelong, Ballarat, Bendigo, and Latrobe Valley. Orbital SmartBus corridors (900, 901, 902, 903) connect major shopping centres, universities, and Metro train stations across outer suburbs.',
    highlights: [
      { title: 'Public airport bus link', body: 'SmartBus Route 901 connects Frankston, Dandenong, Ringwood, and Broadmeadows directly to Melbourne Airport Terminal 4 at ordinary Myki Zone 1+2 fares.' },
      { title: 'Myki 2-hour transfer', body: 'A single Myki touch-on covers unlimited transfers between Melbourne buses, trams, and Metro trains for 2 hours, capped statewide on weekends and public holidays.' },
      { title: 'Metro vs regional town routes', body: 'Check whether a route name serves suburban Melbourne or provincial Victorian cities like Ballarat, Geelong, or Moe before planning.' },
    ],
  },
  'au/melbourne-trains': {
    heading: 'Metro Trains lines, City Loop & Night Network',
    summary: 'Metro Trains operates 16 electrified suburban rail lines radiating from Flinders Street Station and Southern Cross Station through the underground City Loop (Parliament, Melbourne Central, Flagstaff). Peak frequencies drop to 3 to 10 minutes on busy corridors, while Night Network trains run hourly after midnight on Fridays and Saturdays.',
    highlights: [
      { title: 'Flinders St & Southern Cross', body: 'Every metropolitan rail line converges on Flinders Street or Southern Cross, offering one-ticket transfers onto Yarra Trams and V/Line country trains.' },
      { title: 'Touch on and off at barriers', body: 'Always touch your Myki on and off at station readers or gates; missing a touch-off charges the default Zone 1+2 fare.' },
      { title: 'Night Network trains', body: 'Hourly post-midnight Saturday and Sunday early-morning services operate along core Metro lines rather than replacement coaches when scheduled.' },
    ],
  },
  'au/skybus': {
    heading: 'Tullamarine & Avalon Airport express coaches',
    summary: 'SkyBus operates dedicated express airport coaches between Melbourne Airport (Tullamarine Terminals 1, 3, and 4), Avalon Airport, Southern Cross Station in Melbourne CBD, and eastern/bayside suburbs.',
    highlights: [
      { title: 'Separate SkyBus ticket', body: 'Myki cards cannot be used on SkyBus services; purchase e-tickets online, at airport kiosks, or at Southern Cross Coach Terminal.' },
      { title: 'Southern Cross connections', body: 'City Express coaches terminate inside Southern Cross Station, steps away from Metro Trains, V/Line trains, and Spencer St tram routes 86 and 96.' },
      { title: 'Budget alternative via 901', body: 'If travelling on a Myki budget rather than luggage-coach speed, SmartBus 901 runs from Terminal 4 to Broadmeadows Station on the Craigieburn Line.' },
    ],
  },
  'au/vline-trains': {
    heading: 'V/Line regional rail, Myki limits & daily fare cap',
    summary: 'V/Line trains link Southern Cross Station with Geelong, Ballarat, Bendigo, Seymour, and Traralgon/Bairnsdale. Victoria sets a statewide daily Myki/V/Line fare cap equal to suburban Zone 1+2 daily prices on weekdays and a discounted weekend/public-holiday cap.',
    highlights: [
      { title: 'Myki vs paper V/Line tickets', body: 'Myki works on short-to-medium commuter trains (Geelong, Ballarat, Bendigo, Seymour, Traralgon); longer journeys beyond those boundaries (Warrnambool, Mildura, Albury, Bairnsdale) require a reserved V/Line ticket.' },
      { title: 'Weekend statewide cap', body: 'Day trips between Melbourne and regional Victoria cap cleanly at the regional daily rate, making return weekend travel affordable.' },
    ],
  },
  'au/vline-coaches': {
    heading: 'Regional Victoria & interstate V/Line coach links',
    summary: 'V/Line operates 46 road coach services extending Victoria rail timetables out to towns without passenger rail, plus cross-border corridors toward Adelaide, Albury, Canberra, and southern NSW.',
    highlights: [
      { title: 'Advance seat reservations', body: 'Unlike metropolitan Myki buses, many long-distance V/Line coaches require booking a seat ahead of departure and do not carry standing passengers.' },
      { title: 'Rail-coach timed meets', body: 'Coaches time their arrivals and departures to connect directly with Ballarat, Bendigo, Geelong, Seymour, and Traralgon V/Line trains.' },
    ],
  },
  'au/victoria-regional-buses': {
    heading: 'Regional Victoria town bus timetables',
    summary: 'Regional Victoria Buses includes 201 country town bus routes across Mildura, Wodonga, Shepparton, Echuca, Warrnambool, Horsham, Swan Hill, and Bairnsdale, timed around local schools, hospitals, and V/Line station arrivals.',
    highlights: [
      { title: 'Limited evening & Sunday hours', body: 'Outside major regional cities, many town loops finish by early evening or run reduced Saturday/Sunday timetables, so verify first and last times before travelling.' },
      { title: 'V/Line station links', body: 'Town bus loops normally pick up directly outside the local V/Line train station forecourt.' },
    ],
  },
  'au/brisbane': {
    heading: 'Queensland Translink 50c flat fares & South East Queensland network',
    summary: 'Brisbane Translink brings together the bus, CityCat ferry and Queensland Rail suburban routes across Brisbane, Gold Coast, Ipswich, Logan, Redland Bay, Moreton Bay, and the Sunshine Coast.',
    highlights: [
      { title: '50-cent flat fare across SEQ', body: 'Translink charges a flat 50 cents per journey across buses, trains, trams, and ferries using go card or contactless Visa/Mastercard/device tap.' },
      { title: 'Tap on and off every leg', body: 'Touch on when boarding and touch off with the exact same bank card or go card when leaving to avoid missing-tapoff penalties.' },
      { title: 'Airtrain exclusion', body: 'Private Brisbane Airport Airtrain rail trips carry a separate airport station gate surcharge rather than the standard 50-cent fare.' },
    ],
  },
  'au/adelaide': {
    heading: 'Adelaide MetroCARD, O-Bahn busway & free city trams',
    summary: 'Adelaide Metro connects bus, O-Bahn guided busway, tram and train routes from Gawler and Elizabeth in the north through the CBD out to Marion, Noarlunga, and the Adelaide Hills.',
    highlights: [
      { title: '2-hour unlimited transfers', body: 'Validate with MetroCARD or contactless Visa/Mastercard on any Adelaide bus, tram, or train to ride unlimited transfers within 2 hours.' },
      { title: 'O-Bahn high-speed busway', body: 'O-Bahn services (J1, M44, C1, G40 corridors) bypass surface traffic along dedicated concrete tracks between the CBD and Tea Tree Plaza.' },
      { title: 'Free city tram & loop', body: 'Tram stops between South Terrace, Adelaide Railway Station, and Entertainment Centre are free inside the city tram zone.' },
    ],
  },
  'au/canberra-light-rail': {
    heading: 'Canberra Light Rail R1 & MyWay+ fares',
    summary: 'Transport Canberra Light Rail R1 links Gungahlin Place along Flemington Road and Northbourne Avenue into Alinga Street in Civic, running every 5 to 15 minutes through the day.',
    highlights: [
      { title: 'Platform tap-on & tap-off', body: 'Tap your MyWay+ card, QR ticket, or contactless Visa/Mastercard at platform validators before boarding Light Rail R1 and tap off after alighting.' },
    ],
  },
  'nz/dunedin': {
    heading: 'Dunedin Orbus & NZ Bee Card rules',
    summary: 'Otago Regional Council operates Dunedin Orbus timetables from the Bus Hub on Great King Street out to Mosgiel, Port Chalmers, St Clair, Brockville, and Otago Peninsula.',
    highlights: [
      { title: 'Bee Card discounts', body: 'Tag ON when entering and tag OFF before leaving at every door using a Bee Card to avoid default maximum cash rates.' },
      { title: 'Wait-free SuperGold off-peak', body: 'SuperGold Card holders ride free weekdays 9:00 am to 3:00 pm, after 6:30 pm, and all day weekends and public holidays.' },
    ],
  },
  'nz/queenstown': {
    heading: 'Queenstown Orbus & Airport Route 1',
    summary: 'Orbus Queenstown routes radiate from Stanley Street Bus Hub and Frankton Bus Interchange out to Queenstown Airport (Route 1), Remarkables Park, Arrowtown, Arthurs Point, and Fernhill.',
    highlights: [
      { title: 'Route 1 Airport flat Bee fare', body: 'Use a Bee Card on Route 1 between Queenstown Airport and downtown instead of cash for flat commuter fares.' },
    ],
  },
};

export const COUNTRY_GUIDES_COPY = {
  au: {
    heading: 'Australia transit networks: states, smartcards & local tips',
    paragraphs: [
      'Public transport timetables in Australia are run state by state rather than under one national ticket. Stopwatch compiles official open GTFS schedules across Victoria (Melbourne Trams, Metro Trains, Melbourne Buses, SkyBus, V/Line Trains & Coaches, and Regional Victoria Buses), Queensland (Brisbane Translink across Brisbane, Gold Coast, Ipswich, and Sunshine Coast), South Australia (Adelaide Metro & O-Bahn), and the ACT (Canberra Light Rail).',
      'All Australian timetables on Stopwatch follow 12-hour am/pm clock formatting as displayed on PTV, Translink, and Adelaide Metro stop signs. Post-midnight trips such as Friday and Saturday Melbourne Night Network trams and trains remain attached to their evening operating day until the early-morning 3:00 am to 4:00 am crossover.',
    ],
  },
  uk: {
    heading: 'UK bus networks: 24-hour times, fare caps & regional operators',
    paragraphs: [
      'Stopwatch covers municipal and regional operators across England, Scotland, and Wales using 24-hour timetable notation. Look for bus fare cap rules in our UK Fares Guide: outside London, local singles on participating England routes are capped under national and combined-authority caps, while under-22 and Over-60 NEC passes grant free bus travel in Scotland.',
    ],
  },
  ca: {
    heading: 'Canadian city & regional bus schedules',
    paragraphs: [
      'Canadian schedules use 12-hour am/pm notation and connect Toronto TTC & York Region Transit (covered by Ontario One Fare two-hour PRESTO transfers) with BC Transit networks across Victoria, Kelowna, Nanaimo, Powell River, and northern corridors.',
    ],
  },
  ie: {
    heading: 'Ireland TFI bus, tram & rail timetables',
    paragraphs: [
      'Timetables across Dublin Bus, Go-Ahead Ireland, Luas, Irish Rail, and Bus Eireann follow 24-hour formatting. Inside the Dublin City Zone, Transport for Ireland (TFI) Leap cards trigger a 90-minute multimodal cap across city buses, Luas trams, and short DART rail legs.',
    ],
  },
  us: {
    heading: 'US local bus, light rail & ferry timetables',
    paragraphs: [
      'US networks on Stopwatch use 12-hour am/pm timing and cover Phoenix Valley Metro buses and streetcar, San Francisco Bay Ferry, Piedmont Regional Transit, Mountain View MVgo, and Avon resort shuttles.',
    ],
  },
  nz: {
    heading: 'New Zealand Orbus timetables in Otago & Queenstown',
    paragraphs: [
      'Otago Regional Council and Queenstown Orbus schedules follow 12-hour am/pm notation and Bee Card tag-on/tag-off rules across Dunedin hubs, Queenstown Airport links, and regional corridors.',
    ],
  },
};

/** Concise local ticketing & interchange sentence added to routeInsights on route pages. */
export function networkFareNote(system) {
  const k = system.key;
  if (k === 'au/melbourne-trams') return 'Victoria Yarra Trams: trips wholly inside Melbourne CBD Free Tram Zone require no Myki touch-on; outside it, touch on once for the Zone 1 tram cap (2-hour window across Melbourne buses and Metro trains).';
  if (k === 'au/melbourne-buses') return 'PTV Victoria Myki: touch on and off across Zone 1+2 for unlimited 2-hour transfers with Melbourne Trams, Metro Trains, and SmartBus lines.';
  if (k === 'au/melbourne-trains') return 'Metro Trains Melbourne: touch Myki on and off at Flinders Street, Southern Cross, or station barriers; City Loop access connects directly onto Yarra Trams and SkyBus.';
  if (k === 'au/skybus') return 'SkyBus express ticket required (Myki not accepted on SkyBus). Connects directly to Melbourne Metro trains, V/Line, and Yarra Trams at Southern Cross Station.';
  if (k === 'au/vline-trains' || k === 'au/vline-coaches') return 'Victoria regional V/Line: statewide daily fare cap applies on Myki commuter lines; long-distance V/Line trains and coaches past commuter boundaries require advance seat tickets.';
  if (k === 'au/victoria-regional-buses') return 'Regional Victoria Bus: many town loops connect directly with V/Line trains; check reduced evening and Sunday times before travelling.';
  if (k === 'au/brisbane') return 'Queensland Translink: flat 50-cent fare per journey across SEQ buses, trains, ferries, and trams with go card or contactless Visa/Mastercard tap-on and tap-off (excludes private Airtrain surcharge).';
  if (k === 'au/adelaide') return 'Adelaide Metro: validate MetroCARD or contactless bank card on boarding for unlimited 2-hour transfers across Adelaide buses, O-Bahn corridors, trams, and trains.';
  if (k === 'au/canberra-light-rail') return 'Transport Canberra: tap MyWay+ or contactless card at platform validators before boarding and after alighting Light Rail R1.';
  if (system.cc === 'nz') return 'Otago / Queenstown Orbus: tag ON and tag OFF with a registered NZ Bee Card for flat commuter fares (cheaper than cash).';
  if (system.cc === 'ie') return 'TFI Ireland: Leap Card users in Dublin get 90-minute multimodal transfers across Dublin Bus, Go-Ahead Ireland city routes, Luas, and DART rail.';
  if (k === 'ca/toronto' || k === 'ca/york-region') return 'Ontario One Fare & PRESTO: tapping PRESTO or contactless bank card gives a 2-hour transfer window across TTC, YRT, and connecting GO Rail legs.';
  if (system.cc === 'uk') return 'UK bus ticketing: check participating single fare caps in England and free concession travel for Under 22 and 60+ passholders in Scotland.';
  return '';
}

export const MELBOURNE_TRAM_NIGHT_ROUTES = new Set(['route-19', 'route-67', 'route-75', 'route-86', 'route-96', 'route-109']);
export const MELBOURNE_TRAM_NO_FREE_ZONE = new Set(['route-78', 'route-82']);
export const MELBOURNE_TRAM_SILO_GUIDES = [
  'melbourne-free-tram-zone-timetable',
  'melbourne-night-trams-last-tram-times',
  'melbourne-tram-cbd-corridors-landmarks',
  'melbourne-myki-tram-fares-visitors',
];

export const MELBOURNE_TRAM_CORRIDORS = [
  {
    id: 'bourke-docklands',
    title: 'Bourke Street & Docklands Spine',
    short: 'Bourke St Corridor',
    summary: 'Cross-city trunk routes running along Bourke Street Mall past Parliament, Southern Cross Station, and Docklands.',
    routes: [
      { slug: 'route-86', label: 'Route 86', desc: 'Bundoora RMIT - Waterfront City Docklands (Night Network)' },
      { slug: 'route-96', label: 'Route 96', desc: 'East Brunswick - St Kilda Beach (Night Network)' },
    ],
  },
  {
    id: 'collins-docklands',
    title: 'Collins Street & Docklands Spine',
    short: 'Collins St Corridor',
    summary: 'Frequent commercial-core trams linking Victoria Harbour Docklands and Southern Cross with inner-east and bayside suburbs.',
    routes: [
      { slug: 'route-109', label: 'Route 109', desc: 'Box Hill - Port Melbourne (Night Network)' },
      { slug: 'route-11', label: 'Route 11', desc: 'West Preston - Victoria Harbour Docklands' },
      { slug: 'route-12', label: 'Route 12', desc: 'Victoria Gardens - St Kilda (Fitzroy St)' },
      { slug: 'route-48', label: 'Route 48', desc: 'North Balwyn - Victoria Harbour Docklands' },
    ],
  },
  {
    id: 'swanston-st-kilda',
    title: 'Swanston Street & St Kilda Road Spine',
    short: 'Swanston St Corridor',
    summary: 'Melbourne\'s highest-capacity north-south axis past Melbourne University, Melbourne Central, Bourke St Mall, and Flinders St Station.',
    routes: [
      { slug: 'route-1', label: 'Route 1', desc: 'East Coburg - South Melbourne Beach' },
      { slug: 'route-3', label: 'Route 3', desc: 'Melbourne University - East Malvern' },
      { slug: 'route-5', label: 'Route 5', desc: 'Melbourne University - Malvern' },
      { slug: 'route-6', label: 'Route 6', desc: 'Moreland - Glen Iris' },
      { slug: 'route-16', label: 'Route 16', desc: 'Melbourne University - Kew' },
      { slug: 'route-64', label: 'Route 64', desc: 'Melbourne University - East Brighton' },
      { slug: 'route-67', label: 'Route 67', desc: 'Melbourne University - Carnegie (Night Network)' },
      { slug: 'route-72', label: 'Route 72', desc: 'Melbourne University - Camberwell' },
    ],
  },
  {
    id: 'elizabeth-northwest',
    title: 'Elizabeth Street & North-West Spine',
    short: 'Elizabeth St Corridor',
    summary: 'Direct northern and north-western tram corridors terminating at Flinders Street Station via Queen Victoria Market.',
    routes: [
      { slug: 'route-19', label: 'Route 19', desc: 'North Coburg - Flinders Street Station (Night Network)' },
      { slug: 'route-57', label: 'Route 57', desc: 'West Maribyrnong - Flinders Street Station' },
      { slug: 'route-59', label: 'Route 59', desc: 'Airport West - Flinders Street Station' },
    ],
  },
  {
    id: 'flinders-cross-suburban',
    title: 'City Circle, Flinders & Cross-Suburban',
    short: 'Flinders & Cross-Suburban',
    summary: 'Heritage Free City Circle loop, Flinders/La Trobe east-west trams, plus non-CBD suburban links in Chapel St and Footscray.',
    routes: [
      { slug: 'route-35', label: 'Route 35', desc: 'City Circle (Free Tourist Tram until 4:51 pm)' },
      { slug: 'route-30', label: 'Route 30', desc: 'St Vincents Plaza - Central Pier Docklands' },
      { slug: 'route-58', label: 'Route 58', desc: 'West Coburg - Toorak' },
      { slug: 'route-70', label: 'Route 70', desc: 'Waterfront City Docklands - Wattle Park' },
      { slug: 'route-75', label: 'Route 75', desc: 'Vermont South - Central Pier Docklands (Night Network)' },
      { slug: 'route-78', label: 'Route 78', desc: 'North Richmond - Balaclava (Chapel St cross-suburban)' },
      { slug: 'route-82', label: 'Route 82', desc: 'Moonee Ponds - Footscray (Inner-west cross-suburban)' },
    ],
  },
];

export function melbourneTramInfo(slug) {
  const corridor = MELBOURNE_TRAM_CORRIDORS.find((c) => c.routes.some((r) => r.slug === slug));
  if (!corridor) return null;
  const isNightTram = MELBOURNE_TRAM_NIGHT_ROUTES.has(slug);
  const isCityCircle = slug === 'route-35';
  const outsideFreeZone = MELBOURNE_TRAM_NO_FREE_ZONE.has(slug);
  const siblings = corridor.routes.filter((r) => r.slug !== slug);
  const nightPeers = MELBOURNE_TRAM_CORRIDORS
    .flatMap((c) => c.routes)
    .filter((r) => MELBOURNE_TRAM_NIGHT_ROUTES.has(r.slug) && r.slug !== slug && !siblings.some((s) => s.slug === r.slug));
  const freeZoneNote = isCityCircle
    ? 'CBD Free Tram Zone: Route 35 runs wholly inside the Free Tram Zone with no Myki required, operating daily between 9:39 am and 4:51 pm.'
    : outsideFreeZone
      ? 'Outside CBD Free Tram Zone: this cross-suburban corridor never enters the Melbourne CBD, so touch on a valid Myki before every trip.'
      : 'CBD Free Tram Zone access: trips starting and ending inside the central Hoddle Grid and Docklands require no Myki touch-on; touch on once before crossing past the CBD boundary.';
  const nightNote = isNightTram
    ? 'Weekend Night Network corridor: Friday and Saturday services run through the early hours past 2:30 am to 3:28 am before transitioning into weekend morning trips.'
    : '';
  return { corridor, siblings, nightPeers, isNightTram, isCityCircle, outsideFreeZone, freeZoneNote, nightNote };
}

export function guidesForContext(allGuides, cc, systemKey = '') {
  if (systemKey === 'au/melbourne-trams') {
    return MELBOURNE_TRAM_SILO_GUIDES.map((slug) => allGuides.find((g) => g.slug === slug)).filter(Boolean);
  }
  const matching = allGuides.filter((g) => g.cc === cc || !g.cc);
  if (cc !== 'au') return matching;
  const preferred = (systemKey === 'au/brisbane' || systemKey === 'au/adelaide')
    ? 'brisbane-adelaide-translink-metro-guide'
    : systemKey.includes('melbourne') || systemKey.includes('vline') || systemKey.includes('skybus') || systemKey.includes('victoria')
      ? 'melbourne-ptv-trains-buses-skybus'
      : 'australia-myki-50c-fares';
  return [...matching].sort((a, b) => (a.slug === preferred ? -1 : b.slug === preferred ? 1 : 0));
}
