import React from 'react';
import { ToastContainer } from "react-toastify";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import PublicRoute from './routes/PublicRoutes';
import PrivateRoute from './routes/PrivateRoutes';

const App = () => {
  return (
    <Router>
      <div className='app'>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>}/>
      
          <Route path="/login" element={<PublicRoute> <Login /> </PublicRoute>}/>
          <Route path="/register" element={<PublicRoute> <Register /> </PublicRoute>}/>
          <Route path="*" element={<h1>404 - Page Not Found</h1>} />
        </Routes>
        <ToastContainer
          position="top-center"
          autoClose={3000} // auto-dismiss in 3 seconds
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          pauseOnHover
          draggable
          theme="colored"
        />
      </div>
    </Router>
  )
}

export default App