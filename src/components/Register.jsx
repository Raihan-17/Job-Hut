// import React from 'react';
// import { Link } from 'react-router';

// const Register = () => {

// const handleRegister=(e)=>{
//      e.preventDefault();
// }

//     return (
//         <div>
//              <div className='flex items-center justify-center my-20'>
//             <div className="card bg-slate-100 w-full max-w-sm shrink-0 shadow-3xl pt-5">
//                 <h1 className='text-center text-2xl font-bold text-cyan-800'>Register Your Account </h1>
//       <form onSubmit={handleRegister} className="card-body">
//         <fieldset className="fieldset">

//           <label className="label">Your Name</label>
//           <input type="Name" className="input" placeholder="Name" />

//           <label className="label">Photo URL</label>
//           <input type="email" className="input" placeholder="Photo URL" />

//           <label className="label">Email</label>
//           <input type="email" className="input" placeholder="Email" />

//           <label className="label">Password</label>
//           <input type="password" className="input" placeholder="Password" />
//           {/* <div><a className="link link-hover">Forgot password?</a></div> */}

//           <button type="submit" className="btn btn-neutral mt-4 ">Register</button>
//           <p className='m-4 font-semibold text-center'>Already Have an Account? <Link  to="/auth/login" className=' text-blue-700 link link-hover'>Login</Link> </p>
//         </fieldset>
//       </form>
//     </div>
//         </div>
//         </div>
//     );
// };

// export default Register;

import React, { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";

const Register = () => {
  const { createUser, setUser, updateUser } = use(AuthContext);
  const [nameError, setNameError] = useState("");

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    console.log(e.target);
    const form = e.target;
    const name = form.name.value;
    if (name.length < 5) {
      setNameError("Name should be more then 5 character");
      return;
    } else {
      setNameError("");
    }
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;

    console.log({ name, photo, email, password });
    
    createUser(email, password)
      .then((result) => {
        const user = result.user;
        updateUser({ displayName: name, photoURL: photo })
          .then(() => {
            setUser({ ...user, displayName: name, photoURL: photo });
            navigate("/");
          })
          .catch((error) => {
            console.log(error);
            setUser(user);
          });
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        alert(errorMessage, errorCode);
        // ..
      });
  };
  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-slate-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h2 className="font-semibold text-2xl text-center text-cyan-800">
          Register your account
        </h2>
        <form onSubmit={handleRegister} className="card-body">
          <fieldset className="fieldset">
            
            <label className="label">Name</label>
            <input
              name="name"
              type="text"
              className="input"
              placeholder="Name"
              required
            />

            {nameError && <p className="text-xs text-error">{nameError}</p>}

            <label className="label">Photo URl </label>
            <input
              name="photo"
              type="text"
              className="input"
              placeholder="Photo URl"
              required
            />
            
            <label className="label">Email</label>
            <input
              name="email"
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

            <button type="submit" className="btn btn-neutral mt-4">
              Register
            </button>
            <p className="font-semibold text-center pt-5">
              Allready Have An Account ?{" "}
              <Link className="text-secondary" to="/auth/login">
                Login
              </Link>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Register;