import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // 

const LoginPage = ({ onLogin }) => {
  const [namaUser, setNamaUser] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate(); // ⬅️ inisialisasi navigator

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/users/login", {
        nama_user: namaUser,
      });
      localStorage.setItem("user", JSON.stringify(res.data.user));
      onLogin(res.data.user); // set state di App.jsx
      navigate("/"); // ⬅️ redirect ke dashboard setelah login sukses
    } catch (err) {
      setError(err.response?.data?.message || "Login gagal");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 p-4">
      <div className="bg-white shadow-2xl rounded-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Inventory App</h1>

        {error && <div className="bg-red-100 text-red-600 p-3 rounded mb-4">{error}</div>}

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Masukkan Nama User"
            value={namaUser}
            onChange={(e) => setNamaUser(e.target.value)}
            className="w-full p-3 border rounded mb-4"
          />
          <button type="submit" className="w-full bg-blue-500 text-white p-3 rounded">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
