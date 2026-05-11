import { useNavigate } from 'react-router-dom';
import BottomNav from '../../components/BottomNav';

export default function SettingsScreen() {
const navigate = useNavigate();

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between pb-20">
<div>
{/* Header */}
<div className="flex items-center bg-[#181112] p-4 justify-between">
<button onClick={() => navigate(-1)} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
</svg>
</button>
<h1 className="text-lg font-bold">Settings</h1>
<div className="w-6" />
</div>

{/* Account */}
<section className="space-y-2 px-4 pt-4">
<h2 className="text-[#b99da1] text-lg font-bold">Account</h2>
<div className="bg-[#1f0f0f] rounded-xl divide-y divide-white/5">
<div className="flex items-center justify-between p-4 cursor-pointer">
<div className="flex items-center gap-3">
<span>👤</span>
<span>Profile Information</span>
</div>
<span className="text-[#b99da1]">›</span>
</div>
<div className="flex items-center justify-between p-4 cursor-pointer">
<div className="flex items-center gap-3">
<span>✉️</span>
<span>Email</span>
</div>
<div className="flex items-center gap-2">
<span className="text-xs text-[#b99da1]">v.muse@velmora.com</span>
<span className="text-[#b99da1]">›</span>
</div>
</div>
<div className="flex items-center justify-between p-4 cursor-pointer">
<div className="flex items-center gap-3">
<span>🔒</span>
<span>Password</span>
</div>
<span className="text-[#b99da1]">›</span>
</div>
</div>
</section>

{/* Appearance */}
<section className="space-y-2 px-4 pt-4">
<h2 className="text-[#b99da1] text-lg font-bold">Appearance</h2>
<div className="bg-[#1f0f0f] rounded-xl divide-y divide-white/5">
<div className="flex items-center justify-between p-4">
<div className="flex items-center gap-3">
<span>🌙</span>
<span>Theme</span>
</div>
<div className="flex bg-[#181112] p-1 rounded-lg">
<button className="px-3 py-1 text-xs rounded bg-[#271c1d] text-white">Dark</button>
<button className="px-3 py-1 text-xs text-[#b99da1]">Light</button>
</div>
</div>
<div className="flex items-center justify-between p-4 cursor-pointer">
<div className="flex items-center gap-3">
<span>🔤</span>
<span>Font Size</span>
</div>
<span className="text-[#b99da1]">›</span>
</div>
</div>
</section>

{/* Content */}
<section className="space-y-2 px-4 pt-4">
<h2 className="text-[#b99da1] text-lg font-bold">Content</h2>
<div className="bg-[#1f0f0f] rounded-xl divide-y divide-white/5">
<div className="flex items-center justify-between p-4">
<div className="flex items-center gap-3">
<span className="text-[#d41132]">⚠️</span>
<div>
<p>Mature Content Filter</p>
<p className="text-xs text-[#b99da1]">Hide 18+ themes from browsing</p>
</div>
</div>
<label className="relative inline-flex items-center cursor-pointer">
<input type="checkbox" className="sr-only peer" defaultChecked />
<div className="w-11 h-6 bg-[#271c1d] rounded-full peer peer-checked:bg-[#d41132] after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" />
</label>
</div>
<div className="flex items-center justify-between p-4 cursor-pointer">
<div className="flex items-center gap-3">
<span>🌐</span>
<span>Language</span>
</div>
<div className="flex items-center gap-2">
<span className="text-xs text-[#b99da1]">English (US)</span>
<span className="text-[#b99da1]">›</span>
</div>
</div>
</div>
</section>

{/* Security */}
<section className="space-y-2 px-4 pt-4">
<h2 className="text-[#b99da1] text-lg font-bold">Security</h2>
<div className="bg-[#1f0f0f] rounded-xl divide-y divide-white/5">
<div className="flex items-center justify-between p-4 cursor-pointer">
<div className="flex items-center gap-3">
<span>🛡️</span>
<span>Privacy Settings</span>
</div>
<span className="text-[#b99da1]">›</span>
</div>
<div className="flex items-center justify-between p-4 cursor-pointer">
<div className="flex items-center gap-3">
<span>🚫</span>
<span>Blocked Users</span>
</div>
<span className="text-[#b99da1]">›</span>
</div>
</div>
</section>

{/* Support */}
<section className="space-y-2 px-4 pt-4">
<h2 className="text-[#b99da1] text-lg font-bold">Support</h2>
<div className="bg-[#1f0f0f] rounded-xl divide-y divide-white/5">
<div className="flex items-center justify-between p-4 cursor-pointer">
<div className="flex items-center gap-3">
<span>❓</span>
<span>Help Center</span>
</div>
<span className="text-[#b99da1]">↗</span>
</div>
<div className="flex items-center justify-between p-4 cursor-pointer">
<div className="flex items-center gap-3">
<span>📄</span>
<span>Privacy Policy</span>
</div>
<span className="text-[#b99da1]">›</span>
</div>
<div className="flex items-center justify-between p-4 cursor-pointer">
<div className="flex items-center gap-3">
<span>📜</span>
<span>Terms of Service</span>
</div>
<span className="text-[#b99da1]">›</span>
</div>
</div>
</section>

{/* Log Out */}
<div className="px-4 pt-8 pb-4">
<button
onClick={() => navigate('/welcome')}
className="w-full py-4 text-[#d41132] font-bold bg-[#1f0f0f] rounded-xl text-center"
>
Log Out
</button>
<p className="text-center text-xs text-[#b99da1]/50 mt-4">
Velmora Version 2.4.1 (Shadow Edition)
</p>
</div>
</div>

<BottomNav active="profile" />
</div>
);
}