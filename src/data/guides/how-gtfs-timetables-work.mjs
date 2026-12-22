// Rider guide: /guides/how-gtfs-timetables-work
export default {
  "slug": "how-gtfs-timetables-work",
  "category": "How Timetables Work",
  "order": 19,
  "published": "2026-12-23",
  "updated": "23 December 2026",
  "modified": "2026-12-23",
  "title": "How GTFS Timetables Work and Why They Change | Stopwatch",
  "description": "What is inside a GTFS timetable feed, how holidays and after-midnight trips are stored, and why bus and train times change, with real numbers from live feeds.",
  "h1": "How GTFS timetables work, and why your bus times keep changing",
  "lede": "Almost every bus, tram, train and ferry timetable you see in a journey planner, including every table on Stopwatch, starts life as a GTFS feed: a zip of plain text files that a transport agency publishes and updates every few days or weeks. Knowing what is inside that zip explains a lot of things riders find puzzling: why a trip at 1:10 am belongs to the night before, why Christmas Day gets its own timetable, why a network can have six different kinds of weekday, and why the times you looked up last month are no longer right. This guide opens a real feed, the one Translink publishes for South East Queensland, and walks through it with numbers taken straight from the files, then shows what the 123 networks on Stopwatch said about their next timetable changes when the current data was built.",
  "highlights": [
    {
      "label": "One feed",
      "value": "5.4 million stop times",
      "note": "Translink's South East Queensland feed of 12 December 2026 holds 218,243 trips calling at 13,139 stops."
    },
    {
      "label": "After midnight",
      "value": "63,812 rows past 24:00",
      "note": "GTFS writes a 1:35 am trip as 25:35:00 so it stays with the evening it belongs to."
    },
    {
      "label": "Holiday edits",
      "value": "481 exception rows",
      "note": "Lines in calendar_dates.txt that add or remove service on single dates, such as Christmas Day."
    },
    {
      "label": "Changes ahead",
      "value": "96 of 123 networks",
      "note": "Networks whose feed already showed a new timetable pattern starting within weeks of the 13 and 14 December build."
    }
  ],
  "sections": [
    {
      "heading": "The short version",
      "paragraphs": [
        "GTFS stands for General Transit Feed Specification. It is an open format: a set of comma separated text files, zipped together, that describe routes, stops, individual trips and the exact time each trip calls at each stop, plus calendars that say on which dates each set of trips runs. Transport agencies publish these feeds, and apps such as Google Maps, Apple Maps, Transit and Stopwatch read them.",
        "Timetables change for ordinary reasons: a new service period starts, a public holiday arrives, school goes back, a line closes for track work, or the operator redesigns a group of routes. Each of these shows up in the feed as new trips, a new calendar, or a list of dated exceptions. When the agency publishes a new feed, every app that reads it changes too, usually within days.",
        "For riders the practical rules are simple. Check the date range a timetable is valid for. Treat any trip after midnight as part of the previous evening's service. Expect holidays to use a different timetable from the day of the week they fall on. And look again after a published change date, because the old times stop being true on that day."
      ]
    },
    {
      "heading": "Where GTFS came from",
      "paragraphs": [
        "The format grew out of a 2005 project between Google and TriMet, the transit agency in Portland, Oregon. TriMet's IT staff had been publishing their schedule data, Google wanted to add public transport to its maps, and the simple file layout the two settled on became the Google Transit Feed Specification. Google Transit launched with Portland as its first city in December 2005.",
        "Because the files were plain text and easy to produce from any scheduling system, other agencies adopted them quickly, and the name was later changed to General Transit Feed Specification to reflect that it no longer belonged to one company. Today the specification is maintained as a community standard by MobilityData, a non profit, which also runs the Mobility Database. That catalogue lists more than 6,000 GTFS, GTFS Realtime and bike share feeds from about 100 countries and checks them for updates every day. Many of the feeds Stopwatch reads are downloaded through it.",
        "There are two flavours. GTFS Schedule, the subject of this guide, is the planned timetable. GTFS Realtime is a separate live stream of vehicle positions, delays and cancellations that sits on top of the schedule. Stopwatch publishes the planned timetable, which is why our pages tell you to check the operator's live app for disruptions on the day."
      ]
    },
    {
      "heading": "What is inside one real feed",
      "paragraphs": [
        "To make this concrete, here is the feed Translink published on 12 December 2026 for South East Queensland, covering Brisbane, the Gold Coast, the Sunshine Coast, Ipswich and Logan. It is a 51 MB zip that unpacks to about 383 MB of text. Its feed_info.txt names the publisher as the Department of Transport and Main Roads, Translink Division, and says the data is valid from 12 December 2026 to 10 February 2027.",
        "The row counts below are the number of data lines in each file, not counting the header line. They give a sense of scale: the timetable of one large city region is millions of lines long, and almost all of it is stop_times.txt."
      ],
      "table": {
        "caption": "Files in Translink's South East Queensland GTFS feed of 12 December 2026",
        "head": [
          "File",
          "What one line describes",
          "Lines"
        ],
        "rows": [
          [
            "agency.txt",
            "The operator: name, website, time zone (Australia/Brisbane) and phone number",
            "1"
          ],
          [
            "routes.txt",
            "A route as riders know it, such as bus 60 or the G:link tram, with its colour and type",
            "571"
          ],
          [
            "trips.txt",
            "One journey along a route on one service pattern, with its headsign and direction",
            "218,243"
          ],
          [
            "stop_times.txt",
            "One trip calling at one stop: arrival time, departure time and stop order",
            "5,436,037"
          ],
          [
            "stops.txt",
            "A stop, platform or station with its name and map position",
            "13,139"
          ],
          [
            "calendar.txt",
            "A service pattern: which weekdays it runs and between which dates",
            "255"
          ],
          [
            "calendar_dates.txt",
            "A single date on which a service pattern is added or removed",
            "481"
          ],
          [
            "shapes.txt",
            "Points that trace the path a vehicle follows on the map",
            "1,495,134"
          ],
          [
            "feed_info.txt",
            "Who published the feed and the date range it covers",
            "1"
          ]
        ]
      },
      "after": [
        "Other feeds can carry more files, such as fare rules, transfers between stops, or frequencies for services that run every few minutes without fixed times, but the core is the same everywhere. That shared core is why Stopwatch can show a tram in Melbourne, a bus in Glasgow and a ferry in San Francisco in the same layout."
      ]
    },
    {
      "heading": "How a single departure is stored",
      "paragraphs": [
        "Follow one departure through the files and the design becomes clear. The first line of the Translink trips file describes trip 40283353 on route R589, a train replacement bus heading for Boggo Road station, running on a service pattern called ATS_SBL 26-45085. Look that pattern up in calendar.txt and it runs on exactly one date, 12 December 2026, which is typical of buses laid on for a weekend of track work.",
        "The stop_times file then lists the trip stop by stop. Its first stop is at 04:48:00, its second at 04:52:00, and so on to the end of the line. Each stop is an ID that points into stops.txt, where the name and position live. Nothing in the trip itself says Saturday or December: the date only comes from the calendar it points to.",
        "That indirection is the key idea. A trip is a template for one run along a route; a calendar says when that template is used. An agency can reuse the same 300 weekday trips across many weeks by pointing them at one calendar, and change the dates simply by editing that calendar. It also means that a small edit to a calendar can switch thousands of trips on or off at once, which is exactly what happens on public holidays."
      ]
    },
    {
      "heading": "Times after midnight: why 1:10 am belongs to last night",
      "paragraphs": [
        "GTFS measures every time from the start of the service day, not from the calendar midnight. A trip that leaves at 11:50 pm and reaches the end of the line at 1:35 am is written with a final time of 25:35:00, still on the evening's calendar. The specification gives exactly this example. It keeps a late trip attached to the evening it belongs to, so a Friday night service is never confused with Saturday morning.",
        "This is common. In the Translink feed, 63,812 stop time lines carry a time of 24:00:00 or later, and the latest is 30:58:00, which is 6:58 am on the following morning for a trip that started the day before. Stopwatch keeps these trips with their operating evening and marks them (+1), which is why the Friday column of a route can end at a time such as 1:06 am. Our guide to reading night bus timetables explains how to use this when you are trying to catch the last bus.",
        "The live table below shows four Melbourne tram routes. The finish times marked (+1) are trips stored past 24:00 in the feed. The numbers come from the same data as the route pages, so they update when the timetable does."
      ],
      "timetable": {
        "system": "au/melbourne-trams",
        "routes": [
          "86",
          "96",
          "109",
          "19"
        ]
      },
      "after": [
        "If you plan with a printed timetable, the same idea applies even when it is not written as 25:00. A column headed Friday that ends at 1:30 am means the early hours of Saturday morning, and a Saturday column that starts at 12:15 am is usually the tail of Friday night's service."
      ]
    },
    {
      "heading": "Calendars and exceptions: how holidays are written",
      "paragraphs": [
        "calendar.txt describes the regular pattern. Each line is a service ID with seven yes or no columns for Monday to Sunday and a start and end date. calendar_dates.txt then lists exceptions one date at a time, each with an exception type: 1 means the service is added on that date and 2 means it is removed. An exception always overrides the weekly pattern for that date.",
        "A public holiday is usually written as a pair of edits. On Christmas Day, for example, the weekday service is removed with type 2 and a Sunday or special holiday service is added with type 1. The Translink feed shows the pattern clearly, with the heaviest editing around the holidays:"
      ],
      "table": {
        "caption": "Exception lines in Translink's feed of 12 December 2026, by date",
        "head": [
          "Date",
          "Day",
          "Services removed (type 2)",
          "Services added (type 1)"
        ],
        "rows": [
          [
            "25 December 2026",
            "Christmas Day, Friday",
            "31",
            "10"
          ],
          [
            "26 December 2026",
            "Boxing Day, Saturday",
            "15",
            "7"
          ],
          [
            "28 December 2026",
            "Boxing Day holiday, Monday",
            "33",
            "17"
          ],
          [
            "31 December 2026",
            "Thursday",
            "23",
            "0"
          ],
          [
            "1 January 2027",
            "New Year's Day, Friday",
            "33",
            "17"
          ],
          [
            "Most days, 2 to 15 January",
            "Summer weeks",
            "9 (13 on Sundays)",
            "0"
          ]
        ]
      },
      "after": [
        "Two things stand out. Christmas Day, the Boxing Day holiday on Monday 28 December and New Year's Day all remove a large block of normal services and add a smaller set of holiday ones, which is how the network ends up running roughly a Sunday level of service. And through the first half of January the same nine services are removed day after day: a Queensland Rail pattern and the daily patterns of four bus contractors. Nothing is added on those dates, which means the trips that do run come from other calendars in the file. A change like this has nothing to do with a public holiday, and it is invisible unless you look at the dates, which is why checking the valid dates on a timetable matters.",
        "Across all 123 networks on Stopwatch, 47 feeds contained a special entry for Christmas Day 2026 when the data was built. Our guide to public holiday timetables in Australia goes through the rules each Australian network follows."
      ]
    },
    {
      "heading": "What the feeds said about Christmas 2026",
      "paragraphs": [
        "When Stopwatch builds a network it compares each date in the coming weeks with the usual timetable for that weekday, and records any date that runs something different. These are a few of the holiday entries the feeds held on 13 and 14 December 2026. Where the operator has announced its plans, the feed agrees with the announcement, which is a good sign the data is being maintained."
      ],
      "table": {
        "caption": "Holiday dates found in the feeds, data built 13 and 14 December 2026",
        "head": [
          "Network",
          "Date",
          "What the feed runs"
        ],
        "rows": [
          [
            "Melbourne Trains",
            "Monday 28 December (Boxing Day holiday)",
            "The usual Saturday timetable"
          ],
          [
            "Melbourne Trains",
            "Friday 25 December",
            "A special timetable used on no other day"
          ],
          [
            "SkyBus (Melbourne and Avalon airports)",
            "25 and 28 December",
            "The weekend timetable"
          ],
          [
            "Adelaide Metro",
            "28 December and 1 January",
            "The Sunday timetable"
          ],
          [
            "Adelaide Metro",
            "25 and 26 December",
            "Special timetables"
          ],
          [
            "Toronto TTC",
            "25 and 26 December",
            "Special timetables; the TTC says both days run Sunday schedules with later or earlier first trips"
          ],
          [
            "Phoenix Valley Metro",
            "25 December",
            "The Sunday timetable"
          ],
          [
            "San Francisco Bay Ferry",
            "25 December and 1 January",
            "No service"
          ],
          [
            "Piedmont Triad PART",
            "24 and 25 December, 1 and 18 January",
            "No service"
          ]
        ]
      },
      "after": [
        "The Toronto row shows why a feed can say special when the operator says Sunday. The TTC's announcement for Christmas Day 2026 is a Sunday schedule with subway and most surface routes starting at about 8 am, and for Boxing Day a Sunday schedule starting at about 6 am. A Sunday timetable that starts at a different hour is, in the data, a different timetable, so it is stored as its own service rather than as Sunday."
      ]
    },
    {
      "heading": "Why timetables change",
      "paragraphs": [
        "Most changes fall into a handful of types. Knowing which one you are dealing with tells you how long it will last and where to look for details."
      ],
      "list": [
        "New service periods. Many agencies change timetables on fixed dates several times a year. The TTC in Toronto runs schedule periods of a few weeks each, and Sunday 3 January 2027 is one of its service change dates, with at least one route, 94 Wellesley, already announced as changing that day.",
        "Public holidays and the Christmas period. Holiday timetables are added as dated exceptions, as shown above. The TTC adjusted some services from 20 December 2026 to 2 January 2027, outside the holidays themselves.",
        "School terms. Services that only run on school days disappear in the holidays, and some routes run fewer trips until term starts again.",
        "Planned works. Track and road closures bring replacement buses and altered trips. The Translink feed of 12 December contained 27 routes named Train Replacement Service, each valid only on the dates of the works.",
        "Network changes. New routes, renumbered routes and changed frequencies, usually announced weeks ahead and introduced on a service change date.",
        "Operator and registration changes. In England outside London, registered local bus services must publish their timetables as open data through the Bus Open Data Service, and the data has to be there by the date the service starts. A new operator or a varied registration therefore arrives as a new feed version."
      ]
    },
    {
      "heading": "How often feeds are updated",
      "paragraphs": [
        "There is no single schedule. Transport Victoria publishes its statewide feed weekly or as needed, and says publication is sometimes delayed by maintenance. Translink publishes its South East Queensland feed on its open data portal and replaced it in December with a version running to 10 February 2027. Bus operators in England publish through the government's Bus Open Data Service, which offers each timetable in the TransXChange format and as GTFS. The Mobility Database checks the feeds it lists for changes every day.",
        "Most feeds only cover the next few weeks or months. The Melbourne tram, train and bus feeds in our current data run to 31 December 2026; Translink's to 10 February 2027; Adelaide Metro's to 9 April 2027; the Irish feeds to December 2027. Google's own guidance to agencies is to keep the feed's end date no later than the end of valid service and to publish a new feed well before the old one runs out, because an expired feed simply drops out of journey planners.",
        "The table shows what eight networks looked like in the data Stopwatch built on 13 and 14 December 2026. The change date is the first day from which at least five of the next seven days run a different timetable from usual, which is how Stopwatch spots a new service period."
      ],
      "table": {
        "caption": "Feed coverage and the next detected timetable change, data built 13 and 14 December 2026",
        "head": [
          "Network",
          "Feed valid until",
          "Next change detected"
        ],
        "rows": [
          [
            "Brisbane Translink",
            "10 February 2027",
            "19 December 2026"
          ],
          [
            "Melbourne Trams",
            "31 December 2026",
            "30 December 2026"
          ],
          [
            "Melbourne Buses",
            "31 December 2026",
            "21 December 2026"
          ],
          [
            "Adelaide Metro",
            "9 April 2027",
            "26 January 2027"
          ],
          [
            "Toronto TTC",
            "2 January 2027",
            "29 December 2026"
          ],
          [
            "Dublin Bus",
            "12 December 2027",
            "23 December 2026"
          ],
          [
            "Phoenix Valley Metro",
            "24 January 2027",
            "29 December 2026"
          ],
          [
            "Dunedin, New Zealand",
            "31 December 2027",
            "None detected"
          ]
        ]
      },
      "after": [
        "Across the 123 networks, 96 had a change date inside the period they had published and 27 showed none. The most common single date was Saturday 19 December 2026, the start of a new pattern on 34 networks, most of them British bus operators moving onto their Christmas and New Year timetables. A detected change is not always a new permanent timetable: a run of holiday dates can look the same in the data, which is why the date is a signal to check again rather than a promise that the times will be different for good."
      ]
    },
    {
      "heading": "Why a network can have six kinds of weekday",
      "paragraphs": [
        "Printed timetables usually have three columns: Monday to Friday, Saturday and Sunday. Feeds are more precise. Stopwatch groups days by the exact set of services that run on them, so if one school route runs only on Wednesdays, or a ferry runs an extra trip on Fridays, that day becomes a separate type. Brisbane Translink currently has six day types: Monday and Tuesday, Wednesday, Thursday, Friday, Saturday and Sunday. Each individual route is then grouped on its own, which is why route M1 in Brisbane simply shows Monday to Thursday, Friday, Saturday and Sunday.",
        "The spread across all networks shows how rarely a real timetable fits the three column model."
      ],
      "table": {
        "caption": "Number of day types per network on Stopwatch, data built 13 and 14 December 2026",
        "head": [
          "Day types",
          "Networks",
          "Typical example"
        ],
        "rows": [
          [
            "1",
            "5",
            "A route that runs the same every day it runs, or a weekday only service"
          ],
          [
            "2",
            "9",
            "Weekdays and weekends, such as SkyBus"
          ],
          [
            "3",
            "15",
            "Weekdays, Saturday and Sunday"
          ],
          [
            "4",
            "29",
            "Monday to Thursday, Friday, Saturday and Sunday, such as Melbourne trams"
          ],
          [
            "5",
            "22",
            "A weekday split such as Monday to Thursday with school days separate"
          ],
          [
            "6",
            "18",
            "Brisbane Translink"
          ],
          [
            "7",
            "25",
            "Every day of the week slightly different"
          ]
        ]
      },
      "after": [
        "The Friday split is the most common reason for a fourth column. Many networks run later on Friday nights, so Friday has extra trips after midnight and becomes its own day type even when the daytime timetable is the same as Monday."
      ]
    },
    {
      "heading": "When a feed runs out",
      "paragraphs": [
        "Sometimes an operator does not publish the next version in time. In our current data, three British feeds, Nottingham City Transport, Unilink in Southampton and Unibus in Hatfield, ended on 12 December 2026 with nothing published after that date. A journey planner that only shows future trips would show these networks as having no buses at all.",
        "Stopwatch handles this by building a lapsed network from its last four weeks of published times for up to four weeks after the end date, and by saying on the page that these are the last times published. That is usually right, because operators rarely change everything at once, but it is not guaranteed. For a lapsed network, check the operator's own website before relying on the times, and look for a new version a week or two later."
      ]
    },
    {
      "heading": "How Stopwatch turns a feed into a timetable page",
      "paragraphs": [
        "Each weekly refresh downloads the latest feed for every network and works out, for each day of the next four weeks, which services run. Public holidays are left out of this step, so the usual timetable for each weekday is the pattern most of those weeks share. Days with the same set of services are grouped into day types, and each route's departures, first and last trips, number of trips and typical daytime gap are computed from one real date that ran the usual timetable.",
        "The next 60 days are then checked for exceptions. A single date that runs something else, such as a holiday, is listed as an exception on the route page. A run of at least five different days in a week is treated as a timetable change and shown as a change date, and the tables stop before it so they never mix two timetables. The methodology page describes the checks every release passes before it goes live."
      ]
    },
    {
      "heading": "Live example: Brisbane's busiest routes",
      "paragraphs": [
        "The table below is generated from the Translink feed described in this guide. Compare the Friday and Saturday columns with the first column: the later Friday and Saturday finishes are the trips stored past 24:00, and the Saturday start just after midnight is the end of Friday night's service, not an early Saturday morning bus."
      ],
      "timetable": {
        "system": "au/brisbane",
        "routes": [
          "M1",
          "M2",
          "60",
          "L1"
        ]
      },
      "after": [
        "Because Translink's feed showed a new pattern starting on 19 December, these times describe the timetable before that date. The next refresh replaces them with the new period, and the route pages say which dates each table covers."
      ]
    },
    {
      "heading": "How to check a timetable before you travel",
      "paragraphs": [
        "A few habits make any timetable, from any source, more reliable."
      ],
      "list": [
        "Look for the dates. Every Stopwatch page says when its data was built and whether a timetable change is coming. If your trip is after the change date, look again after it.",
        "Check holidays separately. If you travel on a public holiday or in the Christmas and New Year period, assume a Sunday or special timetable until the operator's notice says otherwise.",
        "Read late trips as the evening before. A Saturday trip at 12:40 am is part of Friday night.",
        "Use the live app on the day. GTFS Schedule is the plan. Delays, cancellations and diversions come through GTFS Realtime and operator alerts.",
        "Watch for replacement buses. If a route has an unfamiliar number or name for a weekend, it is probably planned works, and the normal service will return when the works end.",
        "Report mistakes. If a table disagrees with the operator's own timetable, tell us through the contact page with the route and date."
      ]
    }
  ],
  "faq": [
    [
      "What does GTFS stand for?",
      "General Transit Feed Specification. It began in 2005 as the Google Transit Feed Specification, built with TriMet in Portland, and was renamed when other apps and agencies adopted it. It is now maintained as a community standard by MobilityData."
    ],
    [
      "Why does a timetable show times like 25:30?",
      "GTFS counts time from the start of the service day, so a trip at 1:30 am that belongs to the previous evening is written as 25:30:00. Stopwatch shows it as 1:30 am with a (+1) marker and keeps it with the evening's timetable."
    ],
    [
      "How often do bus timetables change?",
      "It depends on the agency. Many have several fixed change dates a year, plus holiday timetables and changes for planned works. Feeds themselves are often republished weekly, as Transport Victoria's is, even when most times stay the same."
    ],
    [
      "Why is the Christmas Day timetable different from Sunday?",
      "Many operators run a Sunday level of service on Christmas Day but start later or finish earlier, so the feed stores it as its own service. In Toronto, for example, Christmas Day 2026 runs a Sunday schedule starting at about 8 am."
    ],
    [
      "Is GTFS the same as live arrival times?",
      "No. GTFS Schedule is the planned timetable. Live predictions, delays and cancellations come from GTFS Realtime or the operator's own app, which sit on top of the planned timetable."
    ],
    [
      "Where can I download a GTFS feed?",
      "Most agencies publish their feed on an open data portal, such as Transport Victoria's GTFS Schedule dataset or Translink's on the Queensland government open data site, and the Mobility Database lists thousands of feeds worldwide. Each feed has its own licence, usually a Creative Commons one."
    ]
  ],
  "quickLinks": [
    {
      "label": "Reading night bus timetables",
      "href": "/guides/reading-night-bus-timetables"
    },
    {
      "label": "Public holiday timetables in Australia",
      "href": "/guides/public-holiday-timetables-australia"
    },
    {
      "label": "Christmas and New Year 2026 by city",
      "href": "/guides/christmas-new-years-eve-transport-2026"
    },
    {
      "label": "Christmas and school-day bus timetables",
      "href": "/guides/holiday-school-bus-schedules"
    },
    {
      "label": "How Stopwatch builds its data",
      "href": "/methodology"
    },
    {
      "label": "Brisbane Translink",
      "href": "/au/brisbane"
    },
    {
      "label": "Melbourne Trams",
      "href": "/au/melbourne-trams"
    },
    {
      "label": "Toronto TTC",
      "href": "/ca/toronto"
    }
  ],
  "sources": [
    {
      "label": "GTFS Schedule reference (MobilityData)",
      "url": "https://gtfs.org/documentation/schedule/reference/",
      "note": "files, times after 24:00, calendar_dates exception types"
    },
    {
      "label": "GTFS background and history",
      "url": "https://old.gtfs.org/background/",
      "note": "origin with TriMet and Google"
    },
    {
      "label": "Beyond Transparency: the GTFS story",
      "url": "https://beyondtransparency.org/part-2/pioneering-open-data-standards-the-gtfs-story/",
      "note": "TriMet account of the first feed"
    },
    {
      "label": "Mobility Database: about",
      "url": "https://mobilitydatabase.org/about",
      "note": "catalogue size and daily update checks"
    },
    {
      "label": "Google Transit: keep your static feed from expiration",
      "url": "https://support.google.com/transitpartners/answer/6394315?hl=en",
      "note": "feed end dates"
    },
    {
      "label": "Translink GTFS dataset (Queensland open data)",
      "url": "https://www.data.qld.gov.au/dataset/general-transit-feed-specification-gtfs-translink",
      "note": "the South East Queensland feed analysed here"
    },
    {
      "label": "Transport Victoria GTFS Schedule dataset",
      "url": "https://discover.data.vic.gov.au/dataset/gtfs-schedule",
      "note": "weekly or as needed updates"
    },
    {
      "label": "UK government: publish bus open data",
      "url": "https://www.gov.uk/guidance/publish-bus-open-data",
      "note": "Bus Open Data Service duties"
    },
    {
      "label": "Bus open data implementation guide",
      "url": "https://www.gov.uk/government/publications/bus-open-data-implementation-guide/bus-open-data-implementation-guide",
      "note": "TransXChange and GTFS formats, timing"
    },
    {
      "label": "TTC announces holiday service schedule (December 2026)",
      "url": "https://www.ttc.ca/news/2026/December/TTC-announces-holiday-service-schedule",
      "note": "Christmas and Boxing Day schedules"
    },
    {
      "label": "TTC 94 Wellesley service change, 3 January 2027",
      "url": "https://www.ttc.ca/service-advisories/Service-Changes/94-Temporary-service-change-due-to-service-network-improvement",
      "note": "service change date"
    }
  ],
  "readTime": "16 min read"
};
