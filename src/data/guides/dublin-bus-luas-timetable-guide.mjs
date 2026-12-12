// Rider guide: /guides/dublin-bus-luas-timetable-guide
export default {
  "slug": "dublin-bus-luas-timetable-guide",
  "category": "Dublin Buses and Trams",
  "cc": "ie",
  "order": 15,
  "published": "2026-12-12",
  "updated": "12 December 2026",
  "modified": "2026-12-12",
  "title": "Dublin Bus and Luas Times: First, Last, 24-Hour | Stopwatch",
  "description": "First and last Luas trams, Dublin's 24-hour bus routes, how often buses run at night and on Sundays, and the Christmas 2026 timetable change.",
  "h1": "Dublin Bus and Luas timetables: first trams, last buses and the 24-hour routes",
  "lede": "Dublin is one of the few cities in this guide where you can get home by bus at 4 am on a Tuesday. It is also a city where the first Luas on a Sunday leaves an hour and a half later than on a weekday, and where most bus routes start about two hours later on Sunday mornings. This guide reads the published timetables for Dublin Bus, Luas and Go-Ahead Ireland, the same data behind Stopwatch's route pages, and turns them into the answers people actually search for: when the first tram goes, when the last bus leaves, which routes run all night and how long you will wait.",
  "highlights": [
    {
      "label": "First Luas",
      "value": "05:30 weekdays",
      "note": "From the termini on both lines; about 06:30 on Saturday and 07:00 on Sunday."
    },
    {
      "label": "Last Luas",
      "value": "About 00:30",
      "note": "Monday to Saturday; about 23:30 on Sunday, with late trams on some December weekends."
    },
    {
      "label": "All-night buses",
      "value": "15 routes",
      "note": "Dublin Bus routes in the current data with buses between 01:00 and 04:00 every night."
    },
    {
      "label": "Sunday mornings",
      "value": "About 2 hours later",
      "note": "The typical Dublin Bus route starts about two hours later on Sunday than on a weekday."
    }
  ],
  "sections": [
    {
      "heading": "The short version",
      "paragraphs": [
        "Luas trams start at 05:30 on weekdays and run every few minutes until the last departures at about 00:30. On Saturdays the first trams leave the termini at about 06:30, and on Sundays at about 07:00, with the last Sunday trams at about 23:30. Luas does not publish a minute-by-minute timetable for most of the day: it runs to a frequency, so you just turn up, but the first and last trams are fixed and worth checking.",
        "Dublin Bus is a mix of two networks. Most of the new BusConnects spines (the C, E, F, G and N routes) and a handful of numbered routes such as the 15, 39A, 41 and 80 run every night of the week, with a bus every 30 to 60 minutes between about 01:00 and 05:00. Most other routes stop at about 23:30 and restart between 05:00 and 06:30. On Sunday the typical route starts about two hours later than on a weekday.",
        "If you remember one thing: before a late night out or an early flight, open the route page for the exact stop you will use. The route's first and last times are measured at the start of the line, and a stop halfway along can be 30 or 40 minutes later."
      ]
    },
    {
      "heading": "Luas first and last trams",
      "paragraphs": [
        "Both Luas lines start at 05:30 on Monday to Friday from the ends of the line: The Point and Tallaght on the Red line, and Brides Glen and Broombridge on the Green line. Luas lists a 05:35 first tram from Saggart on the Red line branch. On Saturday the first trams leave most termini at about 06:30, and on Sundays and public holidays at about 07:00, with Parnell and Saggart a few minutes after that.",
        "At night, the Monday to Wednesday timetable has the last Red line tram leaving The Point at 00:30 and the last tram from Tallaght at midnight. On the Green line the last trams leave Parnell at 00:30 heading south and Sandyford at 00:18 heading north. Sunday finishes earlier: the last Red line tram leaves The Point at 23:30 and Tallaght at 23:00, and the last Green line trams leave Parnell at 23:30 and Sandyford at 23:18.",
        "Thursday has its own timetable because Luas adds extra trams in the evening peak and late evening, but the last trams are the same as Monday to Wednesday. The table below is read from the current Luas timetable data each time this site is built, so it will move if Luas changes its hours."
      ],
      "timetable": {
        "system": "ie/luas",
        "routes": [
          "Red",
          "Green"
        ],
        "days": [
          "mon-wed",
          "fri",
          "sat",
          "sun"
        ],
        "caption": "Luas: first and last trams and daytime frequency (timetable data built 6 December 2026)"
      },
      "after": [
        "The Friday and Saturday columns run to about 03:00 because the current timetable includes late trams after midnight at the weekend. Luas has run these late-night trams on selected Friday and Saturday nights before Christmas in recent years, finishing at about 3 am. Outside those nights, plan on the usual last tram at about 00:30, and check luas.ie for the dates that apply."
      ]
    },
    {
      "heading": "How often the Luas runs",
      "paragraphs": [
        "In the daytime on weekdays the Red line runs about every 3 minutes through the city centre and the Green line about every 3 to 5 minutes, which is why Luas does not bother with timetables at most stops. At the western end the Red line splits, with some trams running to Saggart rather than Tallaght, so the wait on the branches is longer than in the city centre.",
        "Frequency drops in the evening. In the current Monday to Wednesday timetable, Green line trams leave Parnell every 15 minutes after 22:00, and Red line trams leave The Point roughly every 4 to 15 minutes until about 23:00 and then every 15 minutes. On Sundays the daytime frequency is about every 11 to 12 minutes, so a missed tram costs you more.",
        "For late-night weekend trams the pattern in the current data is much thinner: on the Green line after 00:30 there is a tram from Parnell every 30 minutes, at 00:49, 01:19, 01:49 and so on until 03:19. On the Red line, after the main service ends, trams leave The Point at 01:00, 02:00 and 03:00, and Tallaght at 01:00 and 02:00. A missed late tram means a 30 or 60 minute wait."
      ]
    },
    {
      "heading": "Dublin's 24-hour bus routes",
      "paragraphs": [
        "Dublin started running ordinary bus routes through the night in December 2019, when routes 15 and 41 became 24-hour services. BusConnects has added more since: the E1 and E2 spines in January 2025 and the F1, F2 and 80 in October 2025, according to the National Transport Authority. Transport for Ireland says 15 bus routes now run 24 hours a day, seven days a week.",
        "The current timetable data on Stopwatch agrees: 13 Dublin Bus routes run day and night with buses between 01:00 and 04:00 every night, and two more, the C5 and C6, run only at night. The list below gives the night frequency measured from the first stop on a weekday, so you can see how long you might wait. Routes 19 and 24 to Dublin Airport are not all-night routes, but they start unusually early, with the first buses at about 03:00 to 03:30 for early flights.",
        "Night buses on these routes are ordinary buses on the same route and at the same stops as in the daytime. There is no separate night fare on them: the normal Leap fares and the TFI 90-minute fare apply."
      ],
      "table": {
        "caption": "Dublin Bus routes that run through the night (weekday departures after 01:00 from the first stop, from the current timetable data)",
        "head": [
          "Route",
          "Between",
          "After midnight on weeknights"
        ],
        "rows": [
          [
            "E1",
            "Northwood and Ballywaltrim",
            "Hourly: 00:50, 01:50, 02:50, 03:50 from Northwood"
          ],
          [
            "E2",
            "Dun Laoghaire and Harristown",
            "Hourly: 01:10, 02:10, 03:10, 04:10 from Dun Laoghaire"
          ],
          [
            "15",
            "Clongriffin and Ballycullen Road",
            "Every 30 minutes, 00:00 to 04:30"
          ],
          [
            "39A",
            "Ongar and UCD Belfield",
            "Every 30 minutes, 00:00 to 04:30"
          ],
          [
            "41",
            "Lower Abbey Street and Swords Manor",
            "Every 30 minutes, 00:00 to 04:30"
          ],
          [
            "80",
            "Liffey Valley and Palmerston Park",
            "Hourly: 00:00 to 04:00"
          ],
          [
            "N4",
            "Point Village and Blanchardstown",
            "Every 30 minutes, 00:00 to 05:00"
          ],
          [
            "C1, C2",
            "Sandymount, the city centre, Lucan and Adamstown",
            "Hourly on each route"
          ],
          [
            "F1, F2",
            "Tallaght, Clondalkin and Charlestown",
            "Hourly on each route"
          ],
          [
            "G1, G2",
            "Spencer Dock, Red Cow and Liffey Valley",
            "Hourly on each route"
          ],
          [
            "C5, C6",
            "Ringsend and Maynooth (night only)",
            "Hourly, about 00:30 to 04:30"
          ]
        ]
      },
      "after": [
        "The C5 and C6 are the night versions of the Maynooth and Celbridge corridor: in the daytime route C3 serves Maynooth, but it stops at night, and the C5 and C6 take over about once an hour. If your route is not in this list, it does not run between about 00:30 and 05:00."
      ]
    },
    {
      "heading": "Live first and last times on the busiest bus routes",
      "paragraphs": [
        "These are the routes with the most trips in the current timetable. The table shows the first and last departure from the start of the route and the shortest daytime gap for each day type. A last time marked (+1) is after midnight, on the following morning."
      ],
      "timetable": {
        "system": "ie/dublin-bus",
        "routes": [
          "E1",
          "E2",
          "15",
          "39A",
          "N4",
          "27",
          "16",
          "13",
          "1"
        ],
        "caption": "Dublin Bus: first and last buses and daytime frequency (timetable data built 6 December 2026)"
      },
      "after": [
        "Look at the Sunday column. Route 27 starts at 05:10 on weekdays and 07:55 on Sundays; route 14 starts at 06:00 on weekdays and 08:20 on Sundays; route 1 starts at 06:30 on weekdays and not until 09:00 on Sundays. Across the 73 routes that start before 10:00 on both days, the median Sunday start is two hours later than the weekday one. The 24-hour routes are the exception: they run through Saturday night into Sunday without a gap."
      ]
    },
    {
      "heading": "How frequent is a Dublin bus, really?",
      "paragraphs": [
        "In the current weekday timetable, only 8 Dublin Bus routes run every 10 minutes or better at their busiest, and another 20 run every 11 to 15 minutes. That is 28 of the 116 routes in the data. About 39 routes run every 16 to 30 minutes, 15 are less frequent than every 30 minutes, and the rest are peak-only, school or express routes with too few trips to have a regular gap.",
        "In practice that means you can treat the spines and the busiest numbered routes as turn-up-and-go during the day, but for most suburban routes it pays to check the time. The X routes and many of the D, B and E suffixed routes (such as the 7B, 33X, 41X and the X25 to X32 expresses) are commuter services that run only on weekdays at peak times and do not run at all on Sundays."
      ]
    },
    {
      "heading": "Go-Ahead Ireland routes",
      "paragraphs": [
        "Go-Ahead Ireland runs a large share of Dublin's city bus routes under contract to the National Transport Authority, mainly the orbital routes (the S, N and W routes) and suburban routes such as the 102, 45A and the L routes around Lucan and Bray. They look and work like Dublin Bus routes: the same Leap fares, the same stops and the same TFI 90-minute fare.",
        "None of Go-Ahead's routes runs all night in the current data. Most finish between 23:15 and midnight, and on Sunday they typically start between 07:00 and 08:40. Route 102, which links Dublin Airport with Sutton DART station, runs every 30 minutes from 05:50 to 23:45 on weekdays, and from 08:40 on Sundays."
      ],
      "timetable": {
        "system": "ie/go-ahead-ireland",
        "routes": [
          "S4",
          "N6",
          "W2",
          "102",
          "L2"
        ],
        "caption": "Go-Ahead Ireland: first and last buses and daytime frequency (timetable data built 6 December 2026)"
      }
    },
    {
      "heading": "Fares: what a trip costs",
      "paragraphs": [
        "The TFI 90-minute fare is the one to know. With a Leap Card, an adult pays EUR 2.00 for unlimited travel on Dublin Bus, Go-Ahead Ireland city routes, Luas, and DART and commuter rail within Zone 1, for 90 minutes from the first tap. Young adults and students pay EUR 1.00 and children EUR 0.65. Cash fares are higher and do not give you the free changes. The full rules, including daily and weekly caps, are in our Leap Card guide.",
        "Fares are going up. The National Transport Authority's Fares Determination 2026 raises the adult TFI 90 fare from EUR 2.00 to EUR 2.30, the young adult and student fare to EUR 1.15 and the child fare to EUR 0.75, with the change expected in January 2027. Check the TFI fares page before you travel in the new year.",
        "The 90 minutes count from your first tap, and you must start the last leg within that window. A typical example: tap on a 15 at Clongriffin at 23:40, change to the Luas Red line in the city centre at about 00:20, and you are still inside one EUR 2.00 fare."
      ]
    },
    {
      "heading": "Getting home after midnight: worked examples",
      "list": [
        "City centre to Swords after a late show: route 41 leaves Lower Abbey Street every 30 minutes all night, so a 01:30 departure gets you to Swords without a taxi. It also passes Dublin Airport.",
        "City centre to Tallaght on a Wednesday: the last Red line tram leaves The Point at 00:30. After that, use the F1 or the 15 towards Ballycullen and walk, or check the 39A and N4 depending on which side of the city you live.",
        "City centre to Blanchardstown: the N4 leaves Point Village every 30 minutes through the night, from 00:00 to 05:00. The 39A also runs all night to Ongar.",
        "City centre to Sandyford or Brides Glen on a Friday before Christmas: if late trams are running that night, the Green line has a tram from Parnell every 30 minutes until about 03:19. If not, the last tram is at 00:30.",
        "Early flight from the south side: route 16 starts at 05:30 on weekdays from Ballinteer but not until 07:30 on Sundays. For a Sunday morning flight, check the 41 or the airport coaches instead, or see our airport guide."
      ]
    },
    {
      "heading": "Christmas and New Year 2026",
      "paragraphs": [
        "Dublin Bus and Luas both have a timetable change dated 23 December 2026 in the current data, and Go-Ahead Ireland one dated 22 December. That is the festive timetable: the route pages on Stopwatch will show it from those dates, and flag it in advance on the route pages that are affected.",
        "In recent years the pattern has been the same. On Christmas Eve services finish early: Luas stopped at 20:00 in 2025, and Dublin Bus finished at about 21:00. On Christmas Day there were no Dublin Bus, Luas or train services at all. On St Stephen's Day Dublin Bus ran a Sunday timetable starting from about 09:00, without Nitelink. In 2026, Christmas Day falls on a Friday and St Stephen's Day on a Saturday, so check the TFI Christmas services page for the exact 2026 arrangements before you travel.",
        "Between Christmas and New Year many routes run a reduced weekday timetable, and peak-only commuter routes may not run. Our holiday timetable guide explains how to read Christmas and school-holiday timetables across all the networks Stopwatch covers."
      ]
    },
    {
      "heading": "Reading a Dublin timetable on Stopwatch",
      "paragraphs": [
        "Each route page shows the timetable for each day type the operator publishes. Dublin Bus uses three: Monday to Friday, Saturday and Sunday. Luas uses five, because its Thursday and Friday timetables differ from Monday to Wednesday. Go-Ahead Ireland splits the week into Monday and Tuesday, Wednesday to Friday, Saturday and Sunday.",
        "Times after midnight belong to the previous day's timetable. A 02:00 departure in the Friday column runs in the early hours of Saturday morning, which is how the weekend late trams and night buses are listed. Stop pages list every route that calls at a stop, with its departures.",
        "Stopwatch shows the scheduled timetable, not live positions. For live arrivals use the TFI Live app, which covers Dublin Bus, Go-Ahead Ireland, Luas and Irish Rail and works without an account. Search it by stop number, which is printed on the pole at every Dublin bus stop."
      ]
    },
    {
      "heading": "Tips for Dublin buses and trams",
      "list": [
        "Use the stop number. Every Dublin bus stop has a number on the pole, and both TFI Live and Stopwatch stop pages can find it.",
        "Hail the bus. Dublin buses do not stop unless you signal at the stop, especially at night.",
        "On the Luas, tap your Leap Card on the platform validator before you board and again at the end of your trip. There is no driver to sell you a ticket on the tram.",
        "On the bus, tap when you board. With TFI 90 you do not need to tap off.",
        "Allow for the Sunday morning gap. If you need to be somewhere before 09:00 on a Sunday, check the first bus from your own stop the night before.",
        "Know your backup. If the last tram is at 00:30, find the 24-hour bus route nearest your home, so a delay is an inconvenience rather than a taxi fare."
      ]
    }
  ],
  "faq": [
    [
      "What time does the first Luas run?",
      "At 05:30 on Monday to Friday from the ends of both lines, at about 06:30 on Saturday and at about 07:00 on Sundays and public holidays. Saggart and Parnell start a few minutes later."
    ],
    [
      "What time is the last Luas?",
      "About 00:30 from The Point and Parnell on Monday to Saturday, and about 23:30 on Sunday. On some Friday and Saturday nights before Christmas Luas has run late trams until about 3 am."
    ],
    [
      "Which Dublin buses run 24 hours?",
      "Routes 15, 39A, 41, 80 and N4, and the BusConnects spines E1, E2, C1, C2, F1, F2, G1 and G2, run through the night in the current timetable, every 30 to 60 minutes after midnight. The C5 and C6 run only at night."
    ],
    [
      "Do night buses cost more in Dublin?",
      "No. The 24-hour routes charge the normal fares and accept the TFI 90-minute fare on Leap. Nitelink routes, where they run, have their own fares."
    ],
    [
      "Do Dublin buses run on Christmas Day?",
      "In recent years there have been no Dublin Bus, Luas or train services on Christmas Day. Check the TFI Christmas services page for 2026."
    ]
  ],
  "related": [
    {
      "label": "Luas Red line timetable",
      "href": "/ie/luas/route-red"
    },
    {
      "label": "Luas Green line timetable",
      "href": "/ie/luas/route-green"
    },
    {
      "label": "Dublin Bus 41 timetable (24 hours)",
      "href": "/ie/dublin-bus/route-41"
    },
    {
      "label": "Dublin Bus E1 timetable",
      "href": "/ie/dublin-bus/route-e1"
    },
    {
      "label": "All Dublin Bus routes",
      "href": "/ie/dublin-bus"
    },
    {
      "label": "Ireland Leap Card and TFI 90-minute fare guide",
      "href": "/guides/ireland-leap-card-fares"
    },
    {
      "label": "Airport buses and trains: first and last times",
      "href": "/guides/airport-bus-rail-connections"
    },
    {
      "label": "Christmas, holiday and school-day timetables",
      "href": "/guides/holiday-school-bus-schedules"
    }
  ],
  "sources": [
    {
      "label": "Luas: general information and operating hours",
      "url": "https://www.luas.ie/ga/ccanna/"
    },
    {
      "label": "Transport for Ireland: Luas",
      "url": "https://www.transportforireland.ie/getting-around/by-tram/"
    },
    {
      "label": "Transport for Ireland: 24-hour public transport services",
      "url": "https://www.transportforireland.ie/getting-around/by-bus/tfi-network-works-later/"
    },
    {
      "label": "NTA: two new 24-hour bus routes launched under latest phase of BusConnects",
      "url": "https://www.nationaltransport.ie/news/two-new-24-hour-bus-routes-launched-under-latest-phase-of-busconnects"
    },
    {
      "label": "Transport for Ireland: BusConnects Phase 7 (F spine)",
      "url": "https://www.transportforireland.ie/getting-around/by-bus/phase-7-f-spine/"
    },
    {
      "label": "Transport for Ireland: TFI 90-minute fare",
      "url": "https://www.transportforireland.ie/fares/leap-card/tfi-90-minute-fare/"
    },
    {
      "label": "NTA: Fares Determination 2026",
      "url": "https://www.nationaltransport.ie/publications/nta-fares-determination-2026/"
    },
    {
      "label": "Transport for Ireland: Christmas services",
      "url": "https://www.transportforireland.ie/christmas-services/"
    },
    {
      "label": "Irish Times: Night Luas Christmas schedule (November 2025)",
      "url": "https://www.irishtimes.com/ireland/dublin/2025/11/27/luas-red-line-fully-reopens-after-bridge-fire-as-night-service-for-christmas-is-announced"
    },
    {
      "label": "Transport for Ireland: TFI Live app",
      "url": "https://www.transportforireland.ie/tfi-live/"
    },
    {
      "label": "NTA, Dublin Bus, Go-Ahead Ireland and Luas GTFS data (via Stopwatch)",
      "url": "https://stopwatchtimetables.com/about",
      "note": "source of every service time on this page"
    }
  ],
  "readTime": "12 min read"
};
