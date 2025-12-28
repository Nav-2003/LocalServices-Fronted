import { io } from "socket.io-client";
const Api=import.meta.env.VITE_BACKEND_API;

const socket = io({
	path:"/api/socket.io",
	transport:["websocket","polling"],
	withCredentials:true
})

export default socket;
