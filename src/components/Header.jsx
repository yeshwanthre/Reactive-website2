'use client';

import { useState } from 'react';
import { Link } from "react-router-dom";


export default function Header() {
  const [activeItem, setActiveItem] = useState('Home');

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left - Logo */}
          <div className="flex items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-pacifico">
              StudyHub
            </div>
          </div>

          {/* Center - Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {['Home', 'About', 'Contact'].map((item) => (
              <Link
                key={item}
                href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  activeItem === item
                    ? 'text-blue-600'
                    : 'text-gray-700 hover:text-blue-600'
                } group`}
                onClick={() => setActiveItem(item)}
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* Right - Settings Icon */}
          <div className="flex items-center">
            <button className="relative p-3 rounded-full hover:bg-gray-50 transition-all duration-300 group">
              <div className="w-5 h-5 flex items-center justify-center">
                <i className="ri-settings-3-line text-xl text-gray-700 group-hover:text-blue-600 transition-colors duration-300"></i>
              </div>
              <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
