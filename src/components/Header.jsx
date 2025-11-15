import { LOGO_URL } from "../utils/constants.jsx";
import { useSelector, useDispatch } from "react-redux";
import { removeUser } from "../utils/userinfo_slice.jsx";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const userinfo = useSelector((store) => store.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSignOut = () => {
    dispatch(removeUser());
    navigate("/");
  };
  // console.log(userinfo);
  return (
    <div className="absolute my-5 mx-3 top-0 w-full flex justify-between z-10">
      <div>
        <img src={LOGO_URL} alt="Netlfix Logo" className="w-50 ml-35" />
      </div>
      <div>
        {userinfo && (
          <div className="flex">
            <h1 className="font-bold text-3xl text-white px-10 py-5">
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
