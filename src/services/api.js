import axios from "axios";

const api = axios.create({
  baseURL:"https://smart-energy-backend-s4yz.onrender.com/api",
});



export default api;