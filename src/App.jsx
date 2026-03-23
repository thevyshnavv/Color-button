import React, { useState } from 'react'

function App() {
  const [color,setColor] = useState("gray")
  return (
    <div style={{display:"flex", flexDirection:'column', justifyContent:'center'}}>
      <div style={{display:'flex', gap:'100px', margin:'10px'}}>
        <div style={{height:"30px",width:"60px", background:"red"}} onClick={()=>setColor("red")}></div>
        <div style={{height:"30px",width:"60px", background:"blue"}} onClick={()=>setColor("blue")}></div>
        <div style={{height:"30px",width:"60px", background:"green"}} onClick={()=>setColor("green")}></div>
        <div style={{height:"30px",width:"60px", background:"yellow"}} onClick={()=>setColor("yellow")}></div>
        <div style={{height:"30px",width:"60px", background:"brown"}} onClick={()=>setColor("brown")}></div>
        <div style={{height:"30px",width:"60px", background:"gray"}} onClick={()=>setColor("gray")}></div>
        <div style={{height:"30px",width:"60px", background:"white"}} onClick={()=>setColor("white")}></div>
      </div>
      <div style={{height:"500px",width:"1000px",border:'1px solid', margin:'10px', backgroundColor:color}}>

      </div>
    </div>
  )
}

export default App