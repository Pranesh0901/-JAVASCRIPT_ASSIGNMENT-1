const events = [
  { title: "Football Championship", date: "2026-02-02", category: "Sports", desc: "Inter-college football event" },
  { title: "AI Workshop", date: "2026-02-04", category: "Workshop", desc: "Hands-on AI training" },
  { title: "Guest Lecture by CEO", date: "2026-02-06", category: "Guest Lecture", desc: "Industry insights" },
  { title: "Cricket Match", date: "2026-02-08", category: "Sports", desc: "Friendly tournament" },
  { title: "Web Dev Workshop", date: "2026-02-09", category: "Workshop", desc: "Modern web tech" },
  { title: "Motivational Talk", date: "2026-02-10", category: "Guest Lecture", desc: "Career guidance" }
];

let currentPage = 1;
const eventsPerPage = 5;

const eventContainer = document.getElementById("events");
const search = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
const dateFilter = document.getElementById("dateFilter");

function filterEvents() {
  let filtered = events.filter(event => {
    let matchSearch = event.title.toLowerCase().includes(search.value.toLowerCase()) ||
                      event.date.includes(search.value);

    let matchCategory = categoryFilter.value === "All" || event.category === categoryFilter.value;

    let today = new Date().toISOString().split("T")[0];
    let matchDate = true;

    if (dateFilter.value === "today") {
      matchDate = event.date === today;
    }

    return matchSearch && matchCategory && matchDate;
  });

  displayEvents(filtered);
}

function displayEvents(filtered) {
  eventContainer.innerHTML = "";

  let start = (currentPage - 1) * eventsPerPage;
  let paginated = filtered.slice(start, start + eventsPerPage);

  paginated.forEach(event => {
    eventContainer.innerHTML += `
      <div class="event-card">
        <h3>${event.title}</h3>
        <p><b>Date:</b> ${event.date}</p>
        <p>${event.desc}</p>
        <button>View Details</button>
      </div>
    `;
  });

  document.getElementById("pageNumber").innerText = `Page ${currentPage}`;
}

search.addEventListener("input", filterEvents);
categoryFilter.addEventListener("change", filterEvents);
dateFilter.addEventListener("change", filterEvents);

document.getElementById("next").onclick = () => {
  currentPage++;
  filterEvents();
};

document.getElementById("prev").onclick = () => {
  if (currentPage > 1) currentPage--;
  filterEvents();
};

filterEvents();
