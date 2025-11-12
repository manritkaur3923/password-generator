import { useCallback, useEffect, useState, useRef } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [numAllow, setNumAllow] = useState(false);
  const [charAllow, setCharAllow] = useState(false);
  const [password, setPassword] = useState("");

  const [copied, setCopied] = useState(false)
  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "QWERTYUIOPLKJHGFDSAZXCVBNMqwetryuioplkjhgfdsazxcvbnm";
    if (numAllow) str += "1234567890";
    if (charAllow) str += "!@#$%^&*(){}|~?><";
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass)
  }, [setPassword, length, numAllow, charAllow]);

  const copyPassword = useCallback(()=> {
    setCopied(true)
    passwordRef.current?.select()
    navigator.clipboard.writeText(password)
  }, [password])
  
  useEffect(()=>{setCopied(false)}, [password])
  useEffect(()=>{passwordGenerator()},[length, numAllow, charAllow])

  return (
    <div className="w-screen h-screen">
      <div className="w-full max-w-md mx-auto rounded-lg px-9 items-center  text-center py-3 bg-gray-800">
        <h1 className="text-center my-4">Password Generator</h1>
        <div className="flex rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            ref={passwordRef}
            value={password}
            placeholder="Password"
            className="bg-white text-black w-full  py-1 px-3 outline-none "
            readOnly
          />
          <button className="bg-blue-700 text-white px-3 py-0.5 shrink-0" onClick={copyPassword}>{copied ? "Copied!" : "Copy Password"}</button>
        </div>
        <div>
          <input
            type="range"
            min={8}
            max={30}
            value={length}
            className="cursor-pointer"
            onChange={(e) => {
              setLength(e.target.value);
            }}
          />
          <label>Length: {length}</label>
        </div>
        <div>
          <input 
          type="checkbox"
          defaultChecked={numAllow}
          id="numberInput"
          onChange={()=>{setNumAllow(prev => !prev )}}
          />
          <label>Numbers</label>
        </div>
        <div>
          <input 
          type="checkbox" 
          defaultChecked={charAllow}
          onChange={()=> {
            setCharAllow(prev => !prev )
          }}
          
          />
          <label>Characters</label>
        </div>
      </div>
    </div>
  );
}

export default App;
