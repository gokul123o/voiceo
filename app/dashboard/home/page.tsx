"use client";

import DashboardLayout from "@/components/DashboardLayout";

export default function HomeSample() {
  return (
    <DashboardLayout>
      <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 min-h-[400px] flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-20 h-20 bg-[#e8fbf8] text-[#4ed0be] rounded-2xl flex items-center justify-center mb-4">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-[#2d3e50]">Welcome to Voiceo Home</h1>
        <p className="text-[#8e9aaf] max-w-md">
          This is your personal home space. Stay tuned for more features like personalized news, recommended connections, and more.
        </p>
        <button className="bg-[#4ed0be] text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-[#4ed0be]/30 transition-all">
          Explore Now
        </button>
      </div>
    </DashboardLayout>
  );
}
