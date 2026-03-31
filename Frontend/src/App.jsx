import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [notes, setNotes] = useState([]);

  function fetchNotes() {
    axios.get("https://notes-w16l.onrender.com/api/notes").then((res) => {
      setNotes(res.data.note);
    });
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  /* --------create note-------------- */

  function handleSubmit(e) {
    e.preventDefault();

    const { title, description } = e.target.elements;
    console.log(title.value, description.value);
    axios
      .post("https://notes-w16l.onrender.com/api/notes", {
        title: title.value,
        description: description.value,
      })
      .then((res) => {
        console.log(res.data);
        fetchNotes();
        title.value = "";
        description.value = "";
      });
  }

  /*------------delete note ---------------- */
  function handleDelteNote(noteId){
    axios.delete("https://notes-w16l.onrender.com/api/notes/"+noteId)
    .then(res=>{
      console.log(res.data)
      fetchNotes()
    })
  }


  function updateNote(noteId){
    let newDs = prompt("enter new description : ")
    if(!newDs) return;
    axios.patch('https://notes-w16l.onrender.com/api/notes/'+noteId,{
      description : newDs
    })
    .then(res=>{
      console.log(res.data)
      fetchNotes()
    })
  }
 


  return (
    <>
      <form className="note-created-form" onSubmit={handleSubmit}>
        <input name="title" type="text" placeholder="Enter title" />
        <input name="description" type="text" placeholder="Enter description" />
        <button>Create Note</button>
      </form>

      <div className="notes-container">
        {notes.map((note, id) => {
          return (
            <div key={note._id} className="notes">
              <h2>{note.title}</h2>
              <p>{note.description}</p>
              <button
                onClick={() => {
                  handleDelteNote(note._id);
                }}
              >
                delete
              </button>
              <button onClick={()=>{
                updateNote(note._id)
              }}>update description</button>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default App;
