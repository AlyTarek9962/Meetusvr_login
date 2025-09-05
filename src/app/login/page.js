"use client";

import { HiOutlineMail } from "react-icons/hi";
import { CiLock } from "react-icons/ci";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "@/store/auth";
import { useRouter } from "next/navigation";
import Image from "next/image";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const router = useRouter();
  const { loading, error } = useSelector((state) => state.auth);

  const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const result = await dispatch(loginUser({ email, password })).unwrap();
      console.log("Login success:", result);
      router.push("/dashboard");
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  return (
    <div className="background rounded-2xl border-[2.5px] border-white py-[16px] pe-20 min-h-screen w-full flex flex-row justify-center items-center">
      {/* Form */}
      <form
        onSubmit={handleLogin}
        className="flex flex-col gap-4 justify-center items-center w-[554px] left-[40px] pe-[20px]"
      >
        <h2 className="lg:text-6xl md:text-5xl">Welcome back</h2>
        <p className="text-center">
          Step into our shopping metaverse for an <br />
          unforgettable shopping experience
        </p>

        {/* Email */}
        <div className="relative">
          <HiOutlineMail className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-500" />
          <input
            className="rounded-lg border border-white lg:w-[381px] lg:h-[57px] bg-slate-100 px-8 py-2"
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Password */}
        <div className="relative">
          <CiLock className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-500" />
          <input
            className="rounded-lg border border-white lg:w-[381px] lg:h-[57px] bg-slate-100 px-8 py-2"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-fuchsia-700 text-white lg:w-[381px] lg:h-[57px] rounded-lg border border-white"
          disabled={!isValidEmail(email) || !password || loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {error && <p className="text-red-500 mt-2">{error}</p>}

        <p className="text-xs">
          Don&apos;t have an account?{" "}
          <span className="text-fuchsia-700 font-semibold cursor-pointer">
            Sign Up
          </span>
        </p>
      </form>

      {/* Right Side (Images) */}
      <div className="w-[826px] h-full relative flex flex-col gap-10 justify-center items-center">
        <div className="flex h-full justify-center items-center">
          <Image
            className="-rotate-12 items-center justify-center size"
            src="/logo1.png"
            alt="logo"
            width={744}
            height={200}
          />
          <Image
            className="absolute -rotate-12"
            src="/logo2.png"
            alt="logo"
            width={744}
            height={200}
          />
        </div>
        <div className="flex justify-center items-center">
          <Image src="/logo3.png" alt="logo" width={413} height={75} />
        </div>
      </div>
    </div>
  );
}

export default Login;
