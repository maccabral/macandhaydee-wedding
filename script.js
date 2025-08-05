// Countdown Timer
const weddingDate = new Date("Dec 30, 2028 14:00:00").getTime();
const countdownElement = document.getElementById("countdown");

setInterval(() => {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  if (distance < 0) {
    countdownElement.innerHTML = "It's Wedding Day!";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  countdownElement.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}, 1000);

// RSVP Logic
const form = document.getElementById("rsvpForm");
const responseMsg = document.getElementById("responseMsg");
const rsvpSection = document.getElementById("rsvpSection");
const weddingContent = document.getElementById("weddingContent");
const downloadBtn = document.getElementById("downloadBtn");

// Get RSVP data from localStorage
let rsvpList = JSON.parse(localStorage.getItem("rsvpList")) || [];
const hasRSVPed = localStorage.getItem("hasRSVPed");

// ✅ If user already RSVP'd, skip RSVP section on load
if (hasRSVPed === "true") {
  rsvpSection.classList.add("d-none");
  weddingContent.classList.remove("d-none");
}

// Handle form submit
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();

  if (!firstName || !lastName) return;

  const fullName = `${firstName} ${lastName}`;
  rsvpList.push({ firstName, lastName });

  localStorage.setItem("rsvpList", JSON.stringify(rsvpList));
  localStorage.setItem("hasRSVPed", "true"); // ✅ Save flag that user has RSVP'd

  responseMsg.innerText = `Thank you ${fullName}! Your RSVP has been received.`;
  form.reset();

  // Show website content
  setTimeout(() => {
    rsvpSection.classList.add("d-none");
    weddingContent.classList.remove("d-none");
  }, 1000);
});

// Download RSVP CSV
downloadBtn?.addEventListener("click", () => {
  if (!rsvpList.length) return;

  let csv = "First Name,Last Name\n";
  rsvpList.forEach(entry => {
    csv += `${entry.firstName},${entry.lastName}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "RSVP_List.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
});
