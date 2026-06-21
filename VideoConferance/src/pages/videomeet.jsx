import { Badge, Button, IconButton, TextField } from '@mui/material';
import React, { useEffect, useRef, useState, } from 'react';
import { useNavigate } from "react-router-dom";
import { io } from 'socket.io-client';
import "../styles/videomeetStyle.css"
const peerConnections = {
  iceServers: [{ urls: "stun:stun1.l.google.com:19302" }]
}
import VideocamIcon from '@mui/icons-material/Videocam';
import VideocamOffIcon from '@mui/icons-material/VideocamOff';
import CallEnd from '@mui/icons-material/CallEnd';
import MicIcon from '@mui/icons-material/Mic';
import MicOffIcon from '@mui/icons-material/MicOff';
import ChatIcon from '@mui/icons-material/Chat';
import ScreenShareIcon from '@mui/icons-material/ScreenShare';
import StopScreenShareIcon from '@mui/icons-material/StopScreenShare'
import server from '../environment';
const server_url = server;
let connections = {};
export default function Videomeet() {
  var socketRef = useRef();
  let socketIdRef = useRef();
  let localVideoRef = useRef();
  let [audioAvaliable, setAudioAvaliable] = useState(true);
  let [videoAvaliable, setVideoAvaliable] = useState(true);
  let [video, setVideo] = useState();
  let [audio, setAudio] = useState();
  let [screenAvailable, setScreenAvailable] = useState();
  let [shareModel, setShareModel] = useState();
  let [screen, setScreen] = useState();
  let [messages, setMessages] = useState([]);
  let [message, setMessage] = useState("");
  let [newMessage, setNewMessage] = useState(0);
  let [username, setUsername] = useState("");
  let [askForUsername, setAskForUsername] = useState(true);
  const videoRef = useRef([]);
  let [videos, setVideos] = useState([]);
  let routeTo = useNavigate()


  const getPermission = async () => {
    try {
      const videoPermission = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoPermission) {
        setVideoAvaliable(true);
        console.log('Video permission granted');
      } else {
        setVideoAvaliable(false);
        console.log('Video permission denied');
      }

      const audioPermission = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (audioPermission) {
        setAudioAvaliable(true);
        console.log('Audio permission granted');
      } else {
        setAudioAvaliable(false);
        console.log('Audio permission denied');
      }

      if (navigator.mediaDevices.getDisplayMedia) {
        setScreenAvailable(true);
      } else {
        setScreenAvailable(false);
      }

      if (videoAvaliable || audioAvaliable) {
        const userMediaStream = await navigator.mediaDevices.getUserMedia({ video: videoAvaliable, audio: audioAvaliable });
        if (userMediaStream) {
          window.localStream = userMediaStream;
          if (localVideoRef.current) {
            localVideoRef.current.srcObject = userMediaStream;
          }
        }
      }
    } catch (error) {
      console.log(error);
    }
  }
  let getUserMediaSuccess = (Stream) => {
    try {
      window.localStream.getTracks().forEach(track => track.stop());
    } catch (error) {
      console.log(error);
    }
    window.localStream = Stream;
    if (localVideoRef.current) {
      localVideoRef.current.srcObject = Stream;
    }
    for (let id in connections) {
      if (id === socketIdRef.current) {
        continue;
      }
      connections[id].addStream(window.localStream);
      connections[id].createOffer().then((description) => {
        connections[id].setLocalDescription(description).then(() => {
          socketRef.current.emit("signal", id, JSON.stringify({ "sdp": connections[id].localDescription }))
        }).catch(e => console.log(e))
      })
    }
    Stream.getTracks().forEach(track => track.onended = () => {
      setVideo(false);
      setAudio(false);
      try {
        let tracks = localVideoRef.current.srcObject.getTracks()
        tracks.forEach(track => track.stop())
      } catch (e) {
        console.log(e);
      }

      let blackSilence = (...args) => new MediaStream([black(...args), silence()])
      window.localStream = blackSilence()
      localVideoRef.current.srcObject = window.localStream

      for (let id in connections) {
        connections[id].addStream(window.localStream);
        connections[id].createOffer().then((description) => {
          connections[id].setLocalDescription(description).then(() => {
            socketRef.current.emit("signal", id, JSON.stringify({ "sdp": connections[id].localDescription }))
          }).catch(e => console.log(e))
        })
      }
    })
  };
  const getUserMedia = () => {
    if (video && videoAvaliable || audio && audioAvaliable) {
      navigator.mediaDevices.getUserMedia({ video: video, audio: audio }).then(getUserMediaSuccess).then((Stream) => { }).catch((e) => { console.log(e) })
    } else {
      try {
        let tracks = localVideoRef.current.srcObject.getTracks();
        tracks.forEach(track => track.stop())
      } catch (error) {

      }
    }
  }
  useEffect(() => {
    if (video !== undefined && audio !== undefined) {
      getUserMedia()
    }
  }, [audio, video])
  const getMedia = () => {
    setVideo(videoAvaliable);
    setAudio(audioAvaliable);
   

  }
  useEffect(() => {
    getPermission();
  }, []);
  const gotMessageFromServer = (fromId, message) => {
    //TODO
    var signal = JSON.parse(message);
    if (fromId !== socketIdRef.current) {
      if (signal.sdp) {
        connections[fromId].setRemoteDescription(new RTCSessionDescription(signal.sdp)).then(() => {
          if (signal.sdp.type === "offer") {
            connections[fromId].createAnswer().then((description) => {
              connections[fromId].setLocalDescription(description).then(() => {
                socketRef.current.emit("signal", fromId, JSON.stringify({ "sdp": connections[fromId].localDescription }))
              }).catch(e => console.log(e))
            }).catch(e => console.log(e))
          }
        }).catch(e => console.log(e))
      }
      if (signal.ice) {
        connections[fromId].addIceCandidate(new RTCIceCandidate(signal.ice))
          .catch(e => console.log(e));
      }
    }
  }
  //TODO
  let addMessage = (sender,data,socketIdSender) => { 
         setMessages((prevMessages)=>[...prevMessages,{sender:sender,data:data }]);
         if(socketIdSender!==socketIdRef.current){
          setNewMessage((newMessage)=>newMessage+1);
         }

  }
  const connectToSocketServer = () => {
    socketRef.current = io.connect(server_url, { secure: false });
    socketRef.current.on("signal", gotMessageFromServer);
    socketRef.current.on("connect", () => {
      socketRef.current.emit("join-call", window.location.href);
      socketIdRef.current = socketRef.current.id;
      socketRef.current.on("chat-message", addMessage);
      socketRef.current.on("user-left", (id) => {
        setVideos((videos) => videos.filter((video) => video.socketId !== id))
      })
      socketRef.current.on('user-joined', (id, clients) => {
        clients.forEach((socketListId) => {

          connections[socketListId] = new RTCPeerConnection(peerConnections)
          // Wait for their ice candidate       
          connections[socketListId].onicecandidate = function (event) {
            if (event.candidate != null) {
              socketRef.current.emit('signal', socketListId, JSON.stringify({ 'ice': event.candidate }))
            }
          }

          // Wait for their video stream
          connections[socketListId].onaddstream = (event) => {
            console.log("BEFORE:", videoRef.current);
            console.log("FINDING ID: ", socketListId);

            let videoExists = videoRef.current.find(video => video.socketId === socketListId);

            if (videoExists) {
              console.log("FOUND EXISTING");

              // Update the stream of the existing video
              setVideos(videos => {
                const updatedVideos = videos.map(video =>
                  video.socketId === socketListId ? { ...video, stream: event.stream } : video
                );
                videoRef.current = updatedVideos;
                return updatedVideos;
              });
            } else {
              // Create a new video
              console.log("CREATING NEW");
              let newVideo = {
                socketId: socketListId,
                stream: event.stream,
                autoPlay: true,
                playsinline: true
              };

              setVideos(videos => {
                const updatedVideos = [...videos, newVideo];
                videoRef.current = updatedVideos;
                return updatedVideos;
              });
            }
          };


          // Add the local video stream
          if (window.localStream !== undefined && window.localStream !== null) {
            connections[socketListId].addStream(window.localStream)
          } else {
            let blackSilence = (...args) => new MediaStream([black(...args), silence()])
            window.localStream = blackSilence()
            connections[socketListId].addStream(window.localStream)
          }
        })

        if (id === socketIdRef.current) {
          for (let id2 in connections) {
            if (id2 === socketIdRef.current) continue

            try {
              connections[id2].addStream(window.localStream)
            } catch (e) { }

            connections[id2].createOffer().then((description) => {
              connections[id2].setLocalDescription(description)
                .then(() => {
                  socketRef.current.emit('signal', id2, JSON.stringify({ 'sdp': connections[id2].localDescription }))
                })
                .catch(e => console.log(e))
            })
          }
        }
      })
    })
  }
  const getDisplayMediaSuccess = (stream) => {
    try {
      window.localStream.getTracks().forEach(track => track.stop())
    } catch (error) {
      console.log(error);
    }
    window.localStream = stream;
    localVideoRef.current.srcObject = stream;
    for (let id in connections) {
      if (id === socketIdRef.current) continue;
      connections[id].addStream(window.localStream);
      connections[id].createOffer().then((description) => {
        connections[id].setLocalDescription(description).then(()=>{socketRef.current.emit("signal", id, JSON.stringify({ "sdp": connections[id].localDescription }))}).catch(e => console.log(e))
      }).catch(e => console.log(e))
    }

    stream.getTracks().forEach(track => track.onended = () => {
      setScreen(false)
      try {
        let tracks = localVideoRef.current.srcObject.getTracks()
        tracks.forEach(track => track.stop())
      } catch (e) {
        console.log(e);
      }
      let blackSilence = (...args) => new MediaStream([black(...args), silence()])
    window.localStream = blackSilence()
    localVideoRef.current.srcObject = window.localStream
    getUserMedia()
    })

  }




  const getDisplayMedia = () => {
    if (screen) {
      if (navigator.mediaDevices.getDisplayMedia) {
        navigator.mediaDevices.getDisplayMedia({ video: true, audio: true }).then(getDisplayMediaSuccess).then((stream)=>{ }).catch(e => console.log(e))
      }
    }
  }


  const connect = () => {
  if(username!==""){
    setAskForUsername(false);
    getMedia();
    connectToSocketServer()
  }

  }
let sendMessage = ()=>{
  socketRef.current.emit("chat-message",message ,username);
  setMessage("")
}


  useEffect(() => {
    if (screen) {
      getDisplayMedia();
    }
    else if(screen !=undefined){
       try {
        let tracks = localVideoRef.current.srcObject.getTracks()
        tracks.forEach(track => track.stop())
      } catch (e) {
        console.log(e);
      }
      getUserMedia();
    }
  }, [screen])

let handleEndCall = () => {
    try {
        if (localVideoRef.current && localVideoRef.current.srcObject) {
            let tracks = localVideoRef.current.srcObject.getTracks();
            tracks.forEach(track => track.stop());
            localVideoRef.current.srcObject = null;
        }
        for (let id in connections) {
            if (connections[id]) {
                connections[id].close(); 
                delete connections[id];  
            }
        }
        if (socketRef.current) {
            socketRef.current.disconnect(); 
        }

    } catch (error) {
        console.log("Error ending call:", error);
    } finally {
        // 4. Navigate back to the home page
        routeTo("/home");
    }
}


  let handleVideo = () => {
    setVideo(!video)
  }
  let handleAudio = () => {
    setAudio(!audio)
  }
  let handleScreen = () => {
    setScreen(!screen)
  }
  let silence = () => {
    let ctx = new AudioContext()
    let oscillator = ctx.createOscillator()
    let dst = oscillator.connect(ctx.createMediaStreamDestination())
    oscillator.start()
    ctx.resume()
    return Object.assign(dst.stream.getAudioTracks()[0], { enabled: false })
  }
  let black = ({ width = 640, height = 480 } = {}) => {
    let canvas = Object.assign(document.createElement("canvas"), { width, height })
    canvas.getContext('2d').fillRect(0, 0, width, height)
    let stream = canvas.captureStream()
    return Object.assign(stream.getVideoTracks()[0], { enabled: false })
  }

  return (
    <div>
      {askForUsername === true ? <div className='guestContainer'>
        <h3>Enter the Username</h3>
      <div className="connect"> <TextField id="outlined-basic" label="username" variant="outlined" value={username} onChange={(e) => {
          setUsername(e.target.value);
        }} />
        <Button variant="Contained" onClick={connect}>Connect</Button></div>
        <div className='guestVideo'>
          <video ref={localVideoRef} autoPlay muted ></video>
        </div>
      </div> : <div> <div className='conferanceContainer'>
        {shareModel===true?<div className="chatWindow">
        
                <div className="chatingDisplay">
                  {messages.length >0 ? messages.map((item,index)=>{
                    return(
                      <div key={index} className='chatMessage'>
                        <p>{item.sender} :  {item.data}</p>
                        
                      </div>
                    )

                  }):<h2>No Message is sent yet</h2>}
                </div>
                 <div className="sendMessage"><TextField value={message} id="outlined-basic" label="write here" variant="outlined" onChange={(e)=>{
                  setMessage(e.target.value);
                 }}/>
                 <Button variant="contained" onClick={sendMessage}>Send</Button></div>
                 
              
        </div> : <></>}
        <video className='userMeetVideo' ref={localVideoRef} autoPlay muted playsInline></video>
        <div className="buttonContainer" >
          <IconButton onClick={handleVideo}>{video === true ? <VideocamIcon /> : <VideocamOffIcon />}</IconButton>
          <IconButton style={{ color: "red" }} onClick={handleEndCall}><CallEnd /></IconButton>
          <IconButton onClick={handleAudio}>{audio === true ? <MicIcon /> : <MicOffIcon />}</IconButton>
          {screenAvailable === true ? <IconButton onClick={handleScreen}>{screen == false ? <ScreenShareIcon /> : <StopScreenShareIcon />}</IconButton> : <></>}
          <Badge badgeContent={newMessage} max={999} color='error'>
            <IconButton onClick={()=>{setShareModel(!shareModel)
              ;setNewMessage(0)
            }}><ChatIcon /></IconButton>
          </Badge>
        </div>

        <div className='remoteVideoPlayer'>{videos.map(video => (
          <div key={video.socketId}>
            <video
              autoPlay
              ref={(videoElement) => {
                if (videoElement && video.stream) {
                  videoElement.srcObject = video.stream;
                }
              }}
            ></video>
          </div>
        ))}</div>
      </div>

      </div>}
    </div>
  )
}
