import { MdCheck, MdDeleteForever } from "react-icons/md";

export const TodoList = ({ data, handleOnDelete }) => {
  return (
    <li className="todo-item">
      <span>{data}</span>

      <button className="check-btn">
        <MdCheck />
      </button>

      {/* Correct delete handler */}
      <button
        className="delete-btn"
        onClick={() => handleOnDelete(data)}
      >
        <MdDeleteForever />
      </button>
    </li>
  );
};
