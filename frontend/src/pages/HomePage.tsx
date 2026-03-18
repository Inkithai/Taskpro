import React from 'react';
import { useTasks } from '../hooks/useTasks';
import { TaskCard } from '../components/TaskCard';
import { TaskForm } from '../components/TaskForm';
import { motion, AnimatePresence } from 'framer-motion';

export const HomePage: React.FC = () => {
  const { tasks, createTask, completeTask } = useTasks();

  const handleCreateTask = (taskData: { title: string; description?: string }) => {
    createTask(taskData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-purple-50 to-slate-100">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 h-fit sticky top-6 border border-gray-100 overflow-y-auto max-h-[calc(100vh-2rem)]">
            <h2 className="text-xl font-semibold text-purple-900 mb-6">Add a Task</h2>
            <TaskForm onSubmit={handleCreateTask} />
          </div>

          <div className="space-y-4">
            <AnimatePresence>
              {tasks.length === 0 ? (
                <motion.div
                  className="flex flex-col items-center justify-center min-h-[400px] bg-white rounded-2xl shadow-lg p-8 border border-gray-100"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="w-16 h-16 mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <p className="text-lg font-medium text-purple-800 mb-1">No tasks yet</p>
                  <p className="text-gray-500 text-center">Create your first task!</p>
                </motion.div>
              ) : (
                tasks.slice(0, 5).map((task) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, y: -20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -100, transition: { duration: 0.2 } }}
                    layout
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  >
                    <TaskCard task={task} onComplete={completeTask} />
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};