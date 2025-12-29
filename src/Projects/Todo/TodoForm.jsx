import { useState } from "react";

export const TodoForm = ({ handleFormSubmit }) => {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    // Send input value to parent
    handleFormSubmit(inputValue);

    // Clear input
    setInputValue("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          type="text"
          autoComplete="off"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
        />
      </div>
      <div>
        <button className="todo-btn" type="submit">
          Add Task
        </button>
      </div>
    </form>
  );
};
