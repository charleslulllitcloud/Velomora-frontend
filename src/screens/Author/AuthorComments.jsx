import { useNavigate } from 'react-router-dom';
import AuthorBottomNav from '../../components/AuthorBottomNav';

export default function AuthorComments() {
const navigate = useNavigate();

const comments = [
{ id: 1, name: 'Sarah M.', time: '2d', text: 'This book was so captivating! I couldn\'t put it down. The characters were so well-developed, and the plot twists kept me on the edge of my seat.', likes: 12, dislikes: 2 },
{ id: 2, name: 'Alex R.', time: '3d', text: 'I loved the chemistry between the main characters. The author did a fantastic job of building the tension.', likes: 8, dislikes: 1 },
{ id: 3, name: 'Emily L.', time: '4d', text: 'The writing style was beautiful and immersive. I felt like I was right there with the characters.', likes: 15, dislikes: 3 },
];

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between pb-20">
<div>
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<button onClick={() => navigate(-1)} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
</svg>
</button>
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">Comments</h2>
</div>

<div className="flex border-b border-[#543b3f] px-4 gap-8">
{['All', 'My Books'].map((tab, idx) => (
<button key={idx} className={`pb-[13px] pt-4 ${idx === 1 ? 'border-b-[3px] border-b-white text-white' : 'border-b-[3px] border-b-transparent text-[#b99da1]'}`}>
<p className="text-sm font-bold">{tab}</p>
</button>
))}
</div>

<h3 className="text-lg font-bold px-4 pt-4 pb-2">The Midnight Hour</h3>
{comments.map((c) => (
<div key={c.id} className="p-4">
<div className="flex gap-3">
<div className="bg-cover rounded-full w-10 h-10 shrink-0"
style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAoyV9KcBAju2cQvunEUlQCgZ2oc3IsR4hC9u412vGkhXNzEz6FxhBeUfkc7dKxpsk9H-tUTNg7_dzSMvePumPq1Pv-xOfJGW22FQYpgLbtlfmzUKaz55bzYuuLWid8si8sIn00f16gW2Bd8HB4-r2bx24b-bdI8xtV-2SnjF-vJyjH1jWihM1ghoOvy_VewrQRx9bhGaNOHKKziGv1YaKt2GGvP2imK9R4czl2F4_d6xBTXA29Sv7WtcvcuAWsUbJf5gEWA_xzwd4")' }} />
<div>
<div className="flex gap-2 items-center">
<p className="text-sm font-bold">{c.name}</p>
<p className="text-xs text-[#b99da1]">{c.time}</p>
</div>
<p className="text-sm">{c.text}</p>
<div className="flex gap-6 mt-2">
<div className="flex items-center gap-1 text-[#b99da1]">👍 {c.likes}</div>
<div className="flex items-center gap-1 text-[#b99da1]">👎 {c.dislikes}</div>
</div>
</div>
</div>
<div className="flex gap-2 mt-3">
{['Reply', 'Pin', 'Moderate'].map((action) => (
<div key={action} className="flex flex-col items-center gap-1 w-20">
<div className="bg-[#39282b] p-2 rounded-full text-white text-sm">⋯</div>
<p className="text-xs">{action}</p>
</div>
))}
</div>
</div>
))}
</div>

<AuthorBottomNav active="community" />
</div>
);
}