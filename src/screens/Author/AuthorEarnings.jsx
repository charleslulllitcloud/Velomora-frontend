import { useNavigate } from 'react-router-dom';
import AuthorBottomNav from '../../components/AuthorBottomNav';

export default function AuthorEarnings() {
const navigate = useNavigate();

const chapters = [
{ title: 'The Crimson Kiss', chapter: 'Chapter 1', amount: '$5.25' },
{ title: 'Whispers in the Dark', chapter: 'Chapter 2', amount: '$7.25' },
{ title: 'Veiled Desires', chapter: 'Chapter 3', amount: '$10.00' },
{ title: 'Forbidden Embrace', chapter: 'Chapter 4', amount: '$15.00' },
];

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between pb-20">
<div>
{/* Header */}
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<button onClick={() => navigate(-1)} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
</svg>
</button>
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">Earnings</h2>
</div>

{/* Overview */}
<h2 className="text-white text-[22px] font-bold px-4 pt-5 pb-3">Overview</h2>
<div className="flex flex-wrap gap-4 p-4">
<div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 bg-[#39282b]">
<p className="text-white text-base font-medium">Today</p>
<p className="text-white text-2xl font-bold">$12.50</p>
</div>
<div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 bg-[#39282b]">
<p className="text-white text-base font-medium">This Month</p>
<p className="text-white text-2xl font-bold">$375.00</p>
</div>
</div>

{/* Chapter Earnings */}
<h2 className="text-white text-[22px] font-bold px-4 pt-5 pb-3">Chapter Earnings</h2>
{chapters.map((ch, idx) => (
<div key={idx} className="flex items-center justify-between bg-[#181112] px-4 py-3">
<div>
<p className="text-white font-medium">{ch.title}</p>
<p className="text-[#b99da1] text-sm">{ch.chapter}</p>
</div>
<p className="text-white">{ch.amount}</p>
</div>
))}
</div>

<div className="px-4 py-3">
<button
onClick={() => navigate('/withdrawal')}
className="w-full h-12 rounded-lg bg-[#d41131] text-white text-base font-bold"
>
Withdraw
</button>
</div>

<AuthorBottomNav active="earnings" />
</div>
);
}