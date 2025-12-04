import React from 'react';
import Logo from '../../Components/Logo';
import { Link, NavLink } from 'react-router';
import useContextHook from '../../Components/CutomHooks/useContextHook';


const Header = () => {
  const {user,logOut}=useContextHook()

const links=
    <>
    
    <li><NavLink to='/'> Home </NavLink></li>
    <li><NavLink to='/service'> Services </NavLink></li>
    <li><NavLink to='/sendpercel'> Send a percel </NavLink></li>
    <li><NavLink to='/map'> Map </NavLink></li>

    {
      user && <> <li><NavLink to='/dashboard'> DashBoard </NavLink></li>
      </>
    }
 
    </>

    const handleLogout=()=>{
      logOut().then().catch()
    }


    return (
       <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown z-50">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">

            {
                links
            }
        
      </ul>
    </div>
    <span className="btn btn-ghost text-xl"><Logo></Logo></span>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
    {links}
    </ul>
  </div>
  <div className="navbar-end">
    {
      user? <button onClick={handleLogout}  className="btn "> Logout </button>: <Link to='/login'  className="btn bg-secondary "> Login </Link>
    }

  <Link to='/rider'  className="btn bg-secondary ml-4 "> Be a Driver </Link> 
  
  </div>
</div>
    );
};

export default Header;