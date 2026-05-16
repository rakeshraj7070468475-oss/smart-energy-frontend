import { io } from "socket.io-client";

const socket = io("https://smart-energy-backend-s4yz.onrender.com");

export default socket;