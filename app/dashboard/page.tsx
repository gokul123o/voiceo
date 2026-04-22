"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  Image as ImageIcon, 
  Video, 
  Smile, 
  MoreHorizontal, 
  Heart, 
  MessageSquare, 
  Share2, 
  LayoutGrid, 
  ChevronDown,
  Send,
  MessageCircle,
  Mic,
  X,
  StopCircle,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";

export default function Dashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("top");
  const [postContent, setPostContent] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<File | null>(null);
  const [selectedAudio, setSelectedAudio] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [posts, setPosts] = useState<any[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  
  // Audio Recording State
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const audioInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    const userStr = localStorage.getItem("user");
    
    if (!token) {
      router.push("/");
      return;
    }

    if (userStr) {
      setCurrentUser(JSON.parse(userStr));
    }

    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch("http://localhost:8000/api/posts/posts/", {
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("access_token")}`,
        }
      });
      if (response.ok) {
        const data = await response.json();
        setPosts(data.results || data);
      }
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      setSelectedVideo(null);
      setSelectedAudio(null);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleVideoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedVideo(file);
      setSelectedImage(null);
      setSelectedAudio(null);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleAudioSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedAudio(file);
      setSelectedImage(null);
      setSelectedVideo(null);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const audioFile = new File([audioBlob], "recorded_audio.wav", { type: 'audio/wav' });
        setSelectedAudio(audioFile);
        setSelectedImage(null);
        setSelectedVideo(null);
        setPreviewUrl(URL.createObjectURL(audioBlob));
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Could not access microphone");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const clearMedia = () => {
    setSelectedImage(null);
    setSelectedVideo(null);
    setSelectedAudio(null);
    setPreviewUrl(null);
  };

  const handlePostSubmit = async () => {
    if (!postContent && !selectedImage && !selectedVideo && !selectedAudio) return;

    setIsLoading(true);
    const formData = new FormData();
    formData.append("content", postContent);
    if (selectedImage) formData.append("image", selectedImage);
    if (selectedVideo) formData.append("video", selectedVideo);
    if (selectedAudio) formData.append("audio", selectedAudio);

    try {
      const response = await fetch("http://localhost:8000/api/posts/posts/", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("access_token")}`,
        },
        body: formData,
      });

      if (response.ok) {
        setPostContent("");
        clearMedia();
        fetchPosts(); // Refresh posts
        alert("Post created successfully!");
      } else {
        const data = await response.json();
        alert(JSON.stringify(data));
      }
    } catch (error) {
      console.error("Error creating post:", error);
      alert("Error creating post");
    } finally {
      setIsLoading(false);
    }
  };

  const getMediaUrl = (url: string) => {
    if (!url) return "";
    if (url.startsWith("http")) return url;
    return `http://localhost:8000${url}`;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Feed Control Bar */}
        <div className="flex items-center justify-between">
          <div className="flex bg-[#e8f0f5] p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab("top")}
              className={`px-8 py-2 text-sm font-bold rounded-lg transition-all ${
                activeTab === "top" ? "bg-[#5ec78c] text-white shadow-md shadow-[#5ec78c]/20" : "text-[#8e9aaf] hover:text-[#4c5d73]"
              }`}
            >
              Top Posts
            </button>
            <button 
              onClick={() => setActiveTab("following")}
              className={`px-8 py-2 text-sm font-bold rounded-lg transition-all ${
                activeTab === "following" ? "bg-[#5ec78c] text-white shadow-md shadow-[#5ec78c]/20" : "text-[#8e9aaf] hover:text-[#4c5d73]"
              }`}
            >
              Following Posts
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-6 py-2.5 bg-white border border-gray-100 rounded-xl text-sm font-bold hover:bg-gray-50 transition-colors shadow-sm">
              <LayoutGrid className="w-4 h-4 text-[#4ed0be] fill-current" />
              <span>Sort</span>
            </button>
            <button className="flex items-center gap-2 px-6 py-2.5 bg-white border border-gray-100 rounded-xl text-sm font-bold hover:bg-gray-50 transition-colors shadow-sm">
              <span>All N 323</span>
              <ChevronDown className="w-4 h-4 text-[#8e9aaf]" />
            </button>
          </div>
        </div>

        {/* Post Input Box */}
        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-full overflow-hidden flex-shrink-0 border border-gray-100">
              <img src={currentUser?.id ? `https://i.pravatar.cc/150?u=${currentUser.id}` : "https://i.pravatar.cc/150?u=me"} alt="Me" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 space-y-4">
              <div className="flex flex-col gap-4">
                <textarea 
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  placeholder={currentUser?.first_name ? `What's on your mind, ${currentUser.first_name}?` : "What's on your mind?"}
                  className="w-full bg-transparent border-none focus:ring-0 p-0 text-sm font-medium placeholder-[#8e9aaf] min-h-[60px] resize-none"
                />
                
                {previewUrl && (
                  <div className="relative rounded-2xl overflow-hidden border border-gray-100 max-h-[300px] bg-gray-50">
                    <button 
                      onClick={clearMedia}
                      className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors z-10"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    {selectedImage && <img src={previewUrl} className="w-full h-full object-contain" />}
                    {selectedVideo && <video src={previewUrl} controls className="w-full h-full" />}
                    {selectedAudio && (
                      <div className="p-8 flex flex-col items-center gap-4">
                        <Mic className="w-12 h-12 text-[#4ed0be]" />
                        <audio src={previewUrl} controls className="w-full" />
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-4">
                  <input 
                    type="file" 
                    accept="image/*" 
                    hidden 
                    ref={imageInputRef} 
                    onChange={handleImageSelect} 
                  />
                  <button 
                    onClick={() => imageInputRef.current?.click()}
                    className="p-2.5 bg-[#f0f2f5] hover:bg-gray-100 text-[#4c5d73] rounded-xl transition-colors"
                  >
                    <ImageIcon className="w-5 h-5" />
                  </button>

                  <input 
                    type="file" 
                    accept="video/*" 
                    hidden 
                    ref={videoInputRef} 
                    onChange={handleVideoSelect} 
                  />
                  <button 
                    onClick={() => videoInputRef.current?.click()}
                    className="p-2.5 bg-blue-50 hover:bg-blue-100 text-blue-400 rounded-xl transition-colors"
                  >
                    <Video className="w-5 h-5" />
                  </button>

                  <input 
                    type="file" 
                    accept="audio/*" 
                    hidden 
                    ref={audioInputRef} 
                    onChange={handleAudioSelect} 
                  />
                  <button 
                    onClick={() => audioInputRef.current?.click()}
                    className="p-2.5 bg-[#e8fbf8] hover:bg-[#d8f5f2] text-[#4ed0be] rounded-xl transition-colors"
                  >
                    <Mic className="w-5 h-5" />
                  </button>

                  <button 
                    onClick={isRecording ? stopRecording : startRecording}
                    className={`p-2.5 rounded-xl transition-colors ${isRecording ? 'bg-red-500 text-white animate-pulse' : 'bg-red-50 hover:bg-red-100 text-red-500'}`}
                  >
                    {isRecording ? <StopCircle className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  </button>

                  <button className="p-2.5 bg-purple-50 hover:bg-purple-100 text-purple-400 rounded-xl transition-colors">
                    <Smile className="w-5 h-5" />
                  </button>
                </div>
                
                <button 
                  onClick={handlePostSubmit}
                  disabled={isLoading || (!postContent && !selectedImage && !selectedVideo && !selectedAudio)}
                  className="bg-[#4ed0be] text-white px-10 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-[#4ed0be]/30 active:scale-95 transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Posting..." : "Post"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.map(post => (
            <article key={post.id} className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full overflow-hidden flex-shrink-0 border border-gray-100">
                      <img src={`https://i.pravatar.cc/150?u=${post.user.id}`} alt={post.user.username} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#2d3e50]">
                        {post.user.first_name && post.user.last_name 
                          ? `${post.user.first_name} ${post.user.last_name}` 
                          : post.user.username}
                      </h3>
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#8e9aaf]">
                      <div className="flex items-center gap-1 text-[#4ed0be]">
                        <Heart className="w-3 h-3 fill-current" />
                        <span>Verified</span>
                      </div>
                      <span className="w-1 h-1 bg-gray-300 rounded-full" />
                      <span>{new Date(post.created_at).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 bg-[#f0f2f5] hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreHorizontal className="w-4 h-4 text-[#8e9aaf]" />
                  </button>
                </div>
              </div>

              {post.content && (
                <p className="text-sm font-bold leading-relaxed text-[#2d3e50]">
                  {post.content}
                </p>
              )}

              {post.image && (
                <div className="rounded-[1.5rem] overflow-hidden border border-gray-50 max-h-[450px] bg-gray-50">
                  <img src={getMediaUrl(post.image)} alt="Post image" className="w-full h-full object-contain mx-auto" />
                </div>
              )}

              {post.video && (
                <div className="rounded-[1.5rem] overflow-hidden border border-gray-50 max-h-[450px] bg-gray-900">
                  <video src={getMediaUrl(post.video)} controls className="w-full h-full max-h-[450px] mx-auto" />
                </div>
              )}

              {post.audio && (
                <div className="p-6 bg-gray-50 rounded-2xl flex flex-col items-center gap-3 border border-gray-100">
                  <div className="flex items-center gap-2 text-[#4ed0be]">
                    <Mic className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase tracking-wider">Voice Note</span>
                  </div>
                  <audio src={getMediaUrl(post.audio)} controls className="w-full" />
                </div>
              )}

              <div className="flex items-center justify-between pt-2 px-2">
                <div className="flex items-center gap-8">
                  <button className="flex items-center gap-2 text-[#8e9aaf] hover:text-red-500 transition-colors group">
                    <Heart className="w-5 h-5 group-hover:fill-red-500" />
                    <span className="text-sm font-bold">0</span>
                  </button>
                  <button className="flex items-center gap-2 text-[#8e9aaf] hover:text-[#4ed0be] transition-colors group">
                    <MessageCircle className="w-5 h-5 group-hover:fill-[#4ed0be]" />
                    <span className="text-sm font-bold">0</span>
                  </button>
                  <button className="flex items-center gap-2 text-[#8e9aaf] hover:text-blue-500 transition-colors group">
                    <Share2 className="w-5 h-5 group-hover:fill-blue-500" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
