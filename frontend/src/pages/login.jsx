import React, { useState } from "react";
import {
  HiOutlineMail,
  HiOutlineLockClosed,
  HiOutlineUser,
} from "react-icons/hi";
import { FiArrowRight } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import Headerhome from "../components/headerHome";

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <>
      <Headerhome />
      <div className="min-h-[calc(100vh-5rem)] w-full bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white w-full max-w-5xl rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[600px]">
          <div
            className="hidden md:flex md:w-1/2 relative bg-cover bg-center transition-all duration-500"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1512100356356-de1b84283e18?q=80&w=1000&auto=format&fit=crop')",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

            <div className="absolute bottom-0 p-10 text-white w-full">
              <h2 className="text-4xl font-bold mb-4">
                Start your journey to paradise
              </h2>
              <p className="text-gray-200 mb-8 text-lg">
                Discover secluded beaches, vibrant coral reefs, and the ultimate
                relaxation experience.
              </p>
            </div>
          </div>

          <div className="w-full md:w-1/2 p-8 sm:p-12 lg:px-16 flex flex-col justify-center relative">
            <div className="flex border-b border-gray-200 mb-8">
              <button
                onClick={() => setIsLogin(true)}
                className={`w-1/2 pb-4 font-semibold border-b-2 transition-colors duration-300 ${
                  isLogin
                    ? "text-[#0073b1] border-[#0073b1]"
                    : "text-gray-400 border-transparent hover:text-gray-600"
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`w-1/2 pb-4 font-semibold border-b-2 transition-colors duration-300 ${
                  !isLogin
                    ? "text-[#0073b1] border-[#0073b1]"
                    : "text-gray-400 border-transparent hover:text-gray-600"
                }`}
              >
                Register
              </button>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {isLogin ? "Welcome Back" : "Create an Account"}
            </h3>
            <p className="text-gray-500 mb-6 text-sm">
              {isLogin
                ? "Please enter your details to sign in."
                : "Sign up to start your journey and share experiences."}
            </p>

            <form className="space-y-4">
              {!isLogin && (
                <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-down">
                  <div className="w-full">
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      First Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <HiOutlineUser className="w-5 h-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        placeholder="John"
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0073b1] focus:bg-white transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div className="w-full">
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Last Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <HiOutlineUser className="w-5 h-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        placeholder="Doe"
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0073b1] focus:bg-white transition-colors text-sm"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <HiOutlineMail className="w-5 h-5 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0073b1] focus:bg-white transition-colors text-sm"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-bold text-gray-700">
                    Password
                  </label>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <HiOutlineLockClosed className="w-5 h-5 text-gray-400" />
                  </div>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0073b1] focus:bg-white transition-colors text-sm"
                  />
                </div>
              </div>

              {!isLogin && (
                <div className="animate-fade-in-down">
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Re-enter Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <HiOutlineLockClosed className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0073b1] focus:bg-white transition-colors text-sm"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-[#0073b1] hover:bg-blue-700 text-white font-semibold py-3.5 rounded-lg flex justify-center items-center transition-colors mt-4"
              >
                {isLogin ? "Login" : "Register"}{" "}
                <FiArrowRight className="w-5 h-5 ml-2" />
              </button>
            </form>

            <div className="my-6 flex items-center justify-center">
              <div className="border-t border-gray-200 flex-grow"></div>
              <span className="px-3 text-xs text-gray-400 font-semibold uppercase tracking-wider">
                {isLogin ? "Or log in with" : "Or sign up with"}
              </span>
              <div className="border-t border-gray-200 flex-grow"></div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button className="w-full flex items-center justify-center py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <FcGoogle className="w-5 h-5 mr-2" />
                <span className="text-sm font-semibold text-gray-700">
                  {isLogin ? "Google" : "Sign up with Google"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
