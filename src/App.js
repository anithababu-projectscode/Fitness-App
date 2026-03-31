// import { Route, Routes } from 'react-router-dom';
// import './App.css';
// import Navbar from './navbar/navbar';
// import Home from './pages/home';
// import About from './pages/about';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import Footer from './pages/Footer';
// import Dashboard from './pages/Dasnboard';
// import Personal from './pages/Personal';
// import TrainerDetails from './pages/TrainerDetails';
// import StartTraining from './pages/StartTraining';
// import WorkoutSession from './pages/WorkoutSession';
// import SavedSessions from './pages/SavedSessions';
// import UserProfile from './pages/UserProfile';
// import EditProfile from './pages/EditProfile';
// import ForgotPassword from './pages/ForgotPassword';
// import AdminApp from './admin/AdminApp';
// import AdminLogin from './admin/AdminLogin';
// // import TrainerStart from './pages/TrainerStart';

// function App() {
//   return (
//     <div className="App">
//      <Navbar/>
     
//    <Routes>
//   <Route path='/' element={<Home/>}/>
//   <Route path='about' element={<About/>}/>
//   <Route path='login' element={<Login/>}/>
//   <Route path='register' element={<Register/>}/>
//   <Route path="/dashboard" element={<Dashboard />} />
//   <Route path="/personal" element={<Personal />} />
// <Route path="/personal/:id" element={<TrainerDetails />} />
// <Route path="/personal/:id/start" element={<StartTraining />} />
// {/* <Route path="/personal/:id/start" element={<TrainerStart />} /> */}
// <Route path="/personal/:id/workout" element={<WorkoutSession />} />
// <Route path="/saved-sessions" element={<SavedSessions />} />
// <Route path="/profile" element={<UserProfile />} />
// <Route path="/edit-profile" element={<EditProfile />} />
// <Route path="/forgot-password" element={<ForgotPassword />} />
// {/* admin */}
// <Route path="/admin/*" element={<AdminApp />} />

//  </Routes>
//    <Footer/>
//     </div>
//   );
// }

// export default App;

///////////////////////////////////
// import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
// import "./App.css";

// import Navbar from "./navbar/navbar";
// import Footer from "./pages/Footer";

// // User Pages
// import Home from "./pages/home";
// import About from "./pages/about";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Dashboard from "./pages/Dasnboard";
// import Personal from "./pages/Personal";
// import TrainerDetails from "./pages/TrainerDetails";
// import StartTraining from "./pages/StartTraining";
// import WorkoutSession from "./pages/WorkoutSession";
// import SavedSessions from "./pages/SavedSessions";
// import UserProfile from "./pages/UserProfile";
// import EditProfile from "./pages/EditProfile";
// import ForgotPassword from "./pages/ForgotPassword";

// // Admin Pages
// import AdminApp from "./admin/AdminApp";
// import AdminNavbar from "./admin/AdminNavbar";

// function Layout() {
//   const location = useLocation();
//   const isAdminLogged = !!localStorage.getItem("adminToken");
//   const onAdminRoute = location.pathname.startsWith("/admin");

//   return (
//     <>
//       {/* Show Admin Navbar ONLY on admin pages AND when logged in */}
//       {onAdminRoute && isAdminLogged && <AdminNavbar />}

//       {/* Show User Navbar ONLY on normal pages */}
//       {!onAdminRoute && <Navbar />}

//       <Routes>
//         {/* User Routes */}
//         <Route path="/" element={<Home />} />
//         <Route path="about" element={<About />} />
//         <Route path="login" element={<Login />} />
//         <Route path="register" element={<Register />} />
//         <Route path="/dashboard" element={<Dashboard />} />
//         <Route path="/personal" element={<Personal />} />
//         <Route path="/personal/:id" element={<TrainerDetails />} />
//         <Route path="/personal/:id/start" element={<StartTraining />} />
//         <Route path="/personal/:id/workout" element={<WorkoutSession />} />
//         <Route path="/saved-sessions" element={<SavedSessions />} />
//         <Route path="/profile" element={<UserProfile />} />
//         <Route path="/edit-profile" element={<EditProfile />} />
//         <Route path="/forgot-password" element={<ForgotPassword />} />

//         {/* Admin Section */}
//         <Route path="/admin/*" element={<AdminApp />} />
//       </Routes>

//       {/* Footer should NOT appear on admin pages */}
//       {!onAdminRoute && <Footer />}
//     </>
//   );
// }

// export default function App() {
//   return (

//       <Layout />
  
//   );
// }
////////////////////////////
import { Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import Navbar from './navbar/navbar';
import Home from './pages/home';
import About from './pages/about';
import Login from './pages/Login';
import Register from './pages/Register';
import Footer from './pages/Footer';
import Dashboard from './pages/Dasnboard';
import Personal from './pages/Personal';
import TrainerDetails from './pages/TrainerDetails';
import StartTraining from './pages/StartTraining';
import WorkoutSession from './pages/WorkoutSession';
import SavedSessions from './pages/SavedSessions';
import UserProfile from './pages/UserProfile';
import EditProfile from './pages/EditProfile';
import ForgotPassword from './pages/ForgotPassword';
import AdminApp from './admin/AdminApp';
import AdminLogin from './admin/AdminLogin';
import UserContact from './admin/usercontact';
import TrainerVideos from './pages/TrainerVideos';
import Booking from './pages/Booking';
import UserDashboard from './pages/UserDashboard';
import DietPlans from './components/DietPlans';
import WorkoutPlans from './components/WorkoutPlans';
import ProgressPage from './components/ProgressPage';
import TrainerProfile from './pages/TrainerProfile';
import Chat from './pages/Chat';


function App() {
  const location = useLocation();

  // Hide user navbar/footer for admin pages
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <div className="App">

      {!isAdminPage && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/personal" element={<Personal />} />
        <Route path="/personal/:id" element={<TrainerDetails />} />
        <Route path="/personal/:id/start" element={<StartTraining />} />
        <Route path="/personal/:id/workout" element={<WorkoutSession />} />
        <Route path="/saved-sessions" element={<SavedSessions />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/edit-profile" element={<EditProfile />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Admin */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/*" element={<AdminApp />} />
        {/* admin contact */}
<Route path="/user-contact" element={<UserContact />} />
<Route path="/personal/:id/videos" element={<TrainerVideos />} />

{/* <Route path="/book/:id" element={<Booking />} /> */}
<Route path="/personal/:id/book" element={<Booking />} />



{/* components */}
<Route path="/UserDashboard" element={<UserDashboard />} />
<Route path="/plans/diet/:level" element={<DietPlans />} />
<Route path="/plans/workout/:level" element={<WorkoutPlans />} />
<Route path="/progress" element={<ProgressPage />} />

{/* trainer profile */}
<Route path="/personal/:id/profile" element={<TrainerProfile />} />
<Route path="/chat/:trainerId" element={<Chat />} />

      </Routes>

      {!isAdminPage && <Footer />}
    </div>
  );
}

export default App;
