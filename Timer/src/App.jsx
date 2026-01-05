import React from 'react'
import { useState , useEffect } from 'react'

const App = () => {

  const [seconds, setSeconds] = useState(0);

  const [isRunning, setisRunning] = useState(false);


  useEffect(() => {


    let timer 
    if(isRunning){
      timer = setInterval(()=>{
        setSeconds((prev)=> prev = prev + 1)
      },1000);
    }

  
    return () => {
      clearInterval(timer);
    }
  }, [isRunning])
  

  let hours = Math.floor(seconds/3600);
  let minutes = Math.floor((seconds % 3600)/60);
  let sec = Math.floor(seconds % 60);
  
 

  return (
    <div id='timer'>
      <h1>T I M E R</h1>
      <h1>{String(hours).padStart(2,0)} : {String(minutes).padStart(2,0)} : {String(sec).padStart(2,0)}</h1>

      {/* <button onClick={()=>{
        setisRunning(true);
      }}
      >START</button>
      <button onClick={()=>{
        setisRunning(false);
      }}
      >STOP</button> */}

      <div className="buttons">
        <button className="start"
        onClick={()=>{
          setisRunning((prev)=> !prev)
        }}
        
        style={{backgroundColor : isRunning ? "red" : "green"  }}
        
        >{isRunning ? "STOP" : "START"}</button>


      <button className='reset' 
        onClick={()=>{
        setSeconds(0);
        setisRunning(false);
      }}>RESET</button>
      </div>
    </div>
  )
}

export default App