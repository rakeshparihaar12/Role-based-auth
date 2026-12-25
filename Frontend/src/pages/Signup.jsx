import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from "react-toastify";
import Axios from '../services/axios';
import { useAuth } from '../context/AuthContext';


const Signup = () => {
  const navigate = useNavigate()
  const {login} = useAuth()
  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    password: ""
  })

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSignup = async (e) => {
    e.preventDefault()

    const name = userInfo.name.trim();
    const email = userInfo.email.trim();
    const password = userInfo.password;


    if (!name || !email || !password) {

      return toast.error("All feild are required");
    }

    try {
      const res = await Axios.post('/auth/signup', {
        name,
        email: email.toLowerCase(),
        password
      });
      
      login(res.data.token,res.data.user)
      navigate('/home')
      toast.success(res.data.message || "Signup successful!");

    } catch (err) {
      toast.error(
        err.response?.data?.message || "Signup failed"
      );
    }
  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h1 className="text-2xl font-bold text-gray-900">Create an account</h1>
        <p className="text-sm text-gray-500 mt-1">
          Sign up with your name, email, and password.
        </p>

        <form onSubmit={handleSignup} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Name
            </label>
            <input
              onChange={handleChange}
              value={userInfo.name}
              onClick={() => console.log("Button clicked")}
              id="name"
              type="text"
              name="name"
              placeholder="Rakesh Kumar"
              className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email
            </label>
            <input
              value={userInfo.email}
              onChange={handleChange}
              id="email"
              type="email"
              name="email"
              placeholder="rakesh@gmail.com"
              className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password
            </label>
            <input
              value={userInfo.password}
              onChange={handleChange}
              id="password"
              type="password"
              name="password"
              placeholder="At least 6 characters"
              className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors cursor-pointer"
          >
            Sign Up
          </button>
        </form>


        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-medium text-indigo-600 hover:text-indigo-700"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Signup
