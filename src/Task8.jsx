import { useRef, useEffect, useState } from "react";

function Task8() {
  const divRef = useRef();
  const [inside, setInside] = useState(false);

  useEffect(() => {
    function handleClick(e) {
      divRef.current.contains(e.target) ? setInside(true) : setInside(false);
    }

    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <>
      <div ref={divRef} style={{ height: "40px", backgroundColor: "bisque" }}>
        <div style={{ marginLeft: "5px" }}>
          {inside ? "Inauntru" : "In afara"}
        </div>
      </div>
    </>
  );
}

export default Task8;
