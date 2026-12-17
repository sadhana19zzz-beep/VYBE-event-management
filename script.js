
/* ==========================================
   VYBE — EVENT DISCOVERY & PLANNING
   ========================================== */

/* ---------- STORAGE ---------- */

const STORAGE_KEYS = {
  bookings: "vybe_bookings",
  createdEvents: "vybe_created_events"
};

function loadData(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

let bookings = loadData(STORAGE_KEYS.bookings);
let createdEvents = loadData(STORAGE_KEYS.createdEvents);


/* ---------- SAMPLE EVENTS ---------- */

const sampleEvents = [
  {
    id: "event-1",
    name: "Neon Nights Music Festival",
    category: "Concert",
    date: "2026-12-22",
    location: "Chennai",
    price: "₹499",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=900",
    description: "An unforgettable night of music, lights and energy."
  },
  {
    id: "event-2",
    name: "The Grand Birthday Bash",
    category: "Birthday",
    date: "2026-12-24",
    location: "Chennai",
    price: "₹299",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900",
    description: "A colourful birthday celebration with music and fun."
  },
  {
    id: "event-3",
    name: "Forever Begins Wedding Expo",
    category: "Wedding",
    date: "2026-12-27",
    location: "Chennai",
    price: "Free",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900",
    description: "Explore beautiful wedding inspiration and ideas."
  },
  {
    id: "event-4",
    name: "Campus Carnival 2027",
    category: "College",
    date: "2027-01-03",
    location: "Chennai",
    price: "₹199",
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=900",
    description: "A celebration of campus culture, creativity and talent."
  },
  {
    id: "event-5",
    name: "Future Leaders Conference",
    category: "Corporate",
    date: "2027-01-08",
    location: "Chennai",
    price: "₹799",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=900",
    description: "Connect with inspiring people and fresh ideas."
  },
  {
    id: "event-6",
    name: "Little Wonders Baby Shower",
    category: "Baby Shower",
    date: "2027-01-12",
    location: "Chennai",
    price: "Free",
    image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=900",
    description: "A beautiful gathering celebrating a new beginning."
  },
  {
    id: "event-7",
    name: "The Engagement Evening",
    category: "Engagement",
    date: "2027-01-17",
    location: "Chennai",
    price: "₹399",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=900",
    description: "Celebrate a special promise and a new chapter."
  },
  {
    id: "event-8",
    name: "Together, Always",
    category: "Anniversary",
    date: "2027-01-22",
    location: "Chennai",
    price: "₹249",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",
    description: "An evening celebrating love and lasting memories."
  }
];

let activeCategory = "All";


/* ---------- HELPER FUNCTIONS ---------- */

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function formatDate(dateString) {
  if (!dateString) return "Date not selected";

  const date = new Date(dateString + "T00:00:00");

  if (Number.isNaN(date.getTime())) return dateString;

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function showToast(message) {
  const toast = document.getElementById("vybeToast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}


/* ---------- GET ALL EVENTS ---------- */

function getAllEvents() {
  const customEvents = createdEvents.map(event => ({
    ...event,
    id: event.id,
    image: event.image || "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900"
  }));

  return [...sampleEvents, ...customEvents];
}


/* ---------- EVENT DISCOVERY ---------- */

function renderEvents(category = "All") {
  const grid = document.getElementById("eventsGrid");

  if (!grid) return;

  activeCategory = category;

  const allEvents = getAllEvents();

  const filteredEvents = category === "All"
    ? allEvents
    : allEvents.filter(event =>
        event.category.toLowerCase() === category.toLowerCase()
      );

  grid.innerHTML = "";

  if (filteredEvents.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>No events found yet.</h3>
        <p>Try another category or create your own event in Event Studio.</p>
      </div>
    `;
    return;
  }

  filteredEvents.forEach(event => {
    const card = document.createElement("article");

    card.className = "event-card";

    card.innerHTML = `
      <img
        src="${escapeHTML(event.image)}"
        alt="${escapeHTML(event.name)}"
        loading="lazy"
      >

      <div class="event-card-content">
        <span>${escapeHTML(event.category)}</span>

        <h3>${escapeHTML(event.name)}</h3>

        <p>📅 ${escapeHTML(formatDate(event.date))}</p>
        <p>📍 ${escapeHTML(event.location || "Location to be announced")}</p>

        <p>${escapeHTML(event.description || "Discover this experience with VYBE.")}</p>

        <div class="event-card-bottom">
          <strong>${escapeHTML(event.price || "Free")}</strong>

          <button
            type="button"
            onclick="bookEvent('${escapeHTML(event.id)}')"
          >
            Reserve ↗
          </button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}

function filterEvents(category) {
  renderEvents(category);

  document.querySelectorAll(".filter-btn").forEach(button => {
    button.classList.toggle(
      "active",
      button.textContent.trim().toLowerCase() === category.toLowerCase() ||
      (category === "All" && button.textContent.trim() === "All Events")
    );
  });

  const exploreSection = document.getElementById("explore");

  if (exploreSection) {
    exploreSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}


/* ---------- EVENT BOOKINGS ---------- */

function bookEvent(eventId) {
  const event = getAllEvents().find(item => item.id === eventId);

  if (!event) {
    showToast("Sorry! This event could not be found.");
    return;
  }

  const alreadyBooked = bookings.some(
    booking => booking.eventId === eventId
  );

  if (alreadyBooked) {
    showToast("You've already reserved this event!");
    return;
  }

  bookings.push({
    eventId: event.id,
    name: event.name,
    category: event.category,
    date: event.date,
    location: event.location,
    price: event.price
  });

  saveData(STORAGE_KEYS.bookings, bookings);

  renderBookings();
  renderCalendar();

  showToast("Your event has been reserved! 🎉");
}

function cancelBooking(eventId) {
  bookings = bookings.filter(
    booking => booking.eventId !== eventId
  );

  saveData(STORAGE_KEYS.bookings, bookings);

  renderBookings();
  renderCalendar();

  showToast("Booking cancelled.");
}

function renderBookings() {
  const container = document.getElementById("bookingsList");

  if (!container) return;

  if (bookings.length === 0) {
    container.innerHTML = `
      <p class="empty-message">
        You haven't reserved any events yet. Explore and find your next experience!
      </p>
    `;
    return;
  }

  container.innerHTML = bookings.map(booking => `
    <div class="booking-item">
      <strong>${escapeHTML(booking.name)}</strong>
      <p>Category: ${escapeHTML(booking.category)}</p>
      <p>📅 ${escapeHTML(formatDate(booking.date))}</p>
      <p>📍 ${escapeHTML(booking.location)}</p>
      <p>Price: ${escapeHTML(booking.price)}</p>

      <button
        type="button"
        class="filter-btn"
        onclick="cancelBooking('${escapeHTML(booking.eventId)}')"
      >
        Cancel reservation
      </button>
    </div>
  `).join("");
}


/* ---------- EVENT CALENDAR ---------- */

function renderCalendar() {
  const calendar = document.getElementById("calendarGrid");

  if (!calendar) return;

  const today = new Date();

  const year = today.getFullYear();
  const month = today.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const eventDates = new Set(
    [...bookings, ...createdEvents]
      .map(event => event.date)
      .filter(Boolean)
  );

  let html = `
    ${days.map(day => `
      <div class="calendar-day-name">${day}</div>
    `).join("")}
  `;

  for (let i = 0; i < firstDay; i++) {
    html += `<div class="calendar-empty"></div>`;
  }

  for (let day = 1; day <= totalDays; day++) {
    const dateString =
      `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    const hasEvent = eventDates.has(dateString);

    html += `
      <div class="calendar-date ${hasEvent ? "has-event" : ""}">
        <span>${day}</span>
        ${hasEvent ? '<span class="calendar-dot"></span>' : ""}
      </div>
    `;
  }

  calendar.innerHTML = html;

  const heading = document.querySelector(".calendar-top h3");

  if (heading) {
    heading.textContent = today.toLocaleDateString("en-IN", {
      month: "long",
      year: "numeric"
    });
  }
}


/* ---------- CREATE YOUR OWN EVENT ---------- */

function renderCreatedEvents() {
  const container = document.getElementById("createdEventsList");

  if (!container) return;

  if (createdEvents.length === 0) {
    container.innerHTML = `
      <p class="empty-message">
        Your celebrations will appear here after you create one.
      </p>
    `;
    return;
  }

  container.innerHTML = createdEvents.map(event => `
    <article class="event-card">
      <div class="event-card-content">
        <span>${escapeHTML(event.category)}</span>
        <h3>${escapeHTML(event.name)}</h3>

        <p>📅 ${escapeHTML(formatDate(event.date))}</p>
        <p>📍 ${escapeHTML(event.location)}</p>
        <p>👥 Guests: ${escapeHTML(event.guests || "Not specified")}</p>
        <p>💰 Budget: ${event.budget ? "₹" + Number(event.budget).toLocaleString("en-IN") : "Not specified"}</p>
        <p>🎨 Theme: ${escapeHTML(event.theme || "Not selected")}</p>

        <p>${escapeHTML(event.description || "No description added.")}</p>

        <div class="event-card-bottom">
          <strong>${escapeHTML(event.price || "Private event")}</strong>

          <button
            type="button"
            onclick="deleteCreatedEvent('${escapeHTML(event.id)}')"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function createEvent(eventData) {
  const newEvent = {
    id: "custom-" + Date.now(),
    name: eventData.name,
    category: eventData.category,
    date: eventData.date,
    location: eventData.location,
    guests: eventData.guests,
    budget: eventData.budget,
    theme: eventData.theme,
    price: eventData.price || "Private event",
    description: eventData.description,
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900"
  };

  createdEvents.unshift(newEvent);

  saveData(STORAGE_KEYS.createdEvents, createdEvents);

  renderCreatedEvents();
  renderCalendar();
  renderEvents(activeCategory);

  return newEvent;
}

function deleteCreatedEvent(eventId) {
  createdEvents = createdEvents.filter(
    event => event.id !== eventId
  );

  saveData(STORAGE_KEYS.createdEvents, createdEvents);

  bookings = bookings.filter(
    booking => booking.eventId !== eventId
  );

  saveData(STORAGE_KEYS.bookings, bookings);

  renderCreatedEvents();
  renderBookings();
  renderCalendar();
  renderEvents(activeCategory);

  showToast("Your planned event was deleted.");
}


/* ---------- FORM SUBMISSION ---------- */

function setupEventForm() {
  const form = document.getElementById("eventForm");

  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = new FormData(form);

    const eventDetails = {
      name: formData.get("name")?.trim() || "",
      category: formData.get("category") || "",
      date: formData.get("date") || "",
      location: formData.get("location")?.trim() || "",
      guests: formData.get("guests") || "",
      budget: formData.get("budget") || "",
      theme: formData.get("theme") || "",
      price: formData.get("price")?.trim() || "",
      description: formData.get("description")?.trim() || ""
    };

    if (
      !eventDetails.name ||
      !eventDetails.category ||
      !eventDetails.date ||
      !eventDetails.location
    ) {
      showToast("Please complete all required fields.");
      return;
    }

    const selectedDate = new Date(eventDetails.date + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      showToast("Please select a future event date.");
      return;
    }

    if (
      eventDetails.guests &&
      Number(eventDetails.guests) < 1
    ) {
      showToast("Please enter a valid guest count.");
      return;
    }

    if (
      eventDetails.budget &&
      Number(eventDetails.budget) < 0
    ) {
      showToast("Please enter a valid budget.");
      return;
    }

    createEvent(eventDetails);

    form.reset();

    showToast("Your event has been created! ✨");

    document.getElementById("myCreatedEvents")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
  });
}


/* ---------- INITIALIZE VYBE ---------- */

document.addEventListener("DOMContentLoaded", function () {
  renderEvents("All");
  renderBookings();
  renderCalendar();
  renderCreatedEvents();
  setupEventForm();

  const dateInput = document.getElementById("eventDate");

  if (dateInput) {
    const today = new Date();
    const localToday =
      `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

    dateInput.min = localToday;
  }

  console.log("VYBE is ready! Discover. Plan. Experience.");
});
