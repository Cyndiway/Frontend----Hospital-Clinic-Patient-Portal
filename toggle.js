// JavaScript for the accordion functionality
function toggleHistory(id) {
  const item = document.getElementById(`history${id}`);
  const isOpen = item.classList.contains("open");

  // Close all items first
  document.querySelectorAll(".history-item").forEach((el) => {
    el.classList.remove("open");
  });

  // If the clicked item was closed, open it.
  if (!isOpen) {
    item.classList.add("open");
  }
}
