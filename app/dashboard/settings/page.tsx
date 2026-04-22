"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { 
  Settings as SettingsIcon,
  User as UserIcon,
  Phone,
  Mail,
  Heart,
  Image as ImageIcon,
  Save,
  X,
  Camera,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

export default function SettingsPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    username: "",
    email: "",
    phone_number: "",
    bio: "",
    profile_image: null as File | null,
  });
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      router.push("/");
      return;
    }
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await fetch("http://localhost:8000/api/accounts/profile/", {
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("access_token")}`,
        }
      });
      if (response.ok) {
        const data = await response.json();
        setFormData({
          first_name: data.first_name || "",
          last_name: data.last_name || "",
          username: data.username || "",
          email: data.email || "",
          phone_number: data.phone_number || "",
          bio: data.bio || "",
          profile_image: null,
        });
        if (data.profile_image) {
          setPreviewUrl(`http://localhost:8000${data.profile_image}`);
        }
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, profile_image: file }));
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const getMediaUrl = (url: string) => {
    if (!url) return "";
    if (url.startsWith("http")) return url;
    return `http://localhost:8000${url}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    const submitData = new FormData();
    submitData.append("first_name", formData.first_name);
    submitData.append("last_name", formData.last_name);
    submitData.append("phone_number", formData.phone_number);
    submitData.append("bio", formData.bio);
    if (formData.profile_image) {
      submitData.append("profile_image", formData.profile_image);
    }

    try {
      const response = await fetch("http://localhost:8000/api/accounts/profile/", {
        method: "PATCH",
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("access_token")}`,
        },
        body: submitData,
      });

      if (response.ok) {
        setMessage({ type: 'success', text: "Profile updated successfully!" });
        if (formData.profile_image) {
          localStorage.setItem("user", JSON.stringify({ ...JSON.parse(localStorage.getItem("user") || "{}"), profile_image: previewUrl }));
        }
        setTimeout(() => {
          router.push("/dashboard/profile");
        }, 1500);
      } else {
        const data = await response.json();
        setMessage({ type: 'error', text: JSON.stringify(data) });
      }
    } catch (error) {
      setMessage({ type: 'error', text: "Error updating profile" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Settings Header */}
        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-[#2d3e50]">Edit Profile</h1>
              <p className="text-sm text-[#8e9aaf] mt-1">Update your personal information</p>
            </div>
            <button 
              onClick={() => router.push("/dashboard/profile")}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-[#8e9aaf]" />
            </button>
          </div>

          {/* Profile Image Section */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative">
              <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-[#4ed0be]/20 bg-gray-100">
                {previewUrl ? (
                  <img src={previewUrl} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <UserIcon className="w-12 h-12 text-gray-300" />
                  </div>
                )}
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 p-2 bg-[#4ed0be] text-white rounded-full shadow-lg hover:bg-[#3dbfaa] transition-colors"
              >
                <Camera className="w-4 h-4" />
              </button>
              <input
                type="file"
                accept="image/*"
                hidden
                ref={fileInputRef}
                onChange={handleImageChange}
              />
            </div>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="mt-3 text-sm font-semibold text-[#4ed0be] hover:underline"
            >
              Change Photo
            </button>
          </div>

          {/* Message */}
          {message && (
            <div className={`mb-6 p-4 rounded-xl text-sm font-medium ${
              message.type === 'success' 
                ? 'bg-green-50 text-green-600 border border-green-100' 
                : 'bg-red-50 text-red-600 border border-red-100'
            }`}>
              {message.text}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* First Name */}
              <div>
                <label className="block text-sm font-semibold text-[#4c5d73] mb-2">
                  First Name
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8e9aaf]">
                    <UserIcon className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    name="first_name"
                    value={formData.first_name}
                    onChange={handleChange}
                    placeholder="John"
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4ed0be]/20 focus:border-[#4ed0be] transition-all text-sm"
                  />
                </div>
              </div>

              {/* Last Name */}
              <div>
                <label className="block text-sm font-semibold text-[#4c5d73] mb-2">
                  Last Name
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8e9aaf]">
                    <UserIcon className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleChange}
                    placeholder="Doe"
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4ed0be]/20 focus:border-[#4ed0be] transition-all text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Username */}
            <div>
              <label className="block text-sm font-semibold text-[#4c5d73] mb-2">
                Username
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8e9aaf]">
                  <span className="text-sm">@</span>
                </div>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  disabled
                  placeholder="johndoe"
                  className="w-full pl-11 pr-4 py-3 bg-gray-100 border border-gray-100 rounded-xl text-sm text-[#8e9aaf] cursor-not-allowed"
                />
              </div>
              <p className="text-xs text-[#8e9aaf] mt-1.5">Username cannot be changed</p>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-[#4c5d73] mb-2">
                Email
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8e9aaf]">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled
                  placeholder="john@example.com"
                  className="w-full pl-11 pr-4 py-3 bg-gray-100 border border-gray-100 rounded-xl text-sm text-[#8e9aaf] cursor-not-allowed"
                />
              </div>
              <p className="text-xs text-[#8e9aaf] mt-1.5">Email cannot be changed</p>
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-semibold text-[#4c5d73] mb-2">
                Phone Number
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8e9aaf]">
                  <Phone className="w-4 h-4" />
                </div>
                <input
                  type="tel"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handleChange}
                  placeholder="+1 234 567 8900"
                  className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4ed0be]/20 focus:border-[#4ed0be] transition-all text-sm"
                />
              </div>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-sm font-semibold text-[#4c5d73] mb-2">
                Bio
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Tell us about yourself..."
                rows={4}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4ed0be]/20 focus:border-[#4ed0be] transition-all text-sm resize-none"
              />
              <p className="text-xs text-[#8e9aaf] mt-1.5 text-right">{formData.bio.length}/160</p>
            </div>

            {/* Submit Button */}
            <div className="flex items-center gap-4 pt-4">
              <button
                type="button"
                onClick={() => router.push("/dashboard/profile")}
                className="flex-1 py-3 border border-gray-200 rounded-xl text-sm font-bold text-[#8e9aaf] hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 py-3 bg-gradient-to-r from-[#4ed0be] to-[#5ec78c] text-white font-bold rounded-xl shadow-lg shadow-[#4ed0be]/30 hover:shadow-xl hover:shadow-[#4ed0be]/40 active:scale-[0.98] transition-all text-sm disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
