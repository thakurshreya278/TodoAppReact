import { useState } from "react";
import "./Todo.css";
import { TodoDate } from "./TodoDate";
import { TodoForm } from "./TodoForm";
import { TodoList } from "./TodoList";

export const Todo = () => {
  // State to store all tasks
  const [task, setTask] = useState([]);

  // Add task handler (receives input value from child)
  const handleFormSubmit = (inputValue) => {
    if (!inputValue) return;

    // Prevent duplicate tasks
    if (task.includes(inputValue)) return;

    setTask((prev) => [...prev, inputValue]);
  };

  // Delete single task
  const handleOnDelete = (value) => {
    const updatedTask = task.filter((currElem) => currElem !== value);
    setTask(updatedTask);
  };

  // Clear all tasks
  const handleOnClear = () => {
    setTask([]);
  };

  return (
    <section className="todo-container">
      <header>
        <h1>Todo List</h1>
        <TodoDate />
      </header>

      <section className="form">
        {/* Pass function properly */}
        <TodoForm handleFormSubmit={handleFormSubmit} />
      </section>

      <section className="myUnOrdList">
        <ul>
          {task.map((currElem, index) => (
            <TodoList
              key={index}
              data={currElem}
              handleOnDelete={handleOnDelete}
            />
          ))}
        </ul>
      </section>

      <section>
        <button className="clear-btn" onClick={handleOnClear}>
          Clear All
        </button>
      </section>
    </section>
  );
};
