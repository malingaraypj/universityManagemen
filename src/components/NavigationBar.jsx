import { Button } from "antd";
import { NavLink } from "react-router-dom";

const NavigationBar = () => {
  return (
    <div className="w-screen h-14 bg-blue-500 flex items-center">
        <div className="w-[50%] flex justify-around items-center">
          <NavLink to={'/'} className=' text-white px-3 py-1 rounded-lg  hover:bg-blue-400'>Student Dashboard</NavLink>
          <NavLink to={'/enrollmentDashboard'} className=' text-white px-3 py-1 rounded-lg  hover:bg-blue-400'>Enrollment Dashboard</NavLink>
          <NavLink to={'/#'} className=' text-white px-3 py-1 rounded-lg  hover:bg-blue-400'>3rd Dashboard</NavLink>
          <NavLink to={'/#'} className=' text-white px-3 py-1 rounded-lg  hover:bg-blue-400'>4th Dashboard</NavLink>
        </div>
    </div>
  );
};

export default NavigationBar;