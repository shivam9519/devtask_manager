import { useState } from "react";
import { Plus, Trash2, CheckCircle2, Circle, ListTodo } from "lucide-react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Learn React fundamentals", completed: true },
    { id: 2, title: "Understand REST APIs", completed: false },
    { id: 3, title: "Build a full-stack project", completed: false },
  ]);

  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  const addTask = (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    setTasks([
      ...tasks,
      { id: Date.now(), title: input, completed: false },
    ]);

    setInput("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  const completed = tasks.filter(task => task.completed).length;

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <ListTodo size={28} />
          <h2>DevTask</h2>
        </div>
        <span>Personal Workspace</span>
      </header>

      <main className="container">
        <section className="welcome">
          <p className="subtitle">YOUR PRODUCTIVITY SPACE</p>
          <h1>Manage your tasks.</h1>
          <p>Stay focused. Keep building. Get things done.</p>
        </section>

        <section className="stats">
          <div className="stat-card">
            <span>Total Tasks</span>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <span>Completed</span>
            <h2>{completed}</h2>
          </div>

          <div className="stat-card">
            <span>Pending</span>
            <h2>{tasks.length - completed}</h2>
          </div>
        </section>

        <section className="task-section">
          <h2>My Tasks</h2>

          <form onSubmit={addTask} className="task-form">
            <input
              type="text"
              placeholder="What needs to be done?"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit">
              <Plus size={18} /> Add Task
            </button>
          </form>

          <div className="filters">
            {["all", "pending", "completed"].map(item => (
              <button
                key={item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>

          <div className="task-list">
            {filteredTasks.length === 0 ? (
              <p className="empty">No tasks found. Add a new task!</p>
            ) : (
              filteredTasks.map(task => (
                <div className="task-item" key={task.id}>
                  <div
                    className="task-info"
                    onClick={() => toggleTask(task.id)}
                  >
                    {task.completed
                      ? <CheckCircle2 className="done" />
                      : <Circle className="pending-icon" />
                    }

                    <span className={task.completed ? "strike" : ""}>
                      {task.title}
                    </span>
                  </div>

                  <button
                    className="delete"
                    onClick={() => deleteTask(task.id)}
                    aria-label="Delete task"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;