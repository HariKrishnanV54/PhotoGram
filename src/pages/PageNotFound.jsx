import React from "react";
import { Link } from "react-router-dom";

function PageNotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center text-center p-6">
      <img
        className="w-64 max-w-full rounded-2xl mb-6"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs-gU6OqhofUYshqfxIXvaufTHHo5TfuTSti0XbWtmjAd3-2LDoopnwbKP&s=10"
        alt="Page Not Found"
      />

      <h1 className="text-2xl font-bold text-slate-900 mb-4">
        WE ARE SORRY, LOOKS LIKE YOU'RE LOST
      </h1>

      <Link
        to="/"
        className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium shadow-xs transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default PageNotFound;