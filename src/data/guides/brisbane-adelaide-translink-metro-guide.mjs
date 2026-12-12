// Rider guide: /guides/brisbane-adelaide-translink-metro-guide
export default {
  "slug": "brisbane-adelaide-translink-metro-guide",
  "category": "Travel Planning",
  "cc": "au",
  "order": 7,
  "updated": "12 December 2026",
  "modified": "2026-12-12",
  "title": "Brisbane and Adelaide Public Transport Guide | Stopwatch",
  "description": "How Brisbane's Metro, buses, CityCat and G:link and Adelaide's trains, tram and Go Zone buses work: first and last services, frequencies and how to read the timetables.",
  "h1": "Brisbane and Adelaide public transport: how the networks and timetables work",
  "lede": "Brisbane and Adelaide are both mid-sized cities whose public transport is built around a few very frequent corridors and a large web of less frequent suburban routes. Knowing which is which is the key to using either network without long waits. This guide uses the timetable data behind Stopwatch's route pages to show the backbone routes in each city, when they start and finish, and how service changes at night and at weekends.",
  "highlights": [
    {
      "label": "Brisbane Metro",
      "value": "Every 5 min",
      "note": "M1 and M2 run every 5 minutes on weekdays from about 4:30 am."
    },
    {
      "label": "CityCat F1",
      "value": "Every 15 min",
      "note": "Brisbane River ferry from Northshore Hamilton to UQ St Lucia, 5:30 am to about 10:15 pm."
    },
    {
      "label": "Glenelg tram",
      "value": "Every 10 min",
      "note": "Adelaide's tram runs from before 5 am until after midnight on weekdays."
    },
    {
      "label": "Adelaide trains",
      "value": "Every 30 min",
      "note": "Most lines run half-hourly all day, until about midnight to 1 am."
    }
  ],
  "sections": [
    {
      "heading": "The short version",
      "paragraphs": [
        "In Brisbane, the frequent network is the Brisbane Metro (M1 and M2), the busways, a handful of high-frequency bus routes such as the 60 and 199, the CityCat ferries and, on the Gold Coast, the G:link tram. These run often enough that you do not need a timetable for most of the day. The many other suburban routes run every 30 to 60 minutes, and for those the timetable matters.",
        "In Adelaide, the backbone is the Glenelg tram, the train lines to Outer Harbor, Belair, Flinders, Grange, Gawler and Seaford, and the Go Zone bus corridors, which run every 15 minutes or better on weekdays. Most other routes are half-hourly on weekdays and drop to hourly at weekends.",
        "In both cities, the biggest differences from a weekday are on Sunday mornings, when first services are often one to two hours later, and late at night, when frequencies fall. Every time on this page comes from the official GTFS data published by Translink and Adelaide Metro."
      ]
    },
    {
      "heading": "Brisbane's frequent buses: Metro, busways and BUZ",
      "paragraphs": [
        "Brisbane Metro routes M1 and M2 use large electric vehicles on the South East and Northern busways. M1 links Eight Mile Plains with the city, and M2 links the Royal Brisbane and Women's Hospital with UQ Lakes through the city. On weekdays both run every 5 minutes from about 4:30 am until after midnight, and they run every 10 minutes at weekends, with some early morning trips on Saturdays and Sundays.",
        "Routes 60 and 199 form a cross-city loop between West End and the Teneriffe ferry terminal through the city and Fortitude Valley, and both are frequent all day. They are good examples of BUZ (bus upgrade zone) style routes: frequent enough to treat like a metro line."
      ],
      "timetable": {
        "system": "au/brisbane",
        "routes": [
          "M1",
          "M2",
          "60",
          "199"
        ],
        "caption": "Brisbane frequent bus routes: first and last service and frequency (timetable data built 7 December 2026)"
      }
    },
    {
      "heading": "CityCat and the Brisbane River ferries",
      "paragraphs": [
        "Brisbane's ferries are a genuine part of the transport network, not just a tourist ride. The CityCat (F1) runs along the river from Northshore Hamilton to UQ St Lucia every 15 minutes from about 5:30 am, finishing at about 10:15 pm on weeknights and 11:15 pm on Fridays and Saturdays. Cross-river ferries such as the F21 (Bulimba to Teneriffe) and the free CityHopper link the two banks, and they all cost the same 50 cent fare as the buses (the CityHopper is free)."
      ],
      "timetable": {
        "system": "au/brisbane",
        "routes": [
          "F1",
          "F11",
          "F12",
          "F21",
          "F22"
        ],
        "caption": "Brisbane ferry routes (timetable data built 7 December 2026)"
      },
      "after": [
        "Ferries are affected by river conditions and maintenance more often than buses, so check service alerts before relying on a ferry for a tight connection. During major floods the river ferries can be suspended for days, and replacement buses do not follow the same route, so allow plenty of extra time after heavy rain."
      ]
    },
    {
      "heading": "Gold Coast: the G:link tram and route 700",
      "paragraphs": [
        "On the Gold Coast, the G:link light rail (L1) runs from Helensvale to Burleigh Heads through Southport, Surfers Paradise and Broadbeach, every 7 minutes on weekdays and every 10 minutes at weekends. On Friday and Saturday nights it runs until nearly 5 am. Route 700 continues south along the coast from Burleigh to Tweed Heads and runs around the clock. Both use the same 50 cent Translink fare."
      ],
      "timetable": {
        "system": "au/brisbane",
        "routes": [
          "L1",
          "700"
        ],
        "caption": "Gold Coast tram and coastal bus (timetable data built 7 December 2026)"
      }
    },
    {
      "heading": "Brisbane's trains: how to read the timetable",
      "paragraphs": [
        "Queensland Rail runs the Translink train network across Brisbane, Ipswich, Logan, the Gold Coast, Redcliffe and the Sunshine Coast. In the official timetable data, trains are grouped by the two ends of each trip, such as Brisbane City to Airport or Caboolture to Springfield, rather than by line name. On Stopwatch you will see these as separate service patterns, which is why one line can appear under several codes.",
        "The simplest way to plan a train trip is to open the stop page for your station, which combines every pattern that calls there into one list of departures. On the busiest inner-city sections, trains from several lines combine to give a train every few minutes; on outer branches, trains can be 30 minutes apart off-peak.",
        "The airport line is a special case: Airtrain runs to the domestic and international terminals and charges an airport station access fee on top of the normal fare, so the 50 cent fare does not cover the whole trip. Check Airtrain's current fares before you travel."
      ]
    },
    {
      "heading": "Adelaide's tram and city buses",
      "paragraphs": [
        "The Glenelg tram runs from the beach at Glenelg through the city to the Royal Adelaide Hospital and the Entertainment Centre, every 10 minutes on weekdays from about 4:40 am until after midnight, and every 20 minutes at weekends. The Botanic Gardens to Entertainment Centre tram service adds extra trips through the city centre. Within the city centre, travel on the tram is free."
      ],
      "timetable": {
        "system": "au/adelaide",
        "routes": [
          "GLNELG",
          "BTANIC",
          "FESTVL"
        ],
        "caption": "Adelaide tram services (timetable data built 7 December 2026)"
      }
    },
    {
      "heading": "Adelaide's train lines",
      "paragraphs": [
        "Adelaide Metro's train lines radiate from Adelaide Railway Station. Most run every 30 minutes for most of the day, with extra trips in the peaks, and finish between midnight and about 1 am. The Belair line climbs into the Adelaide Hills, the Outer Harbor and Grange lines serve the western suburbs and the coast, and the Flinders line serves Flinders University and the Flinders Medical Centre. Weekend services start later, typically after 6 am, while the last trains at weekends leave at about the same time as on weekdays."
      ],
      "timetable": {
        "system": "au/adelaide",
        "routes": [
          "OUTHA",
          "BEL",
          "FLNDRS",
          "GRNG",
          "SEAFRD"
        ],
        "caption": "Adelaide Metro train lines (timetable data built 7 December 2026)"
      },
      "after": [
        "Adelaide's trains are less frequent than Melbourne's or Brisbane's inner lines, so the timetable matters even in the daytime. A missed train usually means a 30 minute wait, and on the Grange line at weekends it can be an hour."
      ]
    },
    {
      "heading": "Adelaide's Go Zone buses",
      "paragraphs": [
        "Go Zone corridors are Adelaide's high-frequency bus routes, marked on maps and at stops, with buses every 15 minutes or better on weekdays. Routes such as the G10 between Marion and Blair Athol run every 11 minutes on weekdays, and the O-Bahn busway routes to Tea Tree Plaza and Paradise give fast trips into the city. Outside the Go Zones, buses typically run every 30 minutes on weekdays and hourly on Sundays."
      ]
    },
    {
      "heading": "Two example days",
      "paragraphs": [
        "A Saturday in Brisbane: take the M2 from the Royal Brisbane and Women's Hospital into the city, where Saturday Metro services run every 10 minutes. Walk to the river and catch the CityCat F1 west to UQ St Lucia for the campus and lakes, then back east past the city to New Farm Park and Teneriffe; the CityCat runs every 15 minutes until about 11:15 pm on Saturdays. From Teneriffe, the 60 or 199 takes you back through Fortitude Valley and the city to West End for dinner. Four trips cost $2 in total, and no trip needs a timetable check before the evening.",
        "A weekday in Adelaide: start at the city end of the Glenelg tram, which runs every 10 minutes on weekdays, and ride to Glenelg for the beach and the jetty. Come back to the city in the afternoon and take a Belair train into the Adelaide Hills; the line runs roughly every 26 minutes on weekdays, so check the timetable for your return. In the evening, the tram runs until after midnight on weekdays, so dinner in the city and a late tram home to Glenelg is easy.",
        "In both examples, the frequent routes do the heavy lifting and the timetable only matters for the one less frequent leg: the Belair train in Adelaide and, late at night, the CityCat in Brisbane. Building a day around the frequent network is the simplest way to avoid long waits in either city."
      ]
    },
    {
      "heading": "How Stopwatch shows these networks",
      "paragraphs": [
        "Each route page on Stopwatch shows the whole day's timetable for each day type on one screen, with the next departures at the top and a map of the route. Stop pages combine every route that calls at a stop, which is the easiest way to see all your options at a busy interchange such as King George Square, Roma Street or Adelaide Railway Station.",
        "Timetable data is refreshed regularly from the official feeds, and the date the data was built is shown on every page. When Translink or Adelaide Metro publish a timetable change in advance, Stopwatch shows a notice of the upcoming change on the system and route pages, so you know when to check again."
      ]
    },
    {
      "heading": "Planning tips for both cities",
      "list": [
        "Use the frequent routes for spontaneous trips and check the timetable for everything else.",
        "Check Sunday first departures. Many suburban routes in both cities start after 7 or 8 am on Sundays.",
        "Look for upcoming timetable changes. Translink's data shows a change on 12 December 2026 and Adelaide Metro's on 22 December 2026; Stopwatch flags these on the system pages.",
        "Tap on and tap off. Both cities use smart cards and contactless payment, and tapping off in Brisbane avoids a default fare.",
        "Allow extra time on special event days. Football, concerts and the Ekka in Brisbane and the Fringe and AFL in Adelaide add crowds and sometimes special services."
      ]
    },
    {
      "heading": "Fares in brief",
      "paragraphs": [
        "Brisbane and South East Queensland charge a flat 50 cent fare on every Translink bus, train, tram and ferry, with the CityHopper ferry free and an extra access fee at the airport stations. Adelaide charges a time-based fare on MetroCARD or contactless, cheaper outside peak times, and paper tickets were withdrawn on 20 February 2026. For full details, see the Australian fares guide linked below."
      ]
    },
    {
      "heading": "Late nights and weekends",
      "paragraphs": [
        "Both cities thin out late at night. In Brisbane, the G:link and the coastal 700 run late or through the night at weekends, and the Metro routes run until after midnight. In Adelaide, trains and the tram finish between midnight and about 1 am, and only a few bus routes run later, so check the last departure on your route before a late night out.",
        "At weekends, expect most suburban routes in both cities to drop from half-hourly to hourly, and to start later on Sunday. Frequent corridors keep running but at lower frequency, typically every 10 to 20 minutes instead of every 5 to 10."
      ]
    },
    {
      "heading": "Accessibility",
      "paragraphs": [
        "Most buses in both cities are low-floor and wheelchair accessible, and the Glenelg tram, G:link and Brisbane Metro vehicles have level boarding at stops. Not every train station is step-free, and some older stations in both cities have ramps or lifts only on one platform, so check the station page on Translink or Adelaide Metro before you travel if you need step-free access. CityCat ferries have ramps, but boarding can be harder at low tide at some terminals."
      ]
    }
  ],
  "faq": [
    [
      "How often does the Brisbane Metro run?",
      "M1 and M2 run every 5 minutes on weekdays and every 10 minutes at weekends, from about 4:30 am until after midnight."
    ],
    [
      "What time does the last CityCat leave?",
      "The CityCat F1 finishes at about 10:15 pm Monday to Thursday and about 11:15 pm on Fridays and Saturdays, according to the current timetable data."
    ],
    [
      "Is the Adelaide tram free?",
      "Travel on the tram within the Adelaide city centre is free. Trips beyond the city, such as to Glenelg, need a normal Adelaide Metro fare."
    ],
    [
      "How often do Adelaide trains run?",
      "Most Adelaide train lines run every 30 minutes for most of the day, with extra trips in the peaks, and finish between midnight and about 1 am."
    ],
    [
      "Do Brisbane buses run on Christmas Day?",
      "Most Translink services run a Sunday or reduced timetable on public holidays, and some routes do not run on Christmas Day. Check the holiday timetable on Translink before you travel."
    ],
    [
      "What is a Go Zone in Adelaide?",
      "A Go Zone is a corridor where Adelaide Metro buses run every 15 minutes or better on weekdays, so you can turn up and go without checking the timetable."
    ],
    [
      "Why does one Brisbane train line show several codes?",
      "Translink's timetable data groups trains by the two ends of each trip, so one line can appear as several service patterns. Open your station's stop page to see every train that calls there."
    ]
  ],
  "related": [
    {
      "label": "Brisbane Translink timetables",
      "href": "/au/brisbane"
    },
    {
      "label": "Brisbane Metro M1 timetable",
      "href": "/au/brisbane/route-m1"
    },
    {
      "label": "CityCat F1 timetable",
      "href": "/au/brisbane/route-f1"
    },
    {
      "label": "Adelaide Metro timetables",
      "href": "/au/adelaide"
    },
    {
      "label": "Glenelg tram timetable",
      "href": "/au/adelaide/route-glnelg"
    },
    {
      "label": "Australian transit fares guide",
      "href": "/guides/australia-myki-50c-fares"
    }
  ],
  "sources": [
    {
      "label": "Translink: timetables and network",
      "url": "https://translink.com.au/"
    },
    {
      "label": "Brisbane City Council: Brisbane Metro",
      "url": "https://www.brisbane.qld.gov.au/traffic-and-transport/public-transport/brisbane-metro"
    },
    {
      "label": "Adelaide Metro",
      "url": "https://www.adelaidemetro.com.au/"
    },
    {
      "label": "Translink and Adelaide Metro GTFS data (via Stopwatch)",
      "url": "https://stopwatchtimetables.com/about",
      "note": "source of every service time on this page"
    }
  ],
  "readTime": "9 min read"
};
