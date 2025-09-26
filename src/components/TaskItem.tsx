// src/components/TaskItem.tsx
import React, { useState } from "react";
import { Task } from "../types";

interface Props {
  task: Task;
  onUpdate: (id: string, patch: Partial<Task>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const TaskItem: React.FC<Props> = ({ task, onUpdate, onDelete }) => {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");
  const [saving, setSaving] = useState(false);

  const toggleComplete = async () => {
    await onUpdate(task._id!, { completed: !task.completed });
  };

  const save = async () => {
    setSaving(true);
    try {
      await onUpdate(task._id!, { title, description });
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ border: "1px solid #eee", padding: 8, borderRadius: 4 }}>
      {!editing ? (
        <div>
          <input type="checkbox" checked={!!task.completed} onChange={toggleComplete} />
          <strong style={{ marginLeft: 8 }}>{task.title}</strong>
          <div style={{ fontSize: 13, color: "#555" }}>{task.description}</div>
          <div style={{ marginTop: 6 }}>
            <button onClick={() => setEditing(true)}>Edit</button>
            <button onClick={() => onDelete(task._id!)} style={{ marginLeft: 8 }}>
              Delete
            </button>
          </div>
        </div>
      ) : (
        <div>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
          <input value={description} onChange={(e) => setDescription(e.target.value)} style={{ marginLeft: 8 }} />
          <div style={{ marginTop: 6 }}>
            <button onClick={save} disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </button>
            <button onClick={() => setEditing(false)} style={{ marginLeft: 8 }}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskItem;
