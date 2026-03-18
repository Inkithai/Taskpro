import React from 'react';

interface ITask {
  id: number;
  title: string;
  description?: string;
  status: 'pending' | 'completed';
}

interface TaskCardProps {
  task: ITask;
  onComplete: (id: number) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onComplete }) => {
  return (
    <div className="bg-gray-50 rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow border border-gray-100">
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-purple-900 mb-2 line-clamp-1">
            {task.title}
          </h3>
          
          {task.description && (
            <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">{task.description}</p>
          )}
        </div>

        <button
          onClick={() => onComplete(task.id)}
          className="px-5 py-2.5 border-2 border-purple-300 text-purple-700 rounded-lg hover:bg-purple-50 hover:border-purple-400 hover:text-purple-800 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 text-sm font-semibold shrink-0 whitespace-nowrap"
        >
          Done
        </button>
      </div>
    </div>
  );
};
