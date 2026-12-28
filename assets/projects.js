// Image order matches each five-column, two-row project sheet.
window.xenProjects = [
  {
    "id": "embedded-iot",
    "title": "Embedded Systems & IoT",
    "type": "Hardware",
    "projects": [
      [
        "Smart Electricity Consumption Monitoring System",
        "Track the energy used by a test load and chart consumption by hour or day. Compare two operating schedules and estimate the difference in cost using a rate you choose."
      ],
      [
        "IoT-Based Smart Agriculture and Irrigation System",
        "Compare readings from soil probes against a watering threshold. A controller switches a small demonstration pump and logs each watering cycle for review."
      ],
      [
        "ESP32-Based Wireless Notice Board",
        "Publish notices from a phone or laptop to an ESP32 display. Schedule announcements, preview long messages and keep the last notice visible during connection drops."
      ],
      [
        "Smart Water Leakage Detection System",
        "Place moisture sensors at several model pipe joints. A dashboard identifies the affected zone, records when water appeared and tracks when the alert was cleared."
      ],
      [
        "Offline Voice-Controlled Home Automation",
        "Recognize a small set of spoken commands directly on the device. Switch demonstration lights and use visual feedback to confirm which command the controller heard."
      ],
      [
        "Smart Helmet with Accident Detection",
        "Use motion data from a test rig to flag simulated impacts. A countdown lets the user cancel a test notification before it reaches a designated demo contact."
      ],
      [
        "IoT-Based Industrial Machine Health Monitoring",
        "Log vibration and temperature from a benchtop motor. Compare the current readings with a baseline and highlight unusual changes on a maintenance dashboard."
      ],
      [
        "Wireless Electronic Voting Prototype",
        "Run a classroom poll with physical buttons and a local tally display. Demonstrate ballot confirmation and count reconciliation using mock votes."
      ],
      [
        "Smart Parking Space Detection System",
        "Monitor model parking bays with distance sensors. Show available spaces on a map and compare the displayed count against actual occupancy."
      ],
      [
        "Portable Air Quality Monitoring Device",
        "Collect particulate readings on a portable display. Tag samples by location and compare trends across a route using a time-stamped chart."
      ]
    ],
    "cover": 1
  },
  {
    "id": "ai-robotics",
    "title": "AI & Robotics",
    "type": "Hardware",
    "projects": [
      [
        "AI-Powered Waste Segregation Robot",
        "A camera classifies sample waste items as they approach a sorting gate. A motor directs each item to a bin and uncertain predictions go to manual review."
      ],
      [
        "Hand Gesture-Controlled Robotic Arm",
        "Map hand movements to the joints of a tabletop robotic arm. Calibrate the gesture range and compare how smoothly the gripper follows slow and fast motions."
      ],
      [
        "Autonomous Indoor Delivery Robot",
        "Send a small delivery rover between marked indoor stations. Track its route, pause at obstacles and confirm arrival at the selected destination."
      ],
      [
        "AI-Based Driver Drowsiness Detection System",
        "Evaluate eye closure and head movement in recorded or simulated driving sessions. Review alert timing and missed events in a controlled classroom demonstration."
      ],
      [
        "Self-Balancing Two-Wheel Robot",
        "Use an inertial sensor to estimate the tilt of a two-wheel chassis. Tune the motor response and graph how quickly it returns to balance."
      ],
      [
        "AI-Powered Sign Language Translator Glove",
        "Record finger positions and wrist movement for a defined set of signs. A companion app displays the predicted phrase and lets the signer correct mistakes."
      ],
      [
        "Autonomous Fire Detection Robot",
        "Guide a small rover toward a simulated heat source in a model room. Display sensor readings and the estimated location on a remote console."
      ],
      [
        "Voice-Controlled Personal Assistant Robot",
        "Give a tabletop assistant a small set of voice commands for timers, reminders and device status. Use light patterns and spoken responses to acknowledge requests."
      ],
      [
        "AI-Based Electronic Component Identification System",
        "Identify common components from close-up photographs. Display likely matches with their visual features and send low-confidence results for manual labeling."
      ],
      [
        "Automatic PCB Defect Detection System",
        "Compare assembled board images with a known reference. Mark possible missing or misplaced components and let an inspector confirm each finding."
      ]
    ],
    "cover": 1
  },
  {
    "id": "cybersecurity-hardware",
    "title": "Cybersecurity Hardware",
    "type": "Hardware",
    "projects": [
      [
        "ESP32-Based USB Security Key",
        "Demonstrate a physical sign-in key with a test account and a confirmation button. Show enrollment, successful sign-in and revocation in a companion interface."
      ],
      [
        "Portable Offline Password Manager",
        "Store sample credentials on a standalone device with a small screen and keypad. Demonstrate record editing, an inactivity lock and offline access."
      ],
      [
        "Hardware-Based Two-Factor Authentication Device",
        "Pair a handheld authentication token with a demo account. Show how a second factor adds an approval step to sign-in and how a lost token is retired."
      ],
      [
        "USB Data Blocker with Power Monitoring",
        "Demonstrate charge-only USB connectivity with a visible power meter. Compare voltage and current readings under different demonstration loads."
      ],
      [
        "RFID-Based Secure Access Control System",
        "Enroll sample RFID cards and assign access schedules for a model door. Display each access decision and review a log of test entries."
      ],
      [
        "Physical Tamper Detection System",
        "Detect when a demonstration enclosure opens or changes position. Record the event locally and signal it with a visible indicator until acknowledged."
      ],
      [
        "Portable Network Health Monitoring Device",
        "Display connectivity, latency and packet loss for a configured test service. Compare results over time and show when a connection recovers."
      ],
      [
        "Biometric Electronic Document Locker",
        "Use a fingerprint reader to open a model locker for enrolled participants. Demonstrate enrollment, access history and removal of an authorized user."
      ],
      [
        "Hardware-Based Random Number Generator",
        "Visualize a physical noise source as a stream of sample values. Plot frequency distributions and compare batches in a classroom statistics exercise."
      ],
      [
        "Smart USB Device Authorization System",
        "Manage a list of permitted USB peripherals on a demonstration workstation. Show device approval requests, administrator decisions and a local event history."
      ]
    ],
    "cover": 0
  },
  {
    "id": "core-electronics",
    "title": "Core Electronics & PCB Projects",
    "type": "Hardware",
    "projects": [
      [
        "Automatic Electronic Component Tester",
        "Identify a selection of loose components in a test socket. Display measured properties and compare them with the reference values supplied for each sample."
      ],
      [
        "Pocket-Sized Digital Oscilloscope",
        "View low-voltage test waveforms on a handheld display. Adjust the time scale, freeze a trace and compare the frequency of two sample signals."
      ],
      [
        "Programmable DC Power Supply",
        "Set a voltage and current limit for a benchtop demonstration load. Show measured output and save a small set of repeatable test profiles."
      ],
      [
        "Digital LCR Meter",
        "Measure sample inductors, capacitors and resistors using one instrument. Display the selected measurement mode and compare readings with labeled component values."
      ],
      [
        "Automatic Resistor and Capacitor Sorting Machine",
        "Feed components through a measurement station and route them into value ranges. Count each bin and flag items that need a second measurement."
      ],
      [
        "Portable Digital Logic Analyzer",
        "Capture several digital signals from a test board. Zoom into a timing diagram and mark transitions to compare the sequence of events."
      ],
      [
        "Smart Soldering Station",
        "Display the selected temperature and measured tip response on a station dashboard. Compare warm-up curves and demonstrate a timed standby mode."
      ],
      [
        "Battery Capacity and Health Analyzer",
        "Record voltage and current during a controlled test cycle. Compare measured capacity across sample cells and display the resulting discharge curves."
      ],
      [
        "Single-PCB Electronics Learning and Experiment Kit",
        "Combine input switches, sensors and indicator LEDs on one teaching board. Work through short experiments and observe how changing an input affects the circuit."
      ],
      [
        "Multifunction Electronic Circuit Troubleshooting Device",
        "Check a training circuit at marked test points. Compare readings with expected ranges and highlight which sections need closer inspection."
      ]
    ],
    "cover": 1
  },
  {
    "id": "hardware-startups",
    "title": "Innovative & Startup-Oriented Projects",
    "type": "Hardware",
    "projects": [
      [
        "Smart Pen for Handwriting Digitization",
        "Capture pen strokes as digital paths while writing on a supported surface. Replay the stroke sequence and export the result as a drawing."
      ],
      [
        "Portable Electronic Braille Display",
        "Convert short text into refreshable tactile cells. Step through characters, adjust reading speed and check the output against known Braille patterns."
      ],
      [
        "Smart Glasses for Visually Impaired People",
        "Prototype camera glasses that speak labels for a limited set of objects. Evaluate recognition time and user feedback in controlled scenes."
      ],
      [
        "Pocket-Sized Offline Language Translator",
        "Translate selected phrases between supported languages on a handheld device. Compare typed and spoken input while the network is disconnected."
      ],
      [
        "Smart Medicine Reminder and Dispenser",
        "Schedule reminders and rotate a compartment tray using mock tablets. Record acknowledgments and show missed reminders in a companion view."
      ],
      [
        "Wireless Modular Electronics Learning Kit",
        "Connect interchangeable input and output modules to a central controller. Build a lesson around one sensor and see its readings change wirelessly."
      ],
      [
        "AI-Powered Smart Shopping Trolley",
        "Scan products into a cart display and update a running total. Demonstrate item removal and reconcile the final list with a checkout screen."
      ],
      [
        "Electronic Black Box for Two-Wheelers",
        "Record time-stamped motion data from a simulated trip. Replay a selected interval and inspect sudden changes in acceleration on a timeline."
      ],
      [
        "Portable Solar-Powered Emergency Communication Device",
        "Demonstrate a solar-assisted communication unit that exchanges short test messages. Display charge level and compare delivery times at different distances."
      ],
      [
        "Smart Tool Tracking and Inventory Management System",
        "Tag workshop tools and log checkouts and returns at a reader station. List the current holder and flag missing or overdue items."
      ]
    ],
    "cover": 2
  },
  {
    "id": "advanced-hardware",
    "title": "Advanced & Futuristic Projects",
    "type": "Hardware",
    "projects": [
      [
        "Li-Fi-Based Wireless Data Transmission",
        "Transmit a short message using a modulated light source and a receiver. Compare delivery as the distance, angle and ambient light change."
      ],
      [
        "Electronic Nose for Food Spoilage Detection",
        "Compare sensor patterns from labeled food samples in a controlled experiment. Visualize changes over time and evaluate how well the sample groups separate."
      ],
      [
        "Digital Twin-Based Industrial Monitoring System",
        "Build a digital representation of a small machine that mirrors its sensor readings. Replay a recorded cycle alongside the physical demonstration."
      ],
      [
        "Brainwave-Controlled LED Interface",
        "Use recorded brainwave samples or a compatible headset to control LED patterns. Compare how different input ranges change the displayed light sequence."
      ],
      [
        "Wireless Power Transmission System",
        "Demonstrate contactless energy transfer between two coils and a small load. Chart received power as the spacing and alignment change."
      ],
      [
        "TinyML-Based Predictive Maintenance Device",
        "Run a compact model directly on a microcontroller using sample vibration data. Compare its classifications with labeled machine states and measure response time."
      ],
      [
        "Indoor Positioning System Using UWB",
        "Locate a tagged object relative to fixed ultra-wideband anchors. Plot its estimated path on a floor plan and compare it with marked reference points."
      ],
      [
        "Touchless 3D Gesture-Controlled Interface",
        "Use hand position to rotate, scale and select objects in a 3D scene. Adjust sensitivity and measure how often intended gestures are recognized."
      ],
      [
        "Offline Mesh Communication Device Using LoRa",
        "Exchange short messages between prototype radio nodes without internet access. Display the delivery path and observe how the network reacts when a node goes offline."
      ],
      [
        "Modular Pocket-Sized Electronics Laboratory",
        "Combine interchangeable measurement and signal modules in a portable enclosure. Select an experiment and export the readings for a lab report."
      ]
    ],
    "cover": 2
  },
  {
    "id": "ai-ml",
    "title": "Artificial Intelligence & Machine Learning",
    "type": "Software",
    "projects": [
      [
        "AI-Powered Personal Desktop Assistant",
        "Create a desktop assistant that searches local notes, prepares reminders and opens selected applications. Review proposed actions before allowing the assistant to make changes."
      ],
      [
        "AI-Based Fake News Detection System",
        "Extract checkable claims from an article and compare them with a curated reference collection. Display supporting passages and mark claims that still need human verification."
      ],
      [
        "Intelligent Resume Analyzer and Job Matcher",
        "Compare a résumé with a selected job description. Highlight relevant experience, missing skills and the phrases that explain each match."
      ],
      [
        "AI-Powered Code Error Detection and Correction",
        "Review a small program for common mistakes and present suggested edits alongside the original code. Run sample tests and let the developer decide which changes to accept."
      ],
      [
        "Deepfake Image and Video Detection System",
        "Flag unusual patterns in sample images and video frames. Display the affected regions and compare results with a labeled evaluation set."
      ],
      [
        "AI-Based Automated Interview Platform",
        "Run a practice interview with role-specific questions and timed responses. Review the transcript and get suggestions for making answers clearer and more specific."
      ],
      [
        "Handwritten Notes to Digital Document Converter",
        "Turn photographed notebook pages into searchable text. A side-by-side editor helps users correct uncertain words before exporting a document."
      ],
      [
        "AI-Powered Personalized Learning Platform",
        "Use quiz results to recommend the next exercise and revisit missed topics. Show learners which skills they have practiced and where they need more work."
      ],
      [
        "Offline AI Chatbot for Personal Computers",
        "Run a local question-and-answer assistant over a selected document folder. Display matching excerpts and let users check answers without an internet connection."
      ],
      [
        "AI-Based Business Idea Validation System",
        "Organize a proposed product around its audience, assumptions and alternatives. Generate interview questions and map customer feedback to each assumption."
      ]
    ],
    "cover": 0
  },
  {
    "id": "cybersecurity",
    "title": "Cybersecurity",
    "type": "Software",
    "projects": [
      [
        "AI-Based Phishing Website Detection System",
        "Review sample website addresses and page descriptions for signs of impersonation. Explain why a sample was flagged and collect reviewer feedback on false alarms."
      ],
      [
        "Password Strength and Security Analyzer",
        "Give users feedback on the length and predictability of example passwords. Demonstrate safer choices with fictional inputs and keep the exercise local."
      ],
      [
        "Secure Encrypted File Storage Application",
        "Organize files in a protected vault using an established encryption library. Demonstrate file import, authorized access, automatic locking and recovery with sample documents."
      ],
      [
        "Real-Time Network Intrusion Detection System",
        "Display alerts from a stream of labeled network events. Group related observations into a timeline and let an analyst record the outcome of a review."
      ],
      [
        "Digital Evidence Management System",
        "Track digital evidence from intake to handover using case numbers, timestamps and access roles. Export a custody history for a mock investigation."
      ],
      [
        "AI-Based Malware Classification System",
        "Compare model predictions against a labeled dataset of precomputed file attributes. Review classification errors and plot results without handling executable samples."
      ],
      [
        "Suspicious Email and Spam Detection System",
        "Sort a sample inbox into ordinary, suspicious and unwanted messages. Explain each flag and let the reviewer correct mistaken labels."
      ],
      [
        "Secure Personal Password Manager",
        "Design a private credential vault around an established password storage library. Demonstrate account organization, generated credentials and a timed lock using sample records."
      ],
      [
        "Data Leakage Prevention Software",
        "Review sample documents against organization-defined sharing rules. Flag sensitive fields before a mock transfer and record permitted exceptions."
      ],
      [
        "File Integrity Monitoring System",
        "Keep an approved inventory of files and compare it with later snapshots. Show changed, added and missing items with a review history."
      ]
    ],
    "cover": 2
  },
  {
    "id": "web-apps",
    "title": "Web & App Development",
    "type": "Software",
    "projects": [
      [
        "All-in-One Digital Product Marketplace",
        "Let creators list downloadable products with previews and prices. Customers can browse categories, complete a test checkout and access their purchases in a library."
      ],
      [
        "Student Freelancing and Skill Exchange Platform",
        "Match students offering a skill with classmates who need it. Support project proposals, milestone updates and feedback after an exchange."
      ],
      [
        "Smart College Management System",
        "Bring timetables, attendance and course announcements into one portal. Give students, faculty and administrators separate views of the same academic records."
      ],
      [
        "Local Service Provider Booking Platform",
        "Find nearby service providers by specialty and available time. Request a booking, confirm the appointment and manage rescheduling from a shared calendar."
      ],
      [
        "Peer-to-Peer Book Exchange Application",
        "List books by title, subject and condition. Let readers request an exchange and agree on a pickup point through the app."
      ],
      [
        "Online Electronics Circuit Learning Platform",
        "Build sample circuits in a browser and predict the result before running a simulation. Compare virtual meter readings with step-by-step explanations."
      ],
      [
        "Multi-Vendor E-Commerce Website",
        "Give each seller a storefront and inventory dashboard. Split a test order between vendors and track fulfillment for each item."
      ],
      [
        "Smart Hostel Management System",
        "Manage room assignments, maintenance tickets and leave requests in one portal. Residents can follow ticket progress while staff review open tasks."
      ],
      [
        "Online Project Collaboration Platform",
        "Share project milestones, files and feedback across a team. Assign owners, see overdue work and keep a history of key decisions."
      ],
      [
        "Real-Time Public Transport Tracking Application",
        "Display moving vehicles on a route map using simulated or authorized location updates. Show the next stop, estimated arrival and age of the latest update."
      ]
    ],
    "cover": 9
  },
  {
    "id": "future-software",
    "title": "Innovative & Futuristic Software",
    "type": "Software",
    "projects": [
      [
        "Personal Digital Twin Assistant",
        "Model a personal schedule from tasks and calendar entries. Preview how adding a commitment changes available time before updating the calendar."
      ],
      [
        "AI-Powered Operating System Interface",
        "Prototype a desktop interface that turns natural-language requests into suggested actions. Preview the affected windows and files and require confirmation before changes."
      ],
      [
        "Internet-Free Local Communication Application",
        "Exchange messages and files between devices on the same local network. Display connected peers and queue messages when a device goes offline."
      ],
      [
        "Virtual Electronics Laboratory",
        "Connect virtual components on a workbench and capture simulated measurements. Save each circuit with its settings and export an experiment report."
      ],
      [
        "Gesture-Controlled Computer Interface",
        "Map camera-detected hand poses to actions such as moving a pointer or advancing slides. Calibrate gestures and provide a pause control to prevent unintended inputs."
      ],
      [
        "Real-Time Sign Language Translator",
        "Recognize a selected vocabulary of signs from a camera stream and display text captions. Let users correct uncertain matches and compare performance across signers."
      ],
      [
        "AI-Powered Automatic Video Editing Software",
        "Turn a set of clips into a suggested sequence using scene changes and pauses. Review cut points, adjust captions and export an edited draft."
      ],
      [
        "Intelligent Screen Activity and Productivity Analyzer",
        "Show how time is divided between applications during an opt-in work session. Keep summaries local and let users pause tracking or delete their records."
      ],
      [
        "Voice-Controlled Programming Environment",
        "Translate spoken commands into editable code snippets and navigation actions. Preview the transcription and confirm changes in the editor."
      ],
      [
        "Self-Organizing Intelligent File Manager",
        "Suggest folders and tags for a collection of documents. Preview proposed moves, resolve naming conflicts and undo a batch of changes."
      ]
    ],
    "cover": 0
  },
  {
    "id": "software-startups",
    "title": "Startup-Oriented Software Projects",
    "type": "Software",
    "projects": [
      [
        "AI-Powered SaaS Website Builder",
        "Turn a short product description into an editable website draft. Rearrange content sections, preview mobile layouts and publish a selected version."
      ],
      [
        "Automated Social Media Content Management Platform",
        "Plan posts in a shared calendar, adapt copy for each platform and route drafts for approval. Review scheduled content and publication status in one place."
      ],
      [
        "Small Business ERP and Billing Software",
        "Connect inventory, invoices and customer records in a small business dashboard. Record a sample sale and trace how it updates stock and outstanding balances."
      ],
      [
        "Digital Product Creation and Selling Platform",
        "Package templates, guides or other downloads into a product with a preview and price. Demonstrate a checkout and deliver access through a customer library."
      ],
      [
        "AI-Powered Customer Support Automation",
        "Answer common support questions from an approved knowledge base. Include the relevant source and transfer unresolved cases to a person with the conversation history."
      ],
      [
        "No-Code Mobile Application Builder",
        "Assemble screens from forms, lists and navigation components. Bind them to sample data and preview the resulting app on a phone-sized canvas."
      ],
      [
        "Subscription and Expense Management Application",
        "Track recurring charges, renewal dates and one-time purchases. Group spending by category and preview next month’s commitments."
      ],
      [
        "AI-Based Electronics Circuit Design Assistant",
        "Describe a low-voltage learning circuit and get a draft schematic with component suggestions. Compare simulated behavior with the design goal and review the assumptions."
      ],
      [
        "All-in-One Student Productivity Platform",
        "Combine class schedules, assignment deadlines, study sessions and notes. Turn a large assignment into smaller tasks and track the weekly workload."
      ],
      [
        "AI-Powered PCB Design Error Detection Software",
        "Review a sample PCB layout for likely design issues. Highlight flagged locations, explain the relevant rule and compare results after a revision."
      ]
    ],
    "cover": 9
  }
]
