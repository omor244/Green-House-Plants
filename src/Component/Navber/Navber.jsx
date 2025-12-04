import { Link, NavLink } from "react-router";
import logo from '../../assets/Logo.webp'
import { use } from "react";
import AuthContext from "../Context/AuthContext";
import { toast } from "react-toastify";
import Loading from "../Loading/Loading";

const Navber = () => {

    const { user, signOutuser } = use(AuthContext)



    const handelSingnOutuser = () => {

        signOutuser()
            .then(res => {

                toast.success('sign out ')
            })
            .catch(err => {
                console.log(err)
            })

    }


    return (
        <nav className="lg:my-0 bg-[#00634b] shadow-sm sticky top-0 z-50 ">
            <div className="navbar w-full max-w-7xl mx-auto px-4 lg:px-8">
                <div className="navbar-start">
                    <div className="dropdown z-40">
                        <div tabIndex={0} role="button" className="btn text-white btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu text-white menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li className="text-black"><NavLink to={'/'}>Home</NavLink></li>
                            <li className="text-black"><NavLink to={'/plants'}>Plants</NavLink></li>
                            <li className="text-black"><NavLink to={'/profile'}>My Profile</NavLink></li>
                        </ul>
                    </div>
                    <Link to={'/'}><img className="w-52" src={logo} alt="" /></Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal text-lg px-1">
                        <li className="text-white"><NavLink to={'/'}>Home</NavLink></li>
                        <li className="text-white"><NavLink to={'/plants'}>Plants</NavLink></li>
                        <li className="text-white"><NavLink to={'/profile'}>My Profile</NavLink></li>
                        <li className="text-white"><NavLink to={'/Contact-Us'}>Contact Us</NavLink></li>
                    </ul>
                </div>
                <div className="navbar-end">
                    {user ? (
                        <div>
                            <div className="dropdown z-50 dropdown-end">
                                <div tabIndex={0} role="button" className=" w-12 h-12 rounded-full m-1"><img src={user.photoURL} className="w-12 h-12 rounded-full" alt="" /></div>
                                <ul tabIndex="-1" className="dropdown-content font-semibold menu bg-white/40 text-white rounded-box z-1 w-52 p-2 shadow-sm">
                                    <li className=" bg-green-900 text-white"><a>{user.displayName}</a></li>
                                    <li ><button className="btn bg-white/50" onClick={handelSingnOutuser}>Sign Out</button ></li>
                                </ul>
                            </div>
                        </div>
                    ) : <Link to={'/login'} className="text-lg btn font-medium">Login </Link>}
                </div>
            </div>
        </nav>
    );
};

export default Navber;