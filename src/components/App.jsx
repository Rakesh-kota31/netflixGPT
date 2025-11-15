import Header from "./Header.jsx";
import { Outlet } from "react-router-dom";
import { Provider } from "react-redux";
import store from "../utils/store.jsx";

const App = () => {
  return (
    <Provider store={store}>
      <div className="relative min-h-screen bg-black">
        <Header />
        <Outlet />
      </div>
    </Provider>
  );
};

export default App;
