import { use, useRef, useState } from "react";
import { Link, useLocation, useNavigate} from "react-router";
import AuthContext from "../Component/Context/AuthContext";
import { toast } from "react-toastify";
import { FaEyeSlash, FaRegEye } from "react-icons/fa";


const Login = () => {
    const { loginuser, signInwithGoogle, setpassword } = use(AuthContext)
    
    const [togle, settogle] = useState(true)
    const navigate = useNavigate()

    const location = useLocation()
    const emailref = useRef()




  



    const handelonsubmite = e => {
        e.preventDefault()

        const email = e.target.email.value 
        const password = e.target.password.value 
      
        loginuser(email, password)
            .then(res => {
              
                navigate('/')
                navigate(location?.state ? location.state : '/')
                toast.success('Login successfully')
               
            })
            .catch(err => {


                
                
                if (err.code == 'auth/invalid-credential') {
                    toast.error('Wrong password ')
                    return
                }
        })
    }

    const handelsignInwithgoogle = () => {
        
        signInwithGoogle()
            .then(res => {
                
                navigate('/')
                navigate(location?.state ? location.state : '/')
                toast.success('login successfully')
            })
            .catch(err => {

            
               
                toast.error(err.massage)
        })
    }

    const handelforgetpassword = () => {
       

        const email = emailref.current.value

        setpassword(email) 
            .then(res => {
                toast.success('Check You Email')
                
            })
            .catch(err => {
               
                toast.error('error')
        })

    }
  

    const handeltoggle = () => {
        
        settogle(!togle)
    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-secondary relative overflow-hidden">
         
       


            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-28 p-6 lg:p-10 text-white">
                
                <div className="max-w-lg text-center lg:text-left">
                    <h1 className="text-5xl font-extrabold drop-shadow-lg">
                        Welcome Back
                    </h1>
                    <p className="mt-4 text-lg text-white/80 leading-relaxed">
                        Sign in to continue your journey. Manage your account, explore new
                        features, and more.
                    </p>
                    <Link to={'/'} className="btn btn-primary px-8">Go Home</Link>
                  
                </div>

                {/* Login card */}
                <div className="w-full max-w-md backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-8">



                    <form  onSubmit={handelonsubmite} className="space-y-5">
                        <h2 className="text-2xl font-semibold mb-2 text-center text-white">
                            LogIn
                        </h2>

                        <div>
                            <label className="block text-sm mb-1">Email</label>
                            <input
                                ref={emailref}
                                type="email"
                                name="email"
                                placeholder="Email"
                                required
                                className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>

                        <div className="relative">
                            <label className="block text-sm mb-1">Password</label>
                            <input
                                type={togle ? 'text' : "password"}
                                name="password"
                                placeholder="••••••••"
                                required
                                className="input input-bordered w-full bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                           
                            <span onClick={handeltoggle} className=" top-9 absolute right-3 cursor-pointer "> {togle ? <FaEyeSlash/> : <FaRegEye />}</span>
                           
                            <div><a onClick={handelforgetpassword} className="link link-hover">Forgot password?</a></div>
                        </div>
                     
                        <button type="submit" className=" btn btn-secondary w-full">
                            Login
                        </button>

                        {/* Divider */}
                        <div className="flex items-center justify-center gap-2 my-2">
                            <div className="h-px w-16 bg-white/30"></div>
                            <span className="text-sm text-white/70">or</span>
                            <div className="h-px w-16 bg-white/30"></div>
                        </div>

                        {/* Google Signin */}
                        <button
                          onClick={handelsignInwithgoogle}
                            type="button"

                            className="flex items-center justify-center gap-3 bg-white text-gray-800 px-5 py-2 rounded-lg w-full font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
                        >
                            <img
                                src="https://www.svgrepo.com/show/475656/google-color.svg"
                                alt="google"
                                className="w-5 h-5"
                            />
                            Continue with Google
                        </button>

                        <p className="text-center text-sm text-white/80 mt-3">
                            Don’t have an account?{" "}
                            <Link
                                to="/register"
                                className="text-yellow-300 hover:text-white underline"
                            >
                                Register
                            </Link>
                        </p>
                    </form>

                </div>
            </div>

        </div>

    );
};

export default Login;