import { Routes, Route, useLocation } from "react-router-dom";
import ChatWidget from "../components/ChatWidget";
import Home from "../pages/index.jsx";
import Login from "../pages/login.jsx";
import Dashboard from "../pages/dashboard.jsx";
import Mess from "../pages/mess.jsx";
import Notices from "../pages/notices.jsx";
import Complaints from "../pages/complaints.jsx";
import Profile from "../pages/profile.jsx";
import Rooms from "../pages/rooms.jsx";
import Rules from "../pages/rules.jsx";
import Contact from "../pages/contact.jsx";
import ManagerDashboard from "../pages/manager/dashboard.jsx";
import ManagerNotices from "../pages/manager/notices.jsx";
import ManagerMess from "../pages/manager/mess.jsx";
import ManagerComplaints from "../pages/manager/complaints.jsx";
import ManagerEnquiries from "../pages/manager/enquiries.jsx";
import ManagerFees from "../pages/manager/fees.jsx";
import ManagerRooms from "../pages/manager/rooms.jsx";
import ManagerTenants from "../pages/manager/tenants.jsx";
import ManagerFloormap from "../pages/manager/floormap.jsx";

const PUBLIC_ROUTES = ["/", "/rooms", "/rules", "/contact", "/login"];

export default function App() {
  const location = useLocation();
  const isPublicPage = PUBLIC_ROUTES.includes(location.pathname);

  return (
    <>
    {isPublicPage && <ChatWidget />}
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/mess" element={<Mess />} />
      <Route path="/notices" element={<Notices />} />
      <Route path="/complaints" element={<Complaints />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/rooms" element={<Rooms />} />
      <Route path="/rules" element={<Rules />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/manager/dashboard" element={<ManagerDashboard />} />
      <Route path="/manager/notices" element={<ManagerNotices />} />
      <Route path="/manager/mess" element={<ManagerMess />} />
      <Route path="/manager/complaints" element={<ManagerComplaints />} />
      <Route path="/manager/enquiries" element={<ManagerEnquiries />} />
      <Route path="/manager/fees" element={<ManagerFees />} />
      <Route path="/manager/rooms" element={<ManagerRooms />} />
      <Route path="/manager/tenants" element={<ManagerTenants />} />
      <Route path="/manager/floormap" element={<ManagerFloormap />} />
    </Routes>
    </>
  );
}
