import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router';


const Update = () => {
    return (
       <div className="flex justify-center min-h-screen items-center">
        <Helmet>
            <title>Update Profile</title>
        </Helmet>
      <div className="card bg-slate-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h2 className="font-semibold text-2xl text-center text-cyan-800">
           Update Your Profile        </h2>
        <form  className="card-body">
          <fieldset className="fieldset">
            
            <label className="label">Name</label>
            <input
              name="name"
              type="text"
              className="input"
              placeholder="Name"
              required
            />

           

            <label className="label">Photo URl </label>
            <input
              name="photo"
              type="text"
              className="input"
              placeholder="Photo URl"
              required
            />


            <Link to="/auth/profile" className="btn btn-neutral mt-4  ">
                        Submit
                      </Link>

            <p className="font-semibold text-center pt-5">
              Don't want to change ?{" "}
              <Link className="text-secondary" to="/">
                Back to Home
              </Link>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
    );
};

export default Update;