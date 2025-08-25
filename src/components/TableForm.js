import React, { useState } from "react";

function TableForm({ addItem }) {
  const [form, setForm] = useState({ name: "", category: "", year: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.category || !form.year) return;
    addItem(form);
    setForm({ name: "", category: "", year: "" });
  };

  return (
    <form className="table-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        type="text"
        placeholder="Enter Category"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      />
      <input
        type="number"
        placeholder="Enter Year"
        value={form.year}
        onChange={(e) => setForm({ ...form, year: e.target.value })}
      />
      <button type="submit">➕ Add Item</button>
    </form>
  );
}

export default TableForm;
