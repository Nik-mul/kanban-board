import Column from "./Column";

function Board({ tasks, deleteTask, moveTask }) {
  return (
    <div className="board">

      <Column
        title="To Do"
        status="todo"
        tasks={tasks}
        deleteTask={deleteTask}
        moveTask={moveTask}
      />

      <Column
        title="In Progress"
        status="progress"
        tasks={tasks}
        deleteTask={deleteTask}
        moveTask={moveTask}
      />

      <Column
        title="Done"
        status="done"
        tasks={tasks}
        deleteTask={deleteTask}
        moveTask={moveTask}
      />

    </div>
  );
}

export default Board;