import { LOGO_URL } from "../utils/constants.jsx";
import { useSelector, useDispatch } from "react-redux";
import { removeUser } from "../store/userinfo_slice.jsx";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { Search, LogOut } from "lucide-react";

const Header = () => {
  const userinfo = useSelector((store) => store.auth.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSignOut = () => {
    dispatch(removeUser());
    navigate("/");
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <div className="glass-effect mx-2 my-3 rounded-2xl px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/browse">
          <img src={LOGO_URL} alt="Netflix Logo" className="w-40 hover:opacity-80 transition-opacity" />
        </Link>

        {/* Navigation Items */}
        {userinfo && (
          <div className="flex items-center gap-6">
            {/* Search Link */}
            <Link to="/search" className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">
              <Search size={20} className="text-white" />
              <span className="font-semibold text-white hidden sm:inline">Search</span>
            </Link>

            {/* User Name */}
            <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-white/5 border border-white/10">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center font-bold text-sm">
                {userinfo.name?.charAt(0)?.toUpperCase() || "U"}
              </div>
              <span className="font-semibold text-white hidden sm:inline text-sm">
                {userinfo.name}
              </span>
            </div>

            {/* Sign Out Button */}
            <button
              className="btn-netflix flex items-center gap-2"
              onClick={handleSignOut}
            >
              <LogOut size={18} />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
