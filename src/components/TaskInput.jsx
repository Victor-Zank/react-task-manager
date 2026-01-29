import { useState } from 'react'

/**
 * TaskInput Component - Controlled Input Form
 * 
 * Responsibilities:
 * - Maintains local input state
 * - Validates input before submission
 * - Triggers parent's onAddTask callback
 * - Provides clean input experience with autofocus
 */
function TaskInput({ onAddTask }) {
  const [input, setInput] = useState('')

  /**
   * Handle form submission
   * @param {Event} e - Form event
   */
  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmedInput = input.trim()

    // Validation: prevent empty tasks
    if (trimmedInput.length === 0) {
      return
    }

    // Call parent handler and clear input
    onAddTask(trimmedInput)
    setInput('')
  }

  /**
   * Handle input change
   * @param {Event} e - Input change event
   */
  const handleChange = (e) => {
    setInput(e.target.value)
  }

  return (
    <form className="task-input-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        placeholder="Add a new task..."
        value={input}
        onChange={handleChange}
        autoFocus
      />
      <button type="submit" className="task-input-button">
        Add
      </button>
    </form>
  )
}

export default TaskInput
