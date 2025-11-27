import logo from './logo.svg';
import './App.css';
import io, { connect } from "socket.io-client";
import { useState } from 'react';


const socket = io("http://172.105.42.17:5000/",
 { headers: {  "user-agent": "Custom Ws Client" }}
  )

function App() {

  
//ocket.on("sever",  data => {/*setsignal(data)*/ sigraa(data) } )
//ocket.on(code,  data => {_Runsig(data);setsignal(data) } )
//ocket.on(chatkey,  data => {setonversation([...conversation,data])} )


const [test, settest] = useState()
const [uid, setuid] = useState("")
const [time, settime] = useState("")
const [qst, setqst] = useState([])
const [an, setan] = useState([])


socket.on("connect", ()=> {  setuid(socket.id) } )

socket.on("disconnect", ()=> {
//setserverip(0)
//alert(`connection successful with id ${socket.id}`)
} )
  const ans_opt = ["A","B","C","D"]
function r(){ 
    return(ans_opt[Math.floor(Math.random() * ans_opt.length)])
  }
function _ans(i) {
  const _filterd = i.map(sr => {
  // Use destructuring to pull out 'id' and 'name' 
  // and put all other properties into 'restOfProperties'
  const { question,options, ...restOfProperties } = sr;
  
  // Return only the 'restOfProperties', which is the new object 
  // without 'id' and 'name'.
  return restOfProperties;
});

const peopleWithWow = _filterd.map(qss => {
  return {
    ...qss, // Copy all existing properties (name, age)
    answer: r()    // Add the new property
  };
})
//return peopleWithWow
socket.emit("score",[...peopleWithWow,{id:uid}])
}

socket.on("Ai",  data => { settest(data) } )
socket.on(uid,  data => {  } )
socket.on(uid+"close",  data => {  } )
socket.on(uid+"time",  data => { settime(data) } )
socket.on(uid+"question",  data => { setqst(data); } )
socket.on(uid+"answer",  data => { setan(data); } )

function closeCurrentTab () {
        window.close('', '_parent', '');
    };


  // To send a private message to a specific user (using their unique socket ID as a room)
  
  socket.on("privateMessage", (data) => {
    alert(JSON.stringify(data))
    // Emits to a specific socket ID (which is automatically a room of its own)
    io.to(data.recipientSocketId).emit("privateMessage", data.message);
  });

const temp_user_data = {
		"userid": uid,
		"fullname": "Jane",
		"email": "jane@gmail.com",
		"phone": "+23490326232559",
		"api_key": "K6TYgHNI0eavnFopNbO5ZKqA0odUfRR4TkENCsqD"
	}


function _send(drr){  socket.emit("userid",drr) }
function _getqs(){  socket.emit("question",uid) }

  return (
    <div id="main" >
      <center>
      <div>{uid}</div>
      <div>{time}</div>
      <div>{JSON.stringify(qst)}</div>
      <br/><br/><br/>
      <div>{JSON.stringify(an)}</div>
        <div style={{height:"20px"}} ></div>
      <div><textarea></textarea></div>
      <div><button onClick={e=> _send(temp_user_data)} >Send</button></div>
      <div><button onClick={e=>socket.emit("time",uid)} >Time</button></div>
      <div><button onClick={e=> _getqs() } >Get QS</button></div>
      <div><button onClick={e=> _ans(qst) } >Get Ans</button></div>
      </center>
    </div>
  );

}

export default App;
 