import React from 'react';
import { Link } from 'react-router';

const Login = () => {
    return (
        <div className='flex items-center justify-center my-20'>
            <div className="card bg-slate-100 w-full max-w-sm shrink-0 shadow-3xl pt-5">
                <h1 className='text-center text-2xl font-bold text-cyan-800'>Login Your Account </h1>
      <div className="card-body">
        <fieldset className="fieldset">
          <label className="label">Email</label>
          <input type="email" className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4 ">Login</button>
          <p className='m-4 font-semibold text-center'>Don't Have an Account? <Link  to="/auth/register" className=' text-blue-700 link link-hover'>Register</Link> </p>
        </fieldset>
      </div>
    </div>
        </div>
    );
};

export default Login;