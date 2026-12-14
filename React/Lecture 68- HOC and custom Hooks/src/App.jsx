import {Routes, Route} from "react-router";
import {AuthDashboard} from "./components/Dashboard";
import {AuthProfile} from "./components/Profile";
import Navbar from "./components/Navbar";
// import Dashboard from "./components/Dashboard";
// import Profile from "./components/Profile";
import useLoading from "./hooks/useLoading";


function App() {
  

  return (
    <>
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<p>Home</p>}/>
        <Route path="/dashboard" element={<AuthDashboard features={"features"}/>}/>
        <Route path="/profile" element={<AuthProfile name={"Sapna"} role={"Developer"}/>}/>
      </Routes>
      {/* <AuthDashboard/> */}
    </div>
    </>
  )
}

export default App
