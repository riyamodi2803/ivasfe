"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Eye, CheckCircle2 } from "lucide-react";
import { GridLines } from "./GridLines";

export const PassProtected: React.FC = () => {
  const [password, setPassword] = useState("");
  const [authorized, setAuthorized] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "studioarch") {
      setAuthorized(true);
      setErrorMsg("");
    } else {
      setErrorMsg("Incorrect passcode. Try 'studioarch'.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-white font-sans overflow-hidden text-black pt-36 pb-24 min-h-[75vh] flex items-center"
    >
      <GridLines theme="light" />

      <div className="relative z-10 max-w-md mx-auto w-full px-6 text-center">
        {!authorized ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-neutral-50 border border-neutral-200 p-8 rounded-3xl flex flex-col gap-6 shadow-sm"
          >
            <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center mx-auto text-white">
              <Lock className="w-5 h-5" />
            </div>

            <div>
              <h1 className="text-xl font-bold uppercase tracking-tight text-black">
                PROTECTED CONTENT
              </h1>
              <p className="text-neutral-555 text-xs mt-1.5 leading-relaxed">
                This project layout sheet is password-restricted. Please enter the passcode to access.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-[9px] uppercase tracking-widest font-bold text-neutral-500">
                  ENTER PASSCODE (Try &apos;studioarch&apos;)
                </label>
                <div className="relative flex items-center">
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white border border-neutral-250 focus:border-black outline-none rounded-xl py-3 px-4 text-sm transition-colors text-black"
                  />
                  <Eye className="w-4 h-4 text-neutral-400 absolute right-4 cursor-pointer" />
                </div>
                {errorMsg && (
                  <span className="text-[10px] text-red-655 font-bold uppercase tracking-wider mt-1">
                    {errorMsg}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white hover:bg-neutral-800 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer shadow-sm"
              >
                Unlock Sheet
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-neutral-50 border border-green-200 p-8 rounded-3xl flex flex-col items-center gap-4 shadow-sm"
          >
            <CheckCircle2 className="w-12 h-12 text-green-600 animate-bounce" />
            <h2 className="text-xl font-bold uppercase tracking-tight text-black">
              ACCESS GRANTED
            </h2>
            <p className="text-neutral-555 text-xs leading-relaxed max-w-xs">
              Password confirmed. You have unlocked the digital drawing blueprints and layout assets.
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
