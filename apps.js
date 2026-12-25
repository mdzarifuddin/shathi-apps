// One entry per app. `file` must match the file name uploaded to the GitHub release.
// `sha256` lets visitors verify the APK was not swapped or tampered with.
// `shots` are real screenshots; a feature's 3rd item is the index of the shot that shows it.
window.APPS = [
  {
    "id": "job-shathi",
    "name": "Job Shathi (জব সাথী)",
    "tagline": "Bangladeshi job exam preparation: BCS, bank, primary, NTRCA and more.",
    "category": "Education",
    "icon": "img/job-shathi.png",
    "color": [
      "#0f9d84",
      "#1d4ed8"
    ],
    "version": "1.0.0 (build 85)",
    "size": "200.4 MB",
    "android": "Android 7.0+ (64-bit ARM phones)",
    "release": "shathi-apps/job-shathi-85",
    "file": "job-shathi-1.0.0-85.apk",
    "sha256": "349a9145055ffe22e8671870e224d2832523f5f416411dd6cdd9c6d637c90acc",
    "about": "A Bangla job exam preparation app with over 1.2 lakh questions from past exams, explanations, mock exams, wrong-answer revision and a daily study plan. Needs a free account (mobile number and password) and internet for the first start. Free to use with daily limits; Premium is optional. Free to use with daily limits; Premium is optional. Free to use with daily limits; Premium is optional.",
    "features": [
      [
        "Daily study plan",
        "Revision of wrong answers, weak topics and new reading every day.",
        0
      ],
      [
        "Question bank",
        "MCQ and written questions by subject, with the exams they came from and an explanation.",
        1
      ],
      [
        "Mock exams",
        "Your own subjects, count and time, with optional negative marking and model test patterns.",
        2
      ],
      [
        "Progress",
        "Statistics, streak, XP and a leaderboard.",
        3
      ],
      [
        "Updates inside the app",
        "New app versions and new questions are offered inside the app.",
        0
      ]
    ],
    "shots": [
      {
        "src": "img/shots/jobshathi-1.jpg",
        "title": "Home",
        "text": "Daily plan, streak, accuracy and shortcuts."
      },
      {
        "src": "img/shots/jobshathi-2.jpg",
        "title": "Question bank",
        "text": "Every MCQ with its source exams and an explanation."
      },
      {
        "src": "img/shots/jobshathi-3.jpg",
        "title": "Mock exam",
        "text": "Choose subjects, number of questions, time and negative marking."
      },
      {
        "src": "img/shots/jobshathi-4.jpg",
        "title": "Statistics",
        "text": "Solved, accuracy, streak and syllabus coverage."
      }
    ]
  },
  {
    "id": "rapid-office-pro",
    "name": "Rapid Office Pro",
    "tagline": "A fast reader for every document on your phone.",
    "category": "Productivity",
    "icon": "img/rapid-office-pro.png",
    "color": [
      "#2563eb",
      "#1e40af"
    ],
    "glyph": "R",
    "version": "1.4 (build 16)",
    "size": "18.5 MB",
    "android": "Android 7.0+",
    "file": "rapid-office-pro-1.4.apk",
    "sha256": "dc2cfeb4a0c39edb260b4218e23871d65ed13c1e307e4749635c8cfdcf197e8b",
    "about": "Open PDF, Word, Excel, PowerPoint, OpenDocument, CSV, e-books and plain text in one light app. Files are recognised by their content, not their name, and large spreadsheets open in seconds.",
    "features": [
      [
        "Reads everything",
        "PDF, DOCX/DOC/RTF, XLSX/XLS, PPTX/PPT, ODT/ODS/ODP, CSV/TSV, HTML, EPUB/MOBI and source code.",
        0
      ],
      [
        "Opens by content",
        "A Word file saved as .bin or a PDF with no extension still opens in the right viewer.",
        0
      ],
      [
        "Big sheets, fast",
        "A 250,000-row CSV opens in about 4 seconds; only visible cells are drawn so scrolling stays smooth.",
        1
      ],
      [
        "Slide show mode",
        "Full-screen presentations with their transitions and click-by-click animations; tap or swipe to move, rotates with the phone."
      ],
      [
        "PowerPoint looks right",
        "PPTX slides keep their backgrounds, theme colours, matching fonts, shapes, pictures and tables. Charts show as a marked box."
      ],
      [
        "Whole-phone search",
        "Find documents across internal storage and the memory card, not just recent files.",
        0
      ],
      [
        "Smart reading tools",
        "Pinch zoom, double-tap zoom, text select/copy/translate, page jump, bookmarks and fast scroll handle.",
        1
      ],
      [
        "Share some pages",
        "Tap Share, pick pages by tapping or by typing 20-17, 24, 56-59, name the new PDF and send it. Rotate or crop first if you want.",
        2
      ],
      [
        "Stays smooth on big scans",
        "Gives memory back while you read long scanned PDFs, so a big book does not slow the phone down over time."
      ],
      [
        "Keeps your history",
        "Installs over Rapid PDF and earlier Rapid Office Pro builds without losing reading history.",
        0
      ]
    ],
    "notes": "Reader only (no editing). Grant 'All files access' for whole-phone search.",
    "shots": [
      {
        "src": "img/shots/rapid-1.jpg",
        "title": "Recent & search",
        "text": "Search across every document, with Recent, Favorite and Phone tabs."
      },
      {
        "src": "img/shots/rapid-2.jpg",
        "title": "Spreadsheet viewer",
        "text": "A CSV opens as a real grid with column letters, row numbers and a reading toolbar."
      },
      {
        "src": "img/shots/rapid-3.jpg",
        "title": "Share pages",
        "text": "Pick pages, then name the new PDF and share or save it."
      }
    ]
  },
  {
    "id": "file-manager-pro",
    "name": "Rapid File Manager",
    "tagline": "Tabs, a private vault and every document reader in one file manager.",
    "category": "Utility",
    "icon": "img/file-manager-pro.png",
    "color": [
      "#2f6fde",
      "#1d4fb0"
    ],
    "glyph": "F",
    "version": "0.5.1",
    "size": "17.2 MB",
    "android": "Android 11+",
    "file": "rapid-file-manager-0.5.1.apk",
    "sha256": "f79a21bb5c5e820493d0aa865e8c31b0e67dd06ffc2be8471b65b862778019bc",
    "about": "Browse, copy, move and clean up the phone's storage and SD card. Every place opens in its own tab, documents and archives open inside the app, and private files go into an encrypted vault. No ads, no account, no tracking.",
    "features": [
      [
        "Home at a glance",
        "Images, Videos, Documents, Music and Apps, storage used, new files and favorites on one screen.",
        0
      ],
      [
        "Gallery folders",
        "Images, Videos and Music are grouped by folder; tap a folder name to fold it away."
      ],
      [
        "Android/data access",
        "With the Shizuku app running, open and manage Android/data and Android/obb."
      ],
      [
        "Tabs",
        "Each place gets its own tab and Home stays fixed at the start. Open folders come back after the app is closed.",
        2
      ],
      [
        "Folders show what is inside",
        "Folder icons show photos, videos, music, PDF, Word, Excel, slides, ZIP or apps, and an empty folder looks empty.",
        2
      ],
      [
        "Grid or list",
        "Switch any file screen between a grid and a list that shows item counts and dates.",
        3
      ],
      [
        "Apps",
        "See installed apps with their size; hold one to share or save its APK, open its info or uninstall it.",
        1
      ],
      [
        "Safe copy and move",
        "Keep both, replace or skip when a name is taken. Moving to the SD card copies, checks the copy, then removes the original."
      ],
      [
        "Private vault",
        "Files are encrypted with AES-256 behind their own PIN and open only inside the app. A recovery key is shown once."
      ],
      [
        "Archives",
        "Look inside ZIP, RAR, 7z and TAR files and extract them; make ZIP files with an optional password."
      ],
      [
        "Documents inside the app",
        "PDF, Word, Excel, PowerPoint, OpenDocument, CSV and e-books open in the built-in readers."
      ],
      [
        "Cleaner and analyzer",
        "A storage ring shows what fills the phone; the cleaner finds temporary files, empty folders, APK files and duplicates and shows what it freed."
      ],
      [
        "Video and music player",
        "Double tap to skip 10 s, swipe for volume and brightness, lock, rotate, custom speed and a floating window you can move and resize. Keeps playing in a small player after Back."
      ],
      [
        "Open as",
        "Open any file as text, video, music, picture, PDF or archive, and make it the default for that file type."
      ],
      [
        "Updates itself",
        "Finds new versions and installs them after one tap. Side menu, About, Check for updates."
      ]
    ],
    "notes": "Needs 'All files access' to manage your files. Batch rename, recycle bin and app lock are included.",
    "shots": [
      {
        "src": "img/shots/fmp-1.jpg",
        "title": "Home",
        "text": "Categories, storage, tools and new files on one screen."
      },
      {
        "src": "img/shots/fmp-2.jpg",
        "title": "Apps",
        "text": "Installed apps with their size, in a grid. Home stays fixed among the tabs."
      },
      {
        "src": "img/shots/fmp-3.jpg",
        "title": "Folder icons",
        "text": "Each folder shows what it mostly holds."
      },
      {
        "src": "img/shots/fmp-4.jpg",
        "title": "List view",
        "text": "Item counts and dates for every folder."
      }
    ]
  },
  {
    "id": "rapid-browser",
    "name": "Rapid Browser",
    "tagline": "A private, family-safe browser for Android and Windows.",
    "category": "Internet",
    "icon": "img/rapid-browser.png",
    "color": [
      "#0e8f96",
      "#0b5560"
    ],
    "glyph": "R",
    "version": "0.1.1",
    "size": "159.6 MB",
    "android": "Android 8.0+, 64-bit phones · Windows 10/11",
    "file": "Rapid-Browser-0.1.1-android.apk",
    "release": "Rapid-Browser/v0.1.1",
    "sha256": "d48dde7a292320553d658fb7e6a2af3350d30f4631426a75b03d91790d47d7c3",
    "windows": {
      "file": "Rapid-Browser-Setup-0.1.1.exe",
      "size": "124.0 MB"
    },
    "about": "A browser with ad blocking, adult-site blocking, a free VPN and a fast download manager built in. On Android it runs on the Firefox engine, on Windows on Chromium. Both versions update themselves.",
    "features": [
      [
        "Ads and trackers blocked",
        "uBlock Origin is built in on Android; on Windows EasyList and uBlock rules are updated daily."
      ],
      [
        "Adult sites always blocked",
        "About 83,000 listed sites, address words and a family DNS filter, also with the VPN on and in private tabs. There is no switch to turn it off."
      ],
      [
        "Free VPN over Tor",
        "One tap, no account. Shows the country sites see."
      ],
      [
        "Fast downloads",
        "Up to 16 connections per file, pause and resume, and it carries on after the app was closed."
      ],
      [
        "YouTube tools",
        "Download a video from 144p to 2160p or as MP3, double tap to skip 10 seconds, small window and sound in the background."
      ],
      [
        "Passwords behind a PIN",
        "Saved sign-ins are encrypted, filled in only on the exact site and hidden from screenshots."
      ],
      [
        "Profiles and private tabs",
        "Separate profiles, private tabs, bookmarks import, translation to English and save as PDF."
      ],
      [
        "Updates itself",
        "Checks for new versions, downloads them in the background and offers Install. Android asks once before installing."
      ]
    ],
    "notes": "Large file: it is downloaded from the app's GitHub release. Android: 64-bit ARM phones only. Windows: the installer is not code-signed, so Windows may show a SmartScreen warning (More info, Run anyway).",
    "shots": []
  },
  {
    "id": "pothshathi",
    "name": "PothShathi",
    "tagline": "Dhaka bus, intercity bus and metro fares in one place.",
    "category": "Travel",
    "icon": "img/pothshathi.png",
    "color": [
      "#0d9488",
      "#115e59"
    ],
    "version": "1.0.4",
    "size": "52.8 MB",
    "android": "Android 7.0+",
    "file": "pothshathi-1.0.4.apk",
    "sha256": "48bfe47c50b6ca6b1d5ea7ca4e7025fefdd8727734c52bc8feddf108a5eb86ab",
    "about": "A Bangla-first commuting companion that shows fares and routes for Dhaka city buses, long-distance buses and the metro rail. Independent app, not affiliated with BRTA or DMTCL.",
    "features": [
      [
        "Dhaka bus routes",
        "Pick your boarding and destination stops and see matching routes with stop-by-stop details.",
        1
      ],
      [
        "Fare calculation",
        "Instant estimated fares for city bus journeys.",
        0
      ],
      [
        "Intercity buses",
        "Long-distance route and fare information between districts.",
        4
      ],
      [
        "Metro rail",
        "Station-to-station metro fares and route information.",
        3
      ],
      [
        "Route detail & charts",
        "Full route view, bus info and fare chart images you can open anytime.",
        2
      ],
      [
        "Bangla interface",
        "Built with a Bengali font and clear Bangla text throughout."
      ]
    ],
    "notes": "Fares are estimates; always confirm with the conductor or counter.",
    "shots": [
      {
        "src": "img/shots/poth-1.jpg",
        "title": "Instant fare",
        "text": "Pick From and To: distance, per-km rate, fare, student fare and the buses that run it."
      },
      {
        "src": "img/shots/poth-2.jpg",
        "title": "All buses",
        "text": "178 city buses with route number, stops and distance."
      },
      {
        "src": "img/shots/poth-3.jpg",
        "title": "Route fare charts",
        "text": "Official fare charts for every route, with favourites."
      },
      {
        "src": "img/shots/poth-4.jpg",
        "title": "Metro rail",
        "text": "Search, fare chart and timetable for MRT Line-6."
      },
      {
        "src": "img/shots/poth-5.jpg",
        "title": "Intercity",
        "text": "District-to-district buses with AC and non-AC fares."
      }
    ]
  },
  {
    "id": "life-tracker-pro",
    "name": "Life Tracker Pro",
    "tagline": "Tuition, money, study and family lists, all in one offline app.",
    "category": "Productivity",
    "icon": "img/life-tracker-pro.png",
    "color": [
      "#7c3aed",
      "#4c1d95"
    ],
    "version": "1.4.2",
    "size": "58.6 MB",
    "android": "Android 7.0+",
    "file": "life-tracker-pro-1.4.2.apk",
    "sha256": "3ee5c530cac8f9c21a5228551ac045c442acac671496c46d3ecab505e6b81fa7",
    "about": "An offline-first personal life-management app for private tutors, university students, thesis researchers and government-job aspirants in Bangladesh. Dark mode by default, built for one-hand use.",
    "features": [
      [
        "Dashboard",
        "Today's classes, month income, pending fees and study progress at a glance.",
        0
      ],
      [
        "Students & class log",
        "Student profiles plus a 30-second post-class entry with voice-to-text and a 'last class' summary.",
        1
      ],
      [
        "Schedule & exams",
        "Day/week/month calendar with conflict detection, class reminders and exam countdowns.",
        2
      ],
      [
        "Fee tracker",
        "Paid / due / partial per student and billing cycle, with partial payments and carry-forward. Tuition payments stay in the student's records and do not touch Finance.",
        1
      ],
      [
        "Private finance vault",
        "PIN- or biometric-locked income, expense, savings, assets and goals.",
        3
      ],
      [
        "Govt job & thesis tracker",
        "Daily MCQ targets and stage-based thesis progress with deadline reminders.",
        4
      ],
      [
        "Add many classes",
        "Paste your notes like 'Jan_26: Labib - 3,5,8,16' and every class is added at once; money lines are ignored and missing students can be created."
      ],
      [
        "Mark classes paid",
        "Tick a payment per class date, or say 'payment done till 22 Nov' and every class up to that day is marked paid in its own colour. Stays in the student's records, never in Finance."
      ],
      [
        "Tuition history & JSON export",
        "One screen with every student, class and payment, plus export, save and import as a readable JSON file; importing twice never duplicates."
      ],
      [
        "Themes, text size & language",
        "Background presets or your own gradient, adjustable text size, and English or Bangla for the main screens."
      ],
      [
        "Busy times",
        "Note when a student cannot study (School, College, Coaching, Private tutor, Other) and get a clash warning when scheduling."
      ],
      [
        "Backup, export & share",
        "Save everything as one JSON file, share it, or import it back with a safety copy. The vault PIN is never included."
      ],
      [
        "Reports",
        "Monthly income/expense and progress reports, exportable as PDF, Excel or CSV."
      ],
      [
        "Bazar & family lists",
        "Shared grocery and future-needs lists; finished trips log the expense to Finance.",
        4
      ]
    ],
    "notes": "Works offline. Some modules in the long-term plan (AI assistant) may not be in this build.",
    "shots": [
      {
        "src": "img/shots/life-1.jpg",
        "title": "Dashboard",
        "text": "Today's classes, tasks, progress and upcoming exams at a glance."
      },
      {
        "src": "img/shots/life-2.jpg",
        "title": "Students & fees",
        "text": "Student profiles and a Pay shortcut for fee tracking."
      },
      {
        "src": "img/shots/life-3.jpg",
        "title": "Schedule",
        "text": "Your weekly timetable with class reminders."
      },
      {
        "src": "img/shots/life-4.jpg",
        "title": "Finance vault",
        "text": "Category-based income and expense tracking with balance."
      },
      {
        "src": "img/shots/life-5.jpg",
        "title": "More modules",
        "text": "Tasks, Govt Job Prep, MSc Thesis and Family Lists."
      }
    ]
  },
  {
    "id": "sumo-battle",
    "name": "Sumo Battle",
    "tagline": "Push, stack and slap! Five-lane sumo battles.",
    "category": "Game",
    "icon": "img/sumo-battle.png",
    "color": [
      "#dc2626",
      "#7f1d1d"
    ],
    "version": "1.2.4",
    "size": "3.2 MB",
    "android": "Android 7.0+",
    "file": "sumo-battle-1.2.4.apk",
    "sha256": "32a17a23c2f62991a09df5d71072f52c0079facd85b2221a9795d93142dc1a01",
    "about": "A fast, funny 5-lane strategy game. Send sumo fighters down the lanes, stack them to out-weigh your opponent and smash through to their HP bar. No ads.",
    "features": [
      [
        "Online 1v1",
        "Quick match with players at your level, or a private room with a friend's code.",
        4
      ],
      [
        "Nearby 1v1",
        "Play a friend over WiFi or Bluetooth with no internet.",
        4
      ],
      [
        "Vs Bot",
        "Easy, Medium and Hard difficulty.",
        4
      ],
      [
        "Two players, one phone",
        "Put the phone on the table and battle face to face.",
        3
      ],
      [
        "Two teams",
        "Clown Bears and the Hippo Clan, with a crowned Yokozuna and an Oni King.",
        0
      ],
      [
        "Smart strategy",
        "Heavier side wins the shove; stacking sumos in one lane adds their weight.",
        1
      ],
      [
        "Ranks & history",
        "Bronze to Diamond levels and a match history against every opponent.",
        0
      ],
      [
        "Emoji & quick chat",
        "3D emoji reactions and quick chat. Chat is deleted after 8 hours.",
        2
      ]
    ],
    "notes": "Online play uses Google sign-in or guest mode. Offline modes need no internet.",
    "shots": [
      {
        "src": "img/shots/sumo-1.jpg",
        "title": "Home",
        "text": "Pick Online, Nearby, Bot or Two-player."
      },
      {
        "src": "img/shots/sumo-2.jpg",
        "title": "The battle",
        "text": "Five lanes: heavier side wins the shove."
      },
      {
        "src": "img/shots/sumo-3.jpg",
        "title": "Emoji & quick chat",
        "text": "3D reactions and quick chat during a match."
      },
      {
        "src": "img/shots/sumo-4.jpg",
        "title": "Two players, one phone",
        "text": "Face-to-face on one screen."
      },
      {
        "src": "img/shots/sumo-5.jpg",
        "title": "Start screen",
        "text": "Choose your team and mode."
      }
    ]
  },
  {
    "id": "unilens",
    "name": "UniLens",
    "tagline": "Your university routine, with class reminders.",
    "category": "Education",
    "icon": "img/unilens.png",
    "color": [
      "#ea580c",
      "#9a3412"
    ],
    "version": "1.0",
    "size": "6.4 MB",
    "android": "Android 7.0+",
    "file": "unilens.apk",
    "sha256": "2253f4515530c566fda77deab2b2d6961e4411dfd0abf461b3e9f23f628cfc66",
    "about": "A student companion for university life: your class routine and reminders, honest faculty ratings, a semester planner, cover-page maker, notice board and course explorer in one app.",
    "features": [
      [
        "My Routine",
        "Your timetable with a live 'next class in 26 min' card.",
        0
      ],
      [
        "Class reminders",
        "A notification before each class plus an evening summary of tomorrow's classes, restored after reboot.",
        0
      ],
      [
        "Semester Planner",
        "Suggests the best-rated teacher for each course you take.",
        0
      ],
      [
        "Faculty Ratings",
        "Honest student feedback, scored and ranked.",
        1
      ],
      [
        "Student Portal",
        "Your student card, profile and class routine.",
        1
      ],
      [
        "Cover Page Maker",
        "Assignment and lab-report covers as clean PDFs.",
        1
      ],
      [
        "Notice Board",
        "Jump to the latest official university notices.",
        1
      ],
      [
        "Course Explorer",
        "See every course and what it actually teaches.",
        1
      ]
    ],
    "notes": "Needs notification permission for reminders.",
    "shots": [
      {
        "src": "img/shots/unilens-1.jpg",
        "title": "Home & routine",
        "text": "Next class countdown, semester planner and quick tools. (Names in this screenshot are placeholders.)"
      },
      {
        "src": "img/shots/unilens-2.jpg",
        "title": "All tools",
        "text": "Faculty ratings, student portal, cover page maker, notice board and course explorer."
      }
    ]
  },
  {
    "id": "call-recorder",
    "name": "Call Recorder",
    "tagline": "Record calls on your device, protected by an app lock.",
    "category": "Utility",
    "icon": "img/call-recorder.png",
    "color": [
      "#0891b2",
      "#164e63"
    ],
    "glyph": "C",
    "version": "2.1 (personal)",
    "size": "6.5 MB",
    "android": "Android 8.0+",
    "file": "call-recorder-2.1.apk",
    "sha256": "7e46326ab593352324c34fe01a22562424b0b05de18aaffcca3e88ba9f0a695f",
    "about": "Records phone and app calls to MP3 on your own device, tags them with the contact name and keeps them behind an app lock. Recordings never leave your phone.",
    "features": [
      [
        "Automatic & silent",
        "Arms once and waits for the next call, recording in the background.",
        0
      ],
      [
        "MP3 output",
        "Compact files that play anywhere.",
        0
      ],
      [
        "Phone, WhatsApp, Messenger",
        "Recordings are sorted by app, with Incoming, Outgoing and Missed filters.",
        0
      ],
      [
        "Contact names",
        "Recordings are tagged with the number and contact name.",
        0
      ],
      [
        "Record video calls",
        "Screen-records video calls with a tap and stops on demand.",
        1
      ],
      [
        "Force speaker",
        "Optional acoustic capture of both sides when the phone blocks call audio.",
        1
      ],
      [
        "PIN lock",
        "Protect the app and your recordings with a PIN.",
        1
      ],
      [
        "Hidden from screenshots",
        "The app blocks screenshots and screen sharing of its own window."
      ],
      [
        "Starts on boot",
        "Keeps working after the phone restarts."
      ]
    ],
    "notes": "Recording laws differ by country; many require everyone on the call to consent. You are responsible for lawful use. Android may restrict call audio on some phones.",
    "shots": [
      {
        "src": "img/shots/call-1.jpg",
        "title": "Recorder dashboard",
        "text": "One switch to arm the recorder, recording count and storage used, filter by Phone, WhatsApp, Messenger and more."
      },
      {
        "src": "img/shots/call-2.jpg",
        "title": "Settings",
        "text": "Video-call screen recording, force speaker capture and PIN lock."
      }
    ]
  },
  {
    "id": "porar-shathi",
    "name": "Porar Shathi (পড়ার সাথী)",
    "tagline": "HSC MCQ & CQ practice, mock and live exams, for students and teachers.",
    "category": "Education",
    "icon": "img/porar-shathi.png",
    "color": [
      "#7c3aed",
      "#1e3a8a"
    ],
    "version": "1.0.0 (build 58)",
    "size": "143.2 MB",
    "android": "Android 7.0+ (64-bit ARM phones)",
    "file": "porar-shathi-build58.apk",
    "release": "shathi-apps/porar-shathi-build58",
    "sha256": "7395686910c759c009c11fec2f24f5876b1636d4c78293a172c2a9c0a099ed8c",
    "about": "A Bangla exam-prep app for HSC students and teachers in Bangladesh, with a large offline question bank, mock and live exams, friend duels and an AI study coach. New in build 58: higher-math questions in the right chapters, one-line matrices and matrix powers typeset properly, real stacked fractions, book margin notes removed from answer options, and more reliable data loading. Installed apps update themselves. The screenshots are from an earlier build (light and dark mode, student, teacher and admin).",
    "features": [
      [
        "Premium home",
        "Compact dashboard with prep progress, six quick shortcuts, a daily mission card that hides when you finish, and feature tiles.",
        0
      ],
      [
        "Dark and light mode",
        "Both themes are designed for every screen.",
        1
      ],
      [
        "Question bank by subject",
        "Large subject icons with chapter and question counts, and the English paper name under each.",
        2
      ],
      [
        "Question bank by institution",
        "Browse by university, with the logo and every exam year from 2025-2026 back to the 1990s.",
        4
      ],
      [
        "MCQ practice",
        "Fast one-tap answers, board / year tags, eye button for answers and a running score.",
        6
      ],
      [
        "Timed exams",
        "Mock MCQ exams with your chosen subjects, count and time, and optional negative marking.",
        7
      ],
      [
        "Statistics",
        "Track practice and accuracy over time.",
        8
      ],
      [
        "Profile",
        "Level, points, saved questions, wrong answers and exam history.",
        9
      ],
      [
        "AI coach",
        "Finds weak topics from your mistakes, predicts a grade and plans your day.",
        10
      ],
      [
        "Live exams",
        "Join an upcoming live exam, or enter a teacher's exam code or link.",
        11
      ],
      [
        "Duels",
        "Challenge a friend or a random opponent in head-to-head question duels.",
        12
      ],
      [
        "Notes & formulas",
        "Study notes and formulas for offline revision.",
        13
      ],
      [
        "Leaderboard",
        "Weekly and all-time ranking.",
        14
      ],
      [
        "Premium",
        "Unlock unlimited practice and PDF export.",
        15
      ],
      [
        "Teacher tools",
        "Create question sets, share exams by code or link, export PDF question papers, manage batches, and see live results.",
        16
      ],
      [
        "Admin panel",
        "Question review and editing, approvals, user and activity overview.",
        20
      ],
      [
        "English & Bangla 2nd practice",
        "English 1st and 2nd paper and Bangla 2nd paper arranged by the board question slots, with model questions and answers."
      ],
      [
        "Updates inside the app",
        "The app checks for new builds and updates itself, so you always get the latest one (now build 51)."
      ]
    ],
    "notes": "Large download (98.6 MB). The file here is the first installer; on first launch the app offers the update popup and moves to build 51. Works on 64-bit ARM phones, which is nearly all modern Android devices.",
    "shots": [
      {
        "src": "img/shots/porar-s01.jpg",
        "title": "Home (light)",
        "text": "Prep dashboard, quick access, today's mission and feature tiles on one screen."
      },
      {
        "src": "img/shots/porar-s02.jpg",
        "title": "Home (dark)",
        "text": "Full dark mode on every screen."
      },
      {
        "src": "img/shots/porar-s03.jpg",
        "title": "Question bank",
        "text": "Subjects as large icons with the English paper name, chapters and question counts."
      },
      {
        "src": "img/shots/porar-s04.jpg",
        "title": "Question bank (dark)",
        "text": "Same subject grid in dark mode."
      },
      {
        "src": "img/shots/porar-s05.jpg",
        "title": "By institution",
        "text": "University and college logos in a 4-column grid, with the exam years of each."
      },
      {
        "src": "img/shots/porar-s06.jpg",
        "title": "Chapter list",
        "text": "Chapters with MCQ / CQ counts and progress."
      },
      {
        "src": "img/shots/porar-s07.jpg",
        "title": "MCQ practice",
        "text": "Filters, one-tap answers, board and year tags, and a bottom bar with your score."
      },
      {
        "src": "img/shots/porar-s08.jpg",
        "title": "Exam setup",
        "text": "Pick subjects, question count, time and negative marking."
      },
      {
        "src": "img/shots/porar-s09.jpg",
        "title": "Statistics",
        "text": "Practice, accuracy and streak over 7 / 30 days or all time."
      },
      {
        "src": "img/shots/porar-s10.jpg",
        "title": "Profile",
        "text": "Level, points, saved questions, wrong answers and exam history."
      },
      {
        "src": "img/shots/porar-s11.jpg",
        "title": "AI coach",
        "text": "Predicted grade, weak topics and a plan for today."
      },
      {
        "src": "img/shots/porar-s12.jpg",
        "title": "Live exams",
        "text": "Join with a teacher's code, or register for the next live exam."
      },
      {
        "src": "img/shots/porar-s13.jpg",
        "title": "Duel",
        "text": "Pick subjects and difficulty, then face an opponent."
      },
      {
        "src": "img/shots/porar-s14.jpg",
        "title": "Notes",
        "text": "Notes and formulas by chapter for offline revision."
      },
      {
        "src": "img/shots/porar-s15.jpg",
        "title": "Leaderboard",
        "text": "Weekly and all-time ranking by subject."
      },
      {
        "src": "img/shots/porar-s16.jpg",
        "title": "Premium",
        "text": "What the free and Premium plans include."
      },
      {
        "src": "img/shots/porar-t01.jpg",
        "title": "Teacher dashboard",
        "text": "Question sets, exams given, students and average score at a glance."
      },
      {
        "src": "img/shots/porar-t02.jpg",
        "title": "Teacher: new question set",
        "text": "Choose subject, chapter and type, then pick questions from the bank."
      },
      {
        "src": "img/shots/porar-t03.jpg",
        "title": "Teacher: PDF export",
        "text": "Make a question paper PDF with answer key, OMR and your own fonts and layout."
      },
      {
        "src": "img/shots/porar-t04.jpg",
        "title": "Teacher: batches",
        "text": "Group students into batches and classes."
      },
      {
        "src": "img/shots/porar-a01.jpg",
        "title": "Admin dashboard",
        "text": "Users, installs, activity and question totals."
      },
      {
        "src": "img/shots/porar-a02.jpg",
        "title": "Admin: questions",
        "text": "Search, review and edit every question in the bank."
      },
      {
        "src": "img/shots/porar-a03.jpg",
        "title": "Admin: to-do and coverage",
        "text": "Pending approvals and per-subject question coverage."
      }
    ]
  }
];
