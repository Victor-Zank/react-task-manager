import { useState } from 'react'

/**
 * TaskItem Component - Individual Task Logic
 * 
 * Responsibilities:
 * - Displays individual task with completion status
 * - Handles toggle completion functionality
 * - Manages inline edit mode with save/cancel
 * - Provides delete functionality
 * - Supports keyboard shortcuts (Enter to save, Escape to cancel)
 */
function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(task.text)

  /**
   * Enter edit mode
   */
  const handleEditStart = () => {
    setIsEditing(true)
    setEditText(task.text)
  }

  /**
   * Save edited task text
   */
  const handleEditSave = () => {
    const trimmedText = editText.trim()
    if (trimmedText.length > 0 && trimmedText !== task.text) {
      onEdit(trimmedText)
    }
    setIsEditing(false)
  }

  /**
   * Cancel edit mode without saving
   */
  const handleEditCancel = () => {
    setIsEditing(false)
    setEditText(task.text)
  }

  /**
   * Handle keyboard shortcuts in edit mode
   * @param {Event} e - Keyboard event
   */
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleEditSave()
    } else if (e.key === 'Escape') {
      handleEditCancel()
    }
  }

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      {/* Checkbox Button */}
      <button
        className="task-checkbox"
        onClick={onToggle}
        aria-label={task.completed ? 'Mark as active' : 'Mark as complete'}
      >
        {task.completed && <span className="checkmark">✓</span>}
      </button>

      {/* Edit Mode or Display Mode */}
      {isEditing ? (
        <div className="task-edit-container">
          <input
            type="text"
            className="task-edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
          <button className="task-edit-save" onClick={handleEditSave}>
            Save
          </button>
          <button className="task-edit-cancel" onClick={handleEditCancel}>
            Cancel
          </button>
        </div>
      ) : (
        <>
          <span className="task-text">{task.text}</span>
          <div className="task-actions">
            <button
              className="task-edit-btn"
              onClick={handleEditStart}
              aria-label="Edit task"
            >
              ✎
            </button>
            <button
              className="task-delete-btn"
              onClick={onDelete}
              aria-label="Delete task"
            >
              ✕
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default TaskItem
