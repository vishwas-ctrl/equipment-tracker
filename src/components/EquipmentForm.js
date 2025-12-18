import { useEffect, useState } from "react";
import axios from "axios";

const initialState = {
  name: "",
  type: "",
  status: "",
  lastCleaned: ""
};

export default function EquipmentForm({ fetchEquipment, editingItem, setEditingItem }) {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (editingItem) setForm(editingItem);
  }, [editingItem]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.type || !form.status) {
      alert("All fields required");
      return;
    }

    if (editingItem) {
      await axios.put(
        `http://localhost:5000/api/equipment/${editingItem.id}`,
        form
      );
    } else {
      await axios.post("http://localhost:5000/api/equipment", form);
    }

    setForm(initialState);
    setEditingItem(null);
    fetchEquipment();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <select
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
      >
        <option value="">Type</option>
        <option>Machine</option>
        <option>Vessel</option>
        <option>Tank</option>
        <option>Mixer</option>
      </select>

      <select
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value })}
      >
        <option value="">Status</option>
        <option>Active</option>
        <option>Inactive</option>
        <option>Under Maintenance</option>
      </select>

      <input
        type="date"
        value={form.lastCleaned}
        onChange={(e) => setForm({ ...form, lastCleaned: e.target.value })}
      />

      <button type="submit">
        {editingItem ? "Update" : "Add"}
      </button>
    </form>
  );
}
