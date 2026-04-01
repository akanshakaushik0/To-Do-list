import TaskCard from './TaskCard';

const TaskColumn = ({ status, tasks, onUpdateTask, onDeleteTask }) => {
  const statusColors = {
    'Todo': 'bg-rose-100 border-rose-200 text-rose-800',
    'In Progress': 'bg-amber-100 border-amber-200 text-amber-800',
    'Done': 'bg-emerald-100 border-emerald-200 text-emerald-800',
  };

  const headerColor = statusColors[status] || 'bg-gray-100 border-gray-200 text-gray-800';

  return (
    <div className="flex flex-col h-full bg-gray-100 rounded-xl p-4 shadow-inner">
      <div className={`px-4 py-3 border rounded-lg font-bold mb-4 flex justify-between items-center ${headerColor}`}>
        <span>{status}</span>
        <span className="bg-white/60 px-2.5 py-0.5 rounded-full text-xs shadow-sm">{tasks.length}</span>
      </div>
      <div className="flex-1 space-y-4 overflow-y-auto min-h-[500px] scrollbar-thin scrollbar-thumb-gray-300">
        {tasks.length === 0 ? (
          <div className="h-full flex items-center justify-center text-gray-400 text-sm border-2 border-dashed border-gray-300 rounded-lg py-8 bg-gray-50/50">
            No tasks yet
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onUpdateTask={onUpdateTask}
              onDeleteTask={onDeleteTask}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskColumn;
