import React from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    navigate('/settings');
  };

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-white px-6 pt-10 pb-6">
      <h1 className="text-[28px] font-bold text-gray-900 mb-8 leading-tight">
        Create your<br />PopX account
      </h1>

      <form className="flex flex-col flex-1" onSubmit={handleRegister}>
        <div className="relative mb-6">
          <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-violet-600 font-medium">Full Name<span className="text-red-500">*</span></label>
          <input type="text" defaultValue="Marry Doe" required className="w-full border border-gray-300 rounded-md px-4 py-3 text-gray-700 focus:outline-none focus:border-violet-600" />
        </div>

        <div className="relative mb-6">
          <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-violet-600 font-medium">Phone number<span className="text-red-500">*</span></label>
          <input type="tel" defaultValue="Marry Doe" required className="w-full border border-gray-300 rounded-md px-4 py-3 text-gray-700 focus:outline-none focus:border-violet-600" />
        </div>

        <div className="relative mb-6">
          <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-violet-600 font-medium">Email address<span className="text-red-500">*</span></label>
          <input type="email" defaultValue="Marry Doe" required className="w-full border border-gray-300 rounded-md px-4 py-3 text-gray-700 focus:outline-none focus:border-violet-600" />
        </div>

        <div className="relative mb-6">
          <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-violet-600 font-medium">Password<span className="text-red-500">*</span></label>
          <input type="password" defaultValue="Marry Doe" required className="w-full border border-gray-300 rounded-md px-4 py-3 text-gray-700 focus:outline-none focus:border-violet-600" />
        </div>

        <div className="relative mb-6">
          <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-violet-600 font-medium">Company name</label>
          <input type="text" defaultValue="Marry Doe" className="w-full border border-gray-300 rounded-md px-4 py-3 text-gray-700 focus:outline-none focus:border-violet-600" />
        </div>

        <div className="mb-6">
          <label className="block text-sm text-gray-700 mb-3 font-medium">Are you an Agency?<span className="text-red-500">*</span></label>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="agency" value="yes" className="w-4 h-4 accent-violet-600" defaultChecked />
              <span className="text-gray-700 text-[15px]">Yes</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="agency" value="no" className="w-4 h-4 accent-violet-600" />
              <span className="text-gray-700 text-[15px]">No</span>
            </label>
          </div>
        </div>

        <div className="mt-auto pt-6">
          <button 
            type="submit" 
            className="w-full bg-violet-600 hover:bg-violet-700 text-white font-medium py-3 rounded-md text-center transition-colors"
          >
            Create Account
          </button>
        </div>
      </form>
    </div>
  );
};

export default Register;
