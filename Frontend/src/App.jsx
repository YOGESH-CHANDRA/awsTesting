import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [availableItems, setAvailableItems] = useState([
    { id: 1, name: "Item 1" },
    { id: 2, name: "Item 2" },
    { id: 3, name: "Item 3" },
  ]);

  const [msg, setMsg] = useState("");

  console.log(msg);
  const [selectedItems, setSelectedItems] = useState([]);

  const handleDragStart = (e, item) => {
    e.dataTransfer.setData("itemId", item.id);
  };

  const handleDrop = (e, bucketType) => {
    e.preventDefault();
    const itemId = parseInt(e.dataTransfer.getData("itemId"), 10);

    let draggedItem;

    if (bucketType === "selected") {
      draggedItem = availableItems.find((item) => item.id === itemId);
      if (draggedItem) {
        setAvailableItems(availableItems.filter((item) => item.id !== itemId));
        setSelectedItems([...selectedItems, draggedItem]);
      }
    } else if (bucketType === "available") {
      draggedItem = selectedItems.find((item) => item.id === itemId);
      if (draggedItem) {
        setSelectedItems(selectedItems.filter((item) => item.id !== itemId));
        setAvailableItems([...availableItems, draggedItem]);
      }
    }
  };

  const allowDrop = (e) => e.preventDefault();

  useEffect(() => {
    fetch("http://localhost:3001/api")
      .then((res) => res.json())
      .then((data) => {
        setMsg(data.message);
      })
      .catch((e) => console.log(e));
  });
  return (
    <>
      <div
        style={{ display: "flex", justifyContent: "space-around", padding: 20 }}
      >
        {/* Available Items */}
        <div
          onDrop={(e) => handleDrop(e, "available")}
          onDragOver={allowDrop}
          style={{
            width: 200,
            minHeight: 200,
            padding: 10,
            border: "2px dashed #aaa",
            borderRadius: 8,
            backgroundColor: "#f9f9f9",
          }}
        >
          <h4>Available Items</h4>
          {availableItems.map((item) => (
            <div
              key={item.id}
              draggable
              onDragStart={(e) => handleDragStart(e, item)}
              style={{
                padding: 8,
                margin: "4px 0",
                backgroundColor: "#add8e6",
                borderRadius: 4,
                cursor: "grab",
                textAlign: "center",
              }}
            >
              {item.name}
            </div>
          ))}
        </div>

        {/* Selected Items */}
        <div
          onDrop={(e) => handleDrop(e, "selected")}
          onDragOver={allowDrop}
          style={{
            width: 200,
            minHeight: 200,
            padding: 10,
            border: "2px dashed #aaa",
            borderRadius: 8,
            backgroundColor: "#f0fff0",
          }}
        >
          <h4>Selected Items</h4>
          {selectedItems.map((item) => (
            <div
              key={item.id}
              draggable
              onDragStart={(e) => handleDragStart(e, item)}
              style={{
                padding: 8,
                margin: "4px 0",
                backgroundColor: "#90ee90",
                borderRadius: 4,
                cursor: "grab",
                textAlign: "center",
              }}
            >
              {item.name}
            </div>
          ))}
        </div>
      </div>
      <div
        style={{
          padding: "8px",
          margin: "4px 0",
          backgroundColor: "#961b2bff",
          borderRadius: 4,
          cursor: "grab",
          textAlign: "center",
        }}
      >
        {msg}
      </div>
    </>
  );
}

export default App;
