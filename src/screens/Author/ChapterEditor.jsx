import { useNavigate } from 'react-router-dom';

export default function ChapterEditor() {
const navigate = useNavigate();

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between">
<div>
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<button onClick={() => navigate(-1)} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
</svg>
</button>
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">Chapter 1</h2>
</div>

<div className="px-4 py-3 space-y-3">
<div>
<p className="text-white font-medium pb-2">Chapter Title</p>
<input className="w-full h-14 rounded-lg bg-[#39282b] text-white p-4" />
</div>
<div>
<p className="text-white font-medium pb-2">Chapter Content</p>
<textarea className="w-full min-h-36 rounded-lg bg-[#39282b] text-white p-4 resize-none" />
</div>
</div>
</div>

<div>
<div className="flex justify-between gap-2 px-4 py-3">
<div className="flex gap-2">
<button className="p-2 text-white font-bold">B</button>
<button className="p-2 text-white italic">I</button>
<button className="p-2 text-white underline">U</button>
</div>
<button className="flex items-center gap-2 h-10 px-4 rounded-lg bg-[#d41131] text-white text-sm font-bold"
onClick={() => navigate('/chapter-published')}
>
👁️ Preview
</button>
</div>
</div>
</div>
);
}