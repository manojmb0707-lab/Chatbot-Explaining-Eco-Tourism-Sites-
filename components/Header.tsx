
import React from 'react';
import { LeafIcon } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="bg-emerald-700 text-white p-4 shadow-md flex items-center justify-center sticky top-0 z-10">
      <LeafIcon className="w-8 h-8 mr-3" />
      <div>
        <h1 className="text-xl font-bold">Karnataka Eco-Tourism Guide</h1>
        <p className="text-sm text-emerald-200">Your friendly AI travel companion</p>
      </div>
    </header>
  );
};

export default Header;
