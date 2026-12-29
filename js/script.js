// note-taking-app: direct, beginner-readable browser logic.
const result=document.getElementById("result");
const runApp=()=>{const value=document.getElementById("entry").value.trim();if(value===""){result.innerHTML="Enter a value first.";return;}result.innerHTML=value;};
const saveItem=()=>{const value=document.getElementById("entry").value.trim();if(value===""){result.innerHTML="Enter a value first.";return;}let items=JSON.parse(localStorage.getItem("note-taking-app-items")||"[]");items.push(value);localStorage.setItem("note-taking-app-items",JSON.stringify(items));result.innerHTML="Saved: "+value;};
const showItems=()=>{let items=JSON.parse(localStorage.getItem("note-taking-app-items")||"[]");if(items.length>0){result.innerHTML=items.map((item,index)=>(index+1)+". "+item).join("<br>");}else{result.innerHTML="Nothing saved yet."; }};
document.getElementById("controls").innerHTML="<textarea id=\"entry\" rows=\"4\" placeholder=\"Write a note\"></textarea><button onclick=\"saveItem()\">Save note</button><button onclick=\"showItems()\">View notes</button>";
