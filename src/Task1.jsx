import { useRef } from "react";

function Task1() {
  const inputRef = useRef(null);

  function handleFocus() {
    inputRef.current.focus();
  }

  function handleDelete() {
    console.log(inputRef.current);
    inputRef.current.value = null;
  }

  return (
    <>
      <input
        type="text"
        ref={inputRef}
        placeholder="scrie ceva..."
        style={{ marginRight: "10px" }}
      />
      <button onClick={handleFocus} style={{ marginRight: "10px" }}>
        Focuseaza
      </button>
      <button
        onClick={() => {
          handleDelete();
          handleFocus();
        }}
      >
        Sterge si Focuseaza
      </button>
    </>
  );
}

export default Task1;
