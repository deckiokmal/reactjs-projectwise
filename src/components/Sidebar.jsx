import { useState } from 'react';
import { NavLink, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

// React Icons
import { MdMenuOpen, MdOutlineDashboard, MdOutlineAnalytics } from "react-icons/md";
import { FaProductHunt, FaBriefcase, FaHandsHelping } from "react-icons/fa";
import { TbReportSearch } from "react-icons/tb";
import { CiSettings } from "react-icons/ci";
import { AiOutlineBulb } from "react-icons/ai";

// FontAwesome Icons
import {
    faRobot,
} from '@fortawesome/free-solid-svg-icons';

// Sidebar Menu Config
const sidebarMenu = [
  { icon: <MdOutlineDashboard size={30} />, label: 'Dashboard', path: '/dashboard' },
  { icon: <FaBriefcase size={30} />, label: 'Projects', path: '/projects' },
  { icon: <TbReportSearch size={30} />, label: 'BANT Analysis', path: '/bant' },
  { icon: <FaProductHunt size={30} />, label: 'Products', path: '/products' },
  { icon: <FaHandsHelping size={30} />, label: 'Vendor Management', path: '/vendors' },
  { icon: <AiOutlineBulb size={30} />, label: 'AI Analysis', path: '/aianalysis' },
  { icon: <MdOutlineAnalytics size={30} />, label: 'Report', path: '/reports' },
  { icon: <CiSettings size={30} />, label: 'Settings', path: '/settings' }
];

export default function Sidebar() {
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(true);

  const handleToggleSidebar = () => setIsOpen((prev) => !prev);

  return (
    <nav className={`shadow-md h-screen flex flex-col duration-500 bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl border-r border-gray-200/50 dark:border-gray-700/50 relative text-white ${isOpen ? 'w-60' : 'w-16'}`}>

      {/* Header Brand */}
      <div className={`py-2 h-20 flex justify-center items-center ${isOpen && 'space-x-3'}`}>
        {/* Logo Brand */}
        <FontAwesomeIcon icon={faRobot} className={`text-3xl text-blue-500 duration-300 ${isOpen ? 'rotate-0 space-x-2' : 'rotate-360'}`} onClick={handleToggleSidebar}/>

        <h2 className={`text-lg font-bold bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent duration-300 overflow-hidden ${isOpen ? 'w-30 opacity-100' : 'w-0 opacity-0'}`}>
          PROJECTWISE
        </h2>

        {/* ToggleMenu */}
        <MdMenuOpen
          size={34}
          onClick={handleToggleSidebar}
          className={`cursor-pointer duration-500 ${!isOpen && 'rotate-180 hidden'}`}
        />
      </div>

      {/* Menu Items */}
      <ul className="flex-1">
        {sidebarMenu.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <li key={item.path} className="relative p-1">
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `group flex items-center space-x-3 px-3 py-3 rounded-xl transition-all duration-300 border ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border-cyan-500/30 shadow-lg shadow-cyan-500/10 text-cyan-600 dark:text-cyan-400'
                      : 'bg-transparent border-transparent hover:border-cyan-500/20 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`
                }
              >
                {/* Icon */}
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${!isOpen && 'w-full'} py-2 transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-br from-cyan-200 to-white shadow-lg'
                      : 'bg-gray-200/50 dark:bg-gray-700/50 group-hover:bg-cyan-500/20'
                  }`}
                >
                  {item.icon}
                </div>

                {/* Label (expanded) */}
                <p className={`${!isOpen && 'w-0 translate-x-24'} duration-500 overflow-hidden`}>{item.label}</p>

                {/* Floating Label (collapsed) */}
                <p
                  className={`${
                    isOpen ? 'hidden' : ''
                  } absolute left-32 shadow-md rounded-md w-0 p-0 
                    duration-150 overflow-hidden
                    ${
                      location.pathname === item.path
                        ? 'text-cyan-500 bg-gray-800/95'
                        : 'group-hover:text-white-500/20 group-hover:bg-gray-800/95'
                    }
                    group-hover:w-fit group-hover:p-2 group-hover:left-16`}
                >
                  {item.label}
                </p>

                {/* Active Indicator */}
                {isActive && <div className="ml-auto w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"></div>}
              </NavLink>
            </li>
          );
        })}
      </ul>

    </nav>
  );
}
