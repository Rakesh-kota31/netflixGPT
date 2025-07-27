import Header from "./Header.jsx";
import Signin from "./Signin.jsx";
import { BG_URL } from "../utils/constants.jsx";

const App = () => {
    return (
        <div className="bg-black/60 relative">
            <div>
                <img src={BG_URL} alt="Image not loaded"/>
            </div>
            <Header />
            <Signin />
        </div>
    )
}

export default App;