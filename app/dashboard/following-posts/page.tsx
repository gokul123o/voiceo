"use client";

import DashboardLayout from "@/components/DashboardLayout";

export default function FollowingPostsSample() {
  return (
    <DashboardLayout>
      <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 min-h-[400px] flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-20 h-20 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center mb-4">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-[#2d3e50]">Following Feed</h1>
        <p className="text-[#8e9aaf] max-w-md">
          See the latest updates from people you follow. Connect and share your thoughts.
        </p>
        <div className="flex flex-col gap-4 w-full max-w-2xl mt-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-4 border border-gray-100 rounded-2xl flex items-center gap-4 bg-gray-50/50">
              <div className="w-12 h-12 bg-gray-200 rounded-full flex-shrink-0"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                <div className="h-3 bg-gray-200 rounded w-3/4"></div>
              </div>
              <button className="px-4 py-2 border border-[#4ed0be] text-[#4ed0be] rounded-xl font-bold text-sm">
                Unfollow
              </button>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
