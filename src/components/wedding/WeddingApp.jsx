import { Routes, Route } from "react-router-dom";
import WeddingNav from "./WeddingNav";
import WeddingLanding from "./WeddingLanding";
import GuestPortal from "./GuestPortal";
import GiftList from "./GiftList";
import AdminDashboard from "./AdminDashboard";

const WeddingApp = () => {
  return (
    <div className="wedding-app">
      <WeddingNav />
      <Routes>
        <Route index element={<WeddingLanding />} />
        <Route path="rsvp" element={<GuestPortal />} />
        <Route path="gifts" element={<GiftList />} />
        <Route path="admin" element={<AdminDashboard />} />
      </Routes>
    </div>
  );
};

export default WeddingApp;
