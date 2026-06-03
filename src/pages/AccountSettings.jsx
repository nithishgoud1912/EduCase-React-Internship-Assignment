import React from 'react';

const AccountSettings = () => {
  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-gray-50">
      <div className="bg-white py-4 px-4 shadow-sm border-b border-gray-100">
        <h1 className="text-[18px] font-medium text-gray-800">Account Settings</h1>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <img 
              src="https://i.pravatar.cc/150?img=47" 
              alt="Profile" 
              className="w-[72px] h-[72px] rounded-full object-cover"
            />
            <button className="absolute bottom-0 right-0 bg-violet-600 p-1 rounded-full text-white border-[3px] border-gray-50 flex items-center justify-center translate-x-1 translate-y-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          <div>
            <h2 className="font-bold text-gray-900 text-[15px]">Marry Doe</h2>
            <p className="text-gray-500 text-sm mt-0.5">Marry@Gmail.Com</p>
          </div>
        </div>

        <p className="text-gray-500 text-[15px] leading-relaxed mb-8 pr-2">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
        
        <div className="w-full border-t border-dashed border-gray-300"></div>
      </div>
    </div>
  );
};

export default AccountSettings;
