import { useState } from 'react'
import './App.css'

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [registeredEmail, setRegisteredEmail] = useState("");
  const [registeredPassword, setRegisteredPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  
  function handleLogin(e){
    e.preventDefault();   
    
    if(isRegister) {
      setRegisteredEmail(email);
      setRegisteredPassword(password);

      setMessage("Registration Successful!");
    
      setIsRegister(false);
      setPassword("");
      setName("");
      setEmail("");
      } else {
      if(
        email === registeredEmail && password === registeredPassword
      ){
      setMessage("Login Successful!");
      } else {
      setMessage("Invalid Email or Password!");
      }
    }
  } 
  return (
    <div className="login-container">
      <h1>{isRegister ? "Registration Form" : "Login Form"}</h1>
     
    <button 
      type="button"
      onClick={() => {
        setIsRegister(false);
        setIsForgotPassword(false);
        setIsEmailVerified(false);
        setMessage("");
        setEmail("");
        setPassword("");
      }}>
      Login
    </button>

    <button
      type="button"
      onClick={() => 
        setIsRegister(true)}>
      Register
    </button>

    <button 
      type="button"
      onClick={() => 
        setShowPassword(!showPassword)}>
        {showPassword ? "Hide Password" : "Show Password"}
    </button>
     
    <button 
      type="button"
      onClick={() => {
        setIsForgotPassword(true);
        setIsRegister(false);
        setMessage("")
    }}>
      Forgot Password?
    </button>

   <form onSubmit={handleLogin}>

       {/* Forget Password */}
        {isForgotPassword ? (
    <div>
    <h2>Forgot Password?</h2>

    <p>Enter your registered email</p>
     
     {isEmailVerified && (
    <div>
    <input
      type="password"
      placeholder="Enter New Password"
      value={newPassword}
      onChange={(e) => 
        setNewPassword(e.target.value)}
    />
    <br />
    <button
      type="button"
      onClick={() => {
        if (newPassword.trim() !== "")
        {
        setRegisteredPassword(newPassword);
        setMessage("Password Reset Successful!");
        setNewPassword("");
        setIsEmailVerified(false);

        setIsForgotPassword(false);
        } else {
            setMessage("Please Enter New Password!");
        }
      }}>
      Update Password
     </button>
  </div>
  )}
    <input
      type="email"
      placeholder="Enter Registered Email"
      value={email}
      onChange={(e) => 
        setEmail(e.target.value)
      }
      required
    />
    <br />
    <button 
      type="button"
      onClick={() => {
      if (
        email.trim().toLowerCase() ===
        registeredEmail.trim().toLowerCase() &&
        registeredEmail !== ""
      ) {
        setIsEmailVerified(true);
        setMessage("Email Verified Successfully!");
        } else {
        setIsEmailVerified(false);
        setMessage("Email Not Registered!");
        }
     }}>
      Reset Password
    </button>

    <button
      type="button"
      onClick={() => {
        setIsForgotPassword(false);
        setMessage("");
        setEmail("");
      }}>
      Back to Login
    </button>
  </div>
 ) : (
  <>
  {/* Login Registration */}
    {isRegister && (
        <>
        <input type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)}
            required/>
        </>
        )}
        <input
          type="email" 
          placeholder="Enter Email" 
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)} />
        <br />
        <input 
          type={showPassword ? "text" : "password"}
          placeholder="Enter Password"
          value={password} 
          onChange={(e) =>
            setPassword(e.target.value)}
        required />
        <br />
        <button type="submit">
          {isRegister ? "Create Account":"Login"}
        </button>
     </>
    )}
      </form>
      <p>{message}</p>
    </div>
   );
  }
export default App;