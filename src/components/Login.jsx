
import React, { use, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import {getAuth, sendPasswordResetEmail } from "firebase/auth";
import { Helmet } from "react-helmet-async";

const Login = () => {
  const [error, setError] = useState("");
  const { signIn } = use(AuthContext);
  const [errorMessage, setErrorMessage] = useState("");

  const [passwordError, setPasswordError] = useState("");
  const emailRef =useRef();
  

  const location = useLocation();
  const navigate = useNavigate();
  // console.log(location);


  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    const uppercaseRegex = /[A-Z]/;
    const lowercaseRegex = /[a-z]/;

    if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters long.");
      return;
    }
    if (!uppercaseRegex.test(password)) {
      setPasswordError("Password must include at least one uppercase letter.");
      return;
    }
    if (!lowercaseRegex.test(password)) {
      setPasswordError("Password must include at least one lowercase letter.");
      return;
    }
    else {
       setPasswordError("");
    }
   
    // console.log({ email, password });
    signIn(email, password)
      .then((result) => {
        const user = result.user;
        // console.log(user);
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((error) => {
        const errorCode = error.code;
   
        setError(errorCode);
      });

    }   

      const handleForgetPassword= () => {
        const email = emailRef.current.value;

        setErrorMessage('');
        const auth = getAuth();
        sendPasswordResetEmail(auth, email)
          .then(() => {
            alert("Password reset email sent. Please check your inbox.");
          })
          .catch((error) => {
            setErrorMessage(error.message);
      })
  };

  return (
    <div className="flex justify-center min-h-screen items-center">
      <Helmet>
        <title>Login</title>
      </Helmet>
      <div className="card bg-slate-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h2 className="font-semibold text-2xl text-center text-cyan-800">
          Login your account
        </h2>
        <form onSubmit={handleLogin} className="card-body">
          <fieldset className="fieldset">
            
            <label className="label">Email</label>
            <input
              name="email"
              ref={emailRef}
              type="email"
              className="input"
              placeholder="Email"
              required
            />
    
            <label className="label">Password</label>
            <input
              name="password"
              type="password"
              className="input"
              placeholder="Password"
              required
            />
             {passwordError && <p className="text-xs text-error">{passwordError}</p>}

            <div onClick={handleForgetPassword}>
              <a className="link link-hover">Forgot password?</a>
            </div>

            {error && <p className="text-red-400 text-xs">{error}</p>}

            <button type="submit" className="btn btn-neutral mt-4">
              Login
            </button>
            <p className="font-semibold text-center pt-5">
              Dont’t Have An Account ?{" "}
              <Link className="text-secondary" to="/auth/register">
                Register
              </Link>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Login;