import { useRef, useEffect, useState } from "react";

function Task4() {
  const divRef = useRef();
  const [divHeight, setDivHeight] = useState(0);
  const [inputText, setInputText] = useState();

  useEffect(() => {
    console.log(divRef.current);
    setDivHeight(divRef.current.getBoundingClientRect().height);
  }, [inputText]);

  return (
    <>
      <input type="text" onChange={(e) => setInputText(e.target.value)} />
      <div style={{ backgroundColor: "bisque" }} ref={divRef}>
        {inputText}
      </div>
      <p>{divHeight}</p>
    </>
  );
}

export default Task4;
