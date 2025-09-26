// src/components/TaskList.tsx
import React from "react";
import { Task } from "../types";
import TaskItem from "./TaskItem";

interface Props {
  tasks: Task[];
  onUpdate: (id: string, patch: Partial<Task>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const TaskList: React.FC<Props> = ({ tasks, onUpdate, onDelete }) => {
  if (tasks.length === 0) return <p>No tasks yet.</p>;

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {tasks.map((t) => (
        <li key={t._id} style={{ marginBottom: 8 }}>
          <TaskItem task={t} onUpdate={onUpdate} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  );
};

export default TaskList;
