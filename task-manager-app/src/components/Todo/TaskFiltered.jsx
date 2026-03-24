import Button from "../UI/Button";

function TaskFiltered({
  currentFilter,
  onSetFilter,
  currentCategoryFilter,
  onSetCategoryFilter,
}) {
  return (
    <div
      style={{
        marginTop: "20px",
        padding: "10px",
        borderTop: "1px solid #ccc",
        borderRadius: "5px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
        marginBottom: "20px",
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div>
        <label>Status: </label>
        {["all", "active", "completed"].map((type) => (
          <Button
            key={type}
            type="button"
            onClick={() => onSetFilter(type)}
            style={{ fontWeight: currentFilter === type ? "bold" : "normal" }}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </Button>
        ))}
      </div>

      <div>
        <label>Category: </label>
        <select
          value={currentCategoryFilter}
          onChange={(e) => onSetCategoryFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="personal">Personal</option>
          <option value="work">Work</option>
          <option value="health">Health</option>
          <option value="shopping">Shopping</option>
        </select>
      </div>
    </div>
  );
}

export default TaskFiltered;
