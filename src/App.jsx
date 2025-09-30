import { useState, useEffect } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([
    "Go to the gym",
    "Learn React",
    "Learn Next",
    "Master frontend",
  ]);
  const [todoValue, setTodoValue] = useState("");

  function persistData(newList){
    localStorage.setItem('todos', JSON.stringify({todos: newList}))
  }

  function handleAddTodos(newTodo) {
    const newTodoList = [...todos, newTodo];
    persistData(newTodoList)
    setTodos(newTodoList);
  }

  function handleDeleteTodos(index) {
    const newTodos = todos.filter((todo, todoIndex) => {
      return todoIndex !== index;
    });
    persistData(newTodos)
    setTodos(newTodos);
  }

  function handleEditTodo(index) {
    const valueToBeEdited = todos[index];
    setTodoValue(valueToBeEdited);
    handleDeleteTodos(index)
  }

  useEffect(()=>{
    if(!localStorage) return;
    let localTodos = localStorage.getItem('todos');
    if(!localTodos) {
      return
    }
    localTodos = JSON.parse(localTodos).todos;
    setTodos(localTodos);
  }, [])

  return (
    <>
      <TodoInput
        handleAddTodos={handleAddTodos}
        todoValue={todoValue}
        setTodoValue={setTodoValue}
      />
      <TodoList todos={todos} handleDeleteTodos={handleDeleteTodos} handleEditTodo={handleEditTodo}/>
    </>
  );
}

export default App;
