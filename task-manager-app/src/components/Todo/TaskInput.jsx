import { useState } from "react";

import Card from "../UI/Card";
import Button from "../UI/Button";
import "./TaskInput.css";

function TaskInput({ onAddTask }) {
  const [enteredTask, setEnteredTask] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("personal");
  const [dueDate, setDueDate] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (enteredTask.trim() === "") return;

    onAddTask(enteredTask, selectedCategory, dueDate);
    setEnteredTask("");
    setDueDate("");
  }

  return (
    <>
      <div className="task-input">
        <Card>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Enter a task"
              value={enteredTask}
              onChange={(event) => setEnteredTask(event.target.value)}
            />

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{ padding: "2px 10px", margin: "5px" }}
            >
              <option value="personal">Personal</option>
              <option value="work">Work</option>
              <option value="health">Health</option>
              <option value="shopping">Shopping</option>
            </select>

            <input
              type="date"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
            />

            <Button type="submit">Add</Button>
          </form>
        </Card>
      </div>
    </>
  );
}

export default TaskInput;
