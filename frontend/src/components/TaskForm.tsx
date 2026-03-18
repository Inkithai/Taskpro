import React, { useState } from 'react';

interface ITaskFormData {
  title: string;
  description?: string;
}

interface TaskFormProps {
  onSubmit: (taskData: ITaskFormData) => void;
}

export const TaskForm: React.FC<TaskFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<ITaskFormData>({
    title: '',
    description: '',
  });
  const [touched, setTouched] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev: ITaskFormData) => ({ ...prev, [name]: value }));
    if (name === 'title' && value.trim()) {
      setTouched(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);

    if (!formData.title.trim()) {
      return;
    }

    onSubmit(formData);
    setFormData({ title: '', description: '' });
    setTouched(false);
  };

  const handleBlur = () => {
    if (formData.title || touched) {
      setTouched(true);
    }
  };

  const hasTitleError = touched && !formData.title.trim();

  return (
    <form onSubmit={handleSubmit} className="space-y-4 font-sans">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-purple-800 mb-2">
          Title
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={hasTitleError}
          className={[
            "w-full px-4 sm:px-5 py-3 sm:py-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-base transition-colors hover:rounded-xl",
            hasTitleError ? "border-red-500 bg-red-50 text-purple-900" : "border-purple-300 bg-purple-50 text-purple-900 placeholder-purple-400",
          ].join(" ")}
          placeholder="Enter task title"
          required
          autoComplete="off"
        />
        {hasTitleError && (
          <p className="text-xs sm:text-sm text-red-600 mt-1">⚠️ Title is required</p>
        )}
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-purple-800 mb-2">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          className={[
            "w-full px-4 sm:px-5 py-3 sm:py-4 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-purple-800 placeholder-purple-400 resize-none text-base transition-colors hover:rounded-xl bg-purple-50",
          ].join(" ")}
          placeholder="Add a description (optional)"
        />
      </div>

      <button
        type="submit"
        className={[
          "w-full bg-purple-600 text-white py-3 sm:py-4 px-6 rounded-lg hover:bg-purple-700",
          "transition transform shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0",
          "focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 font-semibold text-base mt-2",
        ].join(" ")}
      >
        Add Task
      </button>
    </form>
  );
};
