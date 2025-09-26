// src/components/TaskForm.tsx
import React, { useState } from "react";

interface Props {
  onCreate: (payload: { title: string; description?: string }) => Promise<void>;
}

const TaskForm: React.FC<Props> = ({ onCreate }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true);
    try {
      await onCreate({ title: title.trim(), description: description.trim() || undefined });
      setTitle("");
      setDescription("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit} style={{ marginBottom: 16 }}>
      <div>
        <input placeholder="Task title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      </div>
      <div>
        <input placeholder="Description (optional)" value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>
      <button type="submit" disabled={submitting} style={{ marginTop: 8 }}>
        {submitting ? "Adding..." : "Add Task"}
      </button>
    </form>
  );
};

export default TaskForm;
