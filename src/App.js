import "./App.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Events from "./Components/Events";
import Goals from "./Components/Goals";
import Menu from "./Components/Menu";
import Newnavbar from "./Components/Newnavbar";
import Sidebar from "./Components/Side";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import Fetch from "./Components/Fetch";
import Profile from "./Components/Profile";
import Settings from "./Components/Settings";
import Logout from "./Components/Logout";
import Users from "./Components/Users";
import Reports from "./Components/Reports";
import Customer from "./Components/Customer";

function Shell() {
  return (
    <div className="app-shell">
      <ToastContainer position="top-right" autoClose={2500} hideProgressBar={false} closeOnClick pauseOnHover />
      <Newnavbar />
      <div className="app-body">
        <Sidebar />
        <main className="app-main">
          <Outlet />
        </main>
    
      </div>
      
    </div>
  );
}

function App() {
  return (
    <>
      <Menu />
      <Goals />
      <Fetch />
    </>
  );
}

function Apps() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Shell />}>
          <Route path="/" element={<App />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/users" element={<Users />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/customer" element={<Customer />} />
           <Route path="/events" element={<Events />} />
        </Route>
       
      </Routes>
    </BrowserRouter>
  );
}




export default Apps;



