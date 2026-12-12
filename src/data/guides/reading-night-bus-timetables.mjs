// Rider guide: /guides/reading-night-bus-timetables
export default {
  "slug": "reading-night-bus-timetables",
  "category": "How Timetables Work",
  "order": 10,
  "updated": "12 December 2026",
  "modified": "2026-12-12",
  "title": "How to Read Night Bus Timetables and Service Days | Stopwatch",
  "description": "Why a 1:15 am bus can sit under Friday or Saturday, how operators label night services, with real examples from Oxford, Brisbane, Adelaide and Dublin.",
  "h1": "How to read night bus timetables: service days, +1 times and night routes",
  "lede": "Night buses are where timetables are easiest to misread. A bus that leaves at 1:15 am on Saturday morning might be listed under Friday, under Saturday, or under a label such as Friday night. Operators do it differently, and getting it wrong can mean a long wait in the cold. This guide explains the conventions, shows how Stopwatch displays them, and walks through real night routes in Oxford, Brighton, Glasgow, Brisbane, Adelaide and Dublin from the operators' published timetable data.",
  "highlights": [
    {
      "label": "The key idea",
      "value": "Service day",
      "note": "A bus's timetable day can differ from the calendar date it runs on."
    },
    {
      "label": "(+1) on Stopwatch",
      "value": "Next calendar day",
      "note": "A time marked (+1) runs after midnight, on the following calendar date."
    },
    {
      "label": "Two conventions",
      "value": "Night-of or morning-of",
      "note": "Some operators list a 1 am bus under Friday night, others under Saturday."
    },
    {
      "label": "24-hour routes",
      "value": "Dublin, Brighton",
      "note": "Some routes simply run through the night at lower frequency."
    }
  ],
  "sections": [
    {
      "heading": "The short version",
      "paragraphs": [
        "Transit operators plan service in 'service days', which usually start around 4 or 5 am and run until the last bus finishes in the early hours. A bus that leaves at 1:15 am on Saturday morning is often part of Friday's service day, because it is the end of Friday night's service. On Stopwatch, such a time appears in the Friday column with a (+1) marker, meaning it leaves on the next calendar day.",
        "Other operators publish night buses on the calendar day they actually run. In that case, the same 1:15 am bus appears under Saturday, without any marker. Both are correct; they are just different conventions. The trick is to work out which one the timetable you are reading uses, and Stopwatch helps by showing the (+1) marker whenever a trip belongs to the previous service day."
      ]
    },
    {
      "heading": "How Stopwatch shows times after midnight",
      "list": [
        "A time with (+1), such as 00:30 (+1) in the Friday column, runs after midnight on the following calendar date, Saturday in this case.",
        "A time without (+1) in an early-morning position, such as 01:38 in the Saturday column, runs on that calendar day, in the early hours of Saturday.",
        "A day type such as 'Saturday and Sunday' on a night route usually means the early hours of Saturday and Sunday mornings, which are Friday and Saturday nights out.",
        "First and last times on route pages follow the same rule: a last bus of 03:05 (+1) on Friday leaves at 3:05 am on Saturday."
      ]
    },
    {
      "heading": "Example: Oxford's N1 (service-day convention)",
      "paragraphs": [
        "Oxford Bus Company's night routes are published as part of the previous evening's service day. The N1 runs after midnight, and its trips are listed under Friday with (+1) times. On Friday and Saturday nights it runs from about midnight to just after 3 am, with 25 trips; Monday to Thursday nights it finishes around 2:20 am, and on Sunday night around 1:20 am."
      ],
      "timetable": {
        "system": "uk/oxford-bus",
        "routes": [
          "N1",
          "N2",
          "N8"
        ],
        "caption": "Oxford night routes: times marked (+1) run after midnight (timetable data built 6 December 2026)"
      },
      "after": [
        "So, if you want the last bus home on a Friday night out in Oxford, look in the Friday column for the (+1) times, not the Saturday column."
      ]
    },
    {
      "heading": "Example: Brisbane NightLink and Glasgow (calendar-day convention)",
      "paragraphs": [
        "Brisbane's NightLink buses run from Fortitude Valley and the city in the early hours of Saturday and Sunday mornings. In the published data, these trips are listed on the day they actually run, so the N100 from the Valley to Forest Lake appears under 'Saturday and Sunday' with times from 1:38 am to 5:38 am, and no (+1) marker. That means Friday night and Saturday night, after midnight.",
        "First Glasgow's night buses are published the same way. The N2 appears under 'Saturday and Sunday' with trips from 00:50 to 03:10. These are the buses you would catch at the end of a Friday or Saturday night out."
      ],
      "timetable": {
        "system": "au/brisbane",
        "routes": [
          "N100",
          "N199",
          "N154"
        ],
        "caption": "Brisbane NightLink: listed on the calendar day they run (timetable data built 7 December 2026)"
      }
    },
    {
      "heading": "Example: Adelaide After Midnight",
      "paragraphs": [
        "Adelaide Metro's After Midnight buses run only on Saturday nights into Sunday mornings. Their names say so: 'After Midnight Saturday PM - Sunday AM'. In the data they sit under Saturday with (+1) times. The N1 from Golden Grove and Tea Tree Plaza runs from midnight to 4:30 am, and the N21 from the city to Aberfoyle Hub from 1 am to 4 am. There is no equivalent on Friday nights."
      ],
      "timetable": {
        "system": "au/adelaide",
        "routes": [
          "N1",
          "N21",
          "N10"
        ],
        "caption": "Adelaide After Midnight buses: Saturday night into Sunday morning (timetable data built 7 December 2026)"
      }
    },
    {
      "heading": "Example: Brighton and Dublin, where buses never stop",
      "paragraphs": [
        "Some places do not have separate night routes at all, or have a night version of a day route that runs every night. Brighton and Hove's N25 runs every night between the city centre and the university campuses, from about midnight to 5:20 am, with 52 trips on weeknights and 24 on Sunday night. In Dublin, routes such as the 15, E1 and E2 run around the clock, every 10 to 15 minutes in the daytime and less often at night."
      ],
      "timetable": {
        "system": "uk/brighton-hove-bus",
        "routes": [
          "N25"
        ],
        "caption": "Brighton and Hove N25 (timetable data built 6 December 2026)"
      },
      "after": [
        "On 24-hour routes, the first and last times may look odd, such as 05:00 to 04:30 (+1). That simply means the service day starts at 5 am and the last trip of that service day leaves at 4:30 am the next morning, just before the next day's first trip."
      ]
    },
    {
      "heading": "A worked example: getting home on a Friday night",
      "paragraphs": [
        "Say you are in Oxford city centre on a Friday evening and need to get home along the N1's corridor. First, open the N1 route page and select Friday. You will see trips from about midnight, marked (+1), up to the last one at about 3:05 am (+1). Those are Saturday-morning departures that belong to Friday night. If you looked at the Saturday column instead, you would see the trips for Saturday night, which happen to have the same times, but on a weeknight such as Thursday the difference matters: the Monday-to-Thursday column shows a last trip at about 2:20 am (+1).",
        "Now take the same evening in Brisbane. Open the N100 NightLink page and you will see 'Saturday and Sunday' with trips from 1:38 am. Those are the early hours of Saturday and Sunday, so for a Friday night out you want the Saturday column. There is no (+1), because Translink publishes these trips on the calendar day they run.",
        "In both cases the rule is the same: find the column whose trips actually leave at the time you need, and use the (+1) marker to tell whether that time falls on the next calendar day."
      ]
    },
    {
      "heading": "Night trains and trams",
      "paragraphs": [
        "The same conventions apply to rail. Melbourne's Night Network runs trains on all metropolitan lines and six tram routes through Friday and Saturday nights; on Stopwatch those trips appear under Saturday and Sunday from around 2:30 to 3 am, continuing from the night before. Dublin's Luas runs until about 3 am on Friday and Saturday nights, shown as (+1) times in the Friday and Saturday columns. In cities without night trains, night buses often follow the rail lines so you can get home along the same corridor.",
        "When rail and night bus timetables meet, check both. A last train at 12:30 am and a first night bus at 1:15 am leave a 45-minute gap that is easy to miss in a timetable but very noticeable at a cold station."
      ]
    },
    {
      "heading": "Dashes, short workings and timing points",
      "paragraphs": [
        "Night timetables often have more gaps and dashes than daytime ones. A dash in a column means the bus does not call at that stop on that trip, often because it is a short working that starts or ends part-way along the route, or because it runs a different way at night. Night routes frequently skip parts of the daytime route or combine two routes into one.",
        "The times shown are usually for timing points, major stops where the bus is timed. Stops between timing points are served in order, and the bus will pass them between the two times shown. On Stopwatch, choose your stop to see times for it directly."
      ]
    },
    {
      "heading": "Common mistakes",
      "list": [
        "Looking in the Saturday column for a Friday night bus when the operator uses the service-day convention. Check for (+1) times in the Friday column.",
        "Assuming a night route runs every night. Many run only on Friday and Saturday nights, or only on Saturday night.",
        "Missing the last daytime bus because you are waiting for a night bus that starts an hour later.",
        "Forgetting that night routes may stop at different places, such as a different stop in the city centre.",
        "Not checking holidays: night services often change around Christmas and New Year, with extra buses on New Year's Eve."
      ]
    },
    {
      "heading": "How to plan a trip home at night",
      "paragraphs": [
        "Start with the last daytime bus or train on your route. If it leaves later than you need, you are fine. If not, look for a night route: check which nights it runs, which stop it leaves from and the times after midnight. Then plan a backup, such as a taxi rank or rideshare pickup point.",
        "It also helps to know how often the night route runs. Night buses are often every 30 or 60 minutes, and some routes have only a handful of trips, such as Glasgow's N2 with three trips a night or Adelaide's N21 with four. Missing one can mean a long wait, so aim to be at the stop a few minutes early and check live departures where they exist.",
        "On Stopwatch, the Last Bus and Night Service Finder shows the latest departures by city, and route pages show first and last times for every day type, with (+1) for trips after midnight. Use them together to see your options."
      ]
    },
    {
      "heading": "Why operators use service days",
      "paragraphs": [
        "Service days make timetables easier for operators to manage. Drivers' shifts, vehicle schedules and fare systems all work in service days, so a late-night trip that is part of Friday's work is naturally recorded as Friday. GTFS, the standard data format used by most operators, allows times beyond 24:00, such as 25:15 for 1:15 am the next day, precisely to keep late trips in the right service day. Stopwatch shows these as 01:15 (+1).",
        "Operators who publish night buses on the calendar day are often thinking about passengers: a Saturday morning bus appears under Saturday. Both approaches work, and the (+1) marker on Stopwatch is the clue to which one you are looking at."
      ]
    },
    {
      "heading": "Night fares and tickets",
      "paragraphs": [
        "Most night buses accept the same tickets and fares as daytime services, but there are exceptions: some operators charge a flat night fare, some day tickets expire at a set time, and some passes are valid until the end of the service day rather than midnight. Check the operator's fare page if you are relying on a day ticket for a trip after midnight.",
        "In Brisbane, NightLink buses use the normal flat 50 cent Translink fare. In Adelaide, After Midnight buses use normal Metrocard fares. In Dublin, the 24-hour routes use the same fares as daytime, including the TFI 90-minute fare. In the UK, night fares vary by operator."
      ]
    },
    {
      "heading": "Safety at night",
      "list": [
        "Wait at a well-lit stop, ideally one with other people, a shelter and a real-time display showing the next departures.",
        "Sit near the driver if you prefer, keep your phone charged, and tell someone when you expect to be home.",
        "Know the stop name for your destination so you can ring the bell in plenty of time.",
        "Have a backup plan, such as a taxi number or rideshare app, in case a bus does not run.",
        "Check live departures where they are available, because night buses can be affected by roadworks and events."
      ]
    }
  ],
  "faq": [
    [
      "Why is a 1 am bus listed under Friday?",
      "Many operators plan in service days that run past midnight. A 1 am Saturday trip is part of Friday's service day, so it appears under Friday. On Stopwatch, it is shown with a (+1) marker."
    ],
    [
      "What does (+1) mean on Stopwatch?",
      "It means the trip runs after midnight, on the calendar day after the day type shown. For example, 00:30 (+1) in the Friday column leaves at 12:30 am on Saturday."
    ],
    [
      "Do night buses run every night?",
      "It depends on the city. Some routes run every night, such as Brighton's N25 and Dublin's 24-hour routes, while others run only on Friday and Saturday nights, such as Brisbane NightLink, or only on Saturday night, such as Adelaide's After Midnight buses."
    ],
    [
      "How do I find the last bus home?",
      "Check the last time on your route page for the day you are travelling, including any (+1) times, and look for night routes in the area. Stopwatch's Last Bus and Night Service Finder shows the latest departures by city."
    ],
    [
      "Do night buses cost more?",
      "Usually not. Most night buses accept the same fares and tickets as daytime services, but some operators charge a flat night fare or limit day tickets, so check the operator's fare page."
    ]
  ],
  "related": [
    {
      "label": "Last Bus and Night Service Finder",
      "href": "/last-bus"
    },
    {
      "label": "Melbourne last tram times guide",
      "href": "/guides/melbourne-night-trams-last-tram-times"
    },
    {
      "label": "Christmas and holiday timetables guide",
      "href": "/guides/holiday-school-bus-schedules"
    },
    {
      "label": "Oxford Bus timetables",
      "href": "/uk/oxford-bus"
    },
    {
      "label": "Brisbane Translink timetables",
      "href": "/au/brisbane"
    },
    {
      "label": "Dublin Bus timetables",
      "href": "/ie/dublin-bus"
    }
  ],
  "sources": [
    {
      "label": "GTFS reference: stop_times (times after midnight)",
      "url": "https://gtfs.org/documentation/schedule/reference/#stop_timestxt"
    },
    {
      "label": "Translink: NightLink",
      "url": "https://translink.com.au/"
    },
    {
      "label": "Adelaide Metro: After Midnight services",
      "url": "https://www.adelaidemetro.com.au/"
    },
    {
      "label": "Operators' GTFS timetable data (via Stopwatch)",
      "url": "https://stopwatchtimetables.com/about",
      "note": "source of every service time on this page"
    }
  ],
  "readTime": "9 min read"
};
