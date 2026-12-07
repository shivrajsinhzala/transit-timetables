/**
 * Original editorial guides published on /guides and /guides/<slug>.
 * Keep text free of en-dashes and em-dashes (verify-build.mjs forbids U+2013 and U+2014).
 */

export const GUIDES = [
  {
    slug: 'uk-bus-fares-passes',
    category: 'Fare & Pass Guides',
    cc: 'uk',
    readTime: '6 min read',
    updated: '2 December 2026',
    title: 'UK Bus Fare Caps, Contactless & Concession Guide | Stopwatch',
    description: 'How UK single bus fare caps, TfL Hopper fares, contactless daily capping, and Scotland or Wales free bus passes work across regional operators.',
    h1: 'UK Bus Fare Caps, Contactless & Concession Passes',
    lede: 'Across England, Scotland, and Wales, local bus ticketing depends on the nation, the transport authority, and whether your operator participates in national fare caps or multi-operator tap-on tap-off zones.',
    highlights: [
      { label: 'England Single Cap', value: 'GBP 3 cap', note: 'Applies to most local routes outside London unless local mayor sets GBP 2.' },
      { label: 'London Hopper', value: '60 minutes', note: 'Unlimited TfL bus and tram changes within one hour on Oyster or contactless.' },
      { label: 'Scotland NEC Pass', value: 'Under 22 & 60+', note: 'Free nationwide registered bus travel with valid Young Scot or Over-60 card.' },
      { label: 'Wales MyTravelPass', value: 'Under 22 savings', note: 'Discounted singles and regional day tickets across participating Welsh services.' },
    ],
    sections: [
      {
        heading: 'How single bus fare caps work in England',
        paragraphs: [
          'In England outside Greater London, the government single bus fare cap sets a maximum price on eligible local single journeys operated by participating companies such as Stagecoach, First Bus, Arriva, Go-Ahead, and regional municipal fleets. Even on long inter-urban corridors like rural Yorkshire or Cornwall routes that used to cost GBP 6 to GBP 10 single, capped trips stay predictable.',
          'Some combined mayoral authorities, including Greater Manchester (Bee Network), West Yorkshire, and Merseyside, maintain lower local single caps or regional multi-operator day caps. Express airport coaches, dedicated sightseeing tours, and rail-replacement specials are typically excluded from national fare caps, so always check the operator fare table before boarding special services.',
        ],
      },
      {
        heading: 'Tap-on, tap-off contactless vs paper tickets',
        paragraphs: [
          'Most major British bus fleets accept Visa, Mastercard, Apple Pay, and Google Pay directly on the ticket machine. When you tap a bank card only when boarding on flat-fare networks, your daily maximum is capped automatically. On distance-tiered regional corridors outside cities, drivers or validators may require tapping off as you exit so you are not charged through to the final terminus.',
          'Always use the same physical card or same digital wallet device for every tap in a day. Switching between a plastic debit card and the phone copy of the exact same card creates two separate virtual card tokens, which prevents automatic daily fare capping from triggering.',
        ],
      },
      {
        heading: 'Concession passes, students & older riders',
        paragraphs: [
          'English National Concessionary Travel Scheme (ENCTS) older-person and disabled passes generally allow free off-peak local bus travel from 09:30 to 23:00 on weekdays and all day on weekends and bank holidays. Some local councils extend validity earlier than 09:30 for registered residents, though neighboring county buses still enforce the standard 09:30 cutoff.',
          'In Scotland, anyone aged 5 to 21 with a National Entitlement Card (Young Scot) or aged 60+ rides nearly every local Scottish bus free at any time of day, excluding selected premium overnight coaches. Welsh riders aged 60+ and qualifying disabled residents travel free across Wales with a TfW concessionary card.',
        ],
      },
    ],
    faq: [
      ['Can I use contactless bank cards on rural UK buses?', 'Almost all First, Stagecoach, Arriva, Go-Ahead, and municipal operators take contactless cards, though small independent parish community minibuses may still prefer exact cash.'],
      ['Does the England fare cap cover return tickets?', 'The national cap limits single one-way tickets. If you are making three or more trips in one town, an operator day ticket or regional multi-operator day cap is often cheaper than three single caps.'],
      ['Why did Stopwatch link me to scheduled times without live prices?', 'Stopwatch compiles open GTFS schedule data rather than commercial fare engines. Check the operator link in the timetable footer for exact zone pricing and period passes.'],
    ],
    quickLinks: [
      { label: 'All UK Bus & Rail Networks', href: '/uk' },
      { label: 'Stagecoach West Route 55 (Swindon - Chippenham)', href: '/uk/stagecoach-west/route-55' },
      { label: 'East Yorkshire Route 500 (Hull)', href: '/uk/east-yorkshire/route-500' },
      { label: 'Go North East Route 14', href: '/uk/go-north-east/route-14' },
      { label: 'Brighton & Hove Route 27', href: '/uk/brighton-hove-bus/route-27' },
      { label: 'Intalink Hertfordshire Buses', href: '/uk/intalink' },
    ],
  },
  {
    slug: 'canada-transit-fares-transfers',
    category: 'Fare & Pass Guides',
    cc: 'ca',
    readTime: '6 min read',
    updated: '2 December 2026',
    title: 'Canada Transit Fares: TTC PRESTO & BC Transit | Stopwatch',
    description: 'Understand Ontario One Fare free transfers across TTC and GO, PRESTO 2-hour windows, and BC Transit Umo passes in Victoria and Kelowna.',
    h1: 'Toronto TTC, PRESTO Two-Hour Transfers & BC Transit Fares',
    lede: 'Canadian municipal transit uses regional fare cards rather than single national rules. Knowing transfer windows and cross-agency programs can save commuters hundreds of dollars each year.',
    highlights: [
      { label: 'PRESTO Transfer', value: '2 hours', note: 'Unlimited hop-on hop-off local rides within 120 minutes across TTC, YRT, and MiWay.' },
      { label: 'Ontario One Fare', value: 'No double fare', note: 'Local TTC leg is included when transferring directly to or from GO Transit or suburban agencies.' },
      { label: 'BC Transit Cities', value: 'Umo app & card', note: 'Covers Victoria, Kelowna, Nanaimo, Kamloops, Fraser Valley, and smaller BC hubs.' },
      { label: 'Airport Trade-off', value: 'TTC 900 vs UP', note: 'TTC 900 express bus charges standard fare; UP Express runs faster at higher rail fare.' },
    ],
    sections: [
      {
        heading: 'How the two-hour PRESTO window actually works',
        paragraphs: [
          'Across Toronto TTC, York Region Transit (YRT), and neighbouring Greater Toronto systems, tapping a PRESTO card or contactless credit/debit card opens a two-hour unlimited transfer window from your first tap. You can ride in any direction, run an errand, and tap onto another streetcar or bus inside those 120 minutes without paying a second local fare.',
          'Keep your final boarding inside the 2-hour mark rather than worrying about when your ride ends: as long as the vehicle validator accepts your tap at minute 119, that leg remains covered. Always tap again when boarding every connecting vehicle so fare inspectors can see a valid validated trip.',
        ],
      },
      {
        heading: 'Ontario One Fare cross-boundary transfers',
        paragraphs: [
          'Historically, crossing municipal borders from York Region (YRT) or Peel (MiWay) into TTC meant paying two separate fares. Under Ontario One Fare, riders using PRESTO, debit, or credit automatically receive a free local transfer across participating GTHA agencies including TTC, GO Transit, YRT, Brampton Transit, MiWay, and Durham Region Transit.',
          'When connecting from GO Rail onto TTC, tap your exact same PRESTO or bank card when leaving the GO station and again at the TTC turnstile or bus reader so the system pairs both legs within its transfer timeout.',
        ],
      },
      {
        heading: 'BC Transit zones, Umo & Vancouver Island vs Kelowna',
        paragraphs: [
          'In British Columbia outside Metro Vancouver, BC Transit operates networks in Greater Victoria, Kelowna, Nanaimo, Kamloops, Whistler, and northern towns using the Umo mobile app, reloadable Umo cards, and single cash fares without coin change. Many BC Transit cities no longer issue paper transfers for single cash fares; instead, buying a DayPASS (equal to two single fares) gives unlimited all-day travel.',
          'For inter-regional travel between Victoria and Duncan/Cowichan Valley or Fraser Valley FVX Route 66 express buses toward Burnaby, confirm whether an inter-regional supplement applies before boarding.',
        ],
      },
    ],
    faq: [
      ['Can tourists tap a normal Visa or Mastercard on TTC and YRT?', 'Yes. Contactless credit and debit cards work at TTC subway gates, buses, and streetcars with the same adult fare and two-hour transfer window as PRESTO.'],
      ['Does BC Transit give free transfers with cash?', 'Most BC Transit systems stopped handing out paper transfers on cash fares. Use Umo or buy a DayPASS on board if you need two or more trips.'],
      ['Are Stopwatch times accurate for snow storms in Canada?', 'Timetables reflect official published schedules. During winter weather alerts in Ontario or BC interior highways, verify service detours on the agency website.'],
    ],
  },
  {
    slug: 'ireland-leap-card-fares',
    category: 'Fare & Pass Guides',
    cc: 'ie',
    readTime: '5 min read',
    updated: '2 December 2026',
    title: 'Ireland TFI 90-Minute Leap Card & Bus Guide | Stopwatch',
    description: 'How Ireland TFI 90-minute fares work across Dublin Bus, Go-Ahead Ireland, Luas, and DART, plus Expressway vs rural Bus Eireann ticketing.',
    h1: 'Ireland TFI 90-Minute Leap Card & Intercity Bus Guide',
    lede: 'Ireland unified city and suburban fares under Transport for Ireland (TFI). Using a Leap Card rather than coins cuts single fares dramatically and unlocks multimodal 90-minute connections.',
    highlights: [
      { label: 'Dublin TFI 90 Fare', value: '90 min multimodal', note: 'Mix Dublin Bus, Go-Ahead Ireland, Luas tram, and short DART/rail legs on one cap.' },
      { label: 'Young Adult & Student', value: '50% off adult', note: 'Ages 19 to 25 and full-time third-level students pay half standard TFI Leap rates.' },
      { label: 'Cash vs Leap', value: 'Coins exact only', note: 'Dublin Bus cash boxes do not give change and cost roughly 30% more than Leap.' },
      { label: 'Expressway vs PSO', value: 'Two coach tiers', note: 'Commercial Expressway routes require separate seat or Leap fares from PSO buses.' },
    ],
    sections: [
      {
        heading: 'Using the TFI 90-minute fare in Dublin',
        paragraphs: [
          'In the Dublin City Zone, any adult, Young Adult, or child Leap Card automatically charges the TFI 90-Minute Fare on your first tap. Every transfer onto another Dublin Bus, Go-Ahead Ireland route, Luas tram, or commuter rail line within 90 minutes of that first tap costs zero extra.',
          'Wait behavior matters on Luas and rail: you must tag on BEFORE boarding at platform validators and tag off when alighting, whereas on Dublin Bus and Go-Ahead Ireland city services you only tap the driver or right-hand pole validator when boarding (never tap off a Dublin city bus).',
        ],
      },
      {
        heading: 'Bus Eireann PSO routes vs Commercial Expressway',
        paragraphs: [
          'Outside Dublin, Bus Eireann runs both Public Service Obligation (PSO) subsidized commuter lines and commercial intercity Expressway coaches (such as X8 Cork-Dublin or 30 Donegal-Dublin). Leap Card discounts apply smoothly across PSO city and regional routes in Cork, Galway, Limerick, and Waterford.',
          'On busy commercial Expressway airport and intercity departures, booking a guaranteed seat online avoids being left behind at intermediate stops when coaches fill at the origin.',
        ],
      },
    ],
    faq: [
      ['Do Dublin Bus drivers give change for cash tickets?', 'No. If paying cash on Dublin Bus or Go-Ahead Ireland, you must drop the exact coins into the farebox; drivers handle no cash change.'],
      ['Does TFI 90 cover Dublin Airport on Bus 16 and 41?', 'Yes, public routes 16, 41, and N6/orbital routes serving Dublin Airport are regular TFI PSO routes eligible for the 90-minute Leap fare.'],
      ['Where can I top up a TFI Leap Card?', 'Via the TFI Leap Top-Up mobile app using NFC directly on your phone, at Luas ticket machines, or at Payzone newsagents across Ireland.'],
    ],
  },
  {
    slug: 'australia-myki-50c-fares',
    category: 'Fare & Pass Guides',
    cc: 'au',
    readTime: '6 min read',
    updated: '6 December 2026',
    title: 'Australia Transit Fares: Myki & Brisbane 50c | Stopwatch',
    description: 'Practical guide to Melbourne Myki caps and Free Tram Zone, Queensland 50-cent flat fares in Brisbane, and Adelaide MetroCARD transfers.',
    h1: 'Melbourne Myki Caps, Brisbane 50-Cent Fares & Adelaide MetroCARD',
    lede: 'Australian public transport pricing varies dramatically by state: Queensland offers nationwide 50-cent flat fares across South East Queensland, while Victoria caps daily Myki and regional V/Line fares.',
    highlights: [
      { label: 'SE Queensland / Brisbane', value: '50 cents flat', note: 'Covers Translink buses, trains, trams, and CityCat ferries regardless of distance.' },
      { label: 'Melbourne Free Trams', value: 'CBD + Docklands', note: 'Ride trams inside the central grid without touching on a Myki card.' },
      { label: 'Victoria Daily Cap', value: 'Metro + V/Line', note: 'Weekday full-fare daily cap matches regional V/Line daily limits.' },
      { label: 'Adelaide Transfer', value: '2-hour window', note: 'Contactless Visa/Mastercard and MetroCARD include 2-hour unlimited transfers.' },
    ],
    sections: [
      {
        heading: 'Melbourne Myki, the Free Tram Zone, and V/Line regional caps',
        paragraphs: [
          'In Victoria, every Metro train, bus, and suburban tram beyond the CBD requires a Myki card (or mobile Myki in Google Wallet on Android; iPhone Apple Pay Myki support differs from direct contactless Visa/Mastercard gates). Inside Melbourne CBD and Docklands, trams operate inside the Free Tram Zone: do not touch on if your entire tram trip stays within those signed boundaries.',
          'Once your journey crosses outside Zone 1 or out to regional cities such as Ballarat, Bendigo, Geelong, or Traralgon on V/Line trains and coaches, Victoria applies a single statewide daily fare cap on weekdays, with an even lower weekend/public holiday daily cap.',
        ],
      },
      {
        heading: 'Brisbane and South East Queensland 50-cent fares',
        paragraphs: [
          'Across Brisbane, Gold Coast, Sunshine Coast, Ipswich, and Toowoomba, Queensland Translink charges a flat 50-cent fare per journey across buses, trains, G:link light rail, and ferries, using either a go card or contactless Visa/Mastercard/device tap. (Note that private airport operator Airtrain charges a separate premium surcharge rather than 50 cents unless specifically discounted.)',
          'Because contactless cards accept the 50-cent rate directly at validators and faregates, visitors no longer need to buy a plastic go card unless seeking child or concession discounts.',
        ],
      },
      {
        heading: 'Adelaide MetroCARD & contactless',
        paragraphs: [
          'Adelaide buses, trams, and trains support both MetroCARD smartcards and direct contactless Visa/Mastercard tap-on. Every validated trip unlocks a 2-hour transfer window across buses, O-Bahn guided busways, and trains. Trams between South Terrace, Adelaide Railway Station, and Entertainment Centre also operate free inside the city tram zone.',
        ],
      },
    ],
    faq: [
      ['Can I tap an iPhone credit card directly on Melbourne trams?', 'Not directly as a bank card yet like Brisbane or Adelaide; iPhone riders in Melbourne use a physical Myki card, while Android phones can load Digital Myki via Google Wallet.'],
      ['Do I still need to tap off on Brisbane 50-cent trips?', 'Yes. Always touch off at the end of a train or bus ride with the exact same card or device so you avoid a fixed higher missing-tapoff adjustment fee.'],
      ['Are night buses included in V/Line or Metro weekend caps?', 'Yes, Night Network Friday/Saturday overnight buses and trains in Melbourne fall under the daily Myki fare cap.'],
    ],
    quickLinks: [
      { label: 'All 10 Australia Transit Networks', href: '/au' },
      { label: 'Melbourne Free Tram Zone Guide', href: '/guides/melbourne-free-tram-zone-timetable' },
      { label: 'Melbourne Trains, Buses & SkyBus Guide', href: '/guides/melbourne-ptv-trains-buses-skybus' },
      { label: 'Brisbane 50c & Adelaide Metro Guide', href: '/guides/brisbane-adelaide-translink-metro-guide' },
      { label: 'Melbourne Trams (24 Routes)', href: '/au/melbourne-trams' },
      { label: 'Brisbane Translink (529 Routes)', href: '/au/brisbane' },
      { label: 'Adelaide Metro (526 Routes)', href: '/au/adelaide' },
    ],
  },
  {
    slug: 'melbourne-free-tram-zone-timetable',
    cluster: 'melbourne-trams',
    category: 'Melbourne Trams',
    cc: 'au',
    readTime: '6 min read',
    updated: '6 December 2026',
    title: 'Melbourne Free Tram Zone and Yarra Trams | Stopwatch',
    description: 'Melbourne tram timetable guide: Free Tram Zone boundaries, Night Network Friday/Saturday trams, Zone 1 Myki cap, and routes 86, 96, 11, 109 & 35.',
    h1: 'Melbourne Free Tram Zone, Night Trams & Route Timetables',
    lede: 'Melbourne runs the largest operational tram network in the world with 24 Yarra Trams routes serving 1,607 stops. Knowing the CBD Free Tram Zone edges, 6 Friday-Saturday Night Network corridors, and Zone 1 tram fare caps saves money and late-night transfers.',
    highlights: [
      { label: 'CBD Free Zone', value: 'Zero Myki tap', note: 'Ride any tram free between Queen Victoria Market, Docklands, Spring St & Flinders St.' },
      { label: 'Operating Hours', value: '4:30am to 1am', note: 'Mon-Thu up to ~1:23 am; Fri-Sat past 2:33-3:28 am on 6 core lines; Route 35 finishes 4:51 pm.' },
      { label: 'All-Suburb Fare', value: 'Zone 1 Only', note: 'Suburban tram trips pay the lower Zone 1 rate even out in Box Hill or Bundoora.' },
      { label: 'City Circle 35', value: 'Heritage Free Loop', note: 'Route 35 circles the CBD edge free daily between 9:39 am and 4:51 pm.' },
    ],
    sections: [
      {
        heading: 'Where the Melbourne Free Tram Zone starts and stops',
        paragraphs: [
          'The Free Tram Zone covers the Melbourne CBD Hoddle Grid and Docklands, bounded roughly by Spring Street in the east, Flinders Street in the south, Waterfront City / Victoria Harbour in Docklands, and Queen Victoria Market / Victoria Street in the north (including Nicholson St/Victoria Pde edges). If your entire tram ride starts and finishes inside those signed Free Tram Zone stops, do NOT touch on your Myki card.',
          'Once you travel one stop beyond the boundary (for example crossing into Carlton past Melbourne University, Southbank along St Kilda Road past Arts Centre, Fitzroy, or Richmond), touch on before leaving the central grid. Note that cross-suburban Routes 78 (North Richmond - Balaclava) and 82 (Moonee Ponds - Footscray) never enter the CBD Free Tram Zone at all.',
        ],
      },
      {
        heading: 'Peak frequency, operating spans & Friday-Saturday Night Network',
        paragraphs: [
          'Trunk Yarra Trams corridors such as Route 86 (Bundoora RMIT - Docklands), Route 96 (East Brunswick - St Kilda Beach), Route 109 (Box Hill - Port Melbourne), Route 11 (West Preston - Docklands), Route 19 (North Coburg - Flinders St), and Route 75 (Vermont South - Docklands) start between 4:11 am and 5:30 am and run past midnight until roughly 12:01 am to 1:23 am Monday through Thursday.',
          'On Friday and Saturday nights, Melbourne operates 6 all-night Night Network tram corridors: Routes 19, 67, 75, 86, 96, and 109 run past 2:30 am to 3:28 am into weekend mornings. Read the full post-midnight breakdown in our Melbourne Night Trams guide.',
        ],
      },
      {
        heading: 'Flinders Street, Southern Cross & Chapel St cross-city connections',
        paragraphs: [
          'Central tram spines converge on Flinders Street Station (Routes 1, 3, 5, 6, 16, 19, 35, 57, 58, 59, 64, 67, 70, 72, 75) and Bourke/Collins Docklands links past Southern Cross Station (Routes 11, 12, 30, 48, 86, 96, 109). Compare every street corridor and key stop cluster in our Melbourne CBD Tram Corridors guide.',
        ],
      },
    ],
    faq: [
      ['What time do Melbourne trams stop running?', 'Monday to Thursday trunk routes usually run until 12:01 am to 1:23 am, Sundays often wrap between 11:32 pm and 1:16 am, Route 35 City Circle ends at 4:51 pm daily, and Night Network Routes 19, 67, 75, 86, 96, and 109 operate through Friday and Saturday late nights past 2:30 am to 3:28 am.'],
      ['Do I tap off when leaving a Melbourne tram?', 'No. On Yarra Trams you only touch on when boarding outside the Free Tram Zone; all tram travel is capped at the cheaper Zone 1 fare, so tapping off is unnecessary unless transferring to a Zone 2 bus or train loop later.'],
      ['Is Melbourne Zoo or St Kilda Beach inside the Free Tram Zone?', 'No. Both Melbourne Zoo (Route 58) and St Kilda Beach (Routes 16 and 96) sit outside the CBD Free Tram Zone, so ensure your Myki is touched on before crossing the city boundary stops.'],
    ],
    quickLinks: [
      { label: 'Melbourne Trams Hub (All 24 Routes)', href: '/au/melbourne-trams' },
      { label: 'Melbourne Night Trams & Last Times', href: '/guides/melbourne-night-trams-last-tram-times' },
      { label: 'CBD Tram Corridors & Stops Guide', href: '/guides/melbourne-tram-cbd-corridors-landmarks' },
      { label: 'Melbourne Tram Myki & Zone 1 Rules', href: '/guides/melbourne-myki-tram-fares-visitors' },
      { label: 'Route 86 Tram (Bundoora - Docklands)', href: '/au/melbourne-trams/route-86' },
      { label: 'Route 96 Tram (East Brunswick - St Kilda)', href: '/au/melbourne-trams/route-96' },
      { label: 'Route 109 Tram (Box Hill - Port Melbourne)', href: '/au/melbourne-trams/route-109' },
      { label: 'Route 19 Tram (Coburg - Flinders St)', href: '/au/melbourne-trams/route-19' },
      { label: 'Route 35 Free City Circle', href: '/au/melbourne-trams/route-35' },
      { label: 'Route 78 Tram (Chapel St / Balaclava)', href: '/au/melbourne-trams/route-78' },
    ],
  },
  {
    slug: 'melbourne-ptv-trains-buses-skybus',
    category: 'Travel Planning',
    cc: 'au',
    readTime: '6 min read',
    updated: '6 December 2026',
    title: 'Melbourne Trains, Buses, SkyBus & V/Line | Stopwatch',
    description: 'Plan PTV Melbourne train lines, SmartBus 900-903, suburban buses (513, 841, 498, 400), Tullamarine SkyBus vs Route 901, and V/Line regional rail.',
    h1: 'Melbourne Trains, Buses, SkyBus & V/Line Interchanges',
    lede: 'Getting across Greater Melbourne and regional Victoria combines four open-data timetables: 16 Metro train lines, 453 bus routes (including orbital SmartBus corridors), SkyBus airport coaches, and V/Line regional rail and coaches.',
    highlights: [
      { label: 'Metro Rail', value: '16 suburban lines', note: 'Meet at Flinders St, Southern Cross & City Loop; hourly Night Network Fri-Sat.' },
      { label: 'SmartBus Orbitals', value: 'Routes 900 to 903', note: 'High-frequency cross-suburban buses linking train stations, Monash & shopping hubs.' },
      { label: 'Tullamarine Link', value: 'SkyBus vs Bus 901', note: 'SkyBus runs direct to Southern Cross; SmartBus 901 runs Terminal 4 at Myki fare.' },
      { label: 'V/Line Regional', value: 'Statewide daily cap', note: 'Geelong, Ballarat, Bendigo, Seymour & Traralgon rail capped at Metro daily price.' },
    ],
    sections: [
      {
        heading: 'Navigating Melbourne SmartBus & high-demand suburban bus routes',
        paragraphs: [
          'While radial Metro trains funnel commuters into the CBD City Loop, cross-suburban travel depends on orbital SmartBus lines 900 (Stud Park - Caulfield via Monash University & Chadstone), 901 (Frankston - Melbourne Airport), 902 (Chelsea - Airport West), and 903 (Altona - Mordialloc), alongside key station feeders like Route 513 (Glenroy - Eltham), Route 841 (Narre Warren North - Cranbourne), Route 498 (Laverton - Hoppers Crossing via Point Cook), Route 400 (Sunshine - Laverton), and coastal Route 788 along the Mornington Peninsula.',
          'Always check whether an outer-suburban bus runs hourly on Sundays or stops earlier around 9:00 pm compared to trunk train corridors: Stopwatch lets you check first, last, and midday frequencies across weekdays, Saturdays, and Sundays in seconds.',
        ],
      },
      {
        heading: 'SkyBus Express vs PTV Bus 901 to Melbourne Airport',
        paragraphs: [
          'For direct express airport travel with luggage racks and frequent departures straight out of Southern Cross Coach Terminal, SkyBus Melbourne City Express reaches Terminals 1, 3, and 4 directly along the CityLink tollway. Myki cards are not accepted on SkyBus and require an online or kiosk SkyBus ticket.',
          'Budget travellers carrying standard bags can ride SmartBus Route 901 to Terminal 4 Transport Hub and transfer at Broadmeadows Station onto the Craigieburn Metro train line using regular Myki Zone 1+2 fares.',
        ],
      },
      {
        heading: 'V/Line regional trains, coaches & statewide fare caps',
        paragraphs: [
          'V/Line commuter lines out of Southern Cross serve Geelong, Ballarat, Bendigo, Seymour, and Traralgon inside the statewide Myki daily cap, turning weekend regional day trips into low fixed costs. Long-distance V/Line trains (Warrnambool, Bairnsdale, Albury, Swan Hill, Echuca) and V/Line coaches connecting off-rail towns use paper/e-tickets with seat reservations.',
        ],
      },
    ],
    faq: [
      ['Can I use Myki on SkyBus to Melbourne Airport?', 'No. SkyBus requires a dedicated SkyBus ticket. Only PTV SmartBus Route 901 and local airport bus feeders (Routes 478, 479, 482) accept Myki at Terminal 4.'],
      ['Which Melbourne bus goes straight through Monash University and Chadstone?', 'SmartBus Route 900 connects Rowville, Monash University Clayton, Oakleigh Station, Chadstone Shopping Centre, and Caulfield Station.'],
      ['Do Melbourne Metro trains run past midnight?', 'Regular trains finish between midnight and 1:00 am Mon-Thu and Sunday, while Night Network trains run hourly overnight Friday and Saturday mornings.'],
    ],
    quickLinks: [
      { label: 'Melbourne Trains (16 Lines)', href: '/au/melbourne-trains' },
      { label: 'Melbourne Buses (453 Routes)', href: '/au/melbourne-buses' },
      { label: 'Bus 513 (Glenroy - Eltham)', href: '/au/melbourne-buses/route-513' },
      { label: 'Bus 841 (Narre Warren - Cranbourne)', href: '/au/melbourne-buses/route-841' },
      { label: 'Bus 498 (Laverton - Point Cook)', href: '/au/melbourne-buses/route-498' },
      { label: 'Bus 400 (Sunshine - Laverton)', href: '/au/melbourne-buses/route-400' },
      { label: 'SmartBus 900 (Monash / Chadstone)', href: '/au/melbourne-buses/route-900' },
      { label: 'SmartBus 901 (Melbourne Airport)', href: '/au/melbourne-buses/route-901' },
      { label: 'SkyBus Airport Timetables', href: '/au/skybus' },
      { label: 'V/Line Regional Trains', href: '/au/vline-trains' },
      { label: 'V/Line Coaches', href: '/au/vline-coaches' },
    ],
  },
  {
    slug: 'brisbane-adelaide-translink-metro-guide',
    category: 'Travel Planning',
    cc: 'au',
    readTime: '5 min read',
    updated: '6 December 2026',
    title: 'Brisbane 50c Bus & Adelaide Metro Guide | Stopwatch',
    description: 'Timetables and ticketing for Brisbane Translink 50-cent buses & ferries (186, 272, 325, 747) and Adelaide Metro O-Bahn buses (400, 404R, 745, 110).',
    h1: 'Brisbane Translink 50c Network & Adelaide Metro O-Bahn Guide',
    lede: 'Outside Victoria, Stopwatch carries full bus and rapid-transit schedules for Brisbane Translink (South East Queensland) and Adelaide Metro. Both networks support Visa and Mastercard contactless tapping alongside low flat commuter fares.',
    highlights: [
      { label: 'Brisbane SEQ Fare', value: '50 cents flat', note: 'One 50c fare covers long buses from Logan, Redland Bay, Gold Coast or Ipswich.' },
      { label: 'Adelaide Transfer', value: '2-hour unlimited', note: 'MetroCARD or bank card tap gives unlimited O-Bahn, tram, bus & train changes.' },
      { label: 'Gold Coast & Coast', value: 'Included in SEQ', note: 'Gold Coast buses like Route 747 and Sunshine Coast routes use the same Translink feed.' },
      { label: 'Canberra Light Rail', value: 'R1 Civic Link', note: 'Gungahlin to Alinga Street R1 departs every 5 to 15 minutes daily via MyWay+.' },
    ],
    sections: [
      {
        heading: 'Brisbane Translink: City Rockets, suburban buses & 50-cent rules',
        paragraphs: [
          'South East Queensland Translink timetables span 529 bus, rail, tram, and CityCat ferry corridors connecting downtown Brisbane (Cultural Centre, Roma Street, King George Square, Creek St) out to Wishart (Route 186 Rocket), Boondall (Route 325 Express), Redland Bay (Route 272), Kenmore (Route 426), Ipswich/Springfield (Route 531), and Southport/Robina (Route 747).',
          'Under Queensland 50-cent flat fares, riders paying with go card or contactless Visa, Mastercard, Apple Pay, or Google Pay pay a flat 50 cents regardless of zone distance, provided you tap both ON and OFF on every boarding (private Airtrain airport services carry a separate gate fee).',
        ],
      },
      {
        heading: 'Adelaide Metro: Northern interchanges, O-Bahn & southern loops',
        paragraphs: [
          'Adelaide Metro serves 526 bus, train, and tram lines across greater Adelaide. Major northern corridors radiate from Elizabeth Interchange and Salisbury (Routes 400, 404R, 405), Mawson Interchange (Route 565), West Lakes (Route 110), southern loops at Seaford (Route 745) and Marion (Route 991), and high-speed O-Bahn busway corridors linking Tea Tree Plaza to Currie/Grenfell Street in the CBD.',
          'Validate your MetroCARD or contactless credit/debit card upon boarding for a 2-hour unlimited transfer window, and ride trams free between South Terrace, Adelaide Railway Station, and Entertainment Centre.',
        ],
      },
    ],
    faq: [
      ['Can I pay on Brisbane buses without buying a go card?', 'Yes. Translink buses, trains, trams, and ferries accept contactless Visa, Mastercard, and mobile wallets directly on readers at the same 50-cent adult fare.'],
      ['Where does the Adelaide Metro Route 400 run?', 'Adelaide Metro Route 400 connects Elizabeth Interchange and Salisbury North via John Rice Avenue and Salisbury Interchange on weekdays.'],
      ['Does Canberra Light Rail accept bank cards?', 'Yes. Canberra MyWay+ validators accept contactless Visa/Mastercard and digital wallets alongside MyWay+ smartcards on Route R1.'],
    ],
    quickLinks: [
      { label: 'Brisbane Translink Network (529 Routes)', href: '/au/brisbane' },
      { label: 'Brisbane Route 186 (Wishart - City)', href: '/au/brisbane/route-186' },
      { label: 'Brisbane Route 272 (Redland Bay)', href: '/au/brisbane/route-272' },
      { label: 'Brisbane Route 325 (Boondall Express)', href: '/au/brisbane/route-325' },
      { label: 'Brisbane Route 747 (Gold Coast)', href: '/au/brisbane/route-747' },
      { label: 'Adelaide Metro Network (526 Routes)', href: '/au/adelaide' },
      { label: 'Adelaide Route 400 (Elizabeth - Salisbury)', href: '/au/adelaide/route-400' },
      { label: 'Adelaide Route 404R (Paralowie Loop)', href: '/au/adelaide/route-404r' },
      { label: 'Adelaide Route 745 (Seaford Circuit)', href: '/au/adelaide/route-745' },
      { label: 'Canberra Light Rail R1', href: '/au/canberra-light-rail' },
    ],
  },
  {
    slug: 'us-nz-transit-passes',
    category: 'Fare & Pass Guides',
    cc: 'us',
    readTime: '5 min read',
    updated: '6 December 2026',
    title: 'US and NZ Transit Passes: Copper, Clipper, Bee | Stopwatch',
    description: 'How Phoenix Valley Metro Copper Cards, San Francisco Bay Ferry Clipper fares, and New Zealand Bee Cards in Dunedin and Queenstown work.',
    h1: 'US Local Passes & New Zealand Bee Card Fares',
    lede: 'Smaller and regional transit authorities increasingly rely on account-based smartcards that automatically stop charging once riders hit a daily or weekly ceiling.',
    highlights: [
      { label: 'Phoenix Valley Metro', value: 'Copper Card capping', note: 'Pay per ride up to daily, weekly, and monthly caps automatically with Copper or app.' },
      { label: 'SF Bay Ferry', value: 'Clipper savings', note: 'Clipper Card discounts ferry crossings across San Francisco, Oakland, and Vallejo.' },
      { label: 'Otago & Queenstown', value: 'Bee Card flat zone', note: 'Dunedin and Queenstown Orbus routes slash adult fares sharply with a Bee Card.' },
      { label: 'SuperGold NZ', value: 'Off-peak free', note: 'Registered seniors ride free off-peak (09:00 to 15:00 and after 18:30, weekends).' },
    ],
    sections: [
      {
        heading: 'Phoenix Valley Metro smart fare capping',
        paragraphs: [
          'In Greater Phoenix, Valley Metro transitioned riders from paper all-day passes onto the reloadable Copper Card and the Valley Metro smartphone app. Rather than guessing upfront whether you will take enough buses and light rail trips to justify a 7-day or 31-day pass, load stored value and pay as you ride.',
          'Once your taps reach the daily cap, subsequent boardings that calendar day are free; the same automatic ceiling protects weekly and monthly riders.',
        ],
      },
      {
        heading: 'San Francisco Bay Ferry & rural US systems',
        paragraphs: [
          'For Bay Area ferry commuters between Oakland, Alameda, Vallejo, Harbor Bay, and San Francisco Ferry Building, tapping a Clipper card (or mobile Clipper inside Apple Wallet/Google Wallet) significantly undercuts single paper tickets and applies Clipper BayPass transfers onto Muni or AC Transit.',
          'Rural US corridors such as Piedmont Regional Transit in Virginia or Avon Transit in Colorado often operate fare-free local loops or simple cash/token fares; inspect route headers before travelling.',
        ],
      },
      {
        heading: 'New Zealand Bee Card in Dunedin and Queenstown',
        paragraphs: [
          'Across regional New Zealand including Otago Regional Council (Dunedin) and Queenstown Orbus, carrying a registered NZ Bee Card reduces cash fares substantially, even on Queenstown Airport Route 1 connections into Frankton and central Queenstown. Tag ON when entering the bus and remember to tag OFF when leaving at the rear or front door so flat or distance fares settle accurately.',
        ],
      },
    ],
    faq: [
      ['Does Stopwatch list cash-only rural shuttles alongside major systems?', 'Yes. Where an authority publishes open GTFS schedules, both free resort shuttles (like Avon or Whistler local routes) and major rail corridors appear on Stopwatch.'],
      ['Do I have to tag off on New Zealand Bee Card buses?', 'Yes. Tag on when boarding and tag off when alighting; failing to tag off triggers a default maximum penalty fare on the next trip.'],
    ],
  },
  {
    slug: 'airport-bus-rail-connections',
    category: 'Travel Planning',
    readTime: '6 min read',
    updated: '2 December 2026',
    title: 'Early & Late Airport Bus & Rail Links Guide | Stopwatch',
    description: 'Compare budget public buses vs express airport rail in Toronto, Dublin, Melbourne, Brisbane, and UK airports including night and luggage rules.',
    h1: 'Early-Morning & Late-Night Airport Bus & Rail Connections',
    lede: 'Most international airports sit outside city centres where dedicated express shuttles charge steep premiums, yet regular municipal express buses and trains cover the same terminals at standard commuter fares.',
    highlights: [
      { label: 'Toronto Pearson', value: 'TTC 900 vs UP Express', note: '900 runs to Kipling Line 2 on a regular TTC fare; UP Express reaches Union in 25 min.' },
      { label: 'Dublin Airport', value: 'Routes 16 / 41 vs Express', note: 'Public Route 41 runs 24 hours via Swords Road on standard TFI Leap 90-min fare.' },
      { label: 'Melbourne Airport', value: 'SmartBus 901 vs SkyBus', note: 'Route 901 links Terminal 4 to Broadmeadows train station; SkyBus runs direct to CBD.' },
      { label: 'Queenstown NZ', value: 'Orbus Route 1', note: 'Connects Queenstown Airport directly to Frankton Hub and downtown every 15 minutes.' },
    ],
    sections: [
      {
        heading: 'When a public bus beats a private airport coach',
        paragraphs: [
          'If you are travelling light with a backpack and staying outside the immediate rail terminal hotel district, municipal express lines offer unbeatable value. In Toronto, TTC Route 900 Airport Express connects Pearson Terminals 1 and 3 directly to Kipling Station on Subway Line 2 in roughly 20 to 25 minutes for one standard PRESTO fare instead of the premium UP Express rail fare.',
          'Similarly in Dublin, Bus Route 41 runs 24 hours a day between Dublin Airport and Abbey Street in the city centre under the standard EUR 2.00 TFI Leap fare, though passengers with large hard-shell suitcases should allow extra space during peak morning rush.',
        ],
      },
      {
        heading: 'Luggage limits and early check-in timing safeguards',
        paragraphs: [
          'Dedicated airport express coaches (Melbourne SkyBus, Dublin Express, London/Oxford/Brighton airport coaches) provide under-floor luggage bays and predictable highway timings. Standard urban double-deckers and commuter buses rely on limited wheelchair/buggy bays inside the cabin.',
          'Whenever catching a flight before 06:30 or landing after 23:00, check both the weekday AND Sunday/holiday timetable tabs on Stopwatch and avoid planning on the very last scheduled bus of the night with zero margin for minor traffic delays.',
        ],
      },
    ],
    faq: [
      ['Can I see every stop an airport bus calls at before the terminal?', 'Yes. Open any airport route page on Stopwatch to see every intermediate timing point, total runtime from downtown, and transfer connections.'],
      ['Do airport services run on Christmas Day or public holidays?', 'Many commercial airport coaches run reduced holiday hours while municipal city buses pause or drop to sparse Sunday times. Check the Public Holidays notice box on each route page.'],
    ],
  },
  {
    slug: 'reading-night-bus-timetables',
    category: 'How Timetables Work',
    readTime: '5 min read',
    updated: '2 December 2026',
    title: 'How Night Bus Service Days & Timetables Work | Stopwatch',
    description: 'Why post-midnight times appear under the previous day, how 24-hour and am/pm clocks read, and what dash symbols mean on bus timetables.',
    h1: 'Why Night Buses Sit After 23:59 & How Service Days Work',
    lede: 'One of the easiest ways to miss a late bus home is reading 00:30 Saturday morning under Saturday instead of Friday night. Transit operators group schedules by operating day rather than strict calendar midnight.',
    highlights: [
      { label: 'Transit Service Day', value: '04:00 to 03:59', note: 'Trips leaving between 00:00 and 03:30 usually belong to the evening that just finished.' },
      { label: 'Clock Standards', value: '24h vs am/pm', note: 'UK and Ireland use 24-hour times; AU, NZ, US, and Canada use 12-hour am/pm.' },
      { label: 'Dash (-) Cell', value: 'Trip skips stop', note: 'Means that specific bus starts later, finishes earlier, or runs express past that timing point.' },
      { label: 'Timing Points', value: 'Guaranteed holds', note: 'Drivers will not depart timing points early; minor stops between them are estimates.' },
    ],
    sections: [
      {
        heading: 'The post-midnight rule: why Friday night includes Saturday 01:15 am',
        paragraphs: [
          'Imagine heading out on a Friday night and checking when the last bus leaves at 00:45 or 01:15. Under standard transit scheduling (GTFS), an operating day runs until late-night vehicles pull back into the depot around 03:30 or 04:00 am. As a result, a 00:45 Friday-night departure is scheduled inside the Friday timetable (often denoted 24:45 in raw operator feeds), NOT under Saturday morning.',
          'On Stopwatch, post-midnight columns automatically stay attached to the end of their real operating day with a clear "next day" indicator, and the live countdown clock knows automatically whether you are looking at late-evening trips after midnight.',
        ],
      },
      {
        heading: 'Understanding dashes (-), short workings, and timing points',
        paragraphs: [
          'Across a large timetable grid, you will often notice "-" in certain rows. That does not mean a missing data file: it shows short-turn journeys (starting from the depot midway along the route, or terminating at a town hub before the rural outer terminus) or express peak trips skipping a side loop.',
          'Bold columns on the route map represent official Timing Points. Drivers may run a minute or two behind in heavy congestion, but they wait until the published scheduled minute before departing timing points so riders arriving two minutes ahead never miss a bus running hot.',
        ],
      },
    ],
    faq: [
      ['Why does Stopwatch show 24-hour clock in UK and am/pm in Australia or Canada?', 'Each country follows local timetable signs: 17:05 in London, Hull, and Dublin; 5:05 pm in Melbourne, Brisbane, Dunedin, Toronto, and Phoenix.'],
      ['What is the easiest way to read a long timetable on a small phone?', 'Tap "By stop" in the sticky bar above any route table on Stopwatch to switch from the wide corridor grid to an hour-by-hour departure list tailored to your exact stop.'],
    ],
  },
  {
    slug: 'holiday-school-bus-schedules',
    category: 'How Timetables Work',
    readTime: '5 min read',
    updated: '2 December 2026',
    title: 'Public Holiday & School-Day Timetable Rules | Stopwatch',
    description: 'Avoid waiting at an empty stop on bank holidays and school breaks: understand Sunday swaps, school-only journeys, and seasonal shifts.',
    h1: 'Public Holidays, Bank Holidays & School-Term Schedule Exceptions',
    lede: 'Two commuters can look at the exact same Monday-to-Friday timetable and wait in vain if that Monday happens to be a bank holiday or half-term break.',
    highlights: [
      { label: 'Bank Holidays', value: 'Sunday timetable', note: 'Most networks revert to Sunday schedules or cease completely on national holidays.' },
      { label: 'School Trips (SD)', value: 'Term days only', note: 'Single-trip morning/afternoon routes often drop completely in school holidays.' },
      { label: 'Reduced Frequency', value: 'Saturday fallback', note: 'Boxing Day or pre-holiday eves sometimes use modified Saturday hours with early cutoffs.' },
      { label: 'Weekly Refresh', value: 'Auto exception check', note: 'Stopwatch reads calendar_dates directly from each agency feed to flag upcoming changes.' },
    ],
    sections: [
      {
        heading: 'Why bank holidays switch to Sunday or early-finish grids',
        paragraphs: [
          'On national public holidays (UK Bank Holidays, Canada Victoria/Civic Holidays, US Memorial/Labor Days, Australia ANZAC/King\'s Birthday, New Zealand Waitangi/Matariki), commuter office demand evaporates. Instead of running empty express coaches every 8 minutes, agencies switch the whole network onto Sunday times, where buses start later around 07:30 or 08:00 and finish earlier.',
          'Major religious and civic dates such as Christmas Day and Good Friday vary even more sharply: in the UK and Ireland, almost all municipal bus fleets halt entirely on Christmas Day except dedicated hospital or airport shuttles.',
        ],
      },
      {
        heading: 'Spotting school-only variations vs daily core routes',
        paragraphs: [
          'In suburban and rural counties across England, Canada, Australia, and New Zealand, operators attach dedicated school extensions (such as 07:55 or 15:20 detours via a high school campus) onto regular bus route numbers or numbered variants (like 7S or 612). Outside school term weeks, those specific trips do not operate.',
          'Stopwatch extracts every named exception date published in the operator feed and places an amber Holiday & Timetable Changes notice box directly above the table on affected country, system, and route pages.',
        ],
      },
    ],
    faq: [
      ['Does the "Next bus" box on Stopwatch account for public holidays?', 'Yes. When an operator publishes holiday calendar exceptions in its GTFS feed, the client script matches today\'s date in the city\'s timezone to highlight the right day or warn of a special timetable.'],
      ['What if an operator edits a holiday schedule at the last minute?', 'Always check the operator\'s official service alerts link in the footer before boarding on major holidays like Christmas Eve, Boxing Day, or New Year\'s Day.'],
    ],
  },
  {
    slug: 'melbourne-night-trams-last-tram-times',
    cluster: 'melbourne-trams',
    category: 'Melbourne Trams',
    cc: 'au',
    readTime: '6 min read',
    updated: '6 December 2026',
    title: 'Melbourne Night Trams & Last Tram Times | Stopwatch',
    description: 'Melbourne last tram cutoffs Mon-Thu, Sunday finishes, Route 35 City Circle 4:51 pm cutoff, and all 6 Friday-Saturday Night Network tram timetables.',
    h1: 'Melbourne Night Network Trams & Last Tram Cutoffs by Route',
    lede: 'Knowing which Melbourne trams stop around 12:30 am vs which 6 Night Network corridors continue past 2:30 am on Friday and Saturday nights prevents getting stranded in the CBD or inner suburbs.',
    highlights: [
      { label: 'Night Network (6 Routes)', value: '19, 67, 75, 86, 96, 109', note: 'Friday & Saturday nights continue past 2:33 am to 3:28 am into morning trips.' },
      { label: 'Mon-Thu Cutoffs', value: '12:01 am - 1:23 am', note: 'Standard trunk routes wrap up just after midnight on weeknights.' },
      { label: 'Late Weekend Runners', value: '1:50 am - 2:36 am', note: 'Non-Night-Network corridors like Routes 1, 16, 59, and 72 still run after 2 am Sat.' },
      { label: 'City Circle 35 Cutoff', value: '4:51 pm daily', note: 'Use regular Flinders St or La Trobe St trams inside the Free Zone after 5 pm.' },
    ],
    sections: [
      {
        heading: 'The 6 Friday and Saturday Night Network tram lines',
        paragraphs: [
          'Melbourne restricts all-night weekend tram operations to 6 strategic radial trunks covering every compass direction: Route 19 (North Coburg to Flinders St, Fri/Sat until 2:59 am+ linking directly into 2:29 am weekend starts), Route 67 (Melbourne University to Carnegie, Fri/Sat until 2:33 am+), Route 75 (Vermont South to Central Pier Docklands, Fri/Sat until 2:56 am+), Route 86 (Bundoora RMIT to Docklands, Fri/Sat until 3:28 am+), Route 96 (East Brunswick to St Kilda Beach, Fri 3:28 am+ / Sat 3:01 am+), and Route 109 (Box Hill to Port Melbourne, Fri/Sat until 2:44 am+).',
          'Because late-night services belong to the operating day that started on Friday or Saturday morning, Stopwatch attaches post-midnight departures with a "+" marker directly onto Friday and Saturday timetable tabs so you never confuse 1:15 am Friday night with Friday lunchtime.',
        ],
      },
      {
        heading: 'Weeknight last tram times & late non-Night-Network weekend trips',
        paragraphs: [
          'Monday to Thursday, almost all Melbourne trams run from roughly 4:11 am-5:55 am until their final departures between 12:01 am+ (Route 48) and 1:23 am+ (Route 109). Routes serving high late-evening demand like Route 86 (1:19 am+), Route 16 (1:16 am+), and Route 6 (1:11 am+) keep running slightly later midweek.',
          'On Friday and Saturday evenings outside the 6 core Night Network lines, several major trunks still extend past 2:00 am before pausing: Route 1 hits 2:36 am+ on Saturdays, Route 16 runs to 2:13 am+ on both Fridays and Saturdays, Route 6 hits 2:11 am+ Fridays, Route 3 reaches 2:10 am+ Fridays, and Route 59 (Airport West) runs until 2:10 am+ Saturdays.',
        ],
      },
      {
        heading: 'Sunday early finishes & Route 35 City Circle 4:51 pm trap',
        paragraphs: [
          'Sunday timetables start later around 6:18 am to 7:16 am (outside overnight 2:00 am handovers on the 6 Night Network routes) and wrap up earlier. Route 67 finishes at 11:32 pm on Sunday, Route 16 at 11:54 pm, and Route 5 at 11:57 pm, while high-frequency trunks like Route 86 (1:16 am+) and Route 6 (1:15 am+) still operate past 1:00 am.',
          'One frequent tourist surprise is Route 35 City Circle: despite sitting in the Free Tram Zone, the heritage loop operates daily between 9:39 am and 4:51 pm (37 trips total). After 4:51 pm, board regular Routes 70 or 75 along Flinders St or Route 30 along La Trobe St to stay inside the Free Tram Zone at zero cost.',
        ],
      },
    ],
    faq: [
      ['Which Melbourne trams run all night on Fridays and Saturdays?', 'Routes 19, 67, 75, 86, 96, and 109 form the core Melbourne Night Network, operating Friday and Saturday late-night services through to 2:33 am to 3:28 am before looping straight into weekend early morning runs.'],
      ['When is the last tram along Chapel Street (Route 78) or Footscray (Route 82)?', 'Route 78 (North Richmond - Balaclava) runs until 12:24 am+ Mon-Thu, 1:33 am+ Fri, 1:31 am+ Sat, and 12:00 am+ Sun. Route 82 (Moonee Ponds - Footscray) finishes at 12:32 am+ Mon-Thu, 1:29 am+ Fri, 1:30 am+ Sat, and 12:28 am+ Sun.'],
    ],
    quickLinks: [
      { label: 'Melbourne Trams Hub (All 24 Routes)', href: '/au/melbourne-trams' },
      { label: 'Free Tram Zone & Yarra Trams Overview', href: '/guides/melbourne-free-tram-zone-timetable' },
      { label: 'CBD Tram Corridors & Stops Guide', href: '/guides/melbourne-tram-cbd-corridors-landmarks' },
      { label: 'Melbourne Tram Myki & Zone 1 Rules', href: '/guides/melbourne-myki-tram-fares-visitors' },
      { label: 'Route 86 Night Network (until 3:28 am+)', href: '/au/melbourne-trams/route-86' },
      { label: 'Route 96 Night Network (until 3:28 am+)', href: '/au/melbourne-trams/route-96' },
      { label: 'Route 19 Night Network (until 2:59 am+)', href: '/au/melbourne-trams/route-19' },
      { label: 'Route 75 Night Network (until 2:56 am+)', href: '/au/melbourne-trams/route-75' },
      { label: 'Route 109 Night Network (until 2:44 am+)', href: '/au/melbourne-trams/route-109' },
      { label: 'Route 67 Night Network (until 2:33 am+)', href: '/au/melbourne-trams/route-67' },
      { label: 'Route 35 Free City Circle (closes 4:51 pm)', href: '/au/melbourne-trams/route-35' },
    ],
  },
  {
    slug: 'melbourne-tram-cbd-corridors-landmarks',
    cluster: 'melbourne-trams',
    category: 'Melbourne Trams',
    cc: 'au',
    readTime: '6 min read',
    updated: '6 December 2026',
    title: 'Melbourne CBD Tram Corridors & Stops Guide | Stopwatch',
    description: 'Complete street-by-street guide to Melbourne tram corridors along Bourke St, Collins St, Swanston St, Elizabeth St, Docklands, and St Kilda.',
    h1: 'Melbourne CBD Tram Corridors, Interchanges & Key Destinations',
    lede: 'Almost all 24 Yarra Trams routes funnel into four main CBD street spines plus cross-city loops. Matching your street corridor to Docklands, St Kilda, Flinders Street, or Queen Victoria Market makes transfers effortless.',
    highlights: [
      { label: 'Swanston St Spine', value: '8 Trunk Trams', note: 'Routes 1, 3, 5, 6, 16, 64, 67 & 72 share the Flinders St to Melbourne Uni stops.' },
      { label: 'Collins St Spine', value: 'Routes 11, 12, 48, 109', note: 'Links Victoria Harbour Docklands and Southern Cross with eastern suburbs & Port Melbourne.' },
      { label: 'Bourke St Spine', value: 'Routes 86 & 96', note: 'Runs through Bourke Street Mall, Parliament & Southern Cross to Docklands & St Kilda.' },
      { label: 'Elizabeth St Spine', value: 'Routes 19, 57, 59', note: 'Terminates at Flinders Street Station and serves Queen Victoria Market northwards.' },
    ],
    sections: [
      {
        heading: 'Swanston Street & St Kilda Road: Melbourne\'s busiest 8-route trunk',
        paragraphs: [
          'If you are waiting at Flinders Street Station/Swanston St (Stop #13), Collins St/Swanston St (#11), Bourke Street Mall (#10), Melbourne Central Station (#8), or Melbourne University (#1), you share 8 parallel tram corridors: Routes 1, 3, 5, 6, 16, 64, 67, and 72. Northbound through the CBD Free Tram Zone, all 8 give frequent shuttles every minute or two between Flinders Street and RMIT / Melbourne Central before branching out across Coburg, Kew, Camberwell, Malvern, Carnegie, and East Brighton.',
          'South of Flinders Street along St Kilda Road, those 8 routes continue together past Arts Centre and Shrine of Remembrance toward Toorak Road/St Kilda Road (Stop #22) before splitting southeast. Note that crossing south past Flinders Street puts you outside the Free Tram Zone.',
        ],
      },
      {
        heading: 'Bourke Street, Collins Street & Elizabeth Street street spines',
        paragraphs: [
          'Bourke Street carries Routes 86 (Bundoora RMIT - Waterfront City Docklands) and 96 (East Brunswick - St Kilda Beach) past Bourke Street Mall and Southern Cross Station. Collins Street pairs Routes 11 (West Preston - Victoria Harbour), 48 (North Balwyn - Victoria Harbour), 12 (Victoria Gardens - St Kilda Fitzroy St), and 109 (Box Hill - Port Melbourne) between Spring Street and Docklands.',
          'Elizabeth Street acts as the northern gateway from Flinders Street Station via Queen Victoria Market along Routes 19 (North Coburg, 317 weekday trips), 57 (West Maribyrnong, 242 weekday trips), and 59 (Airport West, 264 weekday trips).',
        ],
      },
      {
        heading: 'Flinders Street, La Trobe Street & non-CBD cross-suburban routes',
        paragraphs: [
          'Along Flinders Street and Harbour Esplanade, Routes 70 (Waterfront City Docklands - Wattle Park), 75 (Vermont South - Central Pier Docklands), and heritage Route 35 City Circle handle east-west harbourfront and sporting-precinct demand. Route 30 (St Vincents Plaza - Central Pier Docklands) covers La Trobe Street, while Route 58 (West Coburg - Toorak) threads William Street past the Queen Victoria Market and Melbourne Zoo corridor.',
          'Two routes stay completely outside the Hoddle Grid: Route 78 runs north-south along Church and Chapel Streets from North Richmond to Balaclava, and Route 82 connects Moonee Ponds with Footscray across the inner west.',
        ],
      },
    ],
    faq: [
      ['Which Melbourne tram stops serve the most routes?', 'Swanston Street stops from Flinders Street (#13), Collins St (#11), Bourke St Mall (#10), Melbourne Central (#8), up to Melbourne University (#1) are served by 8 routes simultaneously: Routes 1, 3, 5, 6, 16, 64, 67, and 72.'],
      ['Which trams go to St Kilda Beach or Docklands?', 'Route 96 serves St Kilda Beach along the Bourke St corridor while Route 12 reaches Fitzroy St in St Kilda; Docklands Waterfront City and Victoria Harbour are served by Routes 11, 30, 35, 48, 70, 75, and 86.'],
    ],
    quickLinks: [
      { label: 'Melbourne Trams Hub (All 24 Routes)', href: '/au/melbourne-trams' },
      { label: 'Free Tram Zone & Yarra Trams Overview', href: '/guides/melbourne-free-tram-zone-timetable' },
      { label: 'Melbourne Night Trams & Last Times', href: '/guides/melbourne-night-trams-last-tram-times' },
      { label: 'Melbourne Tram Myki & Zone 1 Rules', href: '/guides/melbourne-myki-tram-fares-visitors' },
      { label: 'Route 19 (Elizabeth St · 317 trips)', href: '/au/melbourne-trams/route-19' },
      { label: 'Route 59 (Airport West - Flinders St)', href: '/au/melbourne-trams/route-59' },
      { label: 'Route 58 (West Coburg - Toorak)', href: '/au/melbourne-trams/route-58' },
      { label: 'Route 11 (Collins St - Docklands)', href: '/au/melbourne-trams/route-11' },
      { label: 'Route 70 (Docklands - Wattle Park)', href: '/au/melbourne-trams/route-70' },
      { label: 'Route 78 (Chapel St Cross-Suburban)', href: '/au/melbourne-trams/route-78' },
      { label: 'Route 82 (Moonee Ponds - Footscray)', href: '/au/melbourne-trams/route-82' },
    ],
  },
  {
    slug: 'melbourne-myki-tram-fares-visitors',
    cluster: 'melbourne-trams',
    category: 'Melbourne Trams',
    cc: 'au',
    readTime: '5 min read',
    updated: '6 December 2026',
    title: 'Melbourne Tram Myki Rules & Zone 1 Fares | Stopwatch',
    description: 'Melbourne tram Myki rules: skip tapping inside the Free Tram Zone, touch on only on trams, Zone 1 pricing, and cross-suburban Routes 78 & 82.',
    h1: 'Melbourne Tram Myki Rules: Touch-On, Free Zone Edges & Fares',
    lede: 'Yarra Trams follows distinct Myki validation rules compared with Melbourne Metro trains and buses: knowing when NOT to touch on in the CBD and why trams cap at Zone 1 keeps visitor and commuter fares accurate.',
    highlights: [
      { label: 'Inside CBD Free Zone', value: 'Do NOT tap', note: 'Boarding and alighting inside the signed CBD/Docklands grid is 100% free.' },
      { label: 'Outside Free Zone', value: 'Touch ON only', note: 'Never touch off at the end of a tram-only ride unless crossing to trains/buses.' },
      { label: 'Tram Zone Cap', value: 'Zone 1 Throughout', note: 'Even outer tram stops in Box Hill, Bundoora, or Vermont South pay Zone 1 fare.' },
      { label: 'Suburban Exceptions', value: 'Routes 78 & 82', note: 'These two cross-suburban lines never touch the CBD, so Myki is required every stop.' },
    ],
    sections: [
      {
        heading: 'Why you never tap a Myki on short CBD tram trips',
        paragraphs: [
          'Every tram route entering the Melbourne Hoddle Grid and Docklands shares the CBD Free Tram Zone boundary marked by green platform signage and onboard announcements. If both your boarding stop and exit stop sit inside that perimeter (for instance hopping from Flinders Street Station to Bourke Street Mall or Docklands on Routes 11, 35, 70, 86, or 96), keep your Myki or mobile wallet in your pocket.',
          'Once your trip starts inside the Free Tram Zone and heads outward across Victoria Parade, La Trobe/Spring Street borders, or south across the Yarra River at Flinders Street, tap on onboard as soon as you board so you are valid past the first suburban stop.',
        ],
      },
      {
        heading: 'Touch on only on trams & why Route 78 and Route 82 differ',
        paragraphs: [
          'Unlike suburban buses or Zone 2 train lines where forgetting to touch off charges a Zone 1+2 default fare, Yarra Trams places the entire tram network in Zone 1 pricing boundaries. Simply touching on when boarding any suburban tram secures a valid Zone 1 2-hour ticket across connecting Melbourne trams, buses, and Zone 1 Metro rail.',
          'Two corridors catch regular riders out: Route 78 (North Richmond to Balaclava along Chapel Street) and Route 82 (Moonee Ponds to Footscray) never enter the Melbourne CBD grid. Because neither route passes inside the Free Tram Zone, inspectors treat every stop on Routes 78 and 82 as fare-paid from stop one.',
        ],
      },
      {
        heading: 'Route 35 after 4:51 pm & Myki options for visitors',
        paragraphs: [
          'Tourists often ask how to ride for free in the evening once the green/burgundy heritage Route 35 City Circle wraps up around 4:51 pm daily. All modern low-floor and high-floor trams remain free inside the same CBD boundary after 5:00 pm until last service along Flinders Street (Routes 70, 75), La Trobe Street (Route 30), Bourke Street (Routes 86, 96), and Collins Street (Routes 11, 12, 48, 109).',
          'For outer-suburban tram rides to St Kilda Beach (Routes 16, 96), Kew (Route 16), Box Hill (Route 109), or Airport West (Route 59), buy a physical Myki card at Flinders Street, Southern Cross, Melbourne Central, or convenience retailers, or load Mobile Myki in Google Wallet on Android. Full state smartcard rules are compared in our Australian Smartcards guide.',
        ],
      },
    ],
    faq: [
      ['Can I tap a Visa or Mastercard directly on a Melbourne tram?', 'Myki requires either a physical Myki card or Mobile Myki via Google Wallet on Android. Check Stopwatch network pages before boarding outside the CBD Free Tram Zone so you have a loaded Myki ready.'],
      ['How long does a Myki touch-on last when changing between trams?', 'A standard 2-hour Zone 1 Myki window starts on your first touch-on and covers unlimited transfers across Melbourne trams, buses, and trains inside Zone 1 within those two hours, with daily fare caps kicking in automatically.'],
    ],
    quickLinks: [
      { label: 'Melbourne Trams Hub (All 24 Routes)', href: '/au/melbourne-trams' },
      { label: 'Free Tram Zone & Yarra Trams Overview', href: '/guides/melbourne-free-tram-zone-timetable' },
      { label: 'Melbourne Night Trams & Last Times', href: '/guides/melbourne-night-trams-last-tram-times' },
      { label: 'CBD Tram Corridors & Stops Guide', href: '/guides/melbourne-tram-cbd-corridors-landmarks' },
      { label: 'Australian Smartcards (Myki Overview)', href: '/guides/australia-myki-50c-fares' },
      { label: 'Route 78 (Chapel St - Myki required)', href: '/au/melbourne-trams/route-78' },
      { label: 'Route 82 (Footscray - Myki required)', href: '/au/melbourne-trams/route-82' },
      { label: 'Route 35 Free City Circle', href: '/au/melbourne-trams/route-35' },
      { label: 'Route 96 (CBD to St Kilda Beach)', href: '/au/melbourne-trams/route-96' },
      { label: 'Route 109 (CBD to Box Hill / Port Melb)', href: '/au/melbourne-trams/route-109' },
    ],
  },
];

export const GUIDE_MAP = Object.fromEntries(GUIDES.map((g) => [g.slug, g]));
export function guidesForCountry(cc) {
  return GUIDES.filter((g) => g.cc === cc || !g.cc);
}
