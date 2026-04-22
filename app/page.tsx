"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, Heart, ArrowRight, User, Phone } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone_number: "",
    password: "",
    confirm_password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");

    const url = isLogin 
      ? "http://localhost:8000/api/accounts/login/" 
      : "http://localhost:8000/api/accounts/register/";

    const payload = isLogin 
      ? { email: formData.email, password: formData.password }
      : formData;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        // Handle validation errors from DRF
        const errorMsg = data.detail || Object.values(data).flat().join(" ") || "Something went wrong";
        throw new Error(errorMsg);
      }

      if (isLogin) {
        setSuccess("Login successful! Redirecting...");
        localStorage.setItem("access_token", data.access);
        localStorage.setItem("refresh_token", data.refresh);
        localStorage.setItem("user", JSON.stringify(data.user));
        
        // Redirect to dashboard after a short delay to show success message
        setTimeout(() => {
          router.push("/dashboard");
        }, 1000);
      } else {
        setSuccess("Registration successful! You can now login.");
        setIsLogin(true);
        setFormData({
          username: "",
          email: "",
          phone_number: "",
          password: "",
          confirm_password: "",
        });
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-[#f8faff] text-[#333] p-4 sm:p-0">
      {/* Background Shapes */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-3xl opacity-50 pointer-events-none" />

      <main className={`w-full max-w-[420px] z-10 flex flex-col items-center transition-all duration-300 ${isLogin ? 'h-auto py-4' : 'h-auto py-2'}`}>
        {/* Logo */}
        <div className={`flex items-center gap-2 ${isLogin ? 'mb-5' : 'mb-3'}`}>
          <div className="bg-[#4ed0be] p-1.5 rounded-lg shadow-sm">
            <Heart className="w-5 h-5 text-white fill-current" />
          </div>
          <span className="text-xl font-bold text-[#4c5d73]">Voiceo</span>
        </div>

        {/* Welcome Header */}
        <div className={`text-center ${isLogin ? 'mb-4' : 'mb-2'}`}>
          <h1 className="text-xl sm:text-2xl font-bold text-[#2d3e50] mb-0.5 transition-all duration-300">
            {isLogin ? "Welcome to Voiceo" : "Join Voiceo"}
          </h1>
          <p className="text-[#8e9aaf] text-[11px] sm:text-xs">
            Connect with friends and share your moments
          </p>
        </div>

        {/* Main Card */}
        <div className={`w-full bg-white rounded-[1.5rem] sm:rounded-[2rem] shadow-xl shadow-blue-100/50 overflow-hidden transition-all duration-300 ${isLogin ? 'p-6' : 'p-4 sm:p-5'}`}>
          {/* Tabs */}
          <div className={`flex border-b border-gray-100 relative ${isLogin ? 'mb-5' : 'mb-4'}`}>
            <button
              onClick={() => { setIsLogin(true); setError(""); setSuccess(""); }}
              className={`flex-1 pb-2 text-sm sm:text-base font-semibold transition-colors ${
                isLogin ? "text-[#4c5d73]" : "text-[#8e9aaf]"
              }`}
            >
              Login
            </button>
            <div className="w-[1px] h-5 bg-gray-100 self-center" />
            <button
              onClick={() => { setIsLogin(false); setError(""); setSuccess(""); }}
              className={`flex-1 pb-2 text-sm sm:text-base font-semibold transition-colors ${
                !isLogin ? "text-[#4c5d73]" : "text-[#8e9aaf]"
              }`}
            >
              Sign Up
            </button>
            {/* Tab Indicator */}
            <div
              className={`absolute bottom-[-1px] h-[2px] bg-[#4c5d73] transition-all duration-300 ${
                isLogin ? "left-0 w-1/2" : "left-1/2 w-1/2"
              }`}
            />
          </div>

          {/* Messages */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-500 text-xs rounded-xl border border-red-100 animate-in fade-in slide-in-from-top-1">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-4 p-3 bg-green-50 text-green-500 text-xs rounded-xl border border-green-100 animate-in fade-in slide-in-from-top-1">
              {success}
            </div>
          )}

          {/* Form */}
          <form className={`transition-all duration-300 ${isLogin ? 'space-y-4' : 'space-y-2.5'}`} onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8e9aaf] group-focus-within:text-[#4ed0be] transition-colors">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Username"
                  required
                  className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4ed0be]/20 focus:border-[#4ed0be] transition-all text-xs sm:text-sm"
                />
              </div>
            )}

            {/* Email Input */}
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8e9aaf] group-focus-within:text-[#4ed0be] transition-colors">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                required
                className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4ed0be]/20 focus:border-[#4ed0be] transition-all text-xs sm:text-sm"
              />
            </div>

            {!isLogin && (
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8e9aaf] group-focus-within:text-[#4ed0be] transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <input
                  type="tel"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4ed0be]/20 focus:border-[#4ed0be] transition-all text-xs sm:text-sm"
                />
              </div>
            )}

            {/* Password Input */}
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8e9aaf] group-focus-within:text-[#4ed0be] transition-colors">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                required
                className="w-full pl-11 pr-11 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4ed0be]/20 focus:border-[#4ed0be] transition-all text-xs sm:text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8e9aaf] hover:text-[#4c5d73] transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {!isLogin && (
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8e9aaf] group-focus-within:text-[#4ed0be] transition-colors">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirm_password"
                  value={formData.confirm_password}
                  onChange={handleChange}
                  placeholder="Confirm Password"
                  required
                  className="w-full pl-11 pr-11 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4ed0be]/20 focus:border-[#4ed0be] transition-all text-xs sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8e9aaf] hover:text-[#4c5d73] transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            )}

            {/* Options (Login Only) */}
            {isLogin && (
              <div className="flex items-center justify-between text-[10px]">
                <label className="flex items-center gap-2 text-[#8e9aaf] cursor-pointer group">
                  <input
                    type="checkbox"
                    className="w-3.5 h-3.5 rounded border-gray-300 text-[#4ed0be] focus:ring-[#4ed0be] cursor-pointer"
                  />
                  <span className="group-hover:text-[#4c5d73] transition-colors">Remember me</span>
                </label>
                <button type="button" className="text-[#4e89e1] hover:underline font-medium">
                  Forget Password?
                </button>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full bg-gradient-to-r from-[#4ed0be] to-[#5ec78c] text-white font-bold rounded-xl shadow-lg shadow-[#4ed0be]/30 hover:shadow-xl hover:shadow-[#4ed0be]/40 active:scale-[0.98] transition-all text-xs sm:text-sm disabled:opacity-70 disabled:cursor-not-allowed ${isLogin ? 'py-3.5' : 'py-3'}`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Processing...</span>
                </div>
              ) : (
                isLogin ? "Login" : "Create Account"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className={`relative text-center ${isLogin ? 'my-5' : 'my-4'}`}>
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100"></div>
            </div>
            <span className="relative px-3 bg-white text-[9px] text-[#8e9aaf] uppercase tracking-widest">or</span>
          </div>

          {/* Social Logins */}
          <div className="flex items-center gap-3">
            <button className={`flex-1 flex items-center justify-center gap-2 px-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors text-[#4c5d73] text-[10px] sm:text-xs font-medium ${isLogin ? 'py-2.5' : 'py-2'}`}>
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-1 .67-2.28 1.07-3.71 1.07-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.11c-.22-.67-.35-1.39-.35-2.11s.13-1.44.35-2.11V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.83z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 2.18 7.06l3.66 2.83c.87-2.6 3.3-4.51 6.16-4.51z"
                  fill="#EA4335"
                />
              </svg>
              <span>Google</span>
            </button>
          </div>
        </div>

        {/* Footer Link */}
        <div className={`${isLogin ? 'mt-5' : 'mt-4'} text-center`}>
          <p className="text-[#8e9aaf] text-[10px] sm:text-xs font-medium">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => { setIsLogin(!isLogin); setError(""); setSuccess(""); }}
              className="text-[#4ed0be] font-bold inline-flex items-center gap-1 group"
            >
              {isLogin ? "Sign Up" : "Login"}
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </p>
        </div>

        {/* Bottom Footer */}
        <div className={`mt-auto flex items-center gap-3 pt-4 pb-2 text-[9px] text-[#8e9aaf] opacity-70`}>
          <span>© 2024 Voiceo</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full" />
          <button className="hover:text-[#4c5d73]">Privacy Policy</button>
          <span className="w-1 h-1 bg-gray-300 rounded-full" />
          <button className="hover:text-[#4c5d73]">Terms of Service</button>
        </div>
      </main>
    </div>
  );
}
