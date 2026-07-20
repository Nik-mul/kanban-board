import { useState } from "react";

function AddTask({ addTask }) {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    addTask(text);
    setText("");
  };

  return (
    <div className="add-task">
      <input
        type="text"
        placeholder="Enter Task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default AddTask;