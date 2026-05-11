import { useNavigate } from 'react-router-dom';

export default function RetryErrorScreen() {
const navigate = useNavigate();

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between">
<div>
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<button onClick={() => navigate(-1)} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
</svg>
</button>
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">Error</h2>
</div>

<h2 className="text-white text-[28px] font-bold text-center pt-5 pb-3 px-4">Oops! Something went wrong.</h2>
<p className="text-white text-base text-center px-4 pb-4">We encountered an unexpected issue. Please try again.</p>
</div>

<div className="px-4 py-3">
<button onClick={() => window.location.reload()} className="w-full h-12 rounded-lg bg-[#d41131] text-white font-bold">
Retry
</button>
</div>
</div>
);
}