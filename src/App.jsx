import { useState } from 'react';
import "./App.css";

function App() {

  let [text, updateText] = useState("");
  let [listItem, updateListItem] = useState([
    {name: "Tarea1"},
    {name: "Tarea2"},
    {name: "Tarea3"}
  ]);

  function change(event){
    let value = event.target.value;
    updateText(value);
  }

  function click(){
    if(text === ""){
      return;
    }
    let item = {
      name: text
    }
    let clone = [...listItem];
    clone.push(item);
    updateListItem(clone);
    updateText("");
  }

  function deleteItem(itemToDelete){
    for (let index = 0; index < listItem.length; index++) {
       if(listItem[index].name === itemToDelete){
          let clone = [...listItem];
          clone.splice(index, 1);
          updateListItem(clone);
        }
    }
  }

  return (
  <>
  
    <h1>Todo List</h1>
    <input type="text" value={text} onChange={change}/>
    <button onClick={click}>Agregar</button>
    <ul> 
      {
        listItem.map((item)=> {
          return (
          <div>
             <li>{item.name} <button onClick={() => deleteItem(item.name)}>Borrar</button></li>
          </div>
          )
         
        })
      }
    </ul>
    
    </>
  )
}

export default App