import Header from "./Header";
import { Outlet } from "react-router-dom";

const Body = () => {
  return (
    <div className="relative min-h-screen bg-black/80">
      <Header />
      <Outlet />
    </div>
  );
};
export default Body;
