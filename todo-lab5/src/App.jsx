import React, { useState, useEffect } from 'react';
import AddTaskForm from './components/AddTaskForm';
import Filter from './components/Filter';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  // Загружаем задачи из localStorage при первом запуске
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('todo_tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // Состояние чекбоксов фильтрации (по умолчанию показываем все задачи)
  const [showCompleted, setShowCompleted] = useState(true);
  const [showUncompleted, setShowUncompleted] = useState(true);

  // Сохраняем задачи в localStorage при каждом изменении списка
  useEffect(() => {
    localStorage.setItem('todo_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Добавление новой задачи
  const addTask = (title) => {
    const newTask = {
      id: Date.now(),
      title,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  // Удаление задачи
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Переключение статуса выполнения (чекбокс)
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Редактирование названия задачи
  const editTask = (id, newTitle) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, title: newTitle } : task
      )
    );
  };

  // Логика фильтрации списка задач
  const filteredTasks = tasks.filter((task) => {
    if (task.completed && showCompleted) return true;
    if (!task.completed && showUncompleted) return true;
    return false;
  });

  return (
    <div className="app-container">
      <h1>Список задач</h1>
      
      <AddTaskForm onAddTask={addTask} />
      
      <Filter
        showCompleted={showCompleted}
        setShowCompleted={setShowCompleted}
        showUncompleted={showUncompleted}
        setShowUncompleted={setShowUncompleted}
      />

      <TaskList
        tasks={filteredTasks}
        onDelete={deleteTask}
        onToggle={toggleTask}
        onEdit={editTask}
      />
    </div>
  );
}

export default App;