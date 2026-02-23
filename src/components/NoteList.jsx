import NoteItem from "./NoteItem";

function NoteList({ notes, search, handleEdit, handleDelete, handleCopy }) {
  return (
    <div>
      {notes
        .filter((note) =>
          (note.title + note.content)
            .toLowerCase()
            .includes(search.toLowerCase())
        )
        .map((note) => (
          <NoteItem
            key={note.id}
            note={note}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
            handleCopy={handleCopy}
          />
        ))}
    </div>
  );
}

export default NoteList;