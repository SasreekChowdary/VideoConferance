let IS_PROD = true;
const server = IS_PROD ?
  "https://videoconferancebackend.onrender.com":"http://localhost:8080"
export default server;