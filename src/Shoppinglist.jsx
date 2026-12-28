import "./style.css";
import { useState } from "react";

export default function Shoppinglist() {
  const [array, setArray] = useState([]);
  const [value, setValue] = useState("");

  function addItem(event) {
    event.preventDefault();
    if (value.trim() === "") {
      return;
    }
    const newItem = {
      id: crypto.randomUUID(),
      name: value,
      bought: false,
    };
    setArray((beforeArray) => [...beforeArray, newItem]);
    setValue("");
  }
  function deleteItem(id) {
    setArray((beforeArray) => beforeArray.filter((item) => item.id !== id));
  }
  return (
    <div className="one">
      <h1>Shopping list</h1>
      <div className="data">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Add an Item..."
        />
        <button onClick={addItem}>Add</button>
      </div>
      <div className="results">
        {array.length === 0 ? (
          <p className="empty">Array is empty</p>
        ) : (
          array.map((i) => (
            <div key={i.id}>
              <input
                type="checkbox"
                checked={i.bought}
                onChange={() =>
                  setArray((items) =>
                    items.map((item) =>
                      item.id === i.id ? { ...item, bought: !item.bought } : item,
                    ),
                  )
                }
              />

              <p className={i.bought ? "bought" : ""}>{i.name}</p>
              <button onClick={() => deleteItem(i.id)}>✕</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
