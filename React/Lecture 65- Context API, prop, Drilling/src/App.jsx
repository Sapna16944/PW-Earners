import "./App.css";
import React from "react";
// import {useContext} from "react";
import {use} from "react";
import {UserContext} from "./main";
import Navbar from "./components/Navbar";
import ChangeTheme from "./components/ChangeTheme";

function GrandChild() {
  // const value=useContext(UserContext);
  const value=use(UserContext);
  console.log(value);
  return (
    <div  style={{backgroundColor:"red", padding:"20px"}}>
      <h2>Grand Child-{value} </h2>
    </div>
  );
}

function Child() {
  return (
    <div  style={{backgroundColor:"green", padding:"20px"}}>
      <h2>Child</h2>
      <GrandChild   />
    </div>
  );
}

function Parent() {
  return (
    <div  style={{backgroundColor:"orange", padding:"20px"}}>
      <h2>Parent</h2>
      <Child   />
    </div>
  );
}

function App() {
  //let username="Sapna";
  return (
    <div >
      {/* <h1>App</h1> */}
      {/* <Parent /> */}
      <Navbar />
      <ChangeTheme/>
    </div>
  );
}

export default App;
