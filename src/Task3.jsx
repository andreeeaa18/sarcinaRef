import { useRef, useState } from "react";

function Task3() {
  const [startTime, setStartTime] = useState(null);
  const [now, setNow] = useState(null);
  const intervalRef = useRef(null);

  function handleStart() {
    const time = Date.now();
    setStartTime(time);
    setNow(time);

    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setNow(Date.now());
    }, 10);
  }

  function handleStop() {
    clearInterval(intervalRef.current);
  }

  function handleReset() {
    clearInterval(intervalRef.current);
    setStartTime(null);
    setNow(null);
  }

  let seconds = 0;
  if (startTime != null && now != null) {
    seconds = (now - startTime) / 1000;
  }
  return (
    <>
      <div style={{ marginBottom: "10px", marginLeft: "5px" }}>
        <p>{seconds.toFixed(2)}</p>
      </div>
      <div>
        <button onClick={handleStart} style={{ marginRight: "10px" }}>
          Start
        </button>
        <button onClick={handleStop} style={{ marginRight: "10px" }}>
          Stop
        </button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </>
  );
}

export default Task3;
