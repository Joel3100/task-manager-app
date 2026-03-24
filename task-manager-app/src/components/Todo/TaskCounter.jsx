import Card from "../UI/Card";
import "./TaskCounter.css";

function TaskCounter({ total, active, completed, categoryCounts }) {
  return (
    <div className="task-counter">
      <Card>
        <div>
          <h1>Task Summary</h1>

          <p style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            <span>Total: {total}</span>
            <span>Active: {active}</span>
            <span>Completed: {completed}</span>
            {Object.entries(categoryCounts).map(([category, count]) => (
              <span key={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}: {count}
              </span>
            ))}
          </p>
        </div>
      </Card>
    </div>
  );
}

export default TaskCounter;
