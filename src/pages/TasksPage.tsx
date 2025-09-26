// src/pages/TasksPage.tsx
import React, { useEffect, useState } from "react";
import { Task } from "../types";
import { getTasks, createTask, updateTask, deleteTask } from "../api/tasks";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

const TasksPage: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data: any = await getTasks();
      setTasks(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (payload: {
    title: string;
    description?: string;
  }) => {
    const newTask = await createTask(payload);
    setTasks((s: any) => [newTask, ...s]);
  };

  const handleUpdate = async (id: string, patch: Partial<Task>) => {
    const updated: any = await updateTask(id, patch);
    setTasks((s: any) =>
      s.map((t: any) => (t._id === updated._id ? updated : t))
    );
  };

  const handleDelete = async (id: string) => {
    await deleteTask(id);
    setTasks((s) => s.filter((t) => t._id !== id));
  };

  return (
    <div style={{ maxWidth: 800, margin: "16px auto" }}>
      <h2>Tasks</h2>
      <TaskForm onCreate={handleCreate} />
      {loading ? (
        <p>Loading...</p>
      ) : (
        <TaskList
          tasks={tasks}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};

export default TasksPage;
