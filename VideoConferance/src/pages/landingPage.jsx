
import { Link, useNavigate } from "react-router-dom";
import "../styles/landingPageStyle.css";
import { use } from "react";
import { Button } from "@mui/material";
export default function LandingPage() {
  let route = useNavigate();
  return (
    <div className="container">
      <div className="nav">   <div className="navHeader">
      <Button variant='text' onClick={()=>{route("/")}}><h2><span>Video</span> Conferance</h2></Button>
      </div>
      <div className="navList">
        <button onClick={()=>{route("/guest")}} >Join as Guest</button>
        <button onClick={()=>{route("/auth")}}>Register</button>
        <button onClick={()=>{route("/auth")}}>Login</button>
        </div></div>
   <div className="mainContainer">
    <div className="heroLeft">
      <h3><span>Connect</span> with loved ones</h3>
      <h5>cover a distance by Video Conferance</h5>
      <Button onClick={()=>{route("/home")}}>Get Started</Button>
    </div>
    <div className="heroRight">
      <img src="/mobile.png" alt="/" />
    </div>
   </div>
    </div>
  )
}
