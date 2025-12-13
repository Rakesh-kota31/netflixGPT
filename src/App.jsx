import Header from "./layout/Header.jsx";
import { Outlet } from "react-router-dom";

const App = () => {
  return (
    <div className="relative min-h-screen bg-black/80">
      <Header />
      <Outlet />
    </div>
  );
};

export default App;
