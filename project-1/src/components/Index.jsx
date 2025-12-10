import React, { useState } from "react";
import "./Styles.css";
import data from "./data";

const Index = () => {
  const [selected, setSelected] = useState(null);
  const [enableMultiSelection, setEnableMultiSelection] = useState(false);
  const [multiple, setMultiple] = useState([]);

  const handleSingleSelection = (id) => {
    setSelected(selected === id ? null : id);
  };

  const handleMultiSelection = (id) => {
    setMultiple((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="wrapper">
      <button onClick={() => setEnableMultiSelection(!enableMultiSelection)}>
        {enableMultiSelection ? "Disable" : "Enable"} Multi Selection
      </button>

      <div className="accordian">
        {data.map((item) => (
          <div key={item.id} className="item">
            <div
              className="title"
              onClick={() =>
                enableMultiSelection
                  ? handleMultiSelection(item.id)
                  : handleSingleSelection(item.id)
              }
            >
              <h3>{item.question}</h3>
              <span>
                {enableMultiSelection
                  ? multiple.includes(item.id)
                    ? "-"
                    : "+"
                  : selected === item.id
                  ? "-"
                  : "+"}
              </span>
            </div>

            {(enableMultiSelection
              ? multiple.includes(item.id)
              : selected === item.id) && (
              <div className="content">{item.answer}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Index;
