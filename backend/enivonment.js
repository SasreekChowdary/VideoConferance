let IS_PROD = true;
const fserver = IS_PROD ?
  "https://videoconferancefrontend.onrender.com":"http://localhost:5172"
export default fserver;