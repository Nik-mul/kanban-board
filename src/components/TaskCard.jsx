import { useState } from "react";
import { useDraggable } from "@dnd-kit/core";

function TaskCard({
  task,
  updateTask,
  deleteTask,
}) {
  const [
    isEditing,
    setIsEditing,
  ] = useState(false);

  const [
    title,
    setTitle,
  ] = useState(task.title);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
  } = useDraggable({
    id: task.id,
  });

  const style = transform
    ? {
        transform: `translate3d(
          ${transform.x}px,
          ${transform.y}px,
          0
        )`,
      }
    : undefined;

  const handleSave = () => {
    if (!title.trim()) return;

    updateTask(task.id, {
      title: title.trim(),
    });

    setIsEditing(false);
  };

  const handleCancel = () => {
    setTitle(task.title);
    setIsEditing(false);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`task-card priority-${task.priority.toLowerCase()}`}
    >

      {isEditing ? (

        <input
          autoFocus
          value={title}
          onChange={(event) =>
            setTitle(event.target.value)
          }
          onBlur={handleSave}
          onKeyDown={(event) => {

            if (event.key === "Enter") {
              handleSave();
            }

            if (event.key === "Escape") {
              handleCancel();
            }

          }}
        />

      ) : (

        <h3
          onClick={() =>
            setIsEditing(true)
          }
        >
          {task.title}
        </h3>

      )}

      <div className="task-footer">

        <span className="priority-label">
          {task.priority}
        </span>

        <button
          onClick={() =>
            deleteTask(task.id)
          }
        >
          Delete
        </button>

      </div>

      {!isEditing && (

        <div
          className="drag-handle"
          ref={setNodeRef}
          {...listeners}
          {...attributes}
        >
          Drag
        </div>

      )}

    </div>
  );
}

export default TaskCard;