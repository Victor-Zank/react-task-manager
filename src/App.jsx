import { useState, useEffect } from 'react'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import TaskFilters from './components/TaskFilters'
import './App.css'

/**
 * App Component - Main State Owner
 * 
 * Responsibilities:
 * - Manages global task state
 * - Manages filter state (all/active/completed)
 * - Handles localStorage persistence
 * - Orchestrates all task operations
 * - Provides data to child components via props
 */
function App() {
  // Initialize tasks from localStorage
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('taskManagerTasks')
      return savedTasks ? JSON.parse(savedTasks) : []
    } catch (error) {
      console.error('Failed to load tasks from localStorage:', error)
      return []
    }
  })

  const [filter, setFilter] = useState('all')

  // Persist tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('taskManagerTasks', JSON.stringify(tasks))
  }, [tasks])

  // Add a new task to the beginning of the list
  const handleAddTask = (taskText) => {
    const newTask = {
      id: crypto.randomUUID(),
      text: taskText,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTasks([newTask, ...tasks])
  }

  // Toggle a task's completion status
  const handleToggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  // Delete a task by ID
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  // Edit a task's text by ID
  const handleEditTask = (id, newText) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: newText } : task
      )
    )
  }

  // Clear all completed tasks
  const handleClearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed))
  }

  // Get filtered tasks based on current filter state
  const getFilteredTasks = () => {
    switch (filter) {
      case 'active':
        return tasks.filter((task) => !task.completed)
      case 'completed':
        return tasks.filter((task) => task.completed)
      case 'all':
      default:
        return tasks
    }
  }

  // Calculate statistics
  const filteredTasks = getFilteredTasks()
  const activeCount = tasks.filter((task) => !task.completed).length
  const completedCount = tasks.filter((task) => task.completed).length

  return (
    <div className="app-container">
      <div className="app-wrapper">
        {/* Header */}
        <header className="app-header">
          <h1 className="app-title">✓ Task Manager</h1>
          <p className="app-subtitle">Stay organized and productive</p>
        </header>

        {/* Main Content */}
        <main className="app-main">
          {/* Input Form */}
          <TaskInput onAddTask={handleAddTask} />

          {/* Task List */}
          <TaskList
            tasks={filteredTasks}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleEditTask}
          />

          {/* Filters & Counter */}
          <TaskFilters
            filter={filter}
            onFilterChange={setFilter}
            activeCount={activeCount}
            completedCount={completedCount}
            totalCount={tasks.length}
            onClearCompleted={handleClearCompleted}
          />
        </main>
      </div>
    </div>
  )
}

export default App
