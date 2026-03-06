function generatePlan() {

const eventName = document.getElementById("eventName").value;
const eventDate = document.getElementById("eventDate").value;
const budget = document.getElementById("budget").value;
const venue = document.getElementById("venue").value;

const data = {
name: eventName,
date: eventDate,
budget: parseInt(budget),
venue: venue
};

fetch("http://127.0.0.1:8000/generate-plan", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify(data)
})
.then(response => response.json())
.then(result => {

let output = `

<h2>${result["Event Name"]}</h2>

<h3>📅 Date</h3>
<p>${result["Date"]}</p>

<h3>📍 Venue</h3>
<p>${result["Venue"]}</p>

<h3>💰 Budget Allocation</h3>
<ul>
<li>Decorations: ₹${result["Budget Allocation"]["Decorations"]}</li>
<li>Food & Snacks: ₹${result["Budget Allocation"]["Food & Snacks"]}</li>
<li>Marketing: ₹${result["Budget Allocation"]["Marketing"]}</li>
<li>Miscellaneous: ₹${result["Budget Allocation"]["Miscellaneous"]}</li>
</ul>

<h3>🕒 Schedule</h3>
<ul>
${result["Schedule"].map(item => `<li>${item}</li>`).join("")}
</ul>

<h3>✅ Task Checklist</h3>
<ul>
${result["Task Checklist"].map(item => `<li>${item}</li>`).join("")}
</ul>

<p style="color:green;font-weight:bold;margin-top:20px;">
${result["Status"]}
</p>

`;

document.getElementById("result").innerHTML = output;

})
.catch(error => {

document.getElementById("result").innerHTML =
"<p style='color:red;'>Error connecting to backend</p>";

console.error(error);

});

}