import { useState, useRef } from "react";
import { validate } from "../utils/form_validation.jsx";
import { auth } from "../firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { BG_URL } from "../utils/constants.jsx";
import { useDispatch } from "react-redux";
import { addUser } from "../store/userinfo_slice.jsx";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, User } from "lucide-react";

const SignInPage = () => {
  const [signinStatus, setSigninStatus] = useState(true);
  const [errorStatus, setErrorStatus] = useState(null);

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const name = useRef("");
  const email = useRef("");
  const password = useRef("");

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
            console.log("Invalid Login Credentials");
            setErrorStatus("Invalid Login Credentials");
            //console.log(errorCode, errorMessage);
          });
      }
    }
  };
  const handleSignin = () => {
    setSigninStatus(!signinStatus);
  };
  return (
    <div className="relative w-full h-screen">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src={BG_URL} alt="Background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
      </div>

      {/* Form Container */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="glass-effect w-full max-w-md mx-4 p-8 rounded-2xl shadow-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">
              {signinStatus ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-gray-300 text-sm">
              {signinStatus ? "Sign in to continue" : "Join us today"}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleFormSubmit} className="space-y-4">
            {/* Name Field (Sign Up Only) */}
            {!signinStatus && (
              <div className="relative">
                <div className="absolute left-3 top-3 text-gray-400">
                  <User size={20} />
                </div>
                <input
                  ref={name}
                  type="text"
                  placeholder="Full Name"
                  name="name"
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 text-white placeholder-gray-400 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                />
              </div>
            )}

            {/* Email Field */}
            <div className="relative">
              <div className="absolute left-3 top-3 text-gray-400">
                <Mail size={20} />
              </div>
              <input
                ref={email}
                type="text"
                placeholder="Email address"
                name="Email"
                className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 text-white placeholder-gray-400 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
              />
            </div>

            {/* Password Field */}
            <div className="relative">
              <div className="absolute left-3 top-3 text-gray-400">
                <Lock size={20} />
              </div>
              <input
                ref={password}
                type="password"
                placeholder="Password"
                name="password"
                className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 text-white placeholder-gray-400 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
              />
            </div>

            {/* Error Message */}
            {errorStatus && (
              <div className="p-3 bg-red-500/20 border border-red-500/50 text-red-200 rounded-lg text-sm animate-pulse">
                {errorStatus}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="btn-netflix w-full py-3 font-bold text-lg mt-6"
            >
              {signinStatus ? "Sign In" : "Create Account"}
            </button>
          </form>

          {/* Toggle Sign In / Sign Up */}
          <div className="mt-6 text-center">
            <p className="text-gray-300 text-sm">
              {signinStatus ? "Don't have an account? " : "Already have an account? "}
              <button
                type="button"
                onClick={handleSignin}
                className="text-red-400 font-semibold hover:text-red-300 transition"
              >
                {signinStatus ? "Sign up" : "Sign in"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
