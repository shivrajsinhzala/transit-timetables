// Rider guide: /guides/reading-night-bus-timetables
export default {
  "slug": "reading-night-bus-timetables",
  "category": "How Timetables Work",
  "readTime": "5 min read",
  "updated": "2 December 2026",
  "title": "How Night Bus Service Days & Timetables Work | Stopwatch",
  "description": "Why post-midnight times appear under the previous day, how 24-hour and am/pm clocks read, and what dash symbols mean on bus timetables.",
  "h1": "Why Night Buses Sit After 23:59 & How Service Days Work",
  "lede": "One of the easiest ways to miss a late bus home is reading 00:30 Saturday morning under Saturday instead of Friday night. Transit operators group schedules by operating day rather than strict calendar midnight.",
  "highlights": [
    {
      "label": "Transit Service Day",
      "value": "04:00 to 03:59",
      "note": "Trips leaving between 00:00 and 03:30 usually belong to the evening that just finished."
    },
    {
      "label": "Clock Standards",
      "value": "24h vs am/pm",
      "note": "UK and Ireland use 24-hour times; AU, NZ, US, and Canada use 12-hour am/pm."
    },
    {
      "label": "Dash (-) Cell",
      "value": "Trip skips stop",
      "note": "Means that specific bus starts later, finishes earlier, or runs express past that timing point."
    },
    {
      "label": "Timing Points",
      "value": "Guaranteed holds",
      "note": "Drivers will not depart timing points early; minor stops between them are estimates."
    }
  ],
  "sections": [
    {
      "heading": "The post-midnight rule: why Friday night includes Saturday 01:15 am",
      "paragraphs": [
        "Imagine heading out on a Friday night and checking when the last bus leaves at 00:45 or 01:15. Under standard transit scheduling (GTFS), an operating day runs until late-night vehicles pull back into the depot around 03:30 or 04:00 am. As a result, a 00:45 Friday-night departure is scheduled inside the Friday timetable (often denoted 24:45 in raw operator feeds), NOT under Saturday morning.",
        "On Stopwatch, post-midnight columns automatically stay attached to the end of their real operating day with a clear \"next day\" indicator, and the live countdown clock knows automatically whether you are looking at late-evening trips after midnight."
      ]
    },
    {
      "heading": "Understanding dashes (-), short workings, and timing points",
      "paragraphs": [
        "Across a large timetable grid, you will often notice \"-\" in certain rows. That does not mean a missing data file: it shows short-turn journeys (starting from the depot midway along the route, or terminating at a town hub before the rural outer terminus) or express peak trips skipping a side loop.",
        "Bold columns on the route map represent official Timing Points. Drivers may run a minute or two behind in heavy congestion, but they wait until the published scheduled minute before departing timing points so riders arriving two minutes ahead never miss a bus running hot."
      ]
    }
  ],
  "faq": [
    [
      "Why does Stopwatch show 24-hour clock in UK and am/pm in Australia or Canada?",
      "Each country follows local timetable signs: 17:05 in London, Hull, and Dublin; 5:05 pm in Melbourne, Brisbane, Dunedin, Toronto, and Phoenix."
    ],
    [
      "What is the easiest way to read a long timetable on a small phone?",
      "Tap \"By stop\" in the sticky bar above any route table on Stopwatch to switch from the wide corridor grid to an hour-by-hour departure list tailored to your exact stop."
    ]
  ],
  "order": 10
};
