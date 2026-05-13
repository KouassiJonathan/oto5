import AddTask from "./features/tasks/AddTask";
import TaskList from "./features/tasks/TaskList";
import Filter from "./features/tasks/Filter";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo Redux App</h1>

      <AddTask />
      <Filter />
      <TaskList />
    </div>
  );
}

export default App;