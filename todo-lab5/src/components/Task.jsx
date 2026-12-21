import React, { useState } from 'react';

function Task({ task, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const handleSave = () => {
    if (!editTitle.trim()) return;
    onEdit(task.id, editTitle.trim());
    setIsEditing(false);
  };

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />

      {isEditing ? (
        <div className="edit-mode">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <button onClick={handleSave}>Сохранить</button>
        </div>
      ) : (
        <div className="view-mode">
          <span
            className="task-title"
            onClick={() => setIsEditing(true)}
            title="Нажмите, чтобы редактировать"
          >
            {task.title}
          </span>
          <div className="task-actions">
            <button onClick={() => setIsEditing(true)}>Редактировать</button>
            <button className="delete-btn" onClick={() => onDelete(task.id)}>
              Удалить
            </button>
          </div>
        </div>
      )}
    </li>
  );
}

export default Task;