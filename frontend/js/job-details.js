
const API_URL = "http://localhost:8080/api/jobs";

const params = new URLSearchParams(window.location.search);
const jobId = params.get("id");

async function loadJobDetails() {

    try {
        const response = await fetch(`${API_URL}/${jobId}`);

        if (!response.ok) {
            throw new Error("Job not found");
        }

        const job = await response.json();

        document.getElementById("companyIcon").textContent =
            job.company ? job.company.charAt(0).toUpperCase() : "?";

        document.getElementById("jobTitle").textContent = job.title;
        document.getElementById("companyName").textContent = job.company;
        document.getElementById("jobLocation").textContent = "📍 " + job.location;
        document.getElementById("jobSalary").textContent = "💰 " + job.salary;
        document.getElementById("jobType").textContent = "💼 " + job.jobType;
        document.getElementById("jobDescription").textContent = job.description;

        document.getElementById("jobExperience").textContent =
            "Not specified";

        const skillsList = document.getElementById("jobSkills");
        skillsList.innerHTML = "";

        const li = document.createElement("li");
        li.textContent = "Skills not specified by recruiter";
        skillsList.appendChild(li);

        document.querySelector(".apply-btn").addEventListener("click", function () {
            window.location.href = `apply.html?id=${jobId}`;
        });

    } catch (error) {

        console.error("Error loading job:", error);

        document.querySelector(".details-card").innerHTML = `
            <h2>Job not found</h2>
            <a href="index.html">Back to Jobs</a>
        `;
    }
}

if (jobId) {
    loadJobDetails();
}

