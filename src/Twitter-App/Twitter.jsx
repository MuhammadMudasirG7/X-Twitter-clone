import React, { useState } from "react";
import { Link } from "react-router-dom";

const Twitter = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="flex justify-around items-center bg-white p-10 rounded-xl shadow-xl h-screen">

      
      <div>
        <img
          src="/x-removebg-preview.png"
          alt="logo"
          className="w-62 h-62 object-contain"
        />
      </div>

      
      <div>
        <h1 className="text-3xl font-bold mb-6">Happening Now</h1>
        <h2 className="text-xl font-semibold mb-4">Join Today</h2>

        <form className="flex flex-col gap-5 w-80 bg-gray-200 p-6 rounded-lg shadow">
          <h1 className="text-xl font-bold text-center">Signup Twitter</h1>

          <input
            type="text"
            placeholder="Enter your name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border border-gray-400 rounded-md bg-white"
          />

          <input
            type="email"
            placeholder="Email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-400 rounded-md bg-white"
            required
          />

          <input
            type="password"
            placeholder="Password..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border border-gray-400 rounded-md bg-white"
            required
          />

          <button
            type="submit"
            className="px-4 py-2 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-md"
          >
            Signup
          </button>
        </form>

        
        <p className="mt-3 text-sm"> Already have an account?{" "}
        <Link to="/login" className="text-blue-600 hover:underline">
            Login
        </Link>
        
        </p>

      </div>
    </div>
  );
};

export default Twitter;
