import Column from "./Column";

function Board({
  tasks,
  updateTask,
  deleteTask,
}) {
  return (
    <div className="board">

      <Column
        title="To Do"
        status="todo"
        tasks={tasks}
        updateTask={updateTask}
        deleteTask={deleteTask}
      />

      <Column
        title="In Progress"
        status="progress"
        tasks={tasks}
        updateTask={updateTask}
        deleteTask={deleteTask}
      />

      <Column
        title="Done"
        status="done"
        tasks={tasks}
        updateTask={updateTask}
        deleteTask={deleteTask}
      />

    </div>
  );
}

export default Board;