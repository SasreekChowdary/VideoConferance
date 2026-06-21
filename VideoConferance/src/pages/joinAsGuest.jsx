import React, { useState } from 'react'
import "../styles/joinAsguest.css"
import "../styles/landingPageStyle.css"
import { Button, TextField } from '@mui/material'
import { useNavigate } from 'react-router-dom'
export default function JoinAsGuest() {
    let route = useNavigate();
    let [roomcode,setRoomcode] = useState("")
    let [joinRoom ,setJoinRoom] = useState(false)
    let [createRoom ,setCreateRoom] = useState(false)
    let handleRoom=()=>{
        if(roomcode!==""){route(`/${roomcode}`);
        localStorage.setItem("token","");
    }
        
    }
  return (
    <div className='mainContainer'>
          <div className="nav">   <div className="navHeader">
        <Button variant='text' onClick={()=>{route("/")}}><h2><span>Video</span> Conferance</h2></Button>
      </div>
      <div className="navList">
        <button onClick={()=>{route("/auth")}}>Register</button>
        <button onClick={()=>{route("/auth")}}>Login</button>
        </div></div>
        <div className='heroRight'>
            <img src="/logo3.png" alt="" />
        </div>
       <div className="heroLeft">
         <div className="joinRoom">{joinRoom===true ?<div className="jroom">
            <TextField id="outlined-basic" label="Enter the room code" variant="outlined" value={roomcode} onChange={(e)=>{
                setRoomcode(e.target.value);
            }}/>
            <Button onClick={handleRoom}>Join Room</Button>
          </div>:<><Button variant='contained' onClick={()=>{setJoinRoom(!joinRoom)}}>Join Room</Button></>}</div>
          
<div className="createRoom">{createRoom ===true?<div className="croom">
            <TextField id="outlined-basic" label="Create a new room code" variant="outlined" value={roomcode} onChange={(e)=>{
                setRoomcode(e.target.value);
            }}/>
            <Button onClick={handleRoom}>Create Room</Button></div>:<><Button style={{display:'block'}} onClick={()=>{
                setCreateRoom(!createRoom);
            }}>Create Room</Button></>}</div>

         
        
         </div>
        
    </div>
  )
}
