import "./App.css";
import Events from "./Components/Events";
import Goals from "./Components/Goals";
import Menu from "./Components/Menu";
import Newnavbar from "./Components/Newnavbar";
import Sidebar from "./Components/Side";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import Fetch from "./Components/Fetch";

function App() {
 
  return (
    <div className="app-shell">
      <Newnavbar />
      <div className="app-body"> 
        <Sidebar />
        <main className="app-main">
          <Menu />
          <Goals />
        </main>
      <Outlet/>
      </div>
      <Fetch/>
    
    </div>
  );
}
function Apps() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/events" element={<Events />} />
      </Routes>
    </BrowserRouter>
  );
}




export default Apps;



