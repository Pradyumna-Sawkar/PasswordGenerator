import { useState, useCallback, useEffect, useRef} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed,setNumberAllowed]=useState(false);
  const [charaters,setCharacters] = useState(false);
  const [password,setPassword] = useState("");

  const passwordRef= useRef(null)

  const passwordGenerator = useCallback(()=>{
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllowed) str+="0123456789"
    if(charaters) str+="!@#$%^&*()"

    for(let i=1;i<=length;i++){
      let char= Math.floor(Math.random() * str.length+1)
      pass+=str.charAt(char)

    }
    setPassword(pass)
  }
    ,[length,numberAllowed,charaters,setPassword])

  const copyPasswordToClipboard= useCallback(()=>{
    passwordRef.current?.select()   // ? means select it optionally:- if text present then select if not leabe it as it is
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect(()=>{passwordGenerator()},[length,numberAllowed,charaters])

  return (
    <>
      <div className=' max-w-md mx-auto shadow-md rounded-lg text-orange-600 bg-gray-700 my-7 px-10 w-500'>
          <h1 className='text-white text-center'>Password Generator</h1>
          <div className=''>
            <input 
            className='bg-white rounded-lg my-5 w-80' 
            type="text" value={password} 
            placeholder='Password'
            readOnly
            ref={passwordRef}>

            </input>
            <button className='px-1.4 py-0.5 bg-blue-700 text-amber-50 rounded hover:bg-blue-950'
            onClick={copyPasswordToClipboard}>
              Copy
            </button>
            <div className='flex text-sm '>
              <div className='flex items-center gap-x-1 '>
                <input 
                type='range'
                value={length}
                min={8}
                max={100}
                className='cursor-pointer'
                onChange={(e)=>{setLength(e.target.value)}}>
                </input>
                  <label>Length: {length} </label>

              </div>
              <div className='flex items-center gap-x-1 '>
                <input 
                type='checkbox'
                value={numberAllowed}
                className='ml-2'
                id='numberInput'
                onChange={()=>{setNumberAllowed((prev) => !prev)}}>

                </input>
                <label htmlFor='numberInput'>Numbers</label>

              </div>
              <div className='flex items-center gap-x-1'>
                <input 
                type='checkbox'
                value={charaters}
                className='ml-2'
                id='characterInput'
                onChange={()=>{setCharacters((prev) => !prev)}}
                >

                </input>
                <label htmlFor='characterInput'>Characters </label>

              </div>
            </div>
          </div>
      </div>
    </>
  )
}

export default App
