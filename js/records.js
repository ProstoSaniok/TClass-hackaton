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

function saveRecord(record) {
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

function showRecords() {
  const list = document.querySelector("#records-list");
  const template = document.querySelector("#record-template");
  list.replaceChildren();
  list.hidden = records.length === 0;
  document.querySelector("#empty-records").hidden = !list.hidden;

  for (const [index, record] of records.entries()) {
    const card = template.content.cloneNode(true);
    const total = record.total ?? questions[record.topic]?.length;
    card.querySelector(".record-topic").textContent = record.topic;
    card.querySelector(".record-rank").textContent = (index + 1) + "-е место";
    card.querySelector(".record-correct").textContent = record.score;
    if (total) card.querySelector(".record-total").textContent = " из " + total;
    card.querySelector(".record-time").textContent = formatTime(record.seconds);
    list.append(card);
  }
}
