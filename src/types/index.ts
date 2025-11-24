export type Department = 
  | 'Engineering'
  | 'Marketing'
  | 'HR'
  | 'Finance'
  | 'Sales'
  | 'Operations'
  | 'Legal'
  | 'IT Support'
  | 'Customer Service'
  | 'Research & Development'
  | 'Productivity';

export interface User {
  id: string;
  name: string;
  email: string;
  department: Department;
  avatar?: string;
}

export interface AITool {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  department: Department[];
  component?: React.ComponentType;
}

export interface ToolStack {
  department: Department;
  tools: AITool[];
}

