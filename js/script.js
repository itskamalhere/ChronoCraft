
/* =========================================
   CHRONOCRAFT - DAY 2
   JAVASCRIPT FUNCTIONALITY
========================================= */


/* =========================================
   1. SELECT HTML ELEMENTS
========================================= */

const hoursElement = document.getElementById("hours");

const minutesElement = document.getElementById("minutes");

const secondsElement = document.getElementById("seconds");

const secondsSeparator = document.getElementById("seconds-separator");

const periodElement = document.getElementById("period");

const dateElement = document.getElementById("current-date");

const formatLabel = document.getElementById("format-label");

const timezoneLabel = document.getElementById("timezone");

const secondsStatus = document.getElementById("seconds-status");


/* =========================================
   2. SELECT CONTROL BUTTONS
========================================= */

const formatToggle = document.getElementById("format-toggle");

const secondsToggle = document.getElementById("seconds-toggle");

const themeToggle = document.getElementById("theme-toggle");

const timezoneControl = document.getElementById("timezone-control");

const timezoneSelect = document.getElementById("timezone-select");


/* =========================================
   3. CLOCK SETTINGS
========================================= */

let is24Hour = false;

let showSeconds = true;

let selectedTimezone = "local";


/* =========================================
   4. GET TIME PARTS
========================================= */

function getTimeParts(date, timezone) {

    const formatter = new Intl.DateTimeFormat("en-GB", {

        timeZone: timezone,

        hour: "2-digit",

        minute: "2-digit",

        second: "2-digit",

        hourCycle: "h23"

    });

    const parts = formatter.formatToParts(date);

    const time = {};

    parts.forEach(part => {

        if (part.type !== "literal") {

            time[part.type] = part.value;

        }

    });

    return time;

}


/* =========================================
   5. UPDATE DIGITAL CLOCK
========================================= */

function updateClock() {

    // Get current date and time

    const now = new Date();


    // Select timezone

    const timezone = selectedTimezone === "local"

        ? Intl.DateTimeFormat().resolvedOptions().timeZone

        : selectedTimezone;


    // Get time parts

    const time = getTimeParts(now, timezone);


    // Extract hours, minutes and seconds

    let hours = Number(time.hour);

    const minutes = time.minute;

    const seconds = time.second;


    // AM / PM

    const period = hours >= 12 ? "PM" : "AM";


    // Convert to 12-hour format

    if (!is24Hour) {

        hours = hours % 12 || 12;

    }


    // Add leading zero

    const formattedHours = String(hours).padStart(2, "0");


    // Display time

    hoursElement.textContent = formattedHours;

    minutesElement.textContent = minutes;

    secondsElement.textContent = seconds;


    // Display AM / PM

    periodElement.textContent = period;

    periodElement.style.display = is24Hour ? "none" : "block";


    // Display current date

    dateElement.textContent = new Intl.DateTimeFormat("en-US", {

        timeZone: timezone,

        weekday: "long",

        month: "long",

        day: "2-digit",

        year: "numeric"

    }).format(now).toUpperCase();


    // Update time format label

    formatLabel.textContent = is24Hour ? "24-HOUR" : "12-HOUR";


    // Show or hide seconds

    secondsElement.style.display = showSeconds ? "inline" : "none";

    secondsSeparator.style.display = showSeconds ? "inline" : "none";

    secondsStatus.textContent = showSeconds ? "ENABLED" : "DISABLED";


    // Update timezone label

    const timezoneParts = new Intl.DateTimeFormat("en-US", {

        timeZone: timezone,

        timeZoneName: "short"

    }).formatToParts(now);


    const timezoneName = timezoneParts.find(

        part => part.type === "timeZoneName"

    );


    timezoneLabel.textContent = timezoneName

        ? timezoneName.value

        : timezone;

}


/* =========================================
   6. 12H / 24H FORMAT TOGGLE
========================================= */

formatToggle.addEventListener("click", function () {

    is24Hour = !is24Hour;

    updateClock();

});


/* =========================================
   7. SHOW / HIDE SECONDS
========================================= */

secondsToggle.addEventListener("click", function () {

    showSeconds = !showSeconds;

    updateClock();

});


/* =========================================
   8. DARK / LIGHT THEME
========================================= */

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-theme");

});


/* =========================================
   9. TIMEZONE SELECTION
========================================= */

timezoneSelect.addEventListener("change", function () {

    selectedTimezone = timezoneSelect.value;

    updateClock();

});


/* =========================================
   10. TIMEZONE BUTTON
========================================= */

timezoneControl.addEventListener("click", function () {

    timezoneSelect.focus();

});


/* =========================================
   11. START DIGITAL CLOCK
========================================= */

// Display time immediately

updateClock();


// Update clock every second

setInterval(updateClock, 1000);
