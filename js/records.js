import { formatTime } from "./timer.js";

const storageKey = "examQuizRecords";
let records = loadRecords();
let canSaveRecords = true;

function loadRecords(fallback = []) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return fallback;
  }
}

export function saveRecord(record) {
  if (canSaveRecords) records = loadRecords(records);
  records.push(record);
  records.sort((a, b) => {
    if (a.score === b.score) return a.seconds - b.seconds;
    return b.score - a.score;
  });
  records = records.slice(0, 5);
  if (!canSaveRecords) return;
  try {
    localStorage.setItem(storageKey, JSON.stringify(records));
  } catch {
    canSaveRecords = false;
    document.querySelector("#storage-message").hidden = false;
  }
}

export function showRecords() {
  const body = document.querySelector("#records-body");
  body.textContent = "";
  document.querySelector("#empty-records").hidden = records.length > 0;
  document.querySelector("#records-table").hidden = records.length === 0;

  for (let i = 0; i < records.length; i++) {
    const record = records[i];
    const row = body.insertRow();
    row.insertCell().textContent = i + 1;
    row.insertCell().textContent = record.topic;
    row.insertCell().textContent = record.score;
    row.insertCell().textContent = formatTime(record.seconds);
  }
}
