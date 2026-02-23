function NoteInput({ title, setTitle, content, setContent, handleAdd, editId }) {
  return (
    <div className="mb-6">

      {/* TITLE INPUT */}
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter note title..."
        className="w-full border rounded-lg px-4 py-2 mb-3"
      />

      {/* CONTENT TEXTAREA */}
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write your note here..."
        className="w-full border rounded-lg px-4 py-2 mb-3"
        rows="4"
      />

      <button
        onClick={handleAdd}
        className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
      >
        {editId ? "Update" : "Add"}
      </button>
    </div>
  );
}

export default NoteInput;