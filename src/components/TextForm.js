import React from "react";
import { useState } from "react";

export default function TextForm() {
  const [text, setText] = useState("");
  
  const handleUpClick = ()=>{
    let newText = text.toUpperCase();
    setText(newText);
  }
  const handleOnChange = (event)=>{
    setText(event.target.value);
  }
  const handleLowerCase = ()=>{
    let newText = text.toLowerCase();
    setText(newText);
  }
  const handleCapitalizeClick = ()=>{
    let newText = text.trim().toLowerCase().split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
    setText(newText);
  }
  const handleClearClick = ()=>{
    setText("");
  }
  const handleRemoveSpaceClick = ()=>{
    let newText = text.trim().split(" ").join("");
    setText(newText);
  }
  const handleCopyTextClick = async ()=>{
    try {
      await navigator.clipboard.writeText(text);
      alert("Text copied");
      setText("");
    } catch (error) {
      console.error(error);
    }
  }
  
  
  return (
    <>
    <div className="container">
      <div className="form-field">
        <label htmlFor="fieldTextarea" className="form-label">
          Write your text here
        </label>
        <textarea
          className="form-control"
          id="fieldTextarea"
          rows="10"
          value={text}
          onChange={handleOnChange}
        /> 
        <button className="btn btn-primary my-3 mx-3"  onClick={handleUpClick}>
          change To Uppercase
        </button>
         <button className="btn btn-primary my-3 mx-3" onClick={handleLowerCase}>
          change To Lowercase
        </button>
         <button className="btn btn-primary my-3 mx-3" onClick={handleCapitalizeClick}>
          Capitalize Text
        </button>
         <button className="btn btn-primary my-3 mx-3" onClick={handleClearClick}>
          Clear Text
        </button>
         <button className="btn btn-primary my-3 mx-3" onClick={handleRemoveSpaceClick}>
          Remove Spaces
        </button>
         <button className="btn btn-primary my-3 mx-3" onClick={handleCopyTextClick}>
          Copy Text
        </button>
      </div>
    </div>
    
    <div className="container">
        <h2>Text summary</h2>
        <p>{text.trim().split(" ").length} words and {text.length} latters</p>
        <h2>preview</h2>
        <h4>It will take approx {0.008 * text.trim().split(" ").length} minutes to read this</h4>
        <p> {text} </p>
    </div>

    </>
  );
}
