import { useRef, useEffect, useState } from "react";
const colors = ["salmon", "gold", "khaki", "indigo"];

function Task6() {
  const canvasRef = useRef();

  useEffect(() => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.fillStyle = colors[0];
    ctx.beginPath();
    ctx.arc(100, 75, 50, 0, 2 * Math.PI);
    ctx.fill();
  }, []);

  function changeColor() {
    const ctx = canvasRef.current.getContext("2d");
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    ctx.fillStyle = randomColor;
    ctx.beginPath();
    ctx.arc(100, 75, 50, 0, 2 * Math.PI);
    ctx.fill();
  }
  return (
    <>
      <div>
        <canvas ref={canvasRef} width="200" height="150"></canvas>
      </div>
      <div style={{ marginLeft: "35px" }}>
        <button onClick={changeColor}>Schimba culoarea</button>
      </div>
    </>
  );
}

export default Task6;
