import { useState } from "react";
import "./App.css";

const initialTasks = [
  { id: "1", title: "Learn React", status: "todo" },
  { id: "2", title: "Build Todo App", status: "in-progress" },
  { id: "3", title: "Review PR", status: "done" },
];

function Task({ title, status, onDeleteClick, id }) {
  return (
    <div className="todo-grid">
      <span>{title}</span>
      <span>{status}</span>
      <button className="button btn-del" onClick={() => onDeleteClick(id)}>
        Delete
      </button>
    </div>
  );
}

function TaskList({ taskList, handleDeleteTask }) {
  return (
    <>
      {taskList.map((task) => {
        const { id, title, status } = task;
        return (
          <Task
            key={id}
            title={title}
            status={status}
            id={id}
            onDeleteClick={handleDeleteTask}
          />
        );
      })}
    </>
  );
}

function TaskInput({ handleAddTask }) {
  const [text, setText] = useState("");
  const [selectedState, setState] = useState("todo");

  const handleSubmit = (event) => {
    event.preventDefault();

    handleAddTask(text, selectedState);
    setText("");
    setState("todo");
  };
  return (
    <>
      <form onSubmit={handleSubmit} className="todo-input-grid">
        <input
          className="input"
          type="text"
          placeholder="Task to do"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />

        <select
          value={selectedState}
          onChange={(event) => {
            setState(event.target.value);
          }}
        >
          <option value="todo">To do</option>
          <option value="in-progress">In progress</option>
          <option value="done">Done</option>
        </select>
        <button className="button btn-add" type="submit">
          Add task
        </button>
      </form>
    </>
  );
}

function FilterBar({
  searchText,
  setSearchText,
  filterStatus,
  setFilterStatus,
}) {
  return (
    <div className="todo-input-grid">
      <input
        className="input"
        type="text"
        value={searchText}
        onChange={(event) => {
          setSearchText(event.target.value);
        }}
      />
      <select
        value={filterStatus}
        onChange={(event) => {
          setFilterStatus(event.target.value);
        }}
      >
        <option value="all">All</option>
        <option value="todo">To do</option>
        <option value="in-progress">In progress</option>
        <option value="done">Done</option>
      </select>
    </div>
  );
}
function App() {
  const [taskList, setTask] = useState(initialTasks);
  const [searchText, setSearchText] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const handleDeleteTask = (idDeleted) => {
    const updateList = taskList.filter((task) => {
      return task.id !== idDeleted;
    });
    setTask(updateList);
  };

  const handleAddTask = (title, status) => {
    const newTask = {
      title: title,
      status: status,
      id: crypto.randomUUID(),
    };

    setTask([...taskList, newTask]);
  };

  const filteredTask = taskList.filter((task) => {
    const matchText = task.title
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchStatus = filterStatus === "all" || task.status === filterStatus;
    return matchText && matchStatus;
  });

  return (
    <>
      <TaskInput taskList={taskList} handleAddTask={handleAddTask} />
      <FilterBar
        searchText={searchText}
        setSearchText={setSearchText}
        setFilterStatus={setFilterStatus}
      />
      <TaskList taskList={filteredTask} handleDeleteTask={handleDeleteTask} />
    </>
  );
}

export default App;
