import { useState } from "react";

import "./TaskItem.css";

function TaskItem({
  id,
  text,
  completed,
  dueDate,
  category,
  onDelete,
  onToggle,
  onEdit,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(text);

  function handleEdit() {
    setIsEditing(true);
    setEditText(text);
  }

  function handleSave() {
    if (editText.trim() === "") return;
    onEdit(id, editText.trim());
    setIsEditing(false);
  }

  function handelCancel() {
    setEditText(text);
    setIsEditing(false);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter") {
      handleSave();
    } else if (event.key === "Escape") {
      handelCancel();
    }
  }

  function getDueStatus(dueDate) {
    if (!dueDate) return "";

    const today = new Date();
    const due = new Date(dueDate);

    today.setHours(0, 0, 0, 0);
    due.setHours(0, 0, 0, 0);

    const diffTime = due - today;
    const diffDays = diffTime / (1000 * 60 * 60 * 24);

    if (diffDays < 0) return "overdue";
    if (diffDays === 0) return "due-today";
    if (diffDays <= 3) return "due-soon";

    return "normal";
  }

  const dueStatus = getDueStatus(dueDate);

  const categoryIcons = {
    personal: "👱",
    work: "💼",
    health: "❤️‍🩹",
    shopping: "🛍️",
  };

  const categoryIcon = categoryIcons[category] || "📌";

  return (
    <div className="task-item">
      <li
        className={`task-item ${dueStatus} ${completed ? "completed" : ""}`}
        onClick={() => !isEditing && onToggle(id)}
        style={{ cursor: isEditing ? "default" : "pointer" }}
      >
        {isEditing ? (
          <>
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              style={{ flex: 1 }}
            />
            <button onClick={handleSave}>Save</button>
            <button onClick={handelCancel}>Cancel</button>
          </>
        ) : (
          <>
            <div className="task-left">
              <input
                type="checkbox"
                checked={completed}
                onChange={() => onToggle(id)}
              />
              <span>{categoryIcon}</span>
              <span className="task-text">{text}</span>
            </div>

            <div style={{ display: "flex", gap: "5px", flexShrink: 0 }}>
              <span className="task-date">{dueDate || "No due date"}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleEdit();
                }}
              >
                ✏️
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(id);
                }}
              >
                🗑️
              </button>
            </div>
          </>
        )}
      </li>
    </div>
  );
}

export default TaskItem;
