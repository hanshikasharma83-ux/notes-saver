import { useState } from "react";

function NoteItem({ note, handleEdit, handleDelete, handleCopy }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-gray-100 p-4 rounded-lg mb-4 shadow">

      {/* HEADER */}
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <h3 className="font-semibold text-lg">
          {note.title}
        </h3>

        <span>{open ? "▲" : "▼"}</span>
      </div>

      {/* CONTENT (only if open) */}
      {open && (
        <div className="mt-3 text-gray-700">
          <p className="mb-3 whitespace-pre-line">
            {note.content}
          </p>

          <div className="flex gap-2">
            <button
              onClick={() => handleEdit(note)}
              className="bg-yellow-400 px-3 py-1 rounded"
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(note.id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>

            <button
              onClick={() => handleCopy(note.content)}
              className="bg-green-500 text-white px-3 py-1 rounded"
            >
              Copy
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default NoteItem;