-- Create task table (singular as per requirements)
CREATE TABLE IF NOT EXISTS task (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index for performance
CREATE INDEX IF NOT EXISTS idx_task_status ON task(status);
CREATE INDEX IF NOT EXISTS idx_task_created_at ON task(created_at DESC);

-- Insert sample data (optional)
INSERT INTO task (title, description, status) VALUES
  ('Complete project documentation', 'Write comprehensive documentation for the Todo app', 'pending'),
  ('Review pull requests', 'Review and merge pending PRs from team members', 'pending'),
  ('Update dependencies', 'Update all npm packages to latest versions', 'pending'),
  ('Write unit tests', 'Add unit tests for task service layer', 'pending'),
  ('Fix bug in login', 'Resolve authentication issue reported by users', 'pending');
