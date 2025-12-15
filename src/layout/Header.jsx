import { LOGO_URL } from "../utils/constants.js";
import { useSelector, useDispatch } from "react-redux";
import { removeUser } from "../store/userinfo_slice.js";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { persistor } from "../store/store";

const Header = () => {
  const userinfo = useSelector((store) => store.auth.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    dispatch(removeUser());
    await persistor.purge();  
    navigate("/");
  };
  return (
    <div className="absolute my-5 mx-3 top-0 w-full flex justify-between z-10">
      <div>
        <img src={LOGO_URL} alt="Netlfix Logo" className="w-50 ml-35" />
      </div>
      <div>
        {userinfo && (
          <div className="flex">
            <Link to="/search">
              <h1 className="font-bold text-2xl text-white  py-5">
                Search Movies
              </h1>
            </Link>

            <h1 className="font-bold text-2xl text-white px-10 py-5">
              {userinfo.name}
            </h1>
            <button
              className=" font-bold text-xl text-white my-3 mr-10 rounded-sm cursor-pointer"
              onClick={handleSignOut}
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
