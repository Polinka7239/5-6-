import React from 'react';

function Filter({
  showCompleted,
  setShowCompleted,
  showUncompleted,
  setShowUncompleted,
}) {
  return (
    <div className="filter-container">
      <label>
        <input
          type="checkbox"
          checked={showCompleted}
          onChange={(e) => setShowCompleted(e.target.checked)}
        />
        Показать выполненные задачи
      </label>

      <label>
        <input
          type="checkbox"
          checked={showUncompleted}
          onChange={(e) => setShowUncompleted(e.target.checked)}
        />
        Показать невыполненные задачи
      </label>
    </div>
  );
}

export default Filter;