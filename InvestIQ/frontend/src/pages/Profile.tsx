import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { User, Mail, Key, Award, BookOpen } from "lucide-react";
import toast from "react-hot-toast";

export default function Profile() {
  const { user, logout, changePassword, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name) {
      toast.error("Name is required");
      return;
    }

    setLoading(true);

    try {
      await updateProfile(name);
      toast.success("Profile updated successfully");
      setName(name);
    } catch (error) {
      console.error("Failed to update profile", error);
      toast.error("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("All password fields are required");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    if (newPassword.length < 6) {
      toast.error("New Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      await changePassword(currentPassword, newPassword);
      setTimeout(() => {
        toast.success("Password changed successfully");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error("Failed to change password", error);
      toast.error("Failed to change password");
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col relative overflow-hidden bg-cover bg-center p-8"
      style={{
        backgroundImage: "url('/background-image.jpg')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-[#0f0c29]/90 to-black/90 z-0"></div>

      {/* Glow Effects */}
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-purple-500/30 rounded-full blur-[200px] z-0" />
      <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] bg-indigo-500/30 rounded-full blur-[200px] z-0" />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto space-y-6 text-white">
        <h1 className="text-3xl font-bold">My Profile</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left & Middle Sections */}
          <div className="md:col-span-2 space-y-6">
            {/* Profile Info */}
            <div className="bg-white/5 backdrop-blur-lg rounded-lg shadow-md overflow-hidden">
              <div className="p-6 border-b border-white/20">
                <h2 className="text-xl font-medium text-white">Profile Information</h2>
              </div>
              <form onSubmit={handleUpdateProfile} className="p-6 space-y-4 text-white">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-1"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="pl-10 block w-full border border-white/30 bg-white/10 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 text-white placeholder-white/70"
                      placeholder="Your full name"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-1"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 block w-full border border-white/30 bg-white/10 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 text-white placeholder-white/70"
                      disabled
                      placeholder="Your email"
                    />
                  </div>
                  <p className="mt-1 text-xs text-gray-400">Email address cannot be changed</p>
                </div>
                <div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition-colors disabled:opacity-70"
                  >
                    {loading ? "Updating..." : "Update Profile"}
                  </button>
                </div>
              </form>
            </div>

            {/* Change Password */}
            <div className="bg-white/5 backdrop-blur-lg rounded-lg shadow-md overflow-hidden">
              <div className="p-6 border-b border-white/20">
                <h2 className="text-xl font-medium text-white">Change Password</h2>
              </div>
              <form onSubmit={handleChangePassword} className="p-6 space-y-4 text-white">
                <div>
                  <label
                    htmlFor="current-password"
                    className="block text-sm font-medium mb-1"
                  >
                    Current Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Key className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="current-password"
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className="pl-10 block w-full border border-white/30 bg-white/10 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 text-white placeholder-white/70"
                      placeholder="Enter current password"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="new-password"
                    className="block text-sm font-medium mb-1"
                  >
                    New Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Key className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="new-password"
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="pl-10 block w-full border border-white/30 bg-white/10 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 text-white placeholder-white/70"
                      placeholder="Enter new password"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="confirm-password"
                    className="block text-sm font-medium mb-1"
                  >
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Key className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="confirm-password"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="pl-10 block w-full border border-white/30 bg-white/10 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 text-white placeholder-white/70"
                      placeholder="Confirm new password"
                    />
                  </div>
                </div>
                <div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition-colors disabled:opacity-70"
                  >
                    {loading ? "Changing..." : "Change Password"}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Stats */}
            <div className="bg-white/5 backdrop-blur-lg rounded-lg shadow-md overflow-hidden p-6">
              <h2 className="text-xl font-medium text-white mb-4">Your Stats</h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-indigo-500/30 rounded-full flex items-center justify-center">
                    <Award className="h-5 w-5 text-indigo-200" />
                  </div>
                  <div>
                    <div className="text-sm text-indigo-200">Level</div>
                    <div className="font-medium text-white">{user?.level || "Beginner"}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-indigo-500/30 rounded-full flex items-center justify-center">
                    <BookOpen className="h-5 w-5 text-indigo-200" />
                  </div>
                  <div>
                    <div className="text-sm text-indigo-200">XP</div>
                    <div className="font-medium text-white">{user?.xp || 0}</div>
                  </div>
                </div>

                <div className="pt-4 border-t border-indigo-700">
                  <div className="mb-2">
                    <div className="text-sm text-indigo-300 mb-1">Progress to Next Level</div>
                    <div className="w-full bg-indigo-700/30 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-indigo-400 h-3 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(100, (user?.xp || 0) % 100)}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-xs text-indigo-300 text-right">
                    {100 - ((user?.xp || 0) % 100)} XP needed
                  </div>
                </div>
              </div>
            </div>

            {/* Account Actions */}
            <div className="bg-white/5 backdrop-blur-lg rounded-lg shadow-md overflow-hidden p-6">
              <h2 className="text-xl font-medium text-white mb-4">Account Actions</h2>
              <button
                onClick={logout}
                className="w-full bg-red-600 text-white py-2 rounded-md hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
