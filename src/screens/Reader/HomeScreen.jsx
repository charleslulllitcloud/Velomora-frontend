import { useNavigate } from 'react-router-dom';
import BottomNav from '../../components/BottomNav';

export default function HomeScreen() {
const navigate = useNavigate();

return (
<div
className="min-h-screen bg-[#181112] text-white flex flex-col justify-between overflow-x-hidden pb-20"
style={{ fontFamily: '"Spline Sans", "Noto Sans", sans-serif' }}
>
{/* Main content */}
<div>
{/* ---- Header with centered title + icons ---- */}
<div className="flex items-center bg-[#181112] px-4 py-2">
<div className="flex-1" /> {/* left spacer */}
<h2 className="text-lg font-bold leading-tight flex-1 text-center">
Home
</h2>
<div className="flex-1 flex justify-end items-center gap-1">
{/* Bell icon */}
<button onClick={() => navigate('/notifications')} className="p-1">
<svg xmlns="http://www.w3.org/2000/svg" width="22px" height="22px" fill="currentColor" viewBox="0 0 256 256">
<path d="M216,128v80a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h80a8,8,0,0,1,0,16H56V208H200V128a8,8,0,0,1,16,0Zm16-68.69L199.31,92l34.35,34.34a8,8,0,0,1-11.32,11.32L188,103.31l-34.34,34.35a8,8,0,0,1-11.32-11.32L176.69,92,142.34,57.66a8,8,0,0,1,11.32-11.32L188,80.69l34.34-34.35a8,8,0,0,1,11.32,11.32Z" />
</svg>
</button>
{/* Gear icon */}
<button onClick={() => navigate('/settings')} className="p-1">
<svg xmlns="http://www.w3.org/2000/svg" width="22px" height="22px" fill="currentColor" viewBox="0 0 256 256">
<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z" />
</svg>
</button>
</div>
</div>

{/* ---- Quote of the Night (responsive height) ---- */}
<h3 className="text-lg font-bold px-4 pt-4 pb-2">Quote of the Night</h3>
<div className="px-4 pb-4">
<div
onClick={() => navigate('/quote-of-the-night')}
className="bg-cover bg-center flex flex-col items-stretch justify-end rounded-lg cursor-pointer"
style={{
backgroundImage: `linear-gradient(0deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCDvMJrJhD_PQjxhxZTs0Nawb9Nj4f41BvAsss0pMC_czjm6K0n_PxfPkBqhW-_goTBbq2cFnpdn6VgStWrSX2fJ2dSzRxcRKfZ1X74WKz7YabMRy03uOyri954cZ5YdvBne69P8el8AGz_Km0VTFTY4Q9m0iL0OtN0JIBtoxeD1LybENBW2Kkm4x98jIll7jttlMzz8b8Ocp58Ve8-h2i1YVch7-hjMwzXXyjgBVGZ3jOGSrHWfx5ljdZSZN8tsQK7a8FNZP0ybbc")`,
paddingTop: 'clamp(100px, 30vw, 132px)'
}}
>
<div className="p-4">
<p className="text-xl font-bold">The darkest nights produce the brightest stars.</p>
<p className="text-sm opacity-80">A quote from 'Midnight's Embrace'</p>
</div>
</div>
</div>

{/* ---- Mood Selector ---- */}
<h3 className="text-lg font-bold px-4 pb-2">Mood Selector</h3>
<div className="flex flex-wrap gap-2 px-4 pb-4">
{['Angsty', 'Possessive', 'Forbidden', 'Slow Burn'].map(mood => (
<button
key={mood}
onClick={() => navigate('/moods')}
className="flex h-8 shrink-0 items-center rounded-lg bg-[#39282b] px-4 text-sm font-medium"
>
{mood}
</button>
))}
</div>

{/* ---- Continue Reading ---- */}
<h3 className="text-lg font-bold px-4 pb-2">Continue Reading</h3>
<div className="flex overflow-x-auto gap-3 px-4 pb-4 no-scrollbar">
{[
{ title: "Midnight's Embrace", chapter: 'Chapter 12', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWQ-QJU1uXtDAOwXQ8as_eVFRArRIYVGiQBqtbwQRzPb14_qtS3XafOAzSupukN3VlzKmzhx7UtC-wC7F4ZYaEmdC1EvSebLZYchKiIjsUDOV9NCvpfIWhMKCU6BuJ7Gyb74ngeRKEyS663oTXtPP7Wu9CepUNcOOYNu0cJsSMKkLdFo8FR9UGf6iNsHfX8GmOX1w5rMNaMBQGo7_3YQbMliktXtCEbXlmVqTQv6ipByrw9LJqvipIEdbrI4tw8NM0GCd90f9m3tw' },
{ title: 'Shadows of Desire', chapter: 'Chapter 5', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7-FcPlD3WcgC5Iqil_vSrQHq_xi8PgT9AKsfyy4xCvSVK2ax31eITVuVqEMevv4QTu2BXO98qfMemWgN0cOZiPAhxkoPQV094Alz-5hnyKr0uYjsDa-zhT6jVCV1qi_ws2y6n55F4f1QqIhp1vC4uPNxGgIZLs5icldqEFyoYqf7wGGrfIuVv2GIpcool4yizs36se9Qzxt0a4upC6ZIhgfADb0AEDUjPwYTrOLDqneYSvlZnMsZh1NZQgXlmck3cP19qrylDe48' },
{ title: 'Crimson Whispers', chapter: 'Chapter 8', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBV30UPotGPJnF2a8HVgmD9pw1QN_Ve99M9jp_qUU2JsHRFNaw6xyb4O5hEcLclZY9qg00-6C-O5vlpM9K_-z52hxrvz7GXrP_aiN99pjDXCgh5FOq7F517MCoXnJsO9mPvlsDqsTqo_lM758c3bC_Sy92xBWCQDhT6vFInKG86MSEF3OEYQSVyjEJkR_CdQDOEiGzOrNR9LBTWF5CttRCogHNuCLzknyYbJrOfOIUNkryboRn3pWZzjvIaRycFP0tQw7XQVTujUDI' }
].map((book, idx) => (
<div
key={idx}
onClick={() => navigate('/story/1')}
className="flex-shrink-0 w-[140px] cursor-pointer rounded-lg"
>
<div className="w-full aspect-[3/4] bg-cover rounded-lg" style={{ backgroundImage: `url(${book.img})` }} />
<p className="text-sm font-medium mt-2">{book.title}</p>
<p className="text-xs text-[#b99da1]">{book.chapter}</p>
</div>
))}
</div>

{/* ---- Credit Balance ---- */}
<div className="flex items-center justify-between bg-[#181112] px-4 py-3">
<p className="text-white">150 Ink Credits</p>
<button
onClick={() => navigate('/earn-ink-credits')}
className="rounded-lg bg-[#39282b] px-4 py-2 text-sm font-medium"
>
Earn Ink Credits
</button>
</div>
</div>

<BottomNav active="home" />
</div>
);
}