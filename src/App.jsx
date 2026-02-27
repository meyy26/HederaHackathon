import { useRef, useState } from "react";
import "./App.css";

export default function App() {
  const editorRef = useRef(null);
  const [content, setContent] = useState("");

  const handleInput = () => {
    setContent(editorRef.current.innerText);
  };

  return (
    <div className="page">
      <div className="editor-container">
        <div
          ref={editorRef}
          className="editor"
          contentEditable
          spellCheck="true"
          onInput={handleInput}
        ></div>
      </div>
    </div>
  );
}
