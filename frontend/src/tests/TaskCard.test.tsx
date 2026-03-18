import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TaskCard } from '../components/TaskCard';

describe('TaskCard', () => {
  const mockOnComplete = vi.fn();

  const mockTask = {
    id: 1,
    title: 'Test Task',
    description: 'This is a test task description',
    status: 'pending' as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  it('should render task card with title and description', () => {
    render(<TaskCard task={mockTask} onComplete={mockOnComplete} />);

    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('This is a test task description')).toBeInTheDocument();
  });

  it('should render Done button', () => {
    render(<TaskCard task={mockTask} onComplete={mockOnComplete} />);

    expect(screen.getByRole('button', { name: /done/i })).toBeInTheDocument();
  });

  it('should call onComplete when Done button is clicked', () => {
    render(<TaskCard task={mockTask} onComplete={mockOnComplete} />);

    fireEvent.click(screen.getByRole('button', { name: /done/i }));

    expect(mockOnComplete).toHaveBeenCalledWith(1);
    expect(mockOnComplete).toHaveBeenCalledTimes(1);
  });

  it('should render task without description if description is not provided', () => {
    const taskWithoutDesc = {
      ...mockTask,
      description: undefined,
    };

    render(<TaskCard task={taskWithoutDesc} onComplete={mockOnComplete} />);

    expect(screen.getByText('Test Task')).toBeInTheDocument();
    // Description should not be rendered
    expect(screen.queryByText(/this is a test task description/i)).not.toBeInTheDocument();
  });

  it('should have proper styling classes', () => {
    render(<TaskCard task={mockTask} onComplete={mockOnComplete} />);

    const card = screen.getByText('Test Task').closest('.bg-white');
    expect(card).toBeInTheDocument();
  });

  it('should display task title prominently', () => {
    render(<TaskCard task={mockTask} onComplete={mockOnComplete} />);

    const title = screen.getByText('Test Task');
    expect(title.tagName).toBe('H3');
    expect(title).toHaveClass('font-semibold');
  });

  it('should have green styled Done button', () => {
    render(<TaskCard task={mockTask} onComplete={mockOnComplete} />);

    const doneButton = screen.getByRole('button', { name: /done/i });
    expect(doneButton).toHaveClass('bg-green-600');
    expect(doneButton).toHaveClass('hover:bg-green-700');
  });

  it('should handle special characters in title', () => {
    const specialTask = {
      ...mockTask,
      title: 'Task with <special> & "characters"',
    };

    render(<TaskCard task={specialTask} onComplete={mockOnComplete} />);

    expect(screen.getByText(/special/)).toBeInTheDocument();
  });

  it('should handle long descriptions', () => {
    const longDescTask = {
      ...mockTask,
      description: 'A'.repeat(200),
    };

    render(<TaskCard task={longDescTask} onComplete={mockOnComplete} />);

    expect(screen.getByText(/A{200}/)).toBeInTheDocument();
  });
});
