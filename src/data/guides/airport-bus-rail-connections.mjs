// Rider guide: /guides/airport-bus-rail-connections
export default {
  "slug": "airport-bus-rail-connections",
  "category": "Travel Planning",
  "order": 9,
  "updated": "12 December 2026",
  "modified": "2026-12-12",
  "title": "Airport Buses and Trains: First and Last Times | Stopwatch",
  "description": "First and last public buses and trains to Melbourne, Toronto, Dublin, Adelaide and Victoria BC airports, how often they run, and how to plan an early flight.",
  "h1": "Early and late airport buses and trains: first and last services",
  "lede": "An early flight or a late landing is where public transport to the airport either saves you a taxi fare or leaves you stranded. This guide uses the timetable data behind Stopwatch's route pages to show when the airport buses and trains in Melbourne, Toronto, Dublin, Adelaide and Victoria BC start and finish, how often they run, and how to plan a trip that gets you to the gate on time.",
  "highlights": [
    {
      "label": "Earliest start",
      "value": "About 4:00 am",
      "note": "Melbourne's Skybus to the city runs from 4:00 am; Toronto's 900 starts at 5:15 am on weekdays."
    },
    {
      "label": "Latest finish",
      "value": "After 2:00 am",
      "note": "Toronto's 900 and 906 run until after 2 am every night; Dublin's 41 runs through the night."
    },
    {
      "label": "Most frequent",
      "value": "Every 9 to 10 min",
      "note": "Skybus Melbourne City and TTC 900 at their busiest."
    },
    {
      "label": "Watch out",
      "value": "Sunday mornings",
      "note": "Several airport routes start two hours later on Sundays."
    }
  ],
  "sections": [
    {
      "heading": "The short version",
      "paragraphs": [
        "Most big-city airports covered by Stopwatch have at least one public route that starts before 5:30 am and runs past 11 pm, which covers the majority of flights. The gaps are at the edges: the first departure of the day, Sunday mornings, and the last hour of the night, when routes thin out from every 10 or 15 minutes to every 30 or 60.",
        "The safest plan for an early flight is to look up the first departure from your stop, not from the start of the route, add the full running time, and then compare the arrival with the airline's bag-drop deadline. If the first bus arrives less than about 75 minutes before an international departure, or 45 minutes before a domestic one, a taxi or rideshare for that one trip is usually the better bet.",
        "Every time on this page comes from the official timetable data published by each operator, the same data that drives Stopwatch's route pages. The tables below are generated from that data each time the site is built, so they move when the operators change their timetables."
      ]
    },
    {
      "heading": "Melbourne: Skybus, SmartBus 901 and the Airport West buses",
      "paragraphs": [
        "Melbourne Airport has no train yet. The airport rail link is under construction, so the main options are the privately run Skybus coaches and a handful of ordinary Myki buses. Skybus Melbourne City runs every day between the airport and Southern Cross Station, with the first departure at 4:00 am and the last at about 1:00 am, roughly every 10 minutes at the busiest times. It is a separate ticket: Myki is not accepted, and the adult one-way fare was $25.90 when we checked in December 2026, with cheaper return and online fares.",
        "The cheapest way in is SmartBus 901, which links the airport with Broadmeadows Station and continues across the suburbs to Frankston. It uses a normal Myki or contactless fare, so with the Victorian fare cap it costs a fraction of Skybus. On Friday and Saturday nights the 901 runs almost all night, but on Sundays it stops at about 9:15 pm, which matters for anyone landing late at the weekend. Routes 478 and 479 link the airport with Airport West and Sunbury, but they are hourly and finish in the early evening."
      ],
      "timetable": {
        "system": "au/skybus",
        "routes": [
          "skybus-melbourne-airport-melbourne-city",
          "skybus-melbourne-airport-frankston",
          "skybus-avalon-airport-melbourne-city"
        ],
        "caption": "Skybus: first and last departures and frequency (timetable data built 7 December 2026)"
      },
      "after": [
        "Avalon Airport, used by some Jetstar and international flights, is served by a Skybus that is timed around flights rather than running to a fixed frequency, so always check the departure that matches your flight. Frankston Skybus is hourly on weekdays and finishes around 8 pm, which suits daytime flights to and from the Mornington Peninsula but not late arrivals."
      ]
    },
    {
      "heading": "Melbourne's Myki buses to the airport",
      "paragraphs": [
        "If you are travelling light and want to save money, the SmartBus 901 is worth knowing. It is the only Myki route that runs late enough for most evening arrivals, and on Friday and Saturday nights it continues into the early morning."
      ],
      "timetable": {
        "system": "au/melbourne-buses",
        "routes": [
          "901",
          "478",
          "479"
        ],
        "caption": "Melbourne Myki buses serving Melbourne Airport (timetable data built 7 December 2026)"
      }
    },
    {
      "heading": "Toronto Pearson: TTC 900 and 906 and the UP Express",
      "paragraphs": [
        "Toronto Pearson is one of the best-served airports in this guide for late arrivals. The TTC's 900 Airport Express links Terminal 1 with Kipling Station on Line 2 and runs from about 5:15 am on weekdays until about 2:24 am, every 9 to 10 minutes for most of the day. The 906 Airport-Humber College Express covers the north-west and also runs until after 1:30 am. Both take a standard TTC fare, and you can pay with a Presto card or a contactless bank card, so they are by far the cheapest option.",
        "The UP Express train runs from Terminal 1 to Union Station downtown in about 25 minutes and is faster for downtown hotels, at a higher fare. For very early or very late flights, after the subway closes, the TTC's overnight network takes over; check the night routes on Stopwatch's Toronto pages before you travel."
      ],
      "timetable": {
        "system": "ca/toronto",
        "routes": [
          "900",
          "906"
        ],
        "caption": "TTC airport routes: first and last departures and frequency (timetable data built 6 December 2026)"
      },
      "after": [
        "Sunday is the day to watch: the 900 does not start until about 7:30 am on Sunday mornings, two hours later than on weekdays. For a Sunday morning flight, plan on the UP Express or a taxi for the first leg."
      ]
    },
    {
      "heading": "Dublin Airport: Dublin Bus, Go-Ahead and Bus Eireann",
      "paragraphs": [
        "Dublin Airport has no rail link, but it has a dense bus network. Dublin Bus route 16 runs from Ballinteer through the city centre to the airport from 05:30 to 23:30, every 12 minutes on weekdays. Route 41 runs between Swords and Lower Abbey Street, past the airport, and is one of the few Dublin routes that runs right through the night. Go-Ahead Ireland's 102 links the airport with Sutton DART station every 30 minutes, and Bus Eireann's intercity routes, including route 2 to Wexford and routes 22 and 23 to the north-west, call at the airport throughout the day and night.",
        "All the Dublin Bus and Go-Ahead routes take Leap Card and the TFI 90-minute fare, which lets you change to another bus, Luas or DART within 90 minutes for one fare. Private express coaches also serve the airport with luggage space and fewer stops, at a higher fare."
      ],
      "timetable": {
        "system": "ie/dublin-bus",
        "routes": [
          "16",
          "41"
        ],
        "caption": "Dublin Bus routes serving Dublin Airport (timetable data built 6 December 2026)"
      },
      "after": [
        "Route 41's all-night pattern makes it the default for arrivals after midnight. Check the exact night departures from your stop, because night frequencies drop to every 30 to 60 minutes."
      ]
    },
    {
      "heading": "Adelaide Airport: the J1 and J2 Go Zone routes",
      "paragraphs": [
        "Adelaide Airport is about 7 km from the city centre, and the J routes connect it with the city, Glenelg and the north. The J1 runs from Elizabeth Interchange through the city to the airport and Glenelg, from about 5:30 am to 10 pm, every 30 minutes on weekdays and hourly at weekends. The J2 links the airport with Greenwith and Harbour Town. Fares use the normal Adelaide Metro system, with MetroCARD or contactless payment, and paper tickets were retired in February 2026."
      ],
      "timetable": {
        "system": "au/adelaide",
        "routes": [
          "J1",
          "J1A",
          "J2"
        ],
        "caption": "Adelaide Metro airport routes (timetable data built 7 December 2026)"
      },
      "after": [
        "The last J1 at about 10 pm is earlier than many interstate arrivals. For a flight landing after 9:30 pm, a taxi or rideshare is the realistic option."
      ]
    },
    {
      "heading": "Victoria BC: routes 87 and 88 to Victoria International",
      "paragraphs": [
        "Victoria International Airport sits on the Saanich Peninsula near Sidney, a long way from downtown Victoria. BC Transit routes 87 and 88 connect the airport with Sidney and the Swartz Bay ferry area, where you can change for the frequent routes to downtown. On weekdays route 88 runs only about every two hours, so it is best treated as a connection you plan around rather than a turn-up-and-go service."
      ],
      "timetable": {
        "system": "ca/victoria",
        "routes": [
          "87",
          "88",
          "88A"
        ],
        "caption": "BC Transit Victoria routes serving the airport (timetable data built 6 December 2026)"
      }
    },
    {
      "heading": "How to plan an early-morning flight by public transport",
      "list": [
        "Find the first departure from your own stop, not the route's first departure, by opening the route page and choosing your stop.",
        "Add the full scheduled running time to the airport, plus 10 minutes for delays at that hour.",
        "Compare the arrival with the airline's bag-drop or check-in deadline, not the departure time. Many airlines close bag drop 45 minutes before domestic flights and 60 minutes before international flights.",
        "Check the day type. The first departure on Saturday and especially Sunday is often one to two hours later than on weekdays.",
        "Check for planned works. Rail replacement buses and diversions are common on weekends and holidays.",
        "Keep a fallback. Note the number of a taxi company or have a rideshare app ready in case the first service is cancelled, and know which nearby stop has the next-best route."
      ]
    },
    {
      "heading": "How to get home after a late landing",
      "paragraphs": [
        "Late arrivals are harder than early departures, because delays push you past the last service. Before you fly, look up the last departure on the route you plan to use and the one after it on any backup route. If your flight is due within an hour of the last service, assume you may miss it.",
        "Night routes help in a few cities: Dublin's 41 runs through the night, Toronto's 900 runs until about 2:24 am and the TTC night network continues after that, and Melbourne's SmartBus 901 runs almost all night on Friday and Saturday. Elsewhere, the realistic options after the last bus are a taxi, rideshare or a pre-booked shuttle."
      ]
    },
    {
      "heading": "Luggage, fares and what to expect on board",
      "paragraphs": [
        "Public airport buses are ordinary city buses with limited luggage space. A carry-on and a medium suitcase are fine; two large suitcases at rush hour are not. Dedicated airport services such as Skybus have luggage racks and are designed for travellers. Most city buses take contactless bank cards or the local smart card, so you do not need cash, but check the payment options for private coaches before you travel."
      ],
      "table": {
        "caption": "How to pay on each airport route",
        "head": [
          "City",
          "Route",
          "How to pay"
        ],
        "rows": [
          [
            "Melbourne",
            "Skybus",
            "Skybus ticket (online, kiosk or contactless at the stop); Myki not accepted"
          ],
          [
            "Melbourne",
            "SmartBus 901, 478, 479",
            "Myki or contactless, normal Victorian fares and daily cap"
          ],
          [
            "Toronto",
            "TTC 900, 906",
            "Presto, contactless bank card or TTC fare"
          ],
          [
            "Toronto",
            "UP Express",
            "Presto, contactless or UP ticket, higher fare"
          ],
          [
            "Dublin",
            "Dublin Bus 16, 41; Go-Ahead 102",
            "Leap Card, contactless or cash fare; TFI 90-minute fare applies"
          ],
          [
            "Adelaide",
            "J1, J1A, J2",
            "MetroCARD or contactless; paper tickets retired February 2026"
          ],
          [
            "Victoria BC",
            "87, 88",
            "Umo app or card, or BC Transit fare"
          ]
        ]
      }
    },
    {
      "heading": "Public holidays, Christmas and timetable changes",
      "paragraphs": [
        "Airport routes are some of the few services that keep running on public holidays, but they often switch to a Sunday or holiday timetable. In Melbourne, Toronto and Dublin that usually means a later first departure and lower frequency in the morning. On Christmas Day some city buses do not run at all, while dedicated airport services such as Skybus normally keep operating. Always check the holiday timetable for your date, not the normal weekday one.",
        "Timetables also change several times a year. Operators publish new timetables for school terms, summer and winter, and when roadworks or rail replacement buses are planned. Stopwatch shows the date each system's data was built, and flags upcoming timetable changes on the route page when the operator has published them, so check the route page close to your travel date.",
        "If you are connecting from a regional city, remember that regional coaches and trains run far less often than city routes. A regional coach that reaches the city at 7 am will not help with a 6 am flight, and the first regional service of the day can be several hours later on a Sunday. In those cases an airport hotel the night before is often cheaper than a long taxi ride."
      ]
    },
    {
      "heading": "When a taxi or shuttle is the better choice",
      "paragraphs": [
        "Public transport is not always the right answer. A taxi or rideshare is usually worth it when you are travelling as a group of three or four, because the per-person cost falls below the combined bus fares; when the first public service arrives too close to your bag-drop deadline; when you have bulky luggage, small children or limited mobility; and when your flight lands within an hour of the last departure."
      ]
    }
  ],
  "faq": [
    [
      "What time does the first Skybus leave Melbourne Airport?",
      "The Skybus Melbourne City service runs from 4:00 am to about 1:00 am every day, roughly every 10 minutes at the busiest times, according to the current timetable data."
    ],
    [
      "Can I use Myki on Skybus?",
      "No. Skybus is a separately ticketed private service. Myki and the Victorian fare cap apply to SmartBus 901 and other public buses to the airport."
    ],
    [
      "How late does the TTC 900 Airport Express run?",
      "Until about 2:24 am every night, with service starting around 5:15 am on weekdays and around 7:30 am on Sundays."
    ],
    [
      "Is there a bus from Dublin Airport after midnight?",
      "Yes. Dublin Bus route 41 runs through the night between Swords, the airport and Lower Abbey Street, less frequently than in the daytime."
    ],
    [
      "How early should I arrive at the airport if I take public transport?",
      "Aim to arrive at least 2 hours before an international flight and 90 minutes before a domestic flight, and make sure your first bus or train arrives before the bag-drop deadline even if it runs late."
    ]
  ],
  "related": [
    {
      "label": "Skybus Melbourne Airport to Melbourne City timetable",
      "href": "/au/skybus/skybus-melbourne-airport-melbourne-city"
    },
    {
      "label": "TTC 900 Airport Express timetable",
      "href": "/ca/toronto/route-900"
    },
    {
      "label": "Dublin Bus 16 timetable",
      "href": "/ie/dublin-bus/route-16"
    },
    {
      "label": "Adelaide J1 timetable",
      "href": "/au/adelaide/route-j1"
    },
    {
      "label": "Last Bus and Night Service Finder",
      "href": "/last-bus"
    }
  ],
  "sources": [
    {
      "label": "Skybus: timetables and fares",
      "url": "https://www.skybus.com.au/",
      "note": "Skybus fares"
    },
    {
      "label": "TTC: Airport service",
      "url": "https://www.ttc.ca/riding-the-ttc/Airport-service"
    },
    {
      "label": "UP Express",
      "url": "https://www.upexpress.com/"
    },
    {
      "label": "Dublin Airport: buses and coaches",
      "url": "https://www.dublinairport.com/to-and-from-the-airport/buses-and-coaches"
    },
    {
      "label": "Adelaide Metro: Adelaide Airport",
      "url": "https://www.adelaidemetro.com.au/"
    },
    {
      "label": "BC Transit Victoria",
      "url": "https://www.bctransit.com/victoria/"
    },
    {
      "label": "Operators' GTFS timetable data (via Stopwatch)",
      "url": "https://stopwatchtimetables.com/about",
      "note": "source of every service time on this page"
    }
  ],
  "readTime": "9 min read"
};
