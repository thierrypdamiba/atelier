import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center my-16 text-center">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 border-4 border-purple-500 rounded-full animate-spin"></div>
        <div className="absolute inset-2 border-4 border-gray-700 rounded-full"></div>
      </div>
      <p className="mt-6 text-xl font-semibold text-white tracking-wider">Generating Concepts...</p>
      <p className="text-gray-400 mt-2">AI is creating, this may take a moment.</p>
    </div>
  );
};

export default Loader;
