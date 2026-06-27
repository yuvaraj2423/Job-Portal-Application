// import { useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from './assets/vite.svg'
// // import heroImg from './assets/hero.png'
// import RegisterPage from './RegisterPage'
// import LoginPage from './LoginPage'
// import JobListPage from './JobListPage'
// import ApplyJobPage from './ApplyJobPage'
// import './App.css'
// import { BrowserRouter, Route, Routes } from 'react-router-dom'
 
 
// function App() {
   

//   return (
//      <BrowserRouter>
//       <Routes>
//         <Route path='/register' element={<RegisterPage/>} />
//         <Route path='/login' element={<LoginPage/>} />
//         <Route path='/jobs' element={<JobListPage/>} />
//         <Route path='/apply/:jobId' element={<ApplyJobPage/>} />
        
        
//       </Routes>
//      </BrowserRouter>
     
//         )
// }

// export default App


 

// import { useState } from 'react'
// import './App.css'
// import RegisterPage from './RegisterPage'
// import LoginPage from './LoginPage'
// import JobListPage from './JobListPage'
// import ApplyJobPage from './ApplyJobPage'
// import { BrowserRouter, Routes, Route} from "react-router-dom"



// function App() {

//   return (
//     <BrowserRouter>
// 		<Routes>
// 			<Route path='/register' element={<RegisterPage/>} />
// 			<Route path='/login' element={<LoginPage/>} />
// 			<Route path='/jobs' element={<JobListPage/>} />
// 			<Route path='/apply/:jobId' element={<ApplyJobPage/>} />
// 		</Routes>
//     </BrowserRouter>
//   )
// }

// export default App








// import { useState } from 'react'
// import './App.css'
// import RegisterPageNew from './RegisterPageNew'
// import LoginPageNew from './LoginPageNew'
// import JobList from './JobList'
// import ApplyJob from './ApplyJob'

 
 

// import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>

//         <Route path="/" element={<Navigate to="/login" />} />
//         <Route path="/register" element={<RegisterPage />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/jobs"element={<JobListPage />}/>
//         <Route path="/apply/:jobId" element={<ApplyJobPage />} />

//       </Routes>
//     </BrowserRouter>
//   );
// }


import "./App.css";

import RegisterPageNew from "./RegisterPageNew";
import LoginPageNew from "./LoginPageNew";
import JobList from "./JobList";
import ApplyJob from "./ApplyJob";
import MyApplicationsPage from "./MyApplicationsPage";
import CreateJobPage from "./CreateJobPage";
import EditJobPage from "./EditJobPage";
import UserDashboard from "./UserDashboard";
import AdminDashboard from "./AdminDashboard";
import JobDetailsPage  from "./JobDetailsPage";
import AdminApplications from "./AdminApplications";
import ResumeUploadPage from "./ResumeUploadPage";
import Navbar from "./Navbar";


import {BrowserRouter,Routes,Route,Navigate,} from "react-router-dom";

function App() {
  return (
    <BrowserRouter>

       {/* <Navbar /> */}

      <Routes>

        <Route path="/" element={<Navigate to="/login" />}/>

        <Route path="/register" element={<RegisterPageNew />}/>

        <Route path="/login" element={<LoginPageNew />}/>

        <Route path="/jobs" element={<JobList />}/>

        <Route path="/apply/:jobId" element={<ApplyJob />}/>

        <Route path="/my-applications" element={<MyApplicationsPage />}/>

        <Route path="/create-job" element={<CreateJobPage />}/>

        <Route path="/edit-job/:jobId" element={<EditJobPage />}/>

        <Route path="/user-dashboard" element={<UserDashboard />}/>

        {/* <Route path="/user-dashboard" element={<UserDashboard />}/> */}

        <Route path="/admin-dashboard" element={<AdminDashboard />}/>

        <Route path="/job-details/:jobId" element={<JobDetailsPage />}/>

        <Route path="/admin-applications" element={<AdminApplications />}/>

        <Route path="/upload-resume" element={<ResumeUploadPage />}/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;