import { useNavigate } from 'react-router-dom';
import AuthorBottomNav from '../../components/AuthorBottomNav';

export default function ChapterPublishConfirmation() {
const navigate = useNavigate();

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between pb-20">
<div>
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<button onClick={() => navigate(-1)} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
</svg>
</button>
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">Chapter Published</h2>
</div>
<h2 className="text-white text-[28px] font-bold text-center pt-5 pb-3 px-4">Your chapter is now live!</h2>
<p className="text-white text-base text-center px-4 pb-4">
Congratulations! Your chapter has been successfully published and is now available for readers to enjoy.
</p>
<div className="px-4 py-2">
<div className="flex items-stretch rounded-lg border border-[#543b3f] bg-[#271c1d] overflow-hidden">
<input className="flex-1 bg-transparent text-white p-4" defaultValue="https://velmora.com/story/1/chapter/1" readOnly />
<div className="flex items-center justify-center px-4 text-[#b99da1] cursor-pointer">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32Z" />
</svg>
</div>
</div>
</div>
</div>
<div className="px-4 py-3">
<button
onClick={() => navigate('/author-dashboard')}
className="w-full h-12 rounded-lg bg-[#d41131] text-white text-base font-bold"
>
Back to Dashboard
</button>
</div>
<AuthorBottomNav active="dashboard" />
</div>
);
}