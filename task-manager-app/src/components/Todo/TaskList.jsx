import TaskItem from "./TaskItem";
import Card from "../UI/Card";
import "./TaskList.css";

function TaskList({ items, onDeleteTask, onToggleTask, onEditTask }) {
  return (
    <>
      <div className="task-list">
        <Card>
          <ul>
            {items.map((task) => (
              <TaskItem
                key={task.id}
                {...task} // id={task.id}  text={task.text}  completed={task.completed} category={task.category} dueDate={task.dueDate}
                onDelete={onDeleteTask}
                onToggle={onToggleTask}
                onEdit={onEditTask}
              />
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}

export default TaskList;
