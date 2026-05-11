import { useNavigate } from 'react-router-dom';
import BottomNav from '../../components/BottomNav';

export default function ProfileScreen() {
const navigate = useNavigate();

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between pb-20">
<div>
{/* Header */}
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<h2 className="text-white text-lg font-bold flex-1 text-center pl-12">Profile</h2>
<div className="flex w-12 items-center justify-end">
<button onClick={() => navigate('/settings')} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z" />
</svg>
</button>
</div>
</div>

{/* Avatar & Info */}
<div className="flex flex-col items-center p-4">
<div
className="bg-cover rounded-full w-32 h-32"
style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBXKTYu-xVp4nuDftNXynIm7XLXbQMjv8j9-LaVZk8liS9I4cn3UFryyUqHyefenXKRaMINHjgjrYhcC4SYIHm88ktabyOMwW-LYTVvWCkDEAWh43yPmRfbkhUsGKRUWCf8ZVVLztv38lG8ZnuCl2IaGZ8wK9TXuiV6UsxmaoiRQJkybh8XUSVgiDq6EPgHeg3Gz9KxcHlnrnxIzBR_trxkge0K0C_HmfnN5wZRqJsWM7RNOyQD6QiEHqMInpEIv9RGBJqJ3Axvyac")' }}
/>
<p className="text-[22px] font-bold mt-4">Seraphina</p>
<p className="text-[#b99da1]">@seraphina_reads</p>
<p className="text-[#b99da1]">Joined 2021</p>
</div>

{/* Stats */}
<div className="flex flex-wrap gap-3 px-4 py-3">
{[
{ value: '12', label: 'Reading Streak' },
{ value: '34', label: 'Books Read' },
{ value: '56', label: 'Saved Quotes' }
].map((stat, idx) => (
<div key={idx} className="flex min-w-[111px] flex-1 flex-col items-center gap-2 rounded-lg border border-[#543b3f] p-3 text-center">
<p className="text-2xl font-bold">{stat.value}</p>
<p className="text-[#b99da1] text-sm">{stat.label}</p>
</div>
))}
</div>

{/* Favorites */}
<h3 className="text-lg font-bold px-4 pt-4 pb-2">Favorites</h3>
<div className="flex flex-wrap gap-3 px-4">
{['Dark Romance', 'Paranormal', 'Fantasy', 'Thriller', 'Mystery'].map(genre => (
<div key={genre} className="flex h-8 shrink-0 items-center rounded-lg bg-[#39282b] px-4">
<p className="text-white text-sm font-medium">{genre}</p>
</div>
))}
</div>

{/* Account */}
<h3 className="text-lg font-bold px-4 pt-4 pb-2">Account</h3>
<div className="flex items-center justify-between px-4 py-3">
<p className="text-white">Switch to Author Mode</p>
<label className="relative inline-flex items-center cursor-pointer">
<input
type="checkbox"
className="sr-only peer"
onChange={() => navigate('/become-author')}
/>
<div className="w-11 h-6 bg-[#39282b] rounded-full peer peer-checked:bg-[#d41131] after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" />
</label>
</div>

<div onClick={() => navigate('/settings')} className="flex items-center justify-between px-4 py-3 cursor-pointer">
<p className="text-white">Settings</p>
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="#b99da1" viewBox="0 0 256 256">
<path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
</svg>
</div>

<div onClick={() => navigate('/welcome')} className="flex items-center justify-between px-4 py-3 cursor-pointer">
<p className="text-white">Log Out</p>
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="#b99da1" viewBox="0 0 256 256">
<path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
</svg>
</div>
</div>

<BottomNav active="profile" />
</div>
);
}