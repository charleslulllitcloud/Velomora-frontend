import { useNavigate } from 'react-router-dom';
import BottomNav from '../../components/BottomNav';

export default function ExploreScreen() {
const navigate = useNavigate();

const categories = ['Dark Romance', 'Mafia', 'Gothic', 'Enemies-to-Lovers', 'Taboo'];
const tags = ['Alpha Male', 'Possessive', 'Obsessed', 'Forbidden', 'Age Gap', 'Billionaire', 'Anti-Hero', 'Dark', 'Twisted', 'Suspenseful'];

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between pb-20">
<div>
{/* Header */}
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<h2 className="text-white text-lg font-bold flex-1 text-center pl-12">Explore</h2>
<div className="flex w-12 items-center justify-end">
<button className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
</svg>
</button>
</div>
</div>

{/* Category tabs */}
<div className="flex border-b border-[#543b3f] px-4 gap-8 overflow-x-auto">
{categories.map((cat, idx) => (
<button
key={idx}
className={`flex flex-col items-center justify-center pb-[13px] pt-4 ${
idx === 0 ? 'border-b-[3px] border-b-white text-white' : 'border-b-[3px] border-b-transparent text-[#b99da1]'
}`}
>
<p className="text-sm font-bold whitespace-nowrap">{cat}</p>
</button>
))}
</div>

<h2 className="text-white text-[22px] font-bold px-4 pt-5 pb-3">Tags</h2>
<div className="flex flex-wrap gap-3 px-4">
{tags.map((tag, idx) => (
<div key={idx} className="flex h-8 shrink-0 items-center rounded-lg bg-[#39282b] px-4">
<p className="text-white text-sm font-medium">{tag}</p>
</div>
))}
</div>

<h2 className="text-white text-[22px] font-bold px-4 pt-5 pb-3">Top Charts</h2>
<div className="flex overflow-x-auto gap-3 px-4">
{['Shadows of Desire', 'Crimson Ties', 'Whispers of the Night'].map((title, idx) => (
<div key={idx} className="flex-shrink-0 w-60 cursor-pointer" onClick={() => navigate('/story/1')}>
<div className="w-full aspect-[3/4] bg-cover rounded-lg" style={{ backgroundImage: `url(https://lh3.googleusercontent.com/aida-public/AB6AXuDg_Ac_sGceQ0hvj1F39dHUgov1PIH9ZZaARq2Vz_PTT6JJsIRWC8cHI6ljcbCgulP4-CB8u8CrMyPKTlTGgmtU5nzMDW6DqUeXLzfntn-82gxit9eJVvYathJZE0anGNIwapDeSeylhFYzfJts0GxV5Op6xYWUyfa9xCsnRJ3td_US_bArFDrQAjSnD9R7BboOag2ab6Tx2VmOB-socQuOyMfLIHih4ZgzmJqj282bbq_6wyGMstFWhLrXgLduuRxbM6ugeBpVSFQ)` }} />
<p className="text-white text-base font-medium mt-2">{title}</p>
<p className="text-[#b99da1] text-sm">By Anya Petrova</p>
</div>
))}
</div>
</div>

<BottomNav active="explore" />
</div>
);
}