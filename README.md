================================================================================

                                  ZOOM CLONE

================================================================================



A lightweight video conferencing web application built to replicate the core 

functionalities of Zoom. This project enables real-time video calling and 

instant text chatting between users using peer-to-peer (P2P) connections 

facilitated by Socket.io.



--------------------------------------------------------------------------------

FEATURES

--------------------------------------------------------------------------------

- Real-Time Video Calling: Smooth peer-to-peer video and audio streaming.

- Live Text Chat: Instant messaging within the meeting room alongside the call.

- Room-Based Meetings: Create unique meeting rooms or join existing ones via 

  a shared Room ID / URL.

- Media Controls: Toggle microphone (mute/unmute) and camera (on/off) during 

  an active call.

- Peer-to-Peer Signaling: Fast connection handshakes and real-time event 

  handling powered by Socket.io.



--------------------------------------------------------------------------------

TECH STACK

--------------------------------------------------------------------------------

- Frontend: HTML5, CSS3, JavaScript (update if using React/Vue/etc.)

- Backend: Node.js, Express.js,React.js

- Real-Time Communication: Socket.io (for signaling and live chat)

- Peer-to-Peer Media: WebRTC

--------------------------------------------------------------------------------

PREREQUISITES

--------------------------------------------------------------------------------

Before running this project locally, make sure you have the following installed:

- Node.js (v14 or higher recommended)

- npm (Node Package Manager)

- A modern web browser with camera and microphone permissions enabled



--------------------------------------------------------------------------------

INSTALLATION & SETUP

--------------------------------------------------------------------------------

1. Clone the repository:

   git clone <your-repository-url>



2. Navigate into the project directory:

   cd <your-project-folder>



3. Install the required dependencies:

   npm install



4. Start the server:

   npm start

   (or: node server.js)

5. set Production to False:

  in this location VideoConferance/src/environment.js
  
  set isProd to False 

6. Open your browser and visit:

   http://localhost:3000

--------------------------------------------------------------------------------

HOW IT WORKS

--------------------------------------------------------------------------------

1. A user creates or joins a meeting room using a unique Room ID.

2. Socket.io handles the signaling process, notifying existing participants 

   when a new user joins or leaves the room.

3. Once connected, peer-to-peer (P2P) connections are established directly 

   between users to stream audio and video with minimal latency.

4. Text messages sent in the chat panel are broadcast in real time to all 

   participants in the same room via Socket.io.



--------------------------------------------------------------------------------

USAGE

--------------------------------------------------------------------------------

1. Launch the application in your browser and allow camera/microphone access.

2. Share the generated Room ID or URL with another person (or open a second 

   browser tab to test locally).

3. Use the on-screen controls to mute/unmute audio, turn video on/off, or 

   leave the call.

4. Open the chat panel to send and receive real-time messages during the call.



--------------------------------------------------------------------------------

FUTURE ENHANCEMENTS

--------------------------------------------------------------------------------

- Screen sharing functionality

- User authentication and meeting scheduling

- call History


--------------------------------------------------------------------------------

LICENSE

--------------------------------------------------------------------------------

This project is open-source and available under the MIT License.
