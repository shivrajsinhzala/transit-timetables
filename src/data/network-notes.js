/**
 * Written local information for the network pages Google may index (src/data/google-pages.json),
 * in the same shape as SYSTEM_PROFILES in src/lib/crosslinks.js, which includes them. Fares come
 * from the operator's or government's own page, linked as `source`, on the date in `checked`. Where
 * an operator's page could not be read, no figure is given or the text says to confirm it.
 */
const ENGLAND_CAP = {
  title: 'Single fares: £3 cap, then £2',
  body: 'Single tickets on participating buses in England outside London cost no more than £3 until the end of 2026. From 1 January to 31 December 2027 the cap falls to £2. Day and week tickets have their own prices.',
};
const GOV = { label: 'GOV.UK: £2 bus fares from January 2027', url: 'https://www.gov.uk/government/speeches/2-bus-fares-from-january-2027' };
const checked = '23 December 2026';

export const NETWORK_NOTES = {
  'ca/toronto': {
    heading: 'Paying on the TTC and changing between routes',
    summary: 'The TTC runs Toronto\'s subway, streetcars and buses on one fare. Line 1 and Line 2 carry most trips, and nearly every bus route meets one of them at a station, so the quickest plan is usually a bus to the subway and a second bus at the other end.',
    highlights: [
      { title: 'What a ride costs', body: 'An adult pays $3.30 with a PRESTO card, debit or credit card, and $3.35 in cash. After 47 paid trips in a calendar month on the same card, the rest of that month is free.' },
      { title: 'Two hours to change', body: 'A tap includes two hours of travel in any direction, including back the way you came. Cash does not get the two-hour transfer.' },
      { title: 'Into York Region or GO', body: 'Under One Fare, a tapped trip between the TTC and York Region Transit within two hours is charged once. Use the same card on every vehicle.' },
      { title: 'When the subway is shut', body: 'Blue Night buses, numbered in the 300s, replace the subway overnight. The 320 covers Yonge Street and the 300 covers Bloor and Danforth.' },
    ],
    source: { label: 'TTC fares and passes', url: 'https://www.ttc.ca/Fares-and-passes' }, checked,
  },
  'ca/york-region': {
    heading: 'York Region Transit fares, Viva and the Toronto border',
    summary: 'York Region Transit covers Markham, Richmond Hill, Vaughan, Newmarket and Aurora. Its frequent Viva lines run on the main roads and the numbered local routes fill in the streets between them. Many routes start at Finch, at the top of Toronto\'s Line 1.',
    highlights: [
      { title: 'What a ride costs', body: 'An adult pays $4.24 with PRESTO, or $4.65 with cash, credit or debit. These are the prices since 1 July 2026.' },
      { title: 'Two-hour transfers', body: 'The fare lasts two hours across all York Region routes. Tapping the same card also gives a free transfer to and from the TTC.' },
      { title: 'GO train riders', body: 'The York Region fare is free when you change to or from GO Transit with the same card.' },
      { title: 'Which terminal', body: 'Finch, Promenade and Cornell terminals have numbered platforms. The platform is shown in the stop name on each route page.' },
    ],
    source: { label: 'YRT: paying your fare', url: 'https://www.yrt.ca/fares/paying-your-fare/' }, checked,
  },
  'ca/kelowna': {
    heading: 'Kelowna exchanges, fares and the bus to Vernon',
    summary: 'Buses in Kelowna, West Kelowna and Lake Country are timed around exchanges. Queensway is downtown, Orchard Park is by the mall, Rutland serves the east side and UBCO serves the university. If two routes do not cross, they almost certainly meet at one of these.',
    highlights: [
      { title: 'What a ride costs', body: 'A single ride is $3 and a DayPASS is $6. Children 12 and under ride free. Route 90, the regional bus to Vernon, is $6 a ride.' },
      { title: 'You cannot overpay in a day', body: 'Pay with Umo or a contactless card and the second full fare of the day turns into a DayPASS on local buses. Cash riders can buy the DayPASS on board.' },
      { title: 'Find the bay', body: 'The exchanges have lettered bays. Queensway and Orchard Park have the most, so check the letter on the stop page before you cross the road.' },
    ],
    source: { label: 'BC Transit: Kelowna fares', url: 'https://www.bctransit.com/kelowna/fares/' }, checked,
  },
  'ca/victoria': {
    heading: 'Getting around Greater Victoria by bus',
    summary: 'Douglas Street is the spine of the Victoria system: more routes stop at Douglas and Fort than anywhere else on the network. From there buses fan out to UVic, Royal Oak, Langford and the Saanich Peninsula.',
    highlights: [
      { title: 'What a ride costs', body: 'A single ride is $3 and a DayPASS is $6. Children 12 and under ride free.' },
      { title: 'Ferry and airport', body: 'McTavish Exchange is the change for the airport area, and buses run on to the BC Ferries terminal at Swartz Bay. Compare the bus with your sailing, since the drive up the peninsula takes time.' },
      { title: 'Main exchanges', body: 'Royal Oak, UVic, McTavish, Legislature and Langford exchanges each have several bays, with all departures together on their own pages here.' },
    ],
    source: { label: 'BC Transit: Victoria fares', url: 'https://www.bctransit.com/victoria/fares/' }, checked,
  },
  'ca/nanaimo': {
    heading: 'Nanaimo bus fares and the link to Cowichan',
    summary: 'The Regional District of Nanaimo network covers the city, Lantzville, Parksville and Qualicum Beach. Downtown, the stops around Front Street, Wallace Street and Victoria Crescent see the most routes.',
    highlights: [
      { title: 'What a ride costs', body: 'A single ride is $2.75 and a DayPASS is $5.50.' },
      { title: 'Nanaimo to Duncan', body: 'Route 70, the Nanaimo-Cowichan Express, has its own fare of $5 a ride. An ordinary Nanaimo pass does not cover it.' },
      { title: 'Staffing cancellations', body: 'BC Transit was warning in December 2026 that some trips may be cancelled because of a labour shortage. Look at its alerts on the day, above all for a last bus.' },
    ],
    source: { label: 'BC Transit: Nanaimo fares', url: 'https://www.bctransit.com/nanaimo/fares/' }, checked,
  },
  'ca/cowichan-valley': {
    heading: 'Duncan, the valley routes and the commuter buses',
    summary: 'Most Cowichan Valley buses meet in Duncan, at Village Green Mall and beside the old train station on Canada Avenue. Local routes reach out to the lake and valley communities, and commuter routes run south to Victoria.',
    highlights: [
      { title: 'What a ride costs', body: 'A local single ride is $2.50 and a DayPASS is $5.' },
      { title: 'To Victoria', body: 'The Cowichan-Victoria Express (66) and the Shawnigan Lake-Victoria Express (99) cost $10 a ride. They are timed for commuters, so check that there is a return trip that suits you.' },
      { title: 'To Nanaimo', body: 'The 70 Nanaimo-Cowichan Express is $5 a ride.' },
    ],
    source: { label: 'BC Transit: Cowichan Valley fares', url: 'https://www.bctransit.com/cowichan-valley/fares/' }, checked,
  },
  'ca/penticton': {
    heading: 'Penticton buses and the regional routes',
    summary: 'This network covers Penticton itself and the longer routes through the South Okanagan and Similkameen. In town, Cherry Lane Shopping Centre and the stops on Wade Avenue are where most routes meet.',
    highlights: [
      { title: 'What a ride costs', body: 'A ride within town is $2.25 and a DayPASS is $4.50. Regional trips are $4, with a regional DayPASS at $8.' },
      { title: 'To Kelowna', body: 'Route 70 has its own fare of $5 a ride and runs mainly at commuting times.' },
      { title: 'On-Request service', body: 'Some trips in this region are booked instead of running to a fixed timetable. They are not shown here; BC Transit has the details.' },
    ],
    source: { label: 'BC Transit: South Okanagan-Similkameen fares', url: 'https://www.bctransit.com/south-okanagan-similkameen/fares/' }, checked,
  },
  'ie/dublin-bus': {
    heading: 'Dublin Bus fares, Leap Cards and night services',
    summary: 'Dublin Bus runs most routes through the city centre, while Go-Ahead Ireland runs many of the suburban ones. Both use the same fares, so you can change between them without thinking about which company you are on.',
    highlights: [
      { title: 'What a ride costs', body: 'With a Leap Card an adult pays €1.50 for a short trip and €2.00 for anything longer, the TFI 90 Minute Fare. In cash it is €2.00 or €2.60, and buses do not give change.' },
      { title: '90 minutes across the city', body: 'The €2.00 fare covers changes to other city buses, Luas, DART and commuter rail in Zone 1 within 90 minutes. Tap on before each part of the trip.' },
      { title: 'Daily and weekly caps', body: 'Adults pay at most €6 a day and €24 from Monday to Sunday in Zone 1.' },
      { title: 'Going up in 2027', body: 'The National Transport Authority has approved higher fares for 2027, with the adult 90-minute fare rising to €2.30. No start date had been published when this was checked.' },
    ],
    source: { label: 'Transport for Ireland: bus fares', url: 'https://www.transportforireland.ie/fares/bus-fares/' }, checked,
  },
  'ie/go-ahead-ireland': {
    heading: 'Go-Ahead Ireland: suburban Dublin and Kildare commuter routes',
    summary: 'Go-Ahead Ireland runs two kinds of service. One is the orbital and local routes around Dublin that avoid the city centre. The other is the commuter routes from Kildare towns such as Naas and Newbridge into Dublin. They are priced differently.',
    highlights: [
      { title: 'City routes', body: 'Dublin city services take the TFI 90 Minute Fare, €2.00 for an adult with a Leap Card, with free changes to Dublin Bus, Luas and DART in Zone 1.' },
      { title: 'Commuter routes', body: 'The Dublin commuter services are charged by zone. The 90-minute fare and the city caps do not apply on them.' },
      { title: 'City stops', body: 'Commuter buses use stops along the quays, including Heuston Station, Wellington Quay and George\'s Quay, and Connolly Station.' },
    ],
    source: { label: 'Transport for Ireland: TFI 90 Minute Fare', url: 'https://www.transportforireland.ie/fares/leap-card/tfi-90-minute-fare/' }, checked,
  },
  'ie/irish-rail': {
    heading: 'Irish Rail: which Dublin station, and short trips by Leap Card',
    summary: 'Irish Rail covers InterCity trains, the DART along the coast and the commuter lines around Dublin. The first thing to get right is the station: Heuston and Connolly are on opposite sides of the city.',
    highlights: [
      { title: 'Heuston or Connolly', body: 'Trains to Cork, Galway, Limerick, Waterford and most of the west and south use Heuston. Trains to Belfast, Sligo and Rosslare use Connolly. The Luas Red Line links the two.' },
      { title: 'DART and commuter trips', body: 'Within Zone 1 a Leap Card gives the €2.00 adult 90-minute fare, shared with Dublin buses and Luas.' },
      { title: 'InterCity tickets', body: 'Longer trips are cheaper when booked ahead on the Irish Rail website, and a reservation is wise on Fridays, Sundays and bank holiday weekends.' },
    ],
    source: { label: 'Transport for Ireland: train fares', url: 'https://www.transportforireland.ie/fares/train-fares/' }, checked,
  },
  'uk/first-glasgow': {
    heading: 'First Glasgow: the £2 cap, the airport bus and city centre stops',
    summary: 'First Glasgow runs most of the city\'s main bus corridors. In the centre the stops are spread over several streets, with the largest groups around Central Station, St Enoch and the Gallery of Modern Art, so find your route\'s stop before you leave the station.',
    highlights: [
      { title: 'Single fares are £2 or less', body: 'Since 7 September 2026 every single trip on First buses in Glasgow and the surrounding area costs no more than £2, funded by Transport Scotland.' },
      { title: 'The airport is included', body: 'The £2 cap also applies to the 500 Glasgow Airport Express, which links the airport with the city centre.' },
      { title: 'Free travel', body: 'Residents of Scotland under 22 or aged 60 and over travel free with a National Entitlement Card.' },
    ],
    source: { label: 'First Bus: £2 fare cap in Glasgow', url: 'https://www.firstbus.co.uk/greater-glasgow/tickets/ps2-fare-cap' }, checked,
  },
  'uk/oxford-bus': {
    heading: 'Oxford by bus: Park & Ride, hospitals and city stops',
    summary: 'Cars are discouraged in central Oxford, so the bus is often the quickest way in. The five Park & Ride sites ring the city, and routes from them go to the centre, the station and the Headington hospitals.',
    highlights: [
      ENGLAND_CAP,
      { title: 'Park & Ride for £3', body: 'A combined parking and bus ticket costs £3 and covers return travel for up to five people. It is offered at Redbridge, Pear Tree, Seacourt, Thornhill and Oxford Parkway until 31 March 2027.' },
      { title: 'City centre stops', body: 'Speedwell Street, Park End Street and the High Street are the main groups of stops. Routes to the east use the High Street and St Clements.' },
      { title: 'The hospitals', body: 'The John Radcliffe, Churchill and Nuffield are on different roads in Headington. Look for the hospital by name in the stop list, not just for a bus to Headington.' },
    ],
    source: { label: 'Oxfordshire County Council: Park & Ride', url: 'https://www.oxfordshire.gov.uk/node/4009' }, checked,
  },
  'uk/intalink': {
    heading: 'Hertfordshire buses: one county, many operators',
    summary: 'Intalink is the county\'s partnership, not a bus company. The routes here are run by several operators, including Arriva, Uno and smaller firms, and their timetables are brought together in one place. Stevenage, Watford, St Albans and Bishop\'s Stortford are the main hubs.',
    highlights: [
      ENGLAND_CAP,
      { title: 'Check the operator', body: 'A return or day ticket from one company may not be accepted by another, even on the same road. Ask for a multi-operator ticket if you will change buses.' },
      { title: 'Trains into London', body: 'Watford Junction, St Albans City, Stevenage and Bishop\'s Stortford stations all have bus stops outside, so a bus and train trip works from most of the county.' },
    ],
    source: GOV, checked,
  },
  'uk/go-north-east': {
    heading: 'Go North East: main hubs and changing to the Metro',
    summary: 'Go North East covers a wide area, from Newcastle and Gateshead to Sunderland, Durham and Hexham. Gateshead Interchange and the Haymarket and Eldon Square area of Newcastle are where most routes meet.',
    highlights: [
      ENGLAND_CAP,
      { title: 'Bus and Metro together', body: 'Gateshead, Heworth and Regent Centre are bus and Metro interchanges. From the edge of the city, a bus to the Metro can beat a bus all the way in.' },
      { title: 'Rural routes', body: 'Buses in Tynedale and County Durham can finish early in the evening and thin out on Sundays. Check the return trip first.' },
    ],
    source: GOV, checked,
  },
  'uk/transdev-blazefield': {
    heading: 'Transdev: Lancashire, Harrogate and Keighley routes',
    summary: 'Transdev runs several local brands, so the name on the side of your bus may not say Transdev at all. The Harrogate Bus Company, the Keighley Bus Company and the Burnley Bus Company are all part of this timetable, as is the 36 between Leeds, Harrogate and Ripon.',
    highlights: [
      ENGLAND_CAP,
      { title: 'Long routes, one ticket', body: 'The fare cap helps most on the longer routes across the Pennines and the Dales, where a single used to cost far more than £3.' },
      { title: 'Day trips', body: 'For the Dales and Brontë country, go out on an early bus. The gaps between buses are longer away from the towns and the last one back can be in the early evening.' },
    ],
    source: GOV, checked,
  },
  'uk/go-cornwall-bus': {
    heading: 'Cornwall by bus: Truro, Newquay and the coast',
    summary: 'Go Cornwall Bus runs most of the county\'s supported routes under the Transport for Cornwall name. Truro and Newquay bus stations are the main changes, and Truro College has more buses than most towns on term days.',
    highlights: [
      ENGLAND_CAP,
      { title: 'Summer and winter differ', body: 'Coastal routes change with the season. A bus you used in August may run less often in winter, so check the current timetable, not last summer\'s.' },
      { title: 'College days', body: 'Many trips to and from Truro College run only in term time. If a time looks too good on a holiday date, read the notes on the route page.' },
    ],
    source: GOV, checked,
  },
  'uk/plymouth-citybus': {
    heading: 'Plymouth Citybus: city centre stops and longer routes',
    summary: 'Plymouth Citybus covers the city and runs out into South Devon. Western Approach is the busiest group of stops on the network, on the edge of the main shopping streets, and Crownhill is the main change in the north of the city.',
    highlights: [
      ENGLAND_CAP,
      { title: 'Two sides of the city centre', body: 'Routes do not all use the same street in the centre. Look at the stop list for the exact name before you walk from Western Approach.' },
      { title: 'Derriford Hospital', body: 'Several routes serve the hospital. Compare them, because some go direct and others take the long way through the estates.' },
    ],
    source: GOV, checked,
  },
  'uk/east-yorkshire': {
    heading: 'East Yorkshire Buses: Hull, Beverley and the coast',
    summary: 'East Yorkshire Buses runs in Hull and along the long routes to Beverley, Bridlington, Hornsea, Withernsea and Scarborough. In Hull, city routes gather around Hull Interchange and pass the Royal Infirmary.',
    highlights: [
      ENGLAND_CAP,
      { title: 'To the seaside', body: 'The coast has few rail lines, so the bus is the main way to Hornsea and Withernsea. Buses fill on fine weekends; the first one of the morning is the safest choice.' },
      { title: 'Hull Interchange', body: 'Trains and buses share one building in Hull, which makes a change simple even with luggage.' },
    ],
    source: GOV, checked,
  },
  'uk/stagecoach-east': {
    heading: 'Stagecoach East: Cambridge, Bedford and the guided busway',
    summary: 'Stagecoach East covers Cambridge, Peterborough, Huntingdon and Bedford. Cambridge has two hubs, Drummer Street in the centre and the railway station, and a stop on one is not a stop on the other.',
    highlights: [
      ENGLAND_CAP,
      { title: 'The guided busway', body: 'Busway buses use their own track between Cambridge, St Ives and Huntingdon, so they avoid the A14 traffic. Shelters are at fixed stops, and drivers do not stop in between.' },
      { title: 'Bedford', body: 'St Paul\'s Square and the bus station are the two main stops in the centre. Buses to Luton Airport and Cambridge start at the bus station.' },
    ],
    source: GOV, checked,
  },
  'uk/stagecoach-midlands': {
    heading: 'Stagecoach Midlands: Coventry, Warwickshire and Northamptonshire',
    summary: 'This network has two halves. One is Coventry, Rugby, Leamington Spa, Warwick and Stratford-upon-Avon; the other is Northampton, Kettering and Corby. Few buses link the two, so choose your route by county first.',
    highlights: [
      ENGLAND_CAP,
      { title: 'Leamington Spa', body: 'The Parade is the busiest place on the network, with stops at the Regent Hotel and Upper Parade. The stop you need depends on the direction, so check the name.' },
      { title: 'Northampton', body: 'Longer routes use Northampton Bus Interchange in the centre. The railway station is a separate walk to the west.' },
    ],
    source: GOV, checked,
  },
  'uk/stagecoach-west': {
    heading: 'Stagecoach West: Gloucester, Cheltenham and Swindon',
    summary: 'Stagecoach West links Gloucester, Cheltenham, Stroud, Swindon and Hereford. Gloucester\'s Transport Hub is next to the railway station. In Cheltenham buses stop around the Promenade and the Rotunda, not at a single bus station.',
    highlights: [
      ENGLAND_CAP,
      { title: 'Gloucester to Cheltenham', body: 'The 94 is the direct bus. The 98 takes longer through Longford and Churchdown.' },
      { title: 'Race days', body: 'Cheltenham is very busy during race meetings, above all in March. Expect diversions and slow traffic, and check for special shuttle buses.' },
    ],
    source: GOV, checked,
  },
  'uk/stagecoach-yorkshire': {
    heading: 'Stagecoach Yorkshire: Sheffield, Barnsley and Chesterfield',
    summary: 'Stagecoach runs city routes in Sheffield, most buses in Barnsley, and longer routes to Rotherham, Doncaster and Chesterfield. Sheffield has other bus companies on the same roads, so a stop may show more buses than this page does.',
    highlights: [
      ENGLAND_CAP,
      { title: 'Sheffield Interchange', body: 'Long routes leave from lettered stands at the Interchange, near the railway station. Many city routes do not go in and stop on Arundel Gate, Fitzalan Square or Flat Street.' },
      { title: 'Buses and trams', body: 'The Supertram is separate from these buses, so ask for a ticket that covers both if your trip needs a tram.' },
    ],
    source: GOV, checked,
  },
  'us/phoenix': {
    heading: 'Valley Metro: light rail, buses and the airport',
    summary: 'Phoenix is built on a grid, and so is its bus network: most routes run straight along one avenue or street, and you change where two of them cross. Light rail joins the grid through downtown Phoenix, with the A Line running east and west and the B Line north and south.',
    highlights: [
      { title: 'Fares stop at a cap', body: 'With the Valley Metro app or a Copper Card you pay per ride until you reach the daily limit, then ride free. A local ride has been $2 with a $4 daily cap; confirm the current price on Valley Metro\'s site.' },
      { title: 'App or card, not both', body: 'The cap is counted on one account. If you tap a card on the way out and the app on the way back, the two are not added together.' },
      { title: 'Sky Harbor airport', body: 'Take light rail to 44th Street and Washington, then the free PHX Sky Train to the terminals.' },
      { title: 'The heat', body: 'In summer choose the trip with the shorter wait, not the shorter ride. A missed connection on a half-hourly route is a long time in the sun.' },
    ],
    source: { label: 'Valley Metro Smart Fare', url: 'https://valleymetrofares.org/smart-fare' }, checked,
  },
  'us/sf-bay-ferry': {
    heading: 'San Francisco Bay Ferry: tickets, terminals and boarding',
    summary: 'San Francisco Bay Ferry links the city with Oakland, Alameda, Richmond, Vallejo and South San Francisco. Most boats use the gates at the Ferry Building, a short walk from Embarcadero station for BART and Muni.',
    highlights: [
      { title: 'How to pay', body: 'Use a Clipper card, a contactless debit or credit card, or the ferry app. Clipper and tap-to-pay riders also get a discount when they change to other Bay Area transit. Fares depend on the route and last changed on 1 July 2026.' },
      { title: 'No reservations', body: 'Daily routes are first come, first served. Arrive early for sunny weekend boats and for the evening commute to Vallejo.' },
      { title: 'Ball games are different', body: 'Boats to Oracle Park and Chase Center need a ticket bought in advance, and Clipper is not accepted on them.' },
    ],
    source: { label: 'San Francisco Bay Ferry: fares and tickets', url: 'https://www.sfbayferry.com/fares-tickets/' }, checked,
  },
};
