import Myfooter from '../Myfooter/Myfooter';
import Myheader from '../Myheader/Myheader';
import SideBar from '../SideBar/SideBar';
import './MainPage.css';
import { Link, Outlet } from 'react-router-dom';


const MainPage = () => (
  <div className="MainPage">
    <Myheader></Myheader>
    <SideBar></SideBar>
    <main>
      <Outlet />
    </main>
    <Myfooter></Myfooter>
  </div>
);

export default MainPage;
