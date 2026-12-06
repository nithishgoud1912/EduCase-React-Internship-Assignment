import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/settings');
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white px-6 pt-10">
      <h1 className="text-[28px] font-bold text-gray-900 mb-3 leading-tight">
        Signin to your<br />PopX account
      </h1>
      <p className="text-gray-500 text-[15px] mb-8 leading-relaxed">
        Lorem ipsum dolor sit amet,<br />
        consectetur adipiscing elit,
      </p>

      <form className="flex flex-col flex-1" onSubmit={handleLogin}>
        <div className="relative mb-6">
          <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-violet-600 font-medium">Email Address</label>
          <input 
            type="email" autoComplete="email" required
            placeholder="Enter email address" 
            className="w-full border border-gray-300 rounded-md px-4 py-3 text-gray-700 focus:outline-none focus:border-violet-600 placeholder-gray-400" 
          />
        </div>

        <div className="relative mb-8">
          <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-violet-600 font-medium">Password</label>
          <input 
            type="password" autoComplete="current-password" required
            placeholder="Enter password" 
            className="w-full border border-gray-300 rounded-md px-4 py-3 text-gray-700 focus:outline-none focus:border-violet-600 placeholder-gray-400" 
          />
        </div>

        <button 
          type="submit" 
          className="w-full bg-gray-300 text-white font-medium py-3 rounded-md text-center hover:bg-violet-600 transition-colors"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
