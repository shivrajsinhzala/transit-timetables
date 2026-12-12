// Rider guide: /guides/melbourne-ptv-trains-buses-skybus
export default {
  "slug": "melbourne-ptv-trains-buses-skybus",
  "category": "Travel Planning",
  "cc": "au",
  "order": 6,
  "updated": "12 December 2026",
  "modified": "2026-12-12",
  "title": "Melbourne Trains, Buses, SkyBus and V/Line Guide | Stopwatch",
  "description": "How Melbourne's trains, SmartBuses, SkyBus and V/Line fit together: frequencies, first and last services, airport options, all-night trains and fares.",
  "h1": "Melbourne's trains, buses, SkyBus and V/Line: how they fit together",
  "lede": "Trams get the attention, but most of Melbourne travels by train and bus. Sixteen metropolitan train lines radiate from the city loop, hundreds of bus routes fill the gaps, SkyBus links the airports, and V/Line runs to Geelong, Ballarat, Bendigo and beyond. This guide uses the timetable data behind Stopwatch's route pages to show how often each runs, when the first and last services go, and how fares work across them.",
  "highlights": [
    {
      "label": "Busiest train line",
      "value": "Sunbury, every 5 min",
      "note": "The Sunbury line, through the Metro Tunnel, runs every 5 minutes on weekdays."
    },
    {
      "label": "Weekend nights",
      "value": "Trains all night",
      "note": "On Friday and Saturday nights trains run through the night on all 16 lines."
    },
    {
      "label": "SkyBus to the city",
      "value": "Every 10 min, 4 am to 1 am",
      "note": "Melbourne Airport to Southern Cross, every day."
    },
    {
      "label": "Fares",
      "value": "Half price until 31 Dec",
      "note": "Myki daily cap $5.70 full fare until 31 December 2026; SkyBus is separate."
    }
  ],
  "sections": [
    {
      "heading": "The short version",
      "paragraphs": [
        "Melbourne's metropolitan trains, trams and buses share one fare system, Myki, with a 2-hour fare and a daily cap. Trains are the fastest way across the city: most lines run every 8 to 12 minutes on weekdays and every 10 to 20 minutes at weekends, and on Friday and Saturday nights they run all night. Buses fill the gaps, with SmartBus routes running every 15 minutes or so on major roads.",
        "SkyBus is a separate, private service to Melbourne Airport and Avalon Airport, with its own fares. V/Line runs regional trains and coaches on Myki, with frequent trains to Geelong and Ballarat and less frequent ones further out.",
        "Fares are half price across Victoria until 31 December 2026, and children and teenagers under 18 travel free. Everything below is from operators' published timetable data, built into Stopwatch on 7 December 2026; Melbourne's trains have a new timetable from 30 December 2026."
      ]
    },
    {
      "heading": "Metropolitan trains: how often they run",
      "paragraphs": [
        "Melbourne has 16 metropolitan train lines. The Sunbury line, which runs through the new Metro Tunnel with the Cranbourne and Pakenham lines, is the most frequent, every 5 minutes on weekdays. The Werribee, Pakenham, Frankston, Craigieburn and Mernda lines run every 6 to 9 minutes on weekdays. At weekends most lines run every 10 to 20 minutes."
      ],
      "timetable": {
        "system": "au/melbourne-trains",
        "routes": [
          "route-sunbury",
          "route-frankston",
          "route-werribee",
          "route-pakenham",
          "route-craigieburn",
          "route-lilydale",
          "route-glen-waverley",
          "route-sandringham"
        ],
        "caption": "Melbourne train lines: first and last service and frequency (timetable data built 7 December 2026)"
      },
      "after": [
        "Look at the Saturday and Sunday columns: first trains around 3 am are the all-night service continuing from Friday and Saturday nights. On Sunday night there is no all-night service, and the last trains leave around midnight."
      ]
    },
    {
      "heading": "All-night weekend trains",
      "paragraphs": [
        "On Friday and Saturday nights, every metropolitan line runs through the night, roughly hourly on most lines after the normal evening service ends, as part of the Night Network. Late-night trains on Friday continue until 2 to 3 am, and the first Saturday trains start around 3 am. The same pattern applies on Saturday night into Sunday. Night Network trams and buses connect with the trains.",
        "On weeknights, last trains leave the city between about 11:30 pm and 12:30 am. Check the exact last train on your line's route page before a late night midweek."
      ]
    },
    {
      "heading": "Getting to Melbourne Airport",
      "paragraphs": [
        "Melbourne Airport has no train yet, so the main options are SkyBus and SmartBus 901. SkyBus runs non-stop between the airport and Southern Cross Station every 10 minutes from about 4 am to 1 am every day. It is the fastest public transport option to the CBD, but it is a private service with its own fare, not covered by the Myki daily cap or the half-price offer.",
        "SkyBus also runs from the airport to Sunshine station every 30 minutes, to the eastern suburbs on the Eastern Express, and to Frankston. A separate SkyBus service runs between Avalon Airport and the city to meet flights.",
        "SmartBus 901 runs from Frankston to the airport via Broadmeadows station. It is part of the Myki system, so normal fares and the daily cap apply, which makes it much cheaper than SkyBus, though slower. Change to the train at Broadmeadows for the city.",
        "Whichever you choose, check the last service if your flight lands late. SkyBus to the city runs until about 1 am. On Friday and Saturday nights the 901 runs through the night, but on Sundays its last trip is about 9:15 pm, and from Monday to Thursday around midnight. A taxi or rideshare is the only option for very late arrivals on those nights."
      ],
      "timetable": {
        "system": "au/skybus",
        "routes": [
          "skybus-melbourne-airport-melbourne-city",
          "skybus-melbourne-airport-sunshine-railway-station",
          "skybus-eastern-express",
          "skybus-melbourne-airport-frankston",
          "skybus-avalon-airport-melbourne-city"
        ],
        "caption": "SkyBus routes (timetable data built 7 December 2026)"
      }
    },
    {
      "heading": "Buses and SmartBus routes",
      "paragraphs": [
        "Melbourne has more than 450 bus routes on Stopwatch. Most run every 20 to 40 minutes, but a core of busy routes runs much more often. The SmartBus routes are long orbital or radial routes on major roads, such as the 901 from Frankston to the airport, the 903 from Altona to Mordialloc and the 907 from the city to Mitcham via the Eastern Freeway. The busiest bus in the city is the 601 shuttle between Huntingdale station and Monash University, which runs every 3 minutes on weekdays during semester."
      ],
      "timetable": {
        "system": "au/melbourne-buses",
        "routes": [
          "601",
          "901",
          "903",
          "907",
          "246",
          "235"
        ],
        "caption": "Busy Melbourne bus routes (timetable data built 7 December 2026)"
      },
      "after": [
        "Several SmartBus routes, including the 901 and 907, run through the night on Friday and Saturday nights. On Sundays, many bus routes finish earlier, around 9 pm on the 901 and 903, so check the last bus before relying on it."
      ]
    },
    {
      "heading": "V/Line regional trains",
      "paragraphs": [
        "V/Line runs regional trains to Geelong, Ballarat, Bendigo, Traralgon, Seymour and Shepparton, and longer routes to Warrnambool, Ararat, Swan Hill, Echuca, Albury and Bairnsdale. The Geelong line is the busiest, with trains every 19 to 20 minutes for much of the day and services from about 4:30 am to 1 am. Ballarat trains run every 20 minutes on weekdays and every 40 minutes at weekends. Further out, there are only a few trains a day, for example about 10 a day to Warrnambool and Ararat, so the timetable is essential and a missed train can mean a wait of several hours."
      ],
      "timetable": {
        "system": "au/vline-trains",
        "routes": [
          "route-geelong",
          "route-ballarat-ballarat-wendouree-melbourne-via-melton",
          "route-bendigo",
          "route-traralgon-traralgon-melbourne-via-morwell-moe-pakenham",
          "route-seymour-seymour-melbourne-via-broadmeadows"
        ],
        "caption": "V/Line's main regional lines (timetable data built 7 December 2026)"
      },
      "after": [
        "V/Line trains use Myki for most short and medium trips, with fares based on zones. Longer trips need a booked ticket or reservation, especially on weekends and holidays. V/Line coaches connect with trains to towns without a railway."
      ]
    },
    {
      "heading": "Fares across trains, buses and V/Line",
      "paragraphs": [
        "Metropolitan trains, trams and buses share a 2-hour fare and a daily cap, so you pay once for a trip that combines them. From 1 June to 31 December 2026, fares are half price: the full-fare daily cap is $5.70 and the concession cap $2.85. From 1 January 2027, the full-fare cap returns to $11.40. Under-18s travel free all year. Early bird travel makes metropolitan train trips free if you touch off before 7:15 am on a weekday, subject to conditions.",
        "On trains you touch on and touch off; on trams and buses you only touch on. V/Line fares depend on zones and distance, and were also half price until 31 December 2026. SkyBus is separate and not covered by any of these offers."
      ],
      "table": {
        "caption": "What you pay, December 2026",
        "head": [
          "Service",
          "How you pay",
          "Covered by daily cap?"
        ],
        "rows": [
          [
            "Metro trains, trams, buses",
            "Myki, Mobile Myki, contactless where accepted",
            "Yes"
          ],
          [
            "SmartBus 901 to the airport",
            "Myki",
            "Yes"
          ],
          [
            "V/Line trains and coaches (short trips)",
            "Myki",
            "Zone-based, regional caps"
          ],
          [
            "V/Line long-distance",
            "Booked ticket",
            "No"
          ],
          [
            "SkyBus",
            "SkyBus ticket or contactless",
            "No"
          ]
        ]
      }
    },
    {
      "heading": "The Metro Tunnel",
      "paragraphs": [
        "The Metro Tunnel takes Sunbury, Cranbourne and Pakenham line trains under the CBD through new stations at Arden, Parkville, State Library, Town Hall and Anzac, freeing up space in the City Loop. Parkville station serves the university and hospital precinct, Anzac station connects with the St Kilda Road trams, and State Library and Town Hall connect with Melbourne Central and Flinders Street. That is why the Sunbury line now runs every 5 minutes on weekdays."
      ]
    },
    {
      "heading": "Weekday peaks and the City Loop",
      "paragraphs": [
        "On weekdays, trains are busiest inbound between about 7:30 and 9 am and outbound between about 4:30 and 6:30 pm. Most lines add extra trains in the peaks, and some run express between the suburbs and the city, skipping stops. Check the stopping pattern on the route page or departure board if you need a smaller station.",
        "The City Loop is the underground ring through Parliament, Melbourne Central and Flagstaff stations, plus Southern Cross and Flinders Street on the surface. Trains on most lines either go around the Loop or run direct to Flinders Street, and the direction of the Loop can change by time of day. If you need a particular CBD station, check the destination on the platform display before boarding. Sunbury, Cranbourne and Pakenham trains now use the Metro Tunnel instead of the Loop."
      ]
    },
    {
      "heading": "Planned works and replacement buses",
      "paragraphs": [
        "Melbourne has had a busy programme of rail works for several years: level crossing removals, station rebuilds, the Metro Tunnel and signalling upgrades. When a line is closed for works, replacement buses run, usually stopping at or near each station but taking longer than the train. Works are often scheduled for weekends, evenings and the summer holidays, when fewer people travel.",
        "Planned works are not always reflected in the regular timetable data, so before a weekend or holiday trip, check Transport Victoria's disruption updates for your line. If buses are replacing trains, allow at least an extra 30 minutes, more for longer trips, and check whether the replacement buses run express or all stations."
      ]
    },
    {
      "heading": "Regional coaches",
      "paragraphs": [
        "V/Line coaches reach towns that have no railway or where trains are infrequent, and many connect with trains at Geelong, Ballarat, Bendigo and other hubs. Stopwatch shows V/Line coach timetables and the Victoria regional bus networks in towns such as Geelong, Ballarat and Bendigo. Coaches often run only a few times a day, so check the timetable and connections carefully, and book where required."
      ]
    },
    {
      "heading": "Example trips",
      "paragraphs": [
        "From the airport to a CBD hotel: SkyBus to Southern Cross, then a free tram inside the Free Tram Zone. The SkyBus fare is separate, and the tram is free.",
        "From the airport on a budget: SmartBus 901 to Broadmeadows, then a Craigieburn line train to the city. Normal Myki fares apply, and the daily cap limits the cost.",
        "A day trip to Geelong: a V/Line train from Southern Cross, every 20 minutes or so for much of the day and about an hour each way, with Myki fares at half price until 31 December 2026.",
        "A Saturday night out in the city from the suburbs: take the train in and come home on the all-night service, roughly hourly after the evening service ends."
      ]
    },
    {
      "heading": "Accessibility",
      "paragraphs": [
        "Many Melbourne train stations have step-free access, and the newer Metro Tunnel stations are fully accessible; at others, check for lifts and ramps before you travel. Boarding assistance with a ramp is usually available at the front of the train. Buses are low-floor with ramps. SkyBus coaches are wheelchair accessible, and V/Line trains have accessible carriages, though booking assistance in advance is recommended for longer trips. Check each station's accessibility details on the Transport Victoria website before you travel."
      ]
    },
    {
      "heading": "Tips",
      "list": [
        "Check the line, not just the platform: several lines share platforms in the City Loop and the Metro Tunnel.",
        "Touch off at the end of train trips to be charged the right fare and avoid a default fare.",
        "Plan Sunday trips carefully: buses start later and finish earlier, and there is no all-night service on Sunday night.",
        "Book V/Line long-distance trips ahead in busy periods, especially around Christmas and long weekends.",
        "Allow extra time for the airport: SkyBus can be slowed by freeway traffic at peak times.",
        "Check for planned works: buses often replace trains on weekends and during summer holidays.",
        "Use the departure boards at stations: they show the next trains, their stopping patterns and any delays in real time, which the planned timetable cannot."
      ]
    }
  ],
  "faq": [
    [
      "How often do Melbourne trains run?",
      "Most lines run every 6 to 12 minutes on weekdays and every 10 to 20 minutes at weekends. The Sunbury line runs every 5 minutes on weekdays."
    ],
    [
      "Do Melbourne trains run all night?",
      "Yes, on Friday and Saturday nights. All metropolitan lines run through the night as part of the Night Network, typically about every hour after normal service ends. There is no all-night service on Sunday to Thursday nights."
    ],
    [
      "How do I get from Melbourne Airport to the city?",
      "SkyBus runs non-stop to Southern Cross Station every 10 minutes from about 4 am to 1 am. A cheaper option is SmartBus 901 to Broadmeadows station and then a train, on normal Myki fares."
    ],
    [
      "Is SkyBus covered by Myki?",
      "No. SkyBus is a private service with its own fare and is not part of the Myki daily cap or the half-price offer."
    ],
    [
      "How often do V/Line trains run to Geelong?",
      "Every 19 to 20 minutes for much of the day on weekdays, according to the current timetable data, from about 4:30 am to 1 am."
    ]
  ],
  "related": [
    {
      "label": "Melbourne train timetables",
      "href": "/au/melbourne-trains"
    },
    {
      "label": "Melbourne bus timetables",
      "href": "/au/melbourne-buses"
    },
    {
      "label": "SkyBus timetables",
      "href": "/au/skybus"
    },
    {
      "label": "V/Line train timetables",
      "href": "/au/vline-trains"
    },
    {
      "label": "Melbourne tram fares for visitors",
      "href": "/guides/melbourne-myki-tram-fares-visitors"
    },
    {
      "label": "Airport buses and trains guide",
      "href": "/guides/airport-bus-rail-connections"
    }
  ],
  "sources": [
    {
      "label": "Transport Victoria: fares and myki",
      "url": "https://transport.vic.gov.au/tickets/fares"
    },
    {
      "label": "V/Line: half-price travel from 1 June 2026",
      "url": "https://www.vline.com.au/News-Alerts/News-Articles/2026/March/Free-public-transport-across-Victoria"
    },
    {
      "label": "SkyBus",
      "url": "https://www.skybus.com.au/"
    },
    {
      "label": "Victorian GTFS timetable data (DTP, CC BY 4.0)",
      "url": "https://discover.data.vic.gov.au/dataset/timetable-and-geographic-information-gtfs",
      "note": "source of every service time on this page"
    }
  ],
  "readTime": "9 min read"
};
