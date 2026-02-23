export const getLocalData = () => {
  const data = localStorage.getItem("notes");
  if (!data) return [];
  return JSON.parse(data);
};

export const setLocalData = (notes) => {
  localStorage.setItem("notes", JSON.stringify(notes));
};