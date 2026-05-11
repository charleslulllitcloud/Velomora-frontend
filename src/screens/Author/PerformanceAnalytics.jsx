import { useNavigate } from 'react-router-dom';
import AuthorBottomNav from '../../components/AuthorBottomNav';

export default function PerformanceAnalytics() {
const navigate = useNavigate();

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
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">Performance Analytics</h2>
</div>

{/* Tabs */}
<div className="flex border-b border-[#543b3f] px-4 gap-8">
{['Drop-off', 'Engagement', 'Retention'].map((tab, idx) => (
<button key={idx} className={`pb-[13px] pt-4 ${idx === 0 ? 'border-b-[3px] border-b-white text-white' : 'border-b-[3px] border-b-transparent text-[#b99da1]'}`}>
<p className="text-sm font-bold">{tab}</p>
</button>
))}
</div>

{/* Drop-off Card */}
<div className="flex flex-wrap gap-4 px-4 py-6">
<div className="flex min-w-72 flex-1 flex-col gap-2">
<p className="text-white text-base font-medium">Reader Drop-off</p>
<p className="text-white text-[32px] font-bold">25%</p>
<div className="flex gap-1">
<p className="text-[#b99da1] text-base">Last 30 Days</p>
<p className="text-[#fa7c38] text-base font-medium">-5%</p>
</div>
<div className="flex min-h-[180px] flex-1 flex-col gap-8 py-4">
<svg width="100%" height="148" viewBox="-3 0 478 150" fill="none" preserveAspectRatio="none">
<path d="M0 109C18.1538 109 18.1538 21 36.3077 21C54.4615 21 54.4615 41 72.6154 41C90.7692 41 90.7692 93 108.923 93C127.077 93 127.077 33 145.231 33C163.385 33 163.385 101 181.538 101C199.692 101 199.692 61 217.846 61C236 61 236 45 254.154 45C272.308 45 272.308 121 290.462 121C308.615 121 308.615 149 326.769 149C344.923 149 344.923 1 363.077 1C381.231 1 381.231 81 399.385 81C417.538 81 417.538 129 435.692 129C453.846 129 453.846 25 472 25V149H326.769H0V109Z" fill="url(#grad)" />
<path d="M0 109C18.1538 109 18.1538 21 36.3077 21C54.4615 21 54.4615 41 72.6154 41C90.7692 41 90.7692 93 108.923 93C127.077 93 127.077 33 145.231 33C163.385 33 163.385 101 181.538 101C199.692 101 199.692 61 217.846 61C236 61 236 45 254.154 45C272.308 45 272.308 121 290.462 121C308.615 121 308.615 149 326.769 149C344.923 149 344.923 1 363.077 1C381.231 1 381.231 81 399.385 81C417.538 81 417.538 129 435.692 129C453.846 129 453.846 25 472 25" stroke="#b99da1" strokeWidth="3" strokeLinecap="round" />
<defs>
<linearGradient id="grad" x1="236" y1="1" x2="236" y2="149" gradientUnits="userSpaceOnUse">
<stop stopColor="#39282b" />
<stop offset="1" stopColor="#39282b" stopOpacity="0" />
</linearGradient>
</defs>
</svg>
<div className="flex justify-around">
{['Chapter 1', 'Chapter 2', 'Chapter 3', 'Chapter 4', 'Chapter 5'].map(ch => (
<p key={ch} className="text-[#b99da1] text-[13px] font-bold">{ch}</p>
))}
</div>
</div>
</div>
</div>
</div>

<AuthorBottomNav active="dashboard" />
</div>
);
}
