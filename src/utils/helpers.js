// Optional helpers if needed

export function formatDate(dateString) {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString();
}

export function sortByDueDate(list) {
  return [...list].sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
}
