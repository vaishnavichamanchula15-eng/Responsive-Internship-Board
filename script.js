const internships = [
  {
    title: "AI Intern",
    company: "Tech Solutions",
    domain: "AI",
    location: "Chennai",
    duration: "3 Months",
  },
  {
    title: "Frontend Developer Intern",
    company: "Web Creators",
    domain: "Web Development",
    location: "Bangalore",
    duration: "2 Months",
  },
  {
    title: "Data Analyst Intern",
    company: "Data World",
    domain: "Data Science",
    location: "Hyderabad",
    duration: "3 Months",
  },
  {
    title: "Security Analyst Intern",
    company: "Cyber Tech",
    domain: "Cybersecurity",
    location: "Remote",
    duration: "2 Months",
  },
  {
    title: "Machine Learning Intern",
    company: "Future AI",
    domain: "AI",
    location: "Remote",
    duration: "4 Months",
  },
];

const internshipList = document.getElementById("internshipList");
const searchInput = document.getElementById("searchInput");
const domainFilter = document.getElementById("domainFilter");

function displayInternships(data) {
  internshipList.innerHTML = "";
  if (!Array.isArray(data)) {
    internshipList.innerHTML = `
        <p class="error-message">
            Something went wrong. Please try again.
        </p>
    `;
    return;
  }

  if (data.length === 0) {
    internshipList.innerHTML = `
            <p class="empty-message">
                No internships found. Try another search.
            </p>
        `;
    return;
  }

  data.forEach((internship) => {
    const card = document.createElement("article");
    card.className = "internship-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("tabindex", "0");
    card.innerHTML = `
            <h3>${internship.title}</h3>
            <p><strong>Company:</strong> ${internship.company}</p>
            <p><strong>Domain:</strong> ${internship.domain}</p>
            <p><strong>Location:</strong> ${internship.location}</p>
            <p><strong>Duration:</strong> ${internship.duration}</p>
        `;

    internshipList.appendChild(card);
  });
}

function filterInternships() {
  const searchText = searchInput.value.toLowerCase();
  const selectedDomain = domainFilter.value;

  const filtered = internships.filter((internship) => {
    const searchableText = `
            ${internship.title}
            ${internship.company}
            ${internship.domain}
            ${internship.location}
        `.toLowerCase();

    const matchesSearch = searchableText.includes(searchText);

    const matchesDomain =
      selectedDomain === "all" || internship.domain === selectedDomain;

    return matchesSearch && matchesDomain;
  });

  displayInternships(filtered);
}

searchInput.addEventListener("input", filterInternships);
domainFilter.addEventListener("change", filterInternships);

displayInternships(internships);
