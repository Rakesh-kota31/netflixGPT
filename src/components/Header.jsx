import { LOGO_URL } from "../utils/constants.jsx";

const Header = () => {
    return (
        <div className="absolute top-0 bg-black/60 w-full">
            <img src={ LOGO_URL } alt="Netlfix Logo" className="w-50 ml-35"/>
        </div>
    )
}

export default Header;