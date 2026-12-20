
const API_URL = "http://localhost:8080/api/jobs";

const searchInputs = document.querySelectorAll(".search-box input");
const searchButton = document.querySelector(".search-box button");
const jobContainer = document.querySelector(".job-container");

// Fetch jobs from Spring Boot backend
async function loadJobs() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch jobs");
        }

        const jobs = await response.json();

        displayJobs(jobs);

    } catch (error) {
        console.error("Error:", error);

        jobContainer.textContent =
            "Unable to load jobs. Make sure the backend is running.";
    }
}

// Display jobs dynamically
function displayJobs(jobs) {

    jobContainer.innerHTML = "";

    if (jobs.length === 0) {
        jobContainer.textContent = "No matching jobs found!";
        return;
    }

    jobs.forEach(job => {

        const card = document.createElement("article");
        card.className = "job-card";

        const companyIcon = document.createElement("div");
        companyIcon.className = "company-icon";
        companyIcon.textContent = job.company
            ? job.company.charAt(0).toUpperCase()
            : "?";

        const title = document.createElement("h3");
        title.textContent = job.title;

        const company = document.createElement("p");
        company.className = "company";
        company.textContent = job.company;

        const details = document.createElement("div");
        details.className = "job-details";

        const location = document.createElement("span");
        location.textContent = job.location;

        const salary = document.createElement("span");
        salary.textContent = job.salary;

        details.append(location, salary);

        const jobType = document.createElement("span");
        jobType.className = "job-type";
        jobType.textContent = job.jobType;

        const button = document.createElement("button");
        button.textContent = "View Details";
        button.addEventListener("click", () => openJob(job.id));

        card.append(
            companyIcon,
            title,
            company,
            details,
            jobType,
            button
        );

        jobContainer.appendChild(card);
    });
}

// Search jobs
async function searchJobs() {

    const keyword = searchInputs[0].value.trim();
    const location = searchInputs[1].value.trim().toLowerCase();

    try {
        let response;

        if (keyword) {
            response = await fetch(
                `${API_URL}/search?keyword=${encodeURIComponent(keyword)}`
            );
        } else {
            response = await fetch(API_URL);
        }

        if (!response.ok) {
            throw new Error("Search failed");
        }

        let jobs = await response.json();

        // Filter by location
        if (location) {
            jobs = jobs.filter(job =>
                (job.location || "").toLowerCase().includes(location)
            );
        }

        displayJobs(jobs);

    } catch (error) {
        console.error("Search error:", error);
        jobContainer.textContent = "Unable to search jobs.";
    }
}

// Open job details page
function openJob(jobId) {
    window.location.href = `job-details.html?id=${jobId}`;
}

// Event listeners
searchButton.addEventListener("click", searchJobs);

searchInputs.forEach(input => {
    input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            searchJobs();
        }
    });
});

// Load jobs when homepage opens
loadJobs();

