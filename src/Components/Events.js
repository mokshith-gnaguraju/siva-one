import React, { useState } from 'react';
import { Button, Card } from 'react-bootstrap';
import { FaEye, FaEyeSlash, FaFacebook, FaGoogle, FaInstagram, FaTwitter } from 'react-icons/fa';
import Toastify from "toastify";
import 'toastify/dist/toastify.css';

const Events = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [regForm, setRegForm] = useState({ firstName: '', fullName: '', contact: '', dob: '', terms: false, remember: false });
  const [loginForm, setLoginForm] = useState({ username: '', password: '', remember: false });
  const [regErrors, setRegErrors] = useState({});
  const [loginErrors, setLoginErrors] = useState({}); 

  const validateReg = () => {
    const errors = {};
    if (!regForm.firstName.trim()) errors.firstName = 'First name is required';
    if (!regForm.fullName.trim()) errors.fullName = 'Full name is required';
    if (!/^\d{10}$/.test(regForm.contact)) errors.contact = 'Enter valid 10-digit number';
    if (!regForm.dob) errors.dob = 'Date of birth is required';
    if (!regForm.terms) errors.terms = 'Accept terms & conditions';
    return errors;
  };

  const validateLogin = () => {
    const errors = {};
    if (!loginForm.username.trim()) errors.username = 'Username is required';
    if (!loginForm.password) errors.password = 'Password is required';
    else if (loginForm.password.length < 6) errors.password = 'Minimum 6 characters required';
    return errors;
  };

  const handleRegSubmit = () => {
    const errors = validateReg();
    if (Object.keys(errors).length) { setRegErrors(errors); return; }
    setRegErrors({});
    Toastify.setOption('position', 'top-right');
    Toastify.success('Registration Successful', 'You have been registered successfully');
    setRegForm({ firstName: '', fullName: '', contact: '', dob: '', terms: false, remember: false });
  };

  const handleLoginSubmit = () => {
    const errors = validateLogin();
    if (Object.keys(errors).length) { setLoginErrors(errors); return; }
    setLoginErrors({});
    alert('Logged in successfully!');
    setLoginForm({ username: '', password: '', remember: false });
  };

  return (
    <div style={{ minHeight: '100vh', width: '100%' }} className="container-fluid">
      <div className='row align-items-stretch'>
        <h1>Events-Forms</h1>

        {/* Registration Form */}
        <div className='col-sm-6 d-flex'>
          <Card className="register-card p-4 shadow w-100">
            <h1 className="text-center mb-4">Registration Form</h1>

            <input
              type="text"
              placeholder="Enter your name"
              maxLength={10}
              className={`form-control mb-1 ${regErrors.firstName ? 'is-invalid' : ''}`}
              value={regForm.firstName}
              onChange={e => setRegForm({ ...regForm, firstName: e.target.value })}
            />
            {regErrors.firstName && <small className="text-danger mb-2 d-block">{regErrors.firstName}</small>}

            <input
              type="text"
              placeholder="Enter your full name"
              maxLength={20}
              className={`form-control mb-1 ${regErrors.fullName ? 'is-invalid' : ''}`}
              value={regForm.fullName}
              onChange={e => setRegForm({ ...regForm, fullName: e.target.value })}
            />
            {regErrors.fullName && <small className="text-danger mb-2 d-block">{regErrors.fullName}</small>}

            <input
              type="text"
              placeholder="Enter your contact number"
              maxLength={10}
              className={`form-control mb-1 ${regErrors.contact ? 'is-invalid' : ''}`}
              value={regForm.contact}
              onChange={e => setRegForm({ ...regForm, contact: e.target.value })}
            />
            {regErrors.contact && <small className="text-danger mb-2 d-block">{regErrors.contact}</small>}

            <input
              type="date"
              className={`form-control mb-1 ${regErrors.dob ? 'is-invalid' : ''}`}
              value={regForm.dob}
              onChange={e => setRegForm({ ...regForm, dob: e.target.value })}
            />
            {regErrors.dob && <small className="text-danger mb-2 d-block">{regErrors.dob}</small>}

            <div className="mb-1">
              <input type="checkbox" id="termsRadio"
                checked={regForm.terms}
                onChange={e => setRegForm({ ...regForm, terms: e.target.checked })} />
              <label htmlFor="termsRadio" className="ms-2">Accept Terms & Conditions</label>
            </div>
            {regErrors.terms && <small className="text-danger mb-2 d-block">{regErrors.terms}</small>}

            <div className="mb-3">
              <input type="checkbox" id="rememberReg"
                checked={regForm.remember}
                onChange={e => setRegForm({ ...regForm, remember: e.target.checked })} />
              <label htmlFor="rememberReg" className="ms-2">Remember Me</label>
            </div>

            <Button variant="success" className="w-100" onClick={handleRegSubmit}>
              Click Here
            </Button>
          </Card>
        </div>

        {/* Login Form */}
        <div className='col-sm-6 d-flex'>
          <Card className="register-card p-4 shadow w-100">
            <h1 className="text-center mb-4">Login Form</h1>

            <input
              type="text"
              placeholder="Enter your Username"
              maxLength={10}
              className={`form-control mb-1 ${loginErrors.username ? 'is-invalid' : ''}`}
              value={loginForm.username}
              onChange={e => setLoginForm({ ...loginForm, username: e.target.value })}
            />
            {loginErrors.username && <small className="text-danger mb-2 d-block">{loginErrors.username}</small>}

            <div className="position-relative">
              <input
                type={showPassword ? 'text' : 'password'}
                className={`form-control ${loginErrors.password ? 'is-invalid' : ''}`}
                placeholder="Enter Password"
                value={loginForm.password}
                onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            {loginErrors.password && <small className="text-danger mt-1 d-block">{loginErrors.password}</small>}

            <div className="mb-4 mt-3">
              <input type="checkbox" id="rememberLogin"
                checked={loginForm.remember}
                onChange={e => setLoginForm({ ...loginForm, remember: e.target.checked })} />
              <label htmlFor="rememberLogin" className="ms-2">Remember Me</label>
            </div>

            <Button variant="success" className="w-100" onClick={handleLoginSubmit}>
              Click Here
            </Button>

            <div className="d-flex justify-content-center gap-4 mt-4">
              <FaFacebook size={28} color="#1877F2" style={{ cursor: 'pointer' }} onClick={() => window.open('https://www.facebook.com/', '_blank')} />
              <FaGoogle size={28} color="#DB4437" style={{ cursor: 'pointer' }} onClick={() => window.open('https://www.google.com/', '_blank')} />
              <FaInstagram size={28} color="#E4405F" style={{ cursor: 'pointer' }} onClick={() => window.open('https://www.instagram.com/', '_blank')} />
              <FaTwitter size={28} color="#1DA1F2" style={{ cursor: 'pointer' }} onClick={() => window.open('https://www.twitter.com/', '_blank')} />
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
};

export default Events;
