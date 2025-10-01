// Example dataset (replace with API data or JSON file)
const artworks = [
  {
    id: 1,
    title: "Bloom Overpass",
    artist: "Maya Ruiz",
    year: 2023,
    description: "Floral mural on the east overpass, created as a community project.",
    img: "https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb",
    location: { lat: 28.6139, lng: 77.2090 },
    tags: ["floral", "community"]
  },
  {
    id: 2,
    title: "Neon Traditions",
    artist: "K. Patel",
    year: 2021,
    description: "Neon tribute to local textile motifs.",
    img: "https://images.unsplash.com/photo-1558981283-7a0c6b13f6f5",
    location: { lat: 28.6200, lng: 77.2000 },
    tags: ["neon", "tradition"]
  }
];

// Utility to safely escape HTML
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Render gallery inside target container
function renderGallery(containerId, data = artworks) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = ""; // clear previous content

  data.forEach(item => {
    const card = document.createElement("div");
    card.className = "art-card";

    card.innerHTML = `
      <img class="art-img" src="${escapeHtml(item.img)}" alt="${escapeHtml(item.title)}" />
      <div class="art-info">
        <h3>${escapeHtml(item.title)}</h3>
        <p class="artist">By ${escapeHtml(item.artist)} (${item.year})</p>
        <p class="desc">${escapeHtml(item.description)}</p>
        <button class="view-btn" data-id="${item.id}">View Details</button>
      </div>
    `;

    container.appendChild(card);
  });

  // Add click listeners to "View Details"
  container.querySelectorAll(".view-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      const id = parseInt(e.target.dataset.id);
      const artwork = artworks.find(a => a.id === id);
      if (artwork) {
        showArtworkModal(artwork);
      }
    });
  });
}

// Simple modal popup
function showArtworkModal(artwork) {
  const modal = document.getElementById("artModal");
  const modalContent = document.getElementById("modalContent");

  modalContent.innerHTML = `
    <h2>${escapeHtml(artwork.title)}</h2>
    <p><strong>Artist:</strong> ${escapeHtml(artwork.artist)}</p>
    <p><strong>Year:</strong> ${artwork.year}</p>
    <p><strong>Description:</strong> ${escapeHtml(artwork.description)}</p>
    <p><strong>Location:</strong> ${artwork.location.lat}, ${artwork.location.lng}</p>
    <img src="${escapeHtml(artwork.img)}" style="width:100%;border-radius:8px;margin-top:10px" />
  `;

  modal.style.display = "flex";
}

// Close modal handler
function closeModal() {
  document.getElementById("artModal").style.display = "none";
}

// Example filter function (by artist or tag)
function filterGallery(query) {
  const filtered = artworks.filter(a =>
    a.artist.toLowerCase().includes(query.toLowerCase()) ||
    a.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
  );
  renderGallery("galleryGrid", filtered);
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  renderGallery("galleryGrid");

  // Search input demo
  document.getElementById("searchInput").addEventListener("input", e => {
    filterGallery(e.target.value);
  });

  // Close modal button
  document.getElementById("modalClose").addEventListener("click", closeModal);
});
