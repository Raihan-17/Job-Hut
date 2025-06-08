import React, { use } from 'react';
import logo from '/jobHut.png';
import {NavLink, Link, Links } from 'react-router';
import { FaUserCheck } from "react-icons/fa6";
import { AuthContext } from '../provider/AuthProvider';

const Navbar = () => {

  const {user , logOut}= use(AuthContext);

    const handleLogOut = () => {
    //  console.log("user trying to LogOut");
    logOut()
      .then(() => {
        alert("You Logged Out successfully");
      })
      .catch((error) => {
        // console.log(error);
      });
  };

    const links = [
        { to: '/', text: 'Home' },
        { to: '/build-cv', text: 'Build Your CV' },
      ];
    
    
        return (
            <div className=''>
    
                <div className="navbar w-11/12 mx-auto  my-3 flex justify-between">
      <div className="navbar-start flex gap-2">
       <div > <img className='w-10 rounded-xl' src={logo} alt="" /> </div>
       <div className='text-xl font-extrabold hidden lg:block'>
          JOB <span className='text-cyan-700'> HUT</span>
        </div>
      </div>
      <div className="navbar-center">
    
       
      
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) => 
            `btn btn-ghost ${isActive ? 'text-blue-500 bg-slate-300' : ''}`
          }
        >
          {link.text}
        </NavLink>
      ))}
      
      <div className="navbar-end flex gap-3 ml-7">
     
      <Link to="/auth/profile" className="btn">
  {user && user.photoURL ? (
    <img
      className="w-15  rounded-full"
      src={user.photoURL}
      alt="User"
    />
  ) : (
    <div className="text-xl text-cyan-800 ">
      User Info
    </div>
  )}
</Link>


{/* <Link to="/auth/profile" className="btn  ">
            <img
          className="w-12 rounded-full"
          src={`${user ?  user.photoURL : (
             <p >
    User Info
  </p>
          )}`}
          alt=""
        /> 
        
          </Link> */}


         {user ? (
          <button onClick={handleLogOut} className="btn bg-cyan-700 text-white">
            LogOut
          </button>
        ) : (
          <Link to="/auth/login" className="btn bg-cyan-700 text-white ">
            Login
          </Link>
        )}

      </div>
      
       
      </div>
    
     
    </div>
            </div>
        );
};

export default Navbar;


// npm install -g yarn
// yarn install
// yarn dev
