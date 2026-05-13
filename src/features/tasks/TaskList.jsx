import { useSelector } from "react-redux";

import Task from "./Task";

function TaskList() {
  const { taskList, filter } = useSelector(
    (state) => state.tasks
  );

  const filteredTasks = taskList.filter((task) => {
    if (filter === "done") return task.isDone;

    if (filter === "notDone") return !task.isDone;

    return true;
  });

  return (
    <div style={{ marginTop: "20px" }}>
      {filteredTasks.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
}

export default TaskList;