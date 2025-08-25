import React, { useState } from "react";

function Table({ data, deleteItem, editItem }) {
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState({ name: "", category: "", year: "" });

  const handleSave = (index) => {
    editItem(index, editData);
    setEditIndex(null);
  };

  return (
    <table className="custom-table">
      <thead>
        <tr>
          <th>S.no</th>
          <th>Name</th>
          <th>Category</th>
          <th>Year</th>
          <th>Edit Entry</th>
          <th>Delete Entry</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item, index) => (
          <tr key={index}>
            <td>{index + 1}</td>
            <td>
              {editIndex === index ? (
                <input
                  type="text"
                  value={editData.name}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                />
              ) : (
                item.name
              )}
            </td>
            <td>
              {editIndex === index ? (
                <input
                  type="text"
                  value={editData.category}
                  onChange={(e) => setEditData({ ...editData, category: e.target.value })}
                />
              ) : (
                item.category
              )}
            </td>
            <td>
              {editIndex === index ? (
                <input
                  type="number"
                  value={editData.year}
                  onChange={(e) => setEditData({ ...editData, year: e.target.value })}
                />
              ) : (
                item.year
              )}
            </td>
            <td>
              {editIndex === index ? (
                <button onClick={() => handleSave(index)}>💾 Save</button>
              ) : (
                <button
                  onClick={() => {
                    setEditIndex(index);
                    setEditData(item);
                  }}
                >
                  ✏️ Edit
                </button>
              )}
            </td>
            <td>
              <button onClick={() => deleteItem(index)}>❌ Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Table;
