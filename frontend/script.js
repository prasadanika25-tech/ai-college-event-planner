document.getElementById("eventForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = "Generating AI Plan... ⏳";

    const eventData = {
        name: document.getElementById("name").value,
        date: document.getElementById("date").value,
        budget: parseInt(document.getElementById("budget").value),
        venue: document.getElementById("venue").value
    };

    try {
        const response = await fetch("http://127.0.0.1:8000/create-event", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(eventData)
        });

        const data = await response.json();

        resultDiv.innerHTML = `
            <div class="result-card">
                <h2>${data["Event Name"]}</h2>
                <p><strong>Date:</strong> ${data["Date"]}</p>
                <p><strong>Venue:</strong> ${data["Venue"]}</p>

                <h3>Budget Allocation</h3>
                <ul>
                    <li>Decorations: ₹${data["Budget Allocation"]["Decorations"]}</li>
                    <li>Food & Snacks: ₹${data["Budget Allocation"]["Food & Snacks"]}</li>
                    <li>Marketing: ₹${data["Budget Allocation"]["Marketing"]}</li>
                    <li>Miscellaneous: ₹${data["Budget Allocation"]["Miscellaneous"]}</li>
                </ul>

                <h3>Schedule</h3>
                <ul>
                    ${data["Schedule"].map(item => `<li>${item}</li>`).join("")}
                </ul>

                <h3>Task Checklist</h3>
                <ul>
                    ${data["Task Checklist"].map(task => `<li>${task}</li>`).join("")}
                </ul>

                <p class="status">${data["Status"]}</p>
            </div>
        `;

    } catch (error) {
        resultDiv.innerHTML = "❌ Error connecting to backend.";
    }
});
