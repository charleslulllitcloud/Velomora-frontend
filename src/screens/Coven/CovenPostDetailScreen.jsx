import { useNavigate } from 'react-router-dom';
import BottomNav from '../../components/BottomNav';

export default function CovenPostDetailScreen() {
const navigate = useNavigate();

const post = {
author: 'Ethan Blackwood',
handle: '@ethanblackwood',
time: '2d',
content:
'The air crackled with anticipation as I stepped into the dimly lit ballroom. Her eyes, like molten gold, met mine across the crowded floor. A slow, seductive smile played on her lips, promising a night of delicious secrets and forbidden desires. #DarkRomance #ForbiddenLove',
likes: '1.2K',
comments: 345,
shares: 120,
avatar:
'https://lh3.googleusercontent.com/aida-public/AB6AXuBQQdP-kq9WMXK7Z-vPXuVrbn48aydFFEvmiulyp-yJtkEwHwiUqkOnqmaVrnTHTdoYzpPHTcjPYo99Tu0gSA5GNWz3TqDgFY6ev7ZjUArV4xF-P9Wn7r6VZ0pUTfRTXvt1lyBPck9AFVr5Gfu6tGRL8K7i2j1tCFjjBZrf1RUQdkJU104nepaW-0U9r5ghDnEkkx8WTEF0MiQNPVI_ImSDEnfKIFR3CJHJK5V-JQ8OxTz1teaRlfnoivq8hMVYHooxKKGP9pxiDbI',
};

const comments = [
{
id: 1,
name: 'Isabella Rossi',
time: '1d',
text: "This is so intense! I can't wait to see where this goes.",
avatar:
'https://lh3.googleusercontent.com/aida-public/AB6AXuDvBfPA5Q4eLNmxmtbXyzdl66ons-WtZzLZa8Nbdh73Ak1ayd7WBgxzEtzZaJSCrhmULfAgjhRAWqfAEriGfDXfFtTykYlIS145TIcVHHhVdB1TRomtWZ5Nnr-D6G2Zf40Ip_g3AyvHf6ZA1kcVk0mEanAmjYoiqB0GxYVQxGcCOfHnen-h6LRdkwH8IfB1cbbs-XxNN9QosJN_XydgkWabz5qZ8UDmlQe3yuik_wXxKIs_hk1bcG9WiCXY9mZYyKgdV6d3NYcwAq0',
},
{
id: 2,
name: 'Marcus Thorne',
time: '2d',
text: "The tension is palpable. You've captured the essence of dark romance perfectly.",
avatar:
'https://lh3.googleusercontent.com/aida-public/AB6AXuDYJwotJOyFUMA36saFOOTTlMLmmt-RvZ63iyKB3ADStUoGpKM0Jv-wYPINN39PSl79HgRg4ihklGYz9Vqa43ofHScg5wT44pp9pgDGMZ_36I6s1Y-Ab_aJm3gQQUPM1P642UYpZfDokAgN_eKsZ2_HZg5tz8ePLIXFZIZ7UzA_eqt8Z0XLq9X0ONZ2yeC0spjNHZsdvSjobXxP_5MC1yea6Xq4s8qKRP7BPzY9e2e_SaHJot4cCGPZF9uKFdkaCFYKglQyyUuJrSI',
},
{
id: 3,
name: 'Ethan Blackwood',
time: '1d',
text: "Thank you both! I'm glad you're enjoying the story. There's much more to come.",
avatar: post.avatar,
isReply: true,
},
];

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between pb-20">
<div>
{/* Header */}
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<button onClick={() => navigate('/coven')} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
</svg>
</button>
<div className="flex w-12 justify-end">
<button className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" />
</svg>
</button>
</div>
</div>

{/* Post content */}
<div className="flex p-4 gap-4">
<div className="bg-cover rounded-full w-32 h-32 shrink-0" style={{ backgroundImage: `url(${post.avatar})` }} />
<div className="flex flex-col justify-center">
<p className="text-[22px] font-bold">{post.author}</p>
<p className="text-[#b99da1]">{post.handle}</p>
<p className="text-[#b99da1]">{post.time}</p>
</div>
</div>

<p className="text-white text-base px-4 pb-3">{post.content}</p>

<div className="flex flex-wrap gap-4 px-4 py-2 justify-between">
<div className="flex items-center gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="#b99da1" viewBox="0 0 256 256">
<path d="M178,32c-20.65,0-38.73,8.88-50,23.89C116.73,40.88,98.65,32,78,32A62.07,62.07,0,0,0,16,94c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,220.66,240,164,240,94A62.07,62.07,0,0,0,178,32ZM128,206.8C109.74,196.16,32,147.69,32,94A46.06,46.06,0,0,1,78,48c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,147.61,146.24,196.15,128,206.8Z" />
</svg>
<p className="text-[#b99da1] text-sm font-bold">{post.likes}</p>
</div>
<div className="flex items-center gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="#b99da1" viewBox="0 0 256 256">
<path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128ZM84,116a12,12,0,1,0,12,12A12,12,0,0,0,84,116Zm88,0a12,12,0,1,0,12,12A12,12,0,0,0,172,116Zm60,12A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Zm-16,0A88,88,0,1,0,51.81,172.06a8,8,0,0,1,.66,6.54L40,216,77.4,203.53a7.85,7.85,0,0,1,2.53-.42,8,8,0,0,1,4,1.08A88,88,0,0,0,216,128Z" />
</svg>
<p className="text-[#b99da1] text-sm font-bold">{post.comments}</p>
</div>
<div className="flex items-center gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="#b99da1" viewBox="0 0 256 256">
<path d="M237.66,106.35l-80-80A8,8,0,0,0,144,32V72.35c-25.94,2.22-54.59,14.92-78.16,34.91-28.38,24.08-46.05,55.11-49.76,87.37a12,12,0,0,0,20.68,9.58h0c11-11.71,50.14-48.74,107.24-52V192a8,8,0,0,0,13.66,5.65l80-80A8,8,0,0,0,237.66,106.35Z" />
</svg>
<p className="text-[#b99da1] text-sm font-bold">{post.shares}</p>
</div>
</div>

<h3 className="text-lg font-bold px-4 pt-4 pb-2">Comments</h3>

{comments.map((c) => (
<div key={c.id} className={`flex gap-3 p-4 ${c.isReply ? 'pl-[68px]' : ''}`}>
<div className="bg-cover rounded-full w-10 h-10 shrink-0" style={{ backgroundImage: `url(${c.avatar})` }} />
<div>
<div className="flex gap-2 items-center">
<p className="text-sm font-bold">{c.name}</p>
<p className="text-xs text-[#b99da1]">{c.time}</p>
</div>
<p className="text-sm">{c.text}</p>
</div>
</div>
))}

{/* Report/Block actions */}
<div className="flex gap-2 px-4 pb-4">
<div className="flex flex-col items-center gap-1 py-2 w-20">
<div className="bg-[#39282b] p-2 rounded-full text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" fill="currentColor" viewBox="0 0 256 256">
<path d="M34.76,42A8,8,0,0,0,32,48V216a8,8,0,0,0,16,0V171.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V48A8,8,0,0,0,210.76,42c-28,24.23-51.72,12.49-79.21-1.12C103.07,26.76,70.78,10.79,34.76,42Z" />
</svg>
</div>
<p className="text-sm">Report</p>
</div>
<div className="flex flex-col items-center gap-1 py-2 w-20">
<div className="bg-[#39282b] p-2 rounded-full text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" fill="currentColor" viewBox="0 0 256 256">
<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" />
</svg>
</div>
<p className="text-sm">Block</p>
</div>
</div>
</div>

<BottomNav active="home" />
</div>
);
}
