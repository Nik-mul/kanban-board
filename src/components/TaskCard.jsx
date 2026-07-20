// Ye har task pe ek naya car return karega (task card layout)

function TaskCard({
  task,
  deleteTask,
  moveTask,
}) {
  return (
    <div className="task-card">
      <p>{task.title}</p>

      <div className="buttons">

        {task.status === "todo" && (
          <button
            onClick={() =>
              moveTask(task.id, "progress")
            }
          >
            →
          </button>
        )}

        {task.status === "progress" && (
          <>
            <button
              onClick={() =>
                moveTask(task.id, "todo")
              }
            >
              ←
            </button>

            <button
              onClick={() =>
                moveTask(task.id, "done")
              }
            >
              →
            </button>
          </>
        )}

        {task.status === "done" && (
          <button
            onClick={() =>
              moveTask(task.id, "progress")
            }
          >
            ←
          </button>
        )}

        <button
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>

      </div>
    </div>
  );
}

export default TaskCard;