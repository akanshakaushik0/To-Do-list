import { useState } from 'react';
import { MdDeleteOutline, MdEditNote, MdCheck } from 'react-icons/md';

const TaskCard = ({ task, onUpdateTask, onDeleteTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ title: task.title, description: task.description || '' });

  const handleStatusChange = (e) => {
    onUpdateTask(task._id, { status: e.target.value });
  };

  const handleSaveEdit = () => {
    if (editData.title.trim()) {
      onUpdateTask(task._id, editData);
      setIsEditing(false);
    }
  };

  const formattedDate = new Date(task.createdAt).toLocaleDateString();

  if (isEditing) {
    return (
      <div className="bg-white p-4 rounded-xl shadow-md border border-indigo-300 flex flex-col gap-3 relative transform transition-all duration-200">
        <input
          type="text"
          value={editData.title}
          onChange={(e) => setEditData({ ...editData, title: e.target.value })}
          placeholder="Task title"
          autoFocus
          className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-indigo-500 outline-none text-sm font-medium bg-gray-50 bg-opacity-50"
        />
        <textarea
          value={editData.description}
          onChange={(e) => setEditData({ ...editData, description: e.target.value })}
          placeholder="Description"
          className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-indigo-500 outline-none text-sm resize-none h-20 bg-gray-50 bg-opacity-50"
        />
        <div className="flex justify-end gap-2 mt-1">
          <button onClick={() => setIsEditing(false)} className="text-xs px-3 py-1.5 bg-gray-200 hover:bg-gray-300 rounded-md transition-colors text-gray-700 font-medium">Cancel</button>
          <button onClick={handleSaveEdit} className="text-xs px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md transition-colors flex items-center gap-1 font-medium">
             <MdCheck /> Save
          </button>
        </div>
      </div>
    );
  }

  const borderColors = {
    'Todo': '#f43f5e', // rose-500
    'In Progress': '#f59e0b', // amber-500
    'Done': '#10b981', // emerald-500
  };

  return (
    <div 
      className="group bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200 border-l-4 overflow-hidden relative flex flex-col min-h-[140px]"
      style={{ borderLeftColor: borderColors[task.status] || '#d1d5db' }}
    >
      <div className="flex justify-between items-start mb-2 pr-12"> {/* padding to avoid overlap with hover buttons */}
        <h4 className="font-semibold text-gray-800 leading-snug break-words">{task.title}</h4>
        
        {/* Hover Actions */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
           <button onClick={() => setIsEditing(true)} className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors" title="Edit Task">
             <MdEditNote size={20} />
           </button>
           <button onClick={() => onDeleteTask(task._id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors" title="Delete Task">
             <MdDeleteOutline size={20} />
           </button>
        </div>
      </div>
      
      {task.description && (
        <p className="text-sm text-gray-500 mb-4 line-clamp-3">
          {task.description}
        </p>
      )}
      
      <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-50">
        <select
          value={task.status}
          onChange={handleStatusChange}
          className="text-xs font-medium bg-gray-100 border-transparent hover:border-gray-200 text-gray-700 rounded-md px-2 py-1 outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer transition-colors"
        >
          <option value="Todo">Todo</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
        <span className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase">
          {formattedDate}
        </span>
      </div>
    </div>
  );
};

export default TaskCard;
