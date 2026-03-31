// import './Navbar.css';
// import {Link} from 'react-router-dom';
// import React from 'react';

// import 'bootstrap/dist/css/bootstrap.css';
// import 'bootstrap/dist/js/bootstrap.js';

// function Navbar(){

//    return(

//       <nav className='navbar  sticky-top navbar-expand-lg  navbar-light '>
//         <img style={{width:"180px",height:"80px"}} src='https://media.istockphoto.com/id/1304743296/vector/health-and-medicine-logo-design-fitness-logo-design.jpg?s=612x612&w=0&k=20&c=PG1Sbvd2kyF4bMgbsVpcZ7qC11Rh68pnNYB__IEnIlU=' alt='img'/>
     
//    <button style={{width:"60px"}} className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
//     <span class="navbar-toggler-icon" ></span>
//     </button>
//     <div  class="collapse navbar-collapse" id="navbarSupportedContent">
//       <ul className="navbar-nav ms-auto mb-2 mb-lg-0" style={{marginRight:"70px"}}>
//       <li  className='Nav-item'>
//           <Link to="/" style={{color:"black",textDecoration:"none"}}> Home </Link>
//          </li>
//          <li  className='Nav-item'>
//           <Link to="about" style={{color:"black",textDecoration:"none"}}>About</Link>
//          </li>
//          <li  className='Nav-item'>
//           <Link to="login" style={{color:"black",textDecoration:"none"}}>Login</Link>
//          </li>
//          <li  className='Nav-item'>
//           <Link to="register" style={{color:"black",textDecoration:"none"}}>Register</Link>
//          </li>
//          <li  className='Nav-item'>
//           <Link to="/personal" style={{color:"black",textDecoration:"none"}}>Personal</Link>
//          </li>
//     </ul>
   
//   </div>
 

//   </nav>

//     );
// }
// export default Navbar;
//////////////////////////////////
import './Navbar.css';
import { Link } from 'react-router-dom';
import React from 'react';

import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.js';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4 sticky-top">

      {/* Logo */}
      <a className="navbar-brand" href="/">
        <img
          style={{ width: "150px", height: "70px" }}
          src="https://media.istockphoto.com/id/1304743296/vector/health-and-medicine-logo-design-fitness-logo-design.jpg?s=612x612&w=0&k=20&c=PG1Sbvd2kyF4bMgbsVpcZ7qC11Rh68pnNYB__IEnIlU="
          alt="logo"
        />
      </a>

      {/* Mobile Toggle */}
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Menu Items */}
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto align-items-center">

          <li className="nav-item mx-3">
            <Link className="nav-link" to="/">Home</Link>
          </li>

          <li className="nav-item mx-3">
            <Link className="nav-link" to="/about">About</Link>
          </li>

          {/* Dropdown */}
          <li className="nav-item dropdown mx-3">
            <a
              className="nav-link dropdown-toggle"
              href="#"
              id="accountMenu"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Account
            </a>
            <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="accountMenu">
              <li>
                <Link className="dropdown-item" to="/login">Login</Link>
              </li>
              <li>
                <Link className="dropdown-item" to="/admin/">Admin</Link>
              </li>
              <li>
                <Link className="dropdown-item" to="/dashboard/">Myprofile</Link>
              </li>
            </ul>
          </li>

          {/* <li className="nav-item mx-3">
            <Link className="nav-link" to="/personal">Personal</Link>
          </li> */}

        </ul>
      </div>
    </nav>
  );
}

export default Navbar;

// json server data 
// "personal": [
//   {
//     "id": "1",
//     "title": "beginer Training",
//     "description": "One-on-one sessions ."
//   },
//   {
//     "id": "2",
//     "title": "intermediater Training",
//     "description": "One-on-one sessions."
//   },
//   {
//     "id": "2",
//     "title": "advanced Training",
//     "description": "One-on-one sessions "
//   }
// ]


// import React from 'react'
// import {Link} from 'react-router-dom'
// import './Navbar.css'
// function Navbar() {
//   return (
//     <div>
//         <nav className='nav'>
//             <ul>
//                 <li>

//                 <Link style={{textDecoration:"none",color:"white"}}>Home</Link>
//                 </li>
//                 <li>
//                 <Link style={{textDecoration:"none",color:"white"}}>About</Link>

//                 </li>
//                 <li>
//                 <Link style={{textDecoration:"none",color:"white"}}>Contact</Link>

//                 </li>
//                 <li>
//                 <Link style={{textDecoration:"none",color:"white"}}>Services</Link>

//                 </li>
//               </ul>
//         </nav>
//     </div>
//   )
// }

// export default Navbar