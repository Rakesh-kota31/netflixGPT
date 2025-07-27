import Header from "./Header.jsx";
import { Outlet } from "react-router-dom";
import { Provider } from "react-redux";
import store from "../utils/store.jsx";

const App = () => {
  return (
    <Provider store={store}>
      <div className="bg-black/60 relative">
        <Header />
        <Outlet />
      </div>
    </Provider>
  );
};

export default App;
