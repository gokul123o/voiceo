"use client";

import DashboardLayout from "@/components/DashboardLayout";

export default function TopPostsSample() {
  return (
    <DashboardLayout>
      <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 min-h-[400px] flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-20 h-20 bg-yellow-50 text-yellow-500 rounded-2xl flex items-center justify-center mb-4">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-[#2d3e50]">Top Trending Posts</h1>
        <p className="text-[#8e9aaf] max-w-md">
          Discover the most popular content on Voiceo. We've gathered the most liked and shared posts from around the community.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl mt-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-4 border border-gray-100 rounded-2xl text-left bg-gray-50/50">
              <div className="w-full h-24 bg-gray-200 rounded-xl mb-3"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
