import { useState } from "react";

function AddTask({ addTask }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Medium");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!text.trim()) return;

    addTask(text, priority);

    setText("");
    setPriority("Medium");
  };

  return (
    <form
      className="add-task"
      onSubmit={handleSubmit}
    >

      <input
        type="text"
        placeholder="Enter a task..."
        value={text}
        onChange={(event) =>
          setText(event.target.value)
        }
      />

      <select
        value={priority}
        onChange={(event) =>
          setPriority(event.target.value)
        }
      >
        <option value="High">
          High
        </option>

        <option value="Medium">
          Medium
        </option>

        <option value="Low">
          Low
        </option>
      </select>

      <button type="submit">
        Add Task
      </button>

    </form>
  );
}

export default AddTask;