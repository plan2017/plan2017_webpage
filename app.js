// Replace with your deployed Google Apps Script Web App URL (/exec)
const API_URL = "https://script.google.com/macros/s/AKfycbx9Jh1y4Z6aWwwi-p6JBdMdm4R4BLcdzO1d1odOBR1geLhi9uVJFDigosPipwD6yUizRg/exec";

const meetingDateEl = document.getElementById("meeting-date");
const participantsBody = document.getElementById("participants-body");
const listStatusEl = document.getElementById("list-status");
const form = document.getElementById("registration-form");
const submitBtn = document.getElementById("submit-btn");
const formMessageEl = document.getElementById("form-message");
const refreshBtn = document.getElementById("refresh-btn");

function setMessage(el, text, type = "") {
  el.textContent = text;
  el.className = type ? `status-message ${type}` : "status-message";
}

function renderParticipants(participants) {
  participantsBody.innerHTML = "";

  if (!Array.isArray(participants) || participants.length === 0) {
    setMessage(listStatusEl, "Noch keine Anmeldungen vorhanden.");
    return;
  }

  setMessage(listStatusEl, "");

  for (const entry of participants) {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = entry.name || "";

    const statusCell = document.createElement("td");
    statusCell.textContent = entry.status || "";

    const commentCell = document.createElement("td");
    commentCell.textContent = entry.comment || "";

    row.append(nameCell, statusCell, commentCell);
    participantsBody.appendChild(row);
  }
}

async function loadData() {
  refreshBtn.disabled = true;
  setMessage(listStatusEl, "Lade aktuelle Daten…");

  try {
    const response = await fetch(API_URL, { method: "GET" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    meetingDateEl.textContent = data.date || "Unbekannt";
    renderParticipants(data.participants);
  } catch (err) {
    console.error("Failed to fetch data:", err);
    meetingDateEl.textContent = "Nicht verfügbar";
    setMessage(listStatusEl, "Daten konnten nicht geladen werden.", "error");
  } finally {
    refreshBtn.disabled = false;
  }
}

async function handleSubmit(event) {
  event.preventDefault();

  const payload = {
    name: form.name.value.trim(),
    status: form.status.value,
    comment: form.comment.value.trim(),
  };

  if (!payload.name) {
    setMessage(formMessageEl, "Bitte einen Namen eingeben.", "error");
    return;
  }

  submitBtn.disabled = true;
  setMessage(formMessageEl, "Wird gesendet…");

  try {
    // text/plain avoids CORS preflight (OPTIONS) requests with Google Apps Script
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const result = await response.json();
    if (!result.ok) {
      throw new Error(result.error || "Speichern fehlgeschlagen");
    }

    form.reset();
    setMessage(formMessageEl, "Anmeldung gespeichert.", "success");
    await loadData();
  } catch (err) {
    console.error("Failed to submit registration:", err);
    setMessage(formMessageEl, "Fehler beim Speichern. Bitte erneut versuchen.", "error");
  } finally {
    submitBtn.disabled = false;
  }
}

document.addEventListener("DOMContentLoaded", loadData);
refreshBtn.addEventListener("click", loadData);
form.addEventListener("submit", handleSubmit);