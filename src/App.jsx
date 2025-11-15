import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(8);
  const [isNumbers, setIsNumbers] = useState(false);
  const [isCharacters, setIsCharacters] = useState(false);

  const passwordGenerator = ()=> {
    let pswd = "";
    let str = "ABCDEFGHIEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if(isNumbers) str += "0123456789";
    if(isCharacters) str += "~!@#$%^&*()_+{}[]-=`";

    for(let i = 0; i < length; i++) {
      const indx = Math.floor(Math.random()* str.length);

      pswd += str[indx];
    }

    setPassword(pswd);
  } 

  useEffect(()=>{
    passwordGenerator();
  }, [length, isNumbers, isCharacters]);

  const passwordRef = useRef(null);

  const copyPassword = ()=> {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }

  return(
    <div className="mainContainer">
      <h1>Password Generator</h1>
      <div className="password">
        <input type="text" value={password} ref={passwordRef}/>
        <button onClick={copyPassword}>Copy</button>
      </div>
      <div className="bottomSection">
      <label htmlFor="length">
        <input type="range" id="length" min={8} max={100} value={length} onChange={(e)=> setLength(e.target.value)}/>
        Length {length}
      </label>
      <label htmlFor="numbers">
        <input type="checkbox" id="numbers" checked={isNumbers} onChange={()=> setIsNumbers((prev)=> !prev)}/>
        Numbers
      </label>
      <label htmlFor="characters">
        <input type="checkbox" id="characters" checked={isCharacters} onChange={()=> setIsCharacters((prev)=> !prev)}/>
        Characters
      </label>  
      </div>
    </div>
  )
}

export default App;