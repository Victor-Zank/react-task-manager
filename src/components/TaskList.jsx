import TaskItem from './TaskItem'

/**
 * TaskList Component - Task Rendering
 * 
 * Responsibilities:
 * - Maps filtered tasks array to TaskItem components
 * - Displays empty state when no tasks exist
 * - Passes task operations down to individual items
 * - No state management (presentational component)
 */
function TaskList({ tasks, onToggleTask, onDeleteTask, onEditTask }) {
  // Empty state message
  if (tasks.length === 0) {
    return (
      <div className="task-list-empty">
        <p className="empty-message">No tasks yet. Add one to get started! 🚀</p>
      </div>
    )
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={() => onToggleTask(task.id)}
          onDelete={() => onDeleteTask(task.id)}
          onEdit={(newText) => onEditTask(task.id, newText)}
        />
      ))}
    </div>
  )
}

export default TaskList
