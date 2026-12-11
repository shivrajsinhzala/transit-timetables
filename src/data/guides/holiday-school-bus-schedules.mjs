// Rider guide: /guides/holiday-school-bus-schedules
export default {
  "slug": "holiday-school-bus-schedules",
  "category": "How Timetables Work",
  "readTime": "5 min read",
  "updated": "2 December 2026",
  "title": "Public Holiday & School-Day Timetable Rules | Stopwatch",
  "description": "Avoid waiting at an empty stop on bank holidays and school breaks: understand Sunday swaps, school-only journeys, and seasonal shifts.",
  "h1": "Public Holidays, Bank Holidays & School-Term Schedule Exceptions",
  "lede": "Two commuters can look at the exact same Monday-to-Friday timetable and wait in vain if that Monday happens to be a bank holiday or half-term break.",
  "highlights": [
    {
      "label": "Bank Holidays",
      "value": "Sunday timetable",
      "note": "Most networks revert to Sunday schedules or cease completely on national holidays."
    },
    {
      "label": "School Trips (SD)",
      "value": "Term days only",
      "note": "Single-trip morning/afternoon routes often drop completely in school holidays."
    },
    {
      "label": "Reduced Frequency",
      "value": "Saturday fallback",
      "note": "Boxing Day or pre-holiday eves sometimes use modified Saturday hours with early cutoffs."
    },
    {
      "label": "Weekly Refresh",
      "value": "Auto exception check",
      "note": "Stopwatch reads calendar_dates directly from each agency feed to flag upcoming changes."
    }
  ],
  "sections": [
    {
      "heading": "Why bank holidays switch to Sunday or early-finish grids",
      "paragraphs": [
        "On national public holidays (UK Bank Holidays, Canada Victoria/Civic Holidays, US Memorial/Labor Days, Australia ANZAC/King's Birthday, New Zealand Waitangi/Matariki), commuter office demand evaporates. Instead of running empty express coaches every 8 minutes, agencies switch the whole network onto Sunday times, where buses start later around 07:30 or 08:00 and finish earlier.",
        "Major religious and civic dates such as Christmas Day and Good Friday vary even more sharply: in the UK and Ireland, almost all municipal bus fleets halt entirely on Christmas Day except dedicated hospital or airport shuttles."
      ]
    },
    {
      "heading": "Spotting school-only variations vs daily core routes",
      "paragraphs": [
        "In suburban and rural counties across England, Canada, Australia, and New Zealand, operators attach dedicated school extensions (such as 07:55 or 15:20 detours via a high school campus) onto regular bus route numbers or numbered variants (like 7S or 612). Outside school term weeks, those specific trips do not operate.",
        "Stopwatch extracts every named exception date published in the operator feed and places an amber Holiday & Timetable Changes notice box directly above the table on affected country, system, and route pages."
      ]
    }
  ],
  "faq": [
    [
      "Does the \"Next bus\" box on Stopwatch account for public holidays?",
      "Yes. When an operator publishes holiday calendar exceptions in its GTFS feed, the client script matches today's date in the city's timezone to highlight the right day or warn of a special timetable."
    ],
    [
      "What if an operator edits a holiday schedule at the last minute?",
      "Always check the operator's official service alerts link in the footer before boarding on major holidays like Christmas Eve, Boxing Day, or New Year's Day."
    ]
  ],
  "order": 11
};
