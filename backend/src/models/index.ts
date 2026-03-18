export interface ITask {
  id?: number;
  title: string;
  description?: string;
  status: 'pending' | 'completed';
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IUser {
  id?: number;
  email: string;
  password: string;
  name: string;
  createdAt?: Date;
  updatedAt?: Date;
}
