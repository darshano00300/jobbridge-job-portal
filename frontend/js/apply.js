const API_URL = "http://localhost:8080/api";

const params = new URLSearchParams(window.location.search);
const jobId = params.get("id");

const jobTitleInput = document.getElementById("jobTitle");
const applicationForm = document.getElementById("applicationForm");
const formMessage = document.getElementById("formMessage");

async function loadJob() {
    try {
        const response = await fetch(`${API_URL}/jobs/${jobId}`);

        if (!response.ok) {
            throw new Error("Job not found");
        }

        const job = await response.json();
        jobTitleInput.value = job.title;

    } catch (error) {
        jobTitleInput.value = "Job not found";
        formMessage.textContent = error.message;
    }
}

applicationForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const application = {
        fullName: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        qualification: document.getElementById("qualification").value.trim(),
        coverLetter: document.getElementById("coverLetter").value.trim(),
        jobId: Number(jobId)
    };

    try {
        const response = await fetch(`${API_URL}/applications`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(application)
        });

        if (!response.ok) {
            throw new Error("Application submission failed");
        }

        formMessage.textContent = "Application submitted successfully!";
        formMessage.style.color = "green";

        applicationForm.reset();
        jobTitleInput.value = "Application submitted";

    } catch (error) {
        formMessage.textContent = error.message;
        formMessage.style.color = "red";
    }
});

if (jobId) {
    loadJob();
} else {
    jobTitleInput.value = "Invalid job selection";
    applicationForm.querySelector('button[type="submit"]').disabled = true;
}