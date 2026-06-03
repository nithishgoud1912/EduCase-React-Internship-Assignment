import React from 'react';
import { Link } from 'react-router-dom';

const Welcome = () => {
  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-gray-50 px-6 pb-10">
      <div className="mt-auto flex flex-col gap-3">
        <h1 className="text-[28px] font-bold text-gray-900 mb-1">Welcome to PopX</h1>
        <p className="text-gray-500 text-[15px] mb-4 leading-relaxed">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit.
        </p>
        
        <Link 
          to="/register" 
          className="w-full bg-violet-600 hover:bg-violet-700 text-white font-medium py-3 rounded-md text-center transition-colors"
        >
          Create Account
        </Link>
        <Link 
          to="/login" 
          className="w-full bg-violet-200 hover:bg-violet-300 text-gray-800 font-medium py-3 rounded-md text-center transition-colors"
        >
          Already Registered? Login
        </Link>
      </div>
    </div>
  );
};

export default Welcome;
