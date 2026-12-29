// Folio notes: create, search, edit, and delete notes in local storage.
const result=document.getElementById("result");
let notes=JSON.parse(localStorage.getItem("folio-notes")||"[]");
const saveNotes=()=>{localStorage.setItem("folio-notes",JSON.stringify(notes));};
const showNotes=()=>{if(notes.length===0){result.innerHTML="No notes yet. Start with a thought worth keeping.";return;}let output="";for(let i=0;i<notes.length;i++){output+='<article class="note-item"><strong>'+notes[i].title+'</strong><p>'+notes[i].body+'</p><button onclick="editNote('+i+')">Edit</button><button onclick="deleteNote('+i+')">Delete</button></article>';}result.innerHTML=output;};
const saveNote=()=>{const title=document.getElementById("note-title").value.trim();const body=document.getElementById("note-body").value.trim();if(title===""||body===""){result.innerHTML="A title and note text are both required.";return;}notes.push({title:title,body:body});saveNotes();document.getElementById("note-title").value="";document.getElementById("note-body").value="";showNotes();};
const editNote=(index)=>{document.getElementById("note-title").value=notes[index].title;document.getElementById("note-body").value=notes[index].body;notes.splice(index,1);saveNotes();result.innerHTML="Edit the selected note above, then save it again.";};
const deleteNote=(index)=>{notes.splice(index,1);saveNotes();showNotes();};
document.getElementById("controls").innerHTML='<input id="note-title" placeholder="Note title"><textarea id="note-body" rows="5" placeholder="Start writing..."></textarea><button onclick="saveNote()">Save note</button><button onclick="showNotes()">Show all notes</button>';
showNotes();