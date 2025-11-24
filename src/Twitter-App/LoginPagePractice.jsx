import React, { useState } from "react";

const LoginPagePractice = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

     const storedUsers = localStorage.getItem("Users");
     
     if (!storedUsers) {
      alert("Your Login Data does not exit! please Sign Up First....");
      return;
     }
     const user = JSON.parse(storedUsers);
     
     console.log(user);
     
     if (email === user.email && password === user.password) {
       alert("login successfuly");
       setEmail("")
       setPassword("")
     }else{
      alert("invaid password or Email");
     }
  };

  return (
    <div className="flex justify-center items-center bg-blue-400 min-h-screen">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-80 bg-gray-200 p-6 rounded-lg shadow">
          <h1 className="text-xl font-bold text-center">Login Twitter</h1>

         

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
           Login
          </button>
        </form>
    </div>
  );
};

export default LoginPagePractice;
