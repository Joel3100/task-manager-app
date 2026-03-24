import { useState } from "react";

import Card from "../UI/Card";

function TaskSearch({ onSearchTask }) {
  const [searchValue, setSearchValue] = useState("");

  function handleSearch(event) {
    const value = event.target.value;
    setSearchValue(value);
    onSearchTask(value);
  }

  return (
    <Card>
      <input
        type="text"
        placeholder="🔍 Search tasks"
        value={searchValue}
        onChange={handleSearch}
      />
    </Card>
  );
}

export default TaskSearch;
