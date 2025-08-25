import React, { useState } from "react";
import Table from "./components/Table";
import TableForm from "./components/TableForm";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [data, setData] = useState([
    { name: "HTML", category: "Web", year: 1993 },
    { name: "Java", category: "Programming", year: 1995 },
    { name: "JavaScript", category: "Web", year: 1995 },
    { name: "MongoDB", category: "Database", year: 2007 },
    { name: "Python", category: "Programming", year: 1991 },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const addItem = (item) => {
    setData([...data, item]);
  };

  const deleteItem = (index) => {
    const updated = [...data];
    updated.splice(index, 1);
    setData(updated);
  };

  const editItem = (index, updatedItem) => {
    const updated = [...data];
    updated[index] = updatedItem;
    setData(updated);
  };

  const filteredData = data.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <h1>📊 Table Filter</h1>
      <TableForm addItem={addItem} />
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <Table data={filteredData} deleteItem={deleteItem} editItem={editItem} />
    </div>
  );
}

export default App;
