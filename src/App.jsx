import { useState, useEffect } from "react";
import NoteInput from "./components/NoteInput";
import NoteList from "./components/NoteList";

function App() {
  const [text, setText] = useState("");
  const [title, setTitle] = useState("");
const [content, setContent] = useState("");
  const [notes, setNotes] = useState(() => {
  const saved = JSON.parse(localStorage.getItem("notes"));
  if (!saved) return [];
  return saved.map(note => ({
    id: note.id,
    title: note.title || note.text || "",
    content: note.content || note.text || ""
  }));
});
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

 const handleAdd = () => {
  if (title.trim() === "" || content.trim() === "") return;

  if (editId) {
    setNotes(
      notes.map((note) =>
        note.id === editId ? { ...note, title, content } : note
      )
    );
    setEditId(null);
  } else {
    setNotes([
      ...notes,
      { id: Date.now(), title, content },
    ]);
  }

  setTitle("");
  setContent("");
};

  const handleDelete = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

const handleEdit = (note) => {
  setTitle(note.title);
  setContent(note.content);
  setEditId(note.id);
};
  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex justify-center items-start pt-20">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-2xl p-8">

        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-6">
          📝 PASTE - Notes Saver
        </h1>

        <NoteInput
  title={title}
  setTitle={setTitle}
  content={content}
  setContent={setContent}
  handleAdd={handleAdd}
  editId={editId}
/>
        <input
          type="text"
          placeholder="Search note..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-lg px-4 py-2 mb-6"
        />

        <NoteList
          notes={notes}
          search={search}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
          handleCopy={handleCopy}
        />

      </div>
    </div>
  );
}

export default App;