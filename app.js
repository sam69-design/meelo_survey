
/* ==========================================
   MEELO FIELD SURVEY
   FINAL JAVASCRIPT
   THREE SEPARATE SUPABASE TABLES
========================================== */

// 1. CONFIGURATION

const LOCATIONS = ["Guwahati", "Shillong"];
const CATEGORIES = ["Customer", "Driver", "Surveyor"];

const KEY = "meeloSurveyResponsesV2";
const LOC_KEY = "meeloCurrentLocation";

const SUPABASE_URL = "https://oafhgvcprznqazvbnmkp.supabase.co";

// Use the original anon key from your original app.js.
// Do not replace it with a service_role or secret key.
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9hZmhndmNwcnpucWF6dmJubWtwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgwMTQ5MjgsImV4cCI6MjExMzU5MDkyOH0.1qLcJbeInYDRVjvOl_yJ8dHg9EOUXSoTTKa9mQaUnkU";

const SHEET_URL = "https://script.google.com/macros/s/AKfycbydC4pl-8gXmg5D1hscv7ic-6lmAI6lomID3pGC-5V4NgyTR_9_z2v8M4op6KmucBJLbA/exec";


// 2. SURVEY QUESTIONS

const DATA = {

  Customer: [
    ["What are the customers' favourable locations for hiring cabs?", "text"],

    ["What is your favourite tourist spot to visit?", "text"],

    ["According to you, what are the most underserved areas for cab and other transport services?", "text"],

    ["What is the availability of transport services in the morning, afternoon, evening and late night in this area?", "text", "Record availability separately for each time period."],

    ["According to you, which day of the week do you get the most transport services?", "radio", ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]],

    ["During the holiday season, is your demand for transport services favourable or unfavourable?", "radio", ["Favourable", "Unfavourable"]],

    ["In which season do you mostly prefer to travel?", "radio", ["Summer", "Winter", "Spring", "Autumn"]],

    ["Which type of vehicle do you mostly prefer for travelling?", "radio", ["Bus", "Sumo", "Alto", "Swift/Desire", "Van", "7 seater"]],

    ["According to you, are taxi or cab fares consistent or inconsistent?", "radio", ["Consistent", "Inconsistent"],
      { q: "Do you face any problem with vehicle availability or taxi fares?", o: ["Yes", "No"] }],

    ["Generally, how much does a vehicle fare cost on the Guwahati to Shillong route?", "text", "Record the approximate fare and vehicle type, if known."],

    ["Generally, how much does a vehicle fare cost on the Shillong to Guwahati route?", "text", "Record the approximate fare and vehicle type, if known."]
  ],

  Driver: [
    ["According to you, what is the most favourable zone for picking up passengers?", "text"],

    ["What are the customers' most favourable tourist spots to visit?", "text"],

    ["According to you, what is the peak hour of transport demand?", "radio", ["Morning", "Afternoon", "Evening", "Late night"]],

    ["In a week, which day has the highest customer demand?", "radio", ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      { q: "How many trips do you usually get on that day?", o: ["Trip 1", "Trip 2", "Trip 3", "Trip more than 3"] }],

    ["During holiday seasons, what is the demand for transport services compared with normal days?", "radio", ["Low", "Medium", "High"]],

    ["Which season has the peak tourist demand?", "radio", ["Summer", "Winter", "Spring", "Autumn"]],

    ["Approximately how many vehicles run in this location, along with their models? What type of vehicle do you personally drive?", "text"],

    ["How many passengers do you carry in a day?", "radio", ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "More than 10"],
      { q: "What is the passenger capacity of your vehicle?", o: ["4", "7", "8", "9"] }],

    ["How many customers do you get while returning from your last location?", "text"],

    ["What is the availability of customers in the market?", "text"],

    ["Are all vehicle seats booked by customers?", "radio", ["Yes", "No"]],

    ["At which period is demand for transport very low?", "text"],

    ["What is your vehicle fare for the Guwahati to Shillong route?", "text", "Record the approximate fare and vehicle type, if available."],

    ["What is your vehicle fare for the Shillong to Guwahati route?", "text", "Record the approximate fare and vehicle type, if available."]
  ],

  Surveyor: [
    ["Identify the main taxi pickup locations in Guwahati.", "text"],

    ["Identify the pickup and drop-off zones at Guwahati Airport.", "text"],

    ["Identify the major tourist hotspots in the survey area.", "text"],

    ["Identify the major residential areas in the survey area.", "text"],

    ["Identify the transport hubs in Guwahati, Kamakhya, Shillong and other relevant locations.", "text"],

    ["Identify the areas that are underserved by cab and other transport services.", "text"],

    ["Research hourly taxi/cab demand by comparing customer and driver responses.", "text"],

    ["Compare weekend and weekday demand, along with the availability of services.", "text"],

    ["Research demand during holiday periods.", "text"],

    ["Research demand during tourist seasons.", "text"],

    ["Analyse train and flight arrival and departure schedules.", "text"],

    ["Analyse the available vehicles and vehicle types by location.", "text"],

    ["Count the total number of seats and how passengers travel across those seats.", "text"],

    ["Analyse vehicle waiting times and departure times by location.", "text"],

    ["Analyse return trip availability.", "text"],

    ["Compare passenger demand against vehicle supply.", "text"],

    ["Identify periods of shortage.", "text"],

    ["Research private taxi fares.", "text"]
  ]

};


// 3. SUPABASE COLUMN MAPPING

const COLS = {

  Customer: [
    ["customer_cab_hiring_location"],
    ["customer_favourite_tourist_spot"],
    ["customer_underserved_areas"],
    ["customer_availability_by_time"],
    ["customer_busiest_day"],
    ["customer_holiday_demand"],
    ["customer_preferred_travel_season"],
    ["customer_preferred_vehicle"],
    ["customer_fare_consistency", "customer_fare_vehicle_problem"],
    ["customer_fare_guwahati_to_shillong"],
    ["customer_fare_shillong_to_guwahati"]
  ],

  Driver: [
    ["driver_pickup_zone"],
    ["driver_favourite_tourist_spots"],
    ["driver_peak_hour"],
    ["driver_busiest_day", "driver_trips_on_busiest_day"],
    ["driver_holiday_demand_vs_normal"],
    ["driver_peak_tourist_season"],
    ["driver_vehicle_count_and_type"],
    ["driver_passengers_per_day", "driver_vehicle_capacity"],
    ["driver_customers_on_return_trip"],
    ["driver_market_customer_availability"],
    ["driver_seats_all_booked"],
    ["driver_low_demand_period"],
    ["driver_fare_guwahati_to_shillong"],
    ["driver_fare_shillong_to_guwahati"]
  ],

  Surveyor: [
    ["surveyor_taxi_pickup_locations"],
    ["surveyor_airport_pickup_zones"],
    ["surveyor_tourist_hotspots"],
    ["surveyor_residential_areas"],
    ["surveyor_transport_hubs"],
    ["surveyor_underserved_areas"],
    ["surveyor_hourly_demand"],
    ["surveyor_weekend_vs_weekday"],
    ["surveyor_holiday_demand"],
    ["surveyor_tourist_season_demand"],
    ["surveyor_train_flight_schedules"],
    ["surveyor_vehicles_by_location"],
    ["surveyor_seat_occupancy"],
    ["surveyor_waiting_departure_times"],
    ["surveyor_return_trip_availability"],
    ["surveyor_demand_vs_supply"],
    ["surveyor_shortage_periods"],
    ["surveyor_private_taxi_fares"]
  ]

};


// 4. TABLE MAPPING

const TABLES = {
  Customer: "customer_responses",
  Driver: "driver_responses",
  Surveyor: "surveyor_responses"
};


// 5. GLOBAL VARIABLES

let currentLocation = "";
let currentRole = "";
let serverCounts = null;
let isSubmitting = false;

const $ = id => document.getElementById(id);


// 6. SUPABASE HEADERS

function sbHeaders(extra = {}) {

  return Object.assign({
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${SUPABASE_KEY}`
  }, extra);

}


// 7. SCREEN MANAGEMENT

function showScreen(id) {

  [
    "locationScreen",
    "home",
    "questionScreen",
    "success"
  ].forEach(screen => {

    $(screen).classList.toggle(
      "hidden",
      screen !== id
    );

  });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


// 8. SURVEY COUNTS

function countFor(loc, cat) {

  return (
    serverCounts &&
    serverCounts[loc] &&
    serverCounts[loc][cat]
  ) || 0;

}


function totalFor(loc) {

  return CATEGORIES.reduce(
    (sum, cat) => sum + countFor(loc, cat),
    0
  );

}


async function fetchCounts() {

  try {

    const res = await fetch(
      SUPABASE_URL +
      "/rest/v1/survey_counts?select=location,category,total",
      {
        method: "GET",
        headers: sbHeaders()
      }
    );

    if (!res.ok) {
      throw new Error(await res.text());
    }

    const rows = await res.json();

    const counts = {};

    LOCATIONS.forEach(loc => {
      counts[loc] = {
        Customer: 0,
        Driver: 0,
        Surveyor: 0
      };
    });

    rows.forEach(row => {

      if (!counts[row.location]) {
        counts[row.location] = {
          Customer: 0,
          Driver: 0,
          Surveyor: 0
        };
      }

      counts[row.location][row.category] =
        Number(row.total);

    });

    return counts;

  } catch (err) {

    console.error("Count connection error:", err);
    return null;

  }

}


function updateCountDisplays() {

  LOCATIONS.forEach((loc, i) => {

    const el = $("locCount" + i);

    if (el) {

      el.textContent = serverCounts
        ? totalFor(loc) + " surveys submitted"
        : "Count unavailable";

    }

  });

  if (currentLocation) {

    CATEGORIES.forEach(cat => {

      const el = $("catCount-" + cat);

      if (el) {

        el.textContent = serverCounts
          ? countFor(currentLocation, cat) + " submitted"
          : "Count unavailable";

      }

    });

  }

}


async function refreshCounts() {

  $("countStatus").textContent =
    "Loading survey counts…";

  serverCounts = await fetchCounts();

  $("countStatus").textContent = serverCounts
    ? ""
    : "Could not load counts. Check your internet connection and reopen the page.";

  updateCountDisplays();

}


// 9. LOCATION SELECTION

function renderLocations() {

  const grid = $("locationGrid");

  grid.innerHTML = "";

  LOCATIONS.forEach((loc, i) => {

    const btn = document.createElement("button");

    btn.type = "button";
    btn.className = "role loc";

    btn.innerHTML =
      '<span class="part">LOCATION</span>' +
      "<strong></strong>" +
      '<em class="count" id="locCount' + i + '"></em>' +
      "<span>Start a survey for this location.</span>";

    btn.querySelector("strong").textContent = loc;

    btn.onclick = () => chooseLocation(loc);

    grid.appendChild(btn);

  });

}


function chooseLocation(loc) {

  currentLocation = loc;

  sessionStorage.setItem(LOC_KEY, loc);

  $("locHeading").textContent =
    loc + ": select survey category";

  updateCountDisplays();

  showScreen("home");

}


// 10. RADIO BUTTON CREATION

function makeChoice(name, value) {

  const label = document.createElement("label");

  label.className = "choice";

  const input = document.createElement("input");

  input.type = "radio";
  input.name = name;
  input.value = value;
  input.required = true;

  label.append(
    input,
    document.createTextNode(value)
  );

  return label;

}


// 11. RENDER SURVEY QUESTIONS

function render(role) {

  if (!DATA[role]) return;

  currentRole = role;

  $("heading").textContent =
    role + " Survey · " + currentLocation;

  $("countPill").textContent =
    DATA[role].length + " questions";

  $("intro").textContent = role === "Surveyor"
    ? "Complete these field research tasks and record findings or observations for each item."
    : "Ask the respondent each question and record their answer.";

  $("questions").innerHTML = "";

  DATA[role].forEach((item, i) => {

    const [q, type, options, followUp] = item;

    const wrap = document.createElement("div");

    wrap.className = "question";

    const title = document.createElement("p");

    title.className = "question-title";
    title.textContent = (i + 1) + ". " + q + " *";

    wrap.appendChild(title);

    if (type === "radio") {

      const row = document.createElement("div");

      row.className = "choice-row";

      options.forEach(opt => {
        row.appendChild(makeChoice("q" + i, opt));
      });

      wrap.appendChild(row);

      if (followUp) {

        const sub = document.createElement("p");

        sub.className = "question-title";
        sub.style.marginTop = "14px";
        sub.textContent = followUp.q + " *";

        wrap.appendChild(sub);

        const subRow = document.createElement("div");

        subRow.className = "choice-row";

        followUp.o.forEach(opt => {
          subRow.appendChild(
            makeChoice("q" + i + "_follow", opt)
          );
        });

        wrap.appendChild(subRow);

      }

    } else {

      const area = document.createElement("textarea");

      area.name = "q" + i;
      area.required = true;
      area.rows = 2;

      area.placeholder = role === "Surveyor"
        ? "Enter findings or observations..."
        : "Enter the respondent's answer...";

      wrap.appendChild(area);

    }

    if (type === "text" && options) {

      const hint = document.createElement("div");

      hint.className = "hint";
      hint.textContent = options;

      wrap.appendChild(hint);

    }

    $("questions").appendChild(wrap);

  });

  showScreen("questionScreen");

}


// 12. SAVE TO THE CORRECT SUPABASE TABLE

async function saveToSupabase(role, payload) {

  const table = TABLES[role];

  if (!table) {
    throw new Error("Invalid survey category.");
  }

  const res = await fetch(
    SUPABASE_URL + "/rest/v1/" + table,
    {
      method: "POST",
      headers: sbHeaders({
        "Content-Type": "application/json",
        "Prefer": "return=minimal"
      }),
      body: JSON.stringify(payload)
    }
  );

  if (!res.ok) {

    const errorText = await res.text();

    throw new Error(
      "Supabase HTTP " +
      res.status +
      ": " +
      errorText
    );

  }

  return true;

}


// 13. GOOGLE SHEETS SAVE FUNCTION

function saveToGoogleSheets(record) {

  return fetch(
    SHEET_URL,
    {
      method: "POST",
      mode: "no-cors",
      body: JSON.stringify(record)
    }
  );

}


// 14. COLLECT ANSWERS

function collectAnswers(role) {

  const answers = {};
  const payload = {
    location: currentLocation,
    answers: answers
  };

  DATA[role].forEach((item, i) => {

    const question = item[0];
    const type = item[1];

    let answer = "";

    if (type === "radio") {

      answer =
        document.querySelector(
          `input[name="q${i}"]:checked`
        )?.value || "";

    } else {

      answer =
        $("questions")
          .querySelector(`[name="q${i}"]`)
          ?.value.trim() || "";

    }

    // Save using the full question heading.
    answers[question] = answer;

    // Save the answer in its separate Supabase column.
    const mainColumn = COLS[role][i][0];

    payload[mainColumn] = answer;

    // Follow-up questions
    if (item[3]) {

      const followUp = item[3];

      const followUpAnswer =
        document.querySelector(
          `input[name="q${i}_follow"]:checked`
        )?.value || "";

      answers[followUp.q] = followUpAnswer;

      const followUpColumn = COLS[role][i][1];

      if (followUpColumn) {
        payload[followUpColumn] = followUpAnswer;
      }

    }

  });

  return {
    payload,
    answers
  };

}


// 15. SURVEY SUBMISSION

$("surveyForm").onsubmit = async e => {

  e.preventDefault();

  if (isSubmitting) return;

  if (!currentLocation || !DATA[currentRole]) {

    alert("Please select a location and survey category.");
    return;

  }

  const form = $("surveyForm");

  if (!form.reportValidity()) return;

  isSubmitting = true;

  const submitBtn =
    form.querySelector('button[type="submit"]');

  submitBtn.disabled = true;
  submitBtn.textContent = "Saving responses…";

  try {

    const { payload, answers } =
      collectAnswers(currentRole);

    const savedAt = new Date().toISOString();

    // FIRST: Save to the correct Supabase table.
    console.log("Saving to:", TABLES[currentRole]);

    await saveToSupabase(currentRole, payload);

    console.log("Supabase save successful.");

    // SECOND: Save local backup.
    const records = JSON.parse(
      localStorage.getItem(KEY) || "[]"
    );

    const record = {
      savedAt,
      location: currentLocation,
      category: currentRole,
      answers
    };

    records.push(record);

    localStorage.setItem(
      KEY,
      JSON.stringify(records)
    );

    $("status").textContent =
      records.length +
      " saved survey response(s) on this device.";

    // THIRD: Send to Google Sheets.
    saveToGoogleSheets(record).catch(err => {
      console.error("Google Sheets request error:", err);
    });

    // SUCCESS
    showScreen("success");

    refreshCounts();

  } catch (err) {

    console.error("Survey submission failed:", err);

    alert(
      "Survey could not be saved.\n\n" +
      err.message +
      "\n\nPlease check your Supabase configuration and try again."
    );

  } finally {

    isSubmitting = false;

    submitBtn.disabled = false;
    submitBtn.textContent = "Save responses ↗";

  }

};


// 16. NAVIGATION BUTTONS

document.querySelectorAll("#home .role").forEach(btn => {

  btn.addEventListener("click", () => {

    render(btn.dataset.role);

  });

});


$("changeLocBtn").onclick = () => {

  sessionStorage.removeItem(LOC_KEY);

  currentLocation = "";

  showScreen("locationScreen");

  refreshCounts();

};


$("backBtn").onclick = () => {

  showScreen("home");

};


$("another").onclick = () => {

  $("surveyForm").reset();

  showScreen("home");

};


// 17. CSV EXPORT

function csv(value) {

  return '"' +
    String(value ?? "").replace(/"/g, '""') +
    '"';

}


$("export").onclick = () => {

  const records = JSON.parse(
    localStorage.getItem(KEY) || "[]"
  );

  if (!records.length) {

    alert("No saved responses to export yet.");
    return;

  }

  const keys = [
    ...new Set(
      records.flatMap(r =>
        Object.keys(r.answers || {})
      )
    )
  ];

  const rows = [

    [
      "Saved At",
      "Location",
      "Survey Category",
      ...keys
    ],

    ...records.map(r => [

      r.savedAt,
      r.location || "",
      r.category,

      ...keys.map(k => r.answers?.[k] || "")

    ])

  ];

  const blob = new Blob(
    [
      "\uFEFF" +
      rows.map(r =>
        r.map(csv).join(",")
      ).join("\r\n")
    ],
    {
      type: "text/csv;charset=utf-8"
    }
  );

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");

  a.href = url;
  a.download = "meelo_survey_responses.csv";

  a.click();

  URL.revokeObjectURL(url);

};


// 18. CLEAR LOCAL RESPONSES

$("clear").onclick = () => {

  if (
    confirm(
      "Permanently clear all saved survey responses from this browser?"
    )
  ) {

    localStorage.removeItem(KEY);

    $("status").textContent =
      "Saved responses cleared.";

  }

};


// 19. START WEBSITE

renderLocations();

$("status").textContent =
  JSON.parse(
    localStorage.getItem(KEY) || "[]"
  ).length +
  " saved survey response(s) on this device.";

const savedLoc = sessionStorage.getItem(LOC_KEY);

if (
  savedLoc &&
  LOCATIONS.includes(savedLoc)
) {

  currentLocation = savedLoc;

  $("locHeading").textContent =
    savedLoc + ": select survey category";

  showScreen("home");

} else {

  showScreen("locationScreen");

}

// Load Supabase counts
refreshCounts();
