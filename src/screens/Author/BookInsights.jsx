import { useNavigate } from 'react-router-dom';
import AuthorBottomNav from '../../components/AuthorBottomNav';

export default function BookInsights() {
const navigate = useNavigate();

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between pb-20">
<div>
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<button onClick={() => navigate(-1)} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
</svg>
</button>
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">Book Insights</h2>
</div>

<div className="flex border-b border-[#543b3f] px-4 gap-8">
{['Overview', 'Heatmap', 'Audience'].map((tab, idx) => (
<button key={idx} className={`pb-[13px] pt-4 ${idx === 0 ? 'border-b-[3px] border-b-white text-white' : 'border-b-[3px] border-b-transparent text-[#b99da1]'}`}>
<p className="text-sm font-bold">{tab}</p>
</button>
))}
</div>

<h3 className="text-lg font-bold px-4 pt-4 pb-2">Performance</h3>
<div className="flex flex-wrap gap-4 p-4">
{[
{ label: 'Reads', value: '12,345' },
{ label: 'Reviews', value: '234' },
{ label: 'Rating', value: '4.8' },
].map((stat, idx) => (
<div key={idx} className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 bg-[#39282b]">
<p className="text-white text-base font-medium">{stat.label}</p>
<p className="text-white text-2xl font-bold">{stat.value}</p>
</div>
))}
</div>

<h3 className="text-lg font-bold px-4 pt-4 pb-2">Engagement</h3>
<div className="px-4 py-2">
<p className="text-white text-base font-medium">Reads Over Time</p>
<p className="text-white text-[32px] font-bold">+12%</p>
<p className="text-[#b99da1] text-base">Last 30 Days <span className="text-[#0bda92] font-medium">+12%</span></p>
</div>
</div>

<AuthorBottomNav active="books" />
</div>
);
}