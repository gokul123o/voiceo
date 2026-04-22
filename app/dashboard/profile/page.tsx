"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  Settings, 
  Heart,
  MessageCircle,
  Share2,
  Image as ImageIcon,
  Mic,
  Video,
  MoreHorizontal,
  Grid3X3,
  Bookmark,
  User as UserIcon,
  MapPin,
  Link as LinkIcon,
  Calendar,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

export default function ProfilePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("posts");
  const [user, setUser] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      router.push("/");
      return;
    }

    fetchUserProfile();
    fetchUserPosts();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const response = await fetch("http://localhost:8000/api/accounts/profile/", {
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("access_token")}`,
        }
      });
      if (response.ok) {
        const data = await response.json();
        setUser(data);
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  const fetchUserPosts = async () => {
    try {
      const response = await fetch("http://localhost:8000/api/posts/posts/", {
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("access_token")}`,
        }
      });
      if (response.ok) {
        const data = await response.json();
        const allPosts = data.results || data;
        setPosts(allPosts.filter((post: any) => post.user.id === user?.id));
      }
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getMediaUrl = (url: string) => {
    if (!url) return "";
    if (url.startsWith("http")) return url;
    return `http://localhost:8000${url}`;
  };

  const getProfileImage = () => {
    if (user?.profile_image) {
      return getMediaUrl(user.profile_image);
    }
    return `https://i.pravatar.cc/150?u=${user?.id}`;
  };

  const tabs = [
    { id: "posts", label: "My Posts", icon: Grid3X3 },
    { id: "tagged", label: "Tagged", icon: UserIcon },
    { id: "liked", label: "Liked", icon: Heart },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Profile Header */}
        <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-gray-100">
          {/* Cover Image Placeholder */}
          <div className="h-32 sm:h-48 bg-gradient-to-r from-[#4ed0be] to-[#5ec78c] relative">
            <div className="absolute -bottom-12 left-6">
              <div className="h-24 w-24 sm:h-32 sm:w-32 rounded-full border-4 border-white bg-gray-200 overflow-hidden shadow-lg">
                <img 
                  src={getProfileImage()} 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Profile Info */}
          <div className="pt-14 pb-6 px-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h1 className="text-2xl font-bold text-[#2d3e50]">
                    {user?.first_name && user?.last_name 
                      ? `${user.first_name} ${user.last_name}` 
                      : user?.username}
                  </h1>
                  <span className="px-2 py-0.5 bg-[#e8fbf8] text-[#4ed0be] text-xs font-bold rounded-full">
                    @{user?.username}
                  </span>
                </div>
                
                {user?.bio && (
                  <p className="text-sm text-[#8e9aaf] mt-2 max-w-md">{user.bio}</p>
                )}

                <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-[#8e9aaf]">
                  {user?.phone_number && (
                    <div className="flex items-center gap-1">
                      <UserIcon className="w-3.5 h-3.5" />
                      <span>{user.phone_number}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Joined December 2024</span>
                  </div>
                </div>

                <div className="flex items-center gap-6 mt-4">
                  <div className="text-sm">
                    <span className="font-bold text-[#2d3e50]">0</span>
                    <span className="text-[#8e9aaf] ml-1">Following</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-bold text-[#2d3e50]">0</span>
                    <span className="text-[#8e9aaf] ml-1">Followers</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => router.push("/dashboard/settings")}
                className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm font-bold text-[#4c5d73] hover:bg-gray-50 transition-colors"
              >
                <Settings className="w-4 h-4" />
                <span>Edit Profile</span>
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-t border-gray-100">
            <div className="flex">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold transition-colors border-b-2 ${
                    activeTab === tab.id
                      ? "border-[#4ed0be] text-[#4ed0be]"
                      : "border-transparent text-[#8e9aaf] hover:text-[#4c5d73]"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {activeTab === "posts" && (
            <>
              {isLoading ? (
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 text-center">
                  <div className="animate-pulse text-[#8e9aaf]">Loading posts...</div>
                </div>
              ) : posts.length === 0 ? (
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ImageIcon className="w-8 h-8 text-[#8e9aaf]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#2d3e50] mb-2">No posts yet</h3>
                  <p className="text-sm text-[#8e9aaf]">Start sharing your moments!</p>
                </div>
              ) : (
                posts.map(post => (
                  <article key={post.id} className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full overflow-hidden border border-gray-100">
                          <img src={getProfileImage()} alt={user?.username} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h3 className="font-bold text-[#2d3e50] text-sm">
                            {user?.first_name && user?.last_name 
                              ? `${user.first_name} ${user.last_name}` 
                              : user?.username}
                          </h3>
                          <div className="flex items-center gap-2 text-xs text-[#8e9aaf]">
                            <span>@{user?.username}</span>
                            <span className="w-1 h-1 bg-gray-300 rounded-full" />
                            <span>{new Date(post.created_at).toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                      <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
                        <MoreHorizontal className="w-4 h-4 text-[#8e9aaf]" />
                      </button>
                    </div>

                    {post.content && (
                      <p className="text-sm leading-relaxed text-[#4c5d73]">{post.content}</p>
                    )}

                    {post.image && (
                      <div className="rounded-2xl overflow-hidden border border-gray-50 max-h-[300px] bg-gray-50">
                        <img src={getMediaUrl(post.image)} alt="Post image" className="w-full h-full object-contain mx-auto" />
                      </div>
                    )}

                    {post.video && (
                      <div className="rounded-2xl overflow-hidden border border-gray-50 max-h-[300px] bg-gray-900">
                        <video src={getMediaUrl(post.video)} controls className="w-full h-full max-h-[300px] mx-auto" />
                      </div>
                    )}

                    {post.audio && (
                      <div className="p-4 bg-gray-50 rounded-2xl flex flex-col items-center gap-2 border border-gray-100">
                        <div className="flex items-center gap-2 text-[#4ed0be]">
                          <Mic className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase">Voice Note</span>
                        </div>
                        <audio src={getMediaUrl(post.audio)} controls className="w-full" />
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-6">
                        <button className="flex items-center gap-1.5 text-[#8e9aaf] hover:text-red-500 transition-colors">
                          <Heart className="w-4 h-4" />
                          <span className="text-xs font-bold">0</span>
                        </button>
                        <button className="flex items-center gap-1.5 text-[#8e9aaf] hover:text-[#4ed0be] transition-colors">
                          <MessageCircle className="w-4 h-4" />
                          <span className="text-xs font-bold">0</span>
                        </button>
                        <button className="flex items-center gap-1.5 text-[#8e9aaf] hover:text-blue-500 transition-colors">
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </>
          )}

          {activeTab === "tagged" && (
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserIcon className="w-8 h-8 text-[#8e9aaf]" />
              </div>
              <h3 className="text-lg font-bold text-[#2d3e50] mb-2">No tagged posts</h3>
              <p className="text-sm text-[#8e9aaf]">Posts where you are tagged will appear here.</p>
            </div>
          )}

          {activeTab === "liked" && (
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-[#8e9aaf]" />
              </div>
              <h3 className="text-lg font-bold text-[#2d3e50] mb-2">No liked posts</h3>
              <p className="text-sm text-[#8e9aaf]">Posts you have liked will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
