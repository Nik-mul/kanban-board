import { useDroppable } from "@dnd-kit/core";

import TaskCard from "./TaskCard";

function Column({
  title,
  status,
  tasks,
  updateTask,
  deleteTask,
}) {
  const {
    setNodeRef,
    isOver,
  } = useDroppable({
    id: status,
  });

  const filteredTasks = tasks.filter(
    (task) => task.status === status
  );

  return (
    <div
      ref={setNodeRef}
      className={`column ${
        isOver ? "column-over" : ""
      }`}
    >

      <h2>{title}</h2>

      <div className="task-list">

        {filteredTasks.length === 0 ? (

          <p className="empty-message">
            No tasks
          </p>

        ) : (

          filteredTasks.map((task) => (

            <TaskCard
              key={task.id}
              task={task}
              updateTask={updateTask}
              deleteTask={deleteTask}
            />

          ))

        )}

      </div>

    </div>
  );
}

export default Column;