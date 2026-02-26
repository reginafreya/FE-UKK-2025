// "use client";

import { type ReactNode, useState, useEffect, useRef } from "react";
import Image from "next/image";
import MenuItem from "./menuItem";
import Cookies from "js-cookie";
import { removeCookie } from "@/lib/client-cookie";
import { useRouter, usePathname } from "next/navigation";
import axios from "axios";
import { BASE_API_URL, BASE_IMAGE_PROFILE } from "@/global";

type MenuType = { id: string; icon: ReactNode; path: string; label: string };
type ManagerProp = { children: ReactNode; title: string; menuList: MenuType[] };

const Sidebar = ({ children, title, menuList }: ManagerProp) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [userName, setUserName] = useState<string>("User Name");
  const [userRole, setUserRole] = useState<string | null>(null);
  const [userPicture, setUserPicture] = useState<string | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  // 🟢 Fetch user data sekali saat mount
  useEffect(() => {
    const token = Cookies.get("token");
    if (!token) return;

    const fetchUser = async () => {
      try {
        const res = await axios.get(`${BASE_API_URL}/user/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = res.data.data;
        setUserName(data.name || "User Name");
        setUserRole(data.role);
        setUserPicture(data.picture || null);

        // Simpan ke cookies & localStorage
        Cookies.set("name", data.name);
        Cookies.set("role", data.role);
        if (data.picture) Cookies.set("userPicture", data.picture);
        localStorage.setItem("name", data.name);
        localStorage.setItem("role", data.role);
        if (data.picture) localStorage.setItem("userPicture", data.picture);
      } catch (err) {
        console.error("Sidebar: gagal fetch user", err);
      }
    };

    fetchUser();
  }, []);

  // 🟢 Klik di luar → tutup dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out?")) {
      removeCookie("token");
      removeCookie("name");
      removeCookie("role");
      localStorage.clear();
      router.push("/login");
    }
  };

  const goToProfile = () => {
    if (userRole === "society") router.push("/society/profile");
    else if (userRole === "owner") router.push("/owner/profile");
  };

  if (!userRole) return null;

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#F9F7F4] via-[#F5F3F0] to-[#F0EBE3]">
      {/* HEADER */}
      <header className="flex justify-between items-center p-4 bg-white shadow-sm border-b border-[#E8E3DC]">
        <div className="flex gap-3 items-center">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2.5 rounded-lg hover:bg-[#F5F3F0] transition-all duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-[#3A3D3A]">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 5.25h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5" />
            </svg>
          </button>
          <h1 className="font-semibold text-lg text-[#3A3D3A] tracking-tight">{title}</h1>
        </div>

        {/* USER DROPDOWN */}
        <div className="relative flex items-center gap-3 text-[#3A3D3A]" ref={dropdownRef}>
          <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="flex items-center gap-2 hover:bg-[#F5F3F0] px-3 py-2 rounded-lg transition-all duration-300">
            <Image src={userPicture ? `${BASE_IMAGE_PROFILE}${userPicture}` : "/image/user2.jpg"} alt="Profile" width={40} height={40} className="rounded-full cursor-pointer ring-2 ring-[#DAC2B2]" unoptimized onClick={goToProfile}/>
            <div className="text-sm font-medium">{userName}</div>
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 mt-12 w-56 bg-white rounded-xl shadow-lg z-20 border border-[#E8E3DC]">
              <div className="p-5 flex flex-col items-center">
                <Image src={userPicture ? `${BASE_IMAGE_PROFILE}${userPicture}` : "/image/user2.jpg"} alt="Profile" width={60} height={60} className="rounded-full mb-3 ring-2 ring-[#DAC2B2] cursor-pointer" unoptimized onClick={goToProfile}/>
                <div className="text-sm text-[#3A3D3A] font-semibold">{userName}</div>
                <div className="text-xs text-white mt-2 bg-[#C17A6B] px-3 py-1 rounded-full">{userRole}</div>
              </div>
              <div className="border-t border-[#E8E3DC]">
                <button onClick={goToProfile} className="w-full text-left px-5 py-3 text-sm text-[#3A3D3A] hover:bg-[#F5F3F0] transition-colors duration-200">Profile</button>
                <button onClick={handleLogout} className="w-full text-left px-5 py-3 text-sm text-[#C17A6B] hover:bg-[#FFF0ED]/60 transition-colors duration-200 rounded-b-xl">Logout</button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* CHILDREN CONTENT */}
      <div className="p-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-[#E8E3DC]">{children}</div>
      </div>

      {/* SIDEBAR */}
      <div className={`fixed top-0 left-0 z-50 h-full w-80 bg-white rounded-r-2xl shadow-xl border-r border-[#E8E3DC] transform transition-all duration-500 ease-out ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="ml-auto p-4">
          <button onClick={() => setIsSidebarOpen(false)} className="p-2 rounded-lg hover:bg-[#F5F3F0] transition-all duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-[#3A3D3A]">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Logo */}
        <div className="mb-8 w-full flex justify-center px-6">
          <div className="flex items-center space-x-3 p-4 rounded-xl bg-gradient-to-br from-[#F8897F] to-[#C17A6B] border border-[#DAC2B2] shadow-md">
            <Image src="/image/logo.png" alt="Logo" width={100} height={100} className="w-12 h-12 rounded-lg shadow-md"/>
            <h1 className="text-xl font-bold text-white">Kostera</h1>
          </div>
        </div>

        {/* Profile section */}
        <div onClick={goToProfile} className="flex items-center gap-3 mx-6 mb-6 p-4 rounded-xl bg-[#F5F3F0] text-[#3A3D3A] shadow-sm border border-[#DAC2B2] cursor-pointer hover:bg-[#EFE8E0] transition">
          <Image src={userPicture ? `${BASE_IMAGE_PROFILE}${userPicture}` : "/image/user2.jpg"} alt="Profile" width={48} height={48} className="rounded-lg ring-2 ring-[#DAC2B2] shadow-md" unoptimized/>
          <div>
            <div className="text-sm font-semibold">{userName}</div>
            <div className="text-xs text-[#707B6D] bg-white px-2.5 py-1 rounded-full mt-1">{userRole}</div>
          </div>
        </div>

        {/* Menu items */}
        <div className="w-full px-6 overflow-y-auto max-h-[calc(100vh-400px)]">
          <div className="space-y-1.5">
            {menuList.map((menu, index) => (
              <MenuItem icon={menu.icon} label={menu.label} path={menu.path} active={pathname.startsWith(menu.path)} key={`keyMenu${index}`}/>
            ))}
          </div>
        </div>
      </div>

      {isSidebarOpen && <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity duration-500" onClick={() => setIsSidebarOpen(false)}/>}
    </div>
  );
};

export default Sidebar;
