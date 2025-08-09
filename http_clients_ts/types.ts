export interface Issue {
  id: string;
  title: string;
  status: string;
  estimate: number;
}

export interface Project {
  id: string;
  title: string;
  completed: boolean;
  assignees: number;
}
