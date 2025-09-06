import { useState, useEffect } from 'react';
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = "samer"; 

  
  const getTodos = async () => {
    try {
      setLoading(true);
      const resp = await fetch(`https://playground.4geeks.com/todo/users/${user}`);
      const data = await resp.json();
      setItems(data.todos || []); 
    } catch (error) {
      console.error("Hubo un error al obtener las tareas:", error);
      setItems([]); 
    } finally {
      setLoading(false);
    }
  };

  
  const createUser = async () => {
    try {
      const resp = await fetch(`https://playground.4geeks.com/todo/users/${user}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        }
      });
     
      if (resp.status === 201 || resp.status === 400) {
        console.log("Usuario creado o ya existe.");
      } else {
        console.error("Error al crear usuario:", resp.status);
      }
    } catch (error) {
      console.error("Hubo un error al crear el usuario:", error);
    }
  };

  
  useEffect(() => {
    createUser();
    getTodos();
  }, []);

  function handleTextChange(event) {
    setText(event.target.value);
  }

  
  const addTodo = async () => {
    if (text.trim() === "") {
      return;
    }
    const newTask = { label: text, done: false };
    try {
      await fetch(`https://playground.4geeks.com/todo/todos/${user}`, {
        method: "POST",
        body: JSON.stringify(newTask),
        headers: {
          "Content-Type": "application/json"
        }
      });
      setText("");
      getTodos();
    } catch (error) {
      console.error("Hubo un error al agregar la tarea:", error);
    }
  };

  
  const deleteTodo = async (id) => {
    try {
      await fetch(`https://playground.4geeks.com/todo/todos/${id}`, {
        method: "DELETE"
      });
      getTodos(); 
    } catch (error) {
      console.error("Hubo un error al eliminar la tarea:", error);
    }
  };


  const deleteAllTodos = async () => {
    try {
      for (const item of items) {
        await fetch(`https://playground.4geeks.com/todo/todos/${item.id}`, {
          method: "DELETE"
        });
      }
      getTodos(); 
    } catch (error) {
      console.error("Hubo un error al eliminar todas las tareas:", error);
    }
  };

  if (loading) {
    return <h1>Cargando tareas...</h1>;
  }

  return (
    <>
      <h1>Todo List</h1>
      <input 
        type="text" 
        value={text} 
        onChange={handleTextChange} 
        onKeyPress={(e) => {
          if (e.key === "Enter") {
            addTodo();
          }
        }}
      />
      <button onClick={addTodo}>Agregar</button>
      <button onClick={deleteAllTodos}>Limpiar todas las tareas</button>
      <ul> 
        {
          items.length > 0 ? (
            items.map((item) => (
              <li key={item.id}>
                {item.label} 
                <button onClick={() => deleteTodo(item.id)}>Borrar</button>
              </li>
            ))
          ) : (
            <li>No hay tareas, ¡agrega una!</li>
          )
        }
      </ul>
    </>
  );
}

export default App;