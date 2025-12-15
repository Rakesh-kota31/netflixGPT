import { useState, useRef, useEffect } from "react";
import { validate } from "../utils/form_validation.js";
import { auth } from "../firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { BG_URL } from "../utils/constants.js";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../store/userinfo_slice.js";
import { useNavigate } from "react-router-dom";

const SignInPage = () => {
  const [signinStatus, setSigninStatus] = useState(true);
  const [errorStatus, setErrorStatus] = useState(null);

  const dispatch = useDispatch();

  const isAuthenticated = useSelector((store) => store.auth.isAuthenticated);

  const navigate = useNavigate();

  const name = useRef("");
  const email = useRef("");
  const password = useRef("");

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/browse");
    }
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const validation_status = validate(
      email.current.value,
      password.current.value
    );

    if (validation_status)
      setErrorStatus(validate(email.current.value, password.current.value));
    else {
      if (!signinStatus) {
        createUserWithEmailAndPassword(
          auth,
          email.current.value,
          password.current.value
        )
          .then((userCredential) => {
            // Signed up
            const user = userCredential.user;
            updateProfile(auth.currentUser, {
              displayName: name.current.value,
            })
              .then(() => {
                // Profile updated!
                // ...
                dispatch(
                  addUser({
                    name: auth.currentUser.displayName,
                    email: auth.currentUser.email,
                  })
                );
                navigate("/browse");
              })
              .catch((error) => {
                // An error occurred
                // ...
                const errorCode = error.code;
                const errorMessage = error.message;
                console.log(errorCode, errorMessage);
              });

            // ...
          })
          .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            console.log(errorCode, errorMessage);
          });
      } else {
        signInWithEmailAndPassword(
          auth,
          email.current.value,
          password.current.value
        )
          .then((userCredential) => {
            // Signed in
            const user = userCredential.user;
            dispatch(
              addUser({
                name: auth.currentUser.displayName,
                email: auth.currentUser.email,
              })
            );
            navigate("/browse");
            // ...
          })
          .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            console.log(errorCode, errorMessage);
          });
      }
    }
  };
  const handleSignin = () => {
    setSigninStatus(!signinStatus);
  };
  return (
    <div>
      <div>
        <img src={BG_URL} alt="Image not loaded" />
      </div>
      <div className="bg-black/85 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 w-3/12 p-15">
        <h1 className="text-3xl font-bold mb-5">
          {signinStatus ? "Sign In" : "Sign up"}
        </h1>
        <form onSubmit={handleFormSubmit}>
          {!signinStatus && (
            <input
              ref={name}
              type="text"
              placeholder="Name"
              name="name"
              className="w-full border-1 p-3 my-3 font-bold rounded-sm"
            />
          )}
          <input
            ref={email}
            type="text"
            placeholder="Email address"
            name="Email"
            className="w-full border-1 p-3 my-3  font-bold rounded-sm"
          />
          <input
            ref={password}
            type="password"
            placeholder="Password"
            name="password"
            className="w-full border-1 p-3 my-3 font-bold rounded-sm"
          />
          {errorStatus && <div className="text-red">{errorStatus}</div>}
          <button
            type="submit"
            className="w-1/2 m-auto bg-red-900 font-bold p-3 my-3 rounded-sm cursor-pointer"
          >
            {signinStatus ? "Sign In" : "Sign up"}
          </button>
        </form>
        <div>
          <p onClick={handleSignin} className="cursor-pointer">
            {signinStatus
              ? "New to Netflix? Sign up now"
              : "Already a user? Sign in here"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
