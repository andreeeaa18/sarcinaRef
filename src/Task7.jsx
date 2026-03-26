import { use, useEffect, useRef, useState } from "react";

function Task7() {
  const inputRef = useRef("");
  const [messages, setMessages] = useState([]);
  const [scrollHeight, setScrollHeight] = useState(0);

  useEffect(() => {
    inputRef.current.scrollTo(0, scrollHeight);
  }, [messages]);

  console.log(messages);

  return (
    <>
      <input
        type="text"
        onChange={(e) => {
          setScrollHeight((prev) => prev + 20);
          setMessages([...messages, e.target.value]);
        }}
      />
      <div
        style={{
          height: "80px",
          overflow: "auto",
          width: "160px",
          background: "beige",
          marginTop: "10px",
        }}
        ref={inputRef}
      >
        {messages.map((message, idx) => (
          <div style={{ height: "20px", color: "black" }} key={idx}>
            {message}
          </div>
        ))}
      </div>
    </>
  );
}

export default Task7;
