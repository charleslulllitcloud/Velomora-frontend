import { useNavigate } from 'react-router-dom';

export default function NewCovenPostScreen() {
const navigate = useNavigate();

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between">
<div>
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<button onClick={() => navigate('/coven')} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
</svg>
</button>
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">New Post</h2>
</div>

<div className="px-4 py-3">
<textarea
placeholder="What's on your mind?"
className="w-full min-h-36 rounded-lg bg-[#39282b] text-white placeholder-[#b99da1] p-4 resize-none"
/>
</div>

<div className="flex items-center gap-4 px-4 py-2">
<div className="bg-[#39282b] rounded-lg size-10 flex items-center justify-center text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V158.75l-26.07-26.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L40,149.37V56ZM40,172l52-52,80,80H40Zm176,28H194.63l-36-36,20-20L216,181.38V200ZM144,100a12,12,0,1,1,12,12A12,12,0,0,1,144,100Z" />
</svg>
</div>
<p className="text-white flex-1">Add Image</p>
</div>

<div className="flex items-center justify-between px-4 py-3">
<div>
<p className="text-white font-medium">Spoiler</p>
<p className="text-[#b99da1] text-sm">Content may contain spoilers</p>
</div>
<label className="relative inline-flex items-center cursor-pointer">
<input type="checkbox" className="sr-only peer" />
<div className="w-11 h-6 bg-[#39282b] rounded-full peer peer-checked:bg-[#d41131] after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" />
</label>
</div>

<div className="flex items-center justify-between px-4 py-3">
<div>
<p className="text-white font-medium">Mood</p>
<p className="text-[#b99da1] text-sm">How are you feeling?</p>
</div>
<p className="text-white">Neutral</p>
</div>
</div>

<div className="px-4 py-3">
<button
onClick={() => navigate('/coven')}
className="w-full h-12 rounded-lg bg-[#d41131] text-white text-base font-bold"
>
Post
</button>
</div>
</div>
);
}