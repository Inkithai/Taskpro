import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TaskForm } from '../components/TaskForm';

describe('TaskForm - Component Tests', () => {
  const mockOnSubmit = vi.fn();

  beforeEach(() => {
    mockOnSubmit.mockClear();
  });

  it('should render form with title and description fields', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);

    expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /create task/i })).toBeInTheDocument();
  });

  it('should allow user to enter title', async () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);

    const titleInput = screen.getByLabelText(/title/i);
    fireEvent.change(titleInput, { target: { value: 'New Task' } });

    expect(titleInput).toHaveValue('New Task');
  });

  it('should allow user to enter description', async () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);

    const descInput = screen.getByLabelText(/description/i);
    fireEvent.change(descInput, { target: { value: 'Task description' } });

    expect(descInput).toHaveValue('Task description');
  });

  it('should call onSubmit with title and description when form submitted', async () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);

    fireEvent.change(screen.getByLabelText(/title/i), {
      target: { value: 'Test Task' },
    });
    fireEvent.change(screen.getByLabelText(/description/i), {
      target: { value: 'Test Description' },
    });

    fireEvent.click(screen.getByRole('button', { name: /create task/i }));

    expect(mockOnSubmit).toHaveBeenCalledWith({
      title: 'Test Task',
      description: 'Test Description',
    });
    expect(mockOnSubmit).toHaveBeenCalledTimes(1);
  });

  it('should show error when submitting without title', async () => {
    // Mock window.alert
    const alertMock = vi.spyOn(window, 'alert').mockImplementation(() => {});

    render(<TaskForm onSubmit={mockOnSubmit} />);

    fireEvent.click(screen.getByRole('button', { name: /create task/i }));

    expect(alertMock).toHaveBeenCalledWith('Title is required');
    expect(mockOnSubmit).not.toHaveBeenCalled();

    alertMock.mockRestore();
  });

  it('should reset form after successful submission', async () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);

    fireEvent.change(screen.getByLabelText(/title/i), {
      target: { value: 'Test Task' },
    });
    fireEvent.change(screen.getByLabelText(/description/i), {
      target: { value: 'Description' },
    });

    fireEvent.click(screen.getByRole('button', { name: /create task/i }));

    expect(screen.getByLabelText(/title/i)).toHaveValue('');
    expect(screen.getByLabelText(/description/i)).toHaveValue('');
  });

  it('should have required attribute on title field', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);

    expect(screen.getByLabelText(/title/i)).toHaveAttribute('required');
  });

  it('should have placeholder text for inputs', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);

    expect(screen.getByLabelText(/title/i)).toHaveAttribute(
      'placeholder',
      'Enter task title'
    );
    expect(screen.getByLabelText(/description/i)).toHaveAttribute(
      'placeholder',
      'Enter task description'
    );
  });
});
