/**
 * TaskFilters Component - Filtering & Task Counter
 * 
 * Responsibilities:
 * - Displays filter buttons (All, Active, Completed)
 * - Shows visual highlight of active filter
 * - Displays count of remaining active tasks
 * - Provides "Clear Completed" button
 * - Communicates filter changes to parent
 */
function TaskFilters({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  totalCount,
  onClearCompleted,
}) {
  return (
    <footer className="task-filters">
      {/* Left Section: Item Counter */}
      <div className="filters-left">
        <span className="items-count">
          {activeCount} {activeCount === 1 ? 'item' : 'items'} left
        </span>
      </div>

      {/* Center Section: Filter Buttons */}
      <div className="filters-center">
        <button
          className={`filter-button ${filter === 'all' ? 'active' : ''}`}
          onClick={() => onFilterChange('all')}
        >
          All
        </button>
        <button
          className={`filter-button ${filter === 'active' ? 'active' : ''}`}
          onClick={() => onFilterChange('active')}
        >
          Active
        </button>
        <button
          className={`filter-button ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => onFilterChange('completed')}
        >
          Completed
        </button>
      </div>

      {/* Right Section: Clear Completed Button */}
      <div className="filters-right">
        {completedCount > 0 && (
          <button
            className="clear-completed-button"
            onClick={onClearCompleted}
            aria-label={`Clear ${completedCount} completed task${completedCount !== 1 ? 's' : ''}`}
          >
            Clear Completed
          </button>
        )}
      </div>
    </footer>
  )
}

export default TaskFilters
