/*
  Purpose: Front-end logic for NoteNest.
  Handles sample note data, homepage rendering/search, and note detail page population by query parameter.
*/

const NOTES = [
  {
    id: 1,
    title: "Weekly Project Summary",
    description: "A short recap of this week's milestones and pending tasks.",
    content:
      "This week we completed the wireframes and finalized API endpoints for notes retrieval.\n\nPending:\n- Add user authentication\n- Optimize search indexing\n- Deploy staging build",
    attachment: {
      name: "weekly-summary.pdf",
      url: "https://example.com/files/weekly-summary.pdf"
    }
  },
  {
    id: 2,
    title: "JavaScript Study Notes",
    description: "Quick notes on closures, promises, and async/await.",
    content:
      "Closures keep access to the lexical scope where a function was created.\n\nPromises represent eventual completion of async operations.\nUse async/await for cleaner syntax over chained .then() calls.",
    attachment: null
  },
  {
    id: 3,
    title: "Meeting Minutes – UI Review",
    description: "Key decisions and action items from the UI review meeting.",
    content:
      "Decisions:\n1. Keep a minimalist color palette\n2. Use responsive cards for note listing\n3. Prioritize mobile readability\n\nAction items:\n- Add keyboard-friendly navigation\n- Validate contrast ratios",
    attachment: {
      name: "ui-review-notes.txt",
      url: "https://example.com/files/ui-review-notes.txt"
    }
  },
  {
    id: 4,
    title: "Book Highlights",
    description: "Interesting ideas and takeaways from recent reading.",
    content:
      "- Build systems, not just goals.\n- Consistency is more important than intensity.\n- Reduce friction for habits you want to keep.",
    attachment: null
  }
];

function renderNoteCards(notes) {
  const notesGrid = document.getElementById("notesGrid");
  const emptyState = document.getElementById("emptyState");

  if (!notesGrid || !emptyState) return;

  notesGrid.innerHTML = "";

  if (!notes.length) {
    emptyState.classList.remove("d-none");
    return;
  }

  emptyState.classList.add("d-none");

  notes.forEach((note, index) => {
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-4";

    col.innerHTML = `
      <a class="note-link" href="note.html?id=${note.id}" aria-label="Open note: ${note.title}">
        <article class="card note-card shadow-sm" style="animation-delay: ${Math.min(index * 70, 280)}ms">
          <div class="card-body p-4">
            <h2 class="h5 card-title">${note.title}</h2>
            <p class="card-text mb-0">${note.description}</p>
          </div>
        </article>
      </a>
    `;

    notesGrid.appendChild(col);
  });
}

function setupSearch() {
  const searchInput = document.getElementById("searchInput");
  if (!searchInput) return;

  renderNoteCards(NOTES);

  searchInput.addEventListener("input", (event) => {
    const query = event.target.value.trim().toLowerCase();

    const filtered = NOTES.filter((note) => note.title.toLowerCase().includes(query));
    renderNoteCards(filtered);
  });
}

function loadNoteDetails() {
  const detailWrapper = document.getElementById("noteDetail");
  const noteNotFound = document.getElementById("noteNotFound");
  if (!detailWrapper || !noteNotFound) return;

  const params = new URLSearchParams(window.location.search);
  const noteId = Number(params.get("id"));
  const selected = NOTES.find((note) => note.id === noteId);

  if (!selected) {
    noteNotFound.classList.remove("d-none");
    return;
  }

  document.getElementById("noteTitle").textContent = selected.title;
  document.getElementById("noteContent").textContent = selected.content;

  const attachmentWrapper = document.getElementById("attachmentWrapper");
  const attachmentLink = document.getElementById("attachmentLink");

  if (selected.attachment && attachmentWrapper && attachmentLink) {
    attachmentLink.href = selected.attachment.url;
    attachmentLink.textContent = `Open ${selected.attachment.name}`;
    attachmentWrapper.classList.remove("d-none");
  }

  detailWrapper.classList.remove("d-none");
}

setupSearch();
loadNoteDetails();
