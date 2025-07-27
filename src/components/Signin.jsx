import { useState, useRef } from "react";
import { validate } from "../utils/form_validation.jsx";

const Signin = () => {
  const [signinStatus, setSigninStatus] = useState(true);
  const [errorStatus, setErrorStatus] = useState(null);

  const name = useRef("");
  const email = useRef("");
  const password = useRef("");

  const handleFormSubmit = (e) => {
    e.preventDefault();
      
    setErrorStatus(validate(email.current.value, password.current.value));

  }

  const handleSignin = () => {
    setSigninStatus(!signinStatus);
  };
  //console.log(signinStatus);
  return (
    <div className="bg-black/85 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 w-3/12 p-15">
      <h1 className="text-3xl font-bold mb-5">{signinStatus ? "Sign In" : "Sign up"}</h1>
      <form onSubmit={handleFormSubmit}>
        { !signinStatus &&  <input
          ref = {name}
          type="text"
          placeholder="Name"
          name="name"
          className="w-full border-1 p-3 my-3 font-bold rounded-sm"
        />}
        <input
          ref = {email}
          type="text"
          placeholder="Email address"
          name="Email"
          className="w-full border-1 p-3 my-3  font-bold rounded-sm"
        />
        <input
          ref = {password}
          type="password"
          placeholder="Password"
          name="password"
          className="w-full border-1 p-3 my-3 font-bold rounded-sm"
        />
        {
          errorStatus && <div className="text-red">
            {errorStatus}
          </div>
        }
        <button
          type="submit"
          className="w-1/2 m-auto bg-red-900 font-bold p-3 my-3 rounded-sm cursor-pointer"
        >
          {signinStatus ? "Sign In" : "Sign up"}
        </button>
      </form>
      <div >
        <p onClick={handleSignin} className="cursor-pointer">
          {signinStatus ? "New to Netflix? Sign up now" : "Already a user? Sign in here"}
        </p>
      </div>
    </div>
  );
};

export default Signin;
