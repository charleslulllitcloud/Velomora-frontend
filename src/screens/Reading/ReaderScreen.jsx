import { useNavigate, useParams } from 'react-router-dom';

export default function ReaderScreen() {
const navigate = useNavigate();
const { storyId, chapterId } = useParams();
const currentChapter = parseInt(chapterId) || 1;

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between pb-20">
<div>
{/* Header */}
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<button onClick={() => navigate(`/story/${storyId}/chapters`)} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
</svg>
</button>
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">Chapter {currentChapter}</h2>
{/* Aa icon for reader settings */}
<button onClick={() => navigate('/reader/settings')} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V158.75l-26.07-26.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L40,149.37V56ZM40,172l52-52,80,80H40Zm176,28H194.63l-36-36,20-20L216,181.38V200ZM144,100a12,12,0,1,1,12,12A12,12,0,0,1,144,100Z" />
</svg>
</button>
</div>

{/* Chapter content */}
<p className="text-white text-base px-4 pt-5 pb-3 leading-normal">
The air hung heavy with unspoken desires, a palpable tension that crackled between them like static electricity. Her gaze, a tempest of emotions, met his, a silent battle waged in the depths of their eyes. A single touch, a stolen glance, could ignite a fire that consumed them both…
</p>

{/* Author's Note */}
<h3 className="text-lg font-bold px-4 pt-4 pb-2">Author's Note</h3>
<p className="text-white text-base px-4 pb-3 leading-normal">
This chapter delves into the raw, untamed emotions that simmer beneath the surface, exploring the delicate balance between longing and restraint.
</p>

{/* Comments */}
<h3 className="text-lg font-bold px-4 pt-4 pb-2">Reader Comments</h3>
{[
{ name: 'Anya Petrova', time: '2d', text: 'This chapter was so intense! I could feel the tension building.' },
{ name: 'Ethan Blackwood', time: '1d', text: 'The writing is exquisite. On the edge of my seat!' }
].map((c, idx) => (
<div key={idx} className="flex gap-3 px-4 pb-4">
<div className="bg-cover rounded-full w-10 h-10 shrink-0" style={{ backgroundImage: 'url(https://lh3.googleusercontent.com/aida-public/AB6AXuDCEkZWRU3YeaXDaf-w1LxxmaLvRG1px0vNwQHmN61KIpkK4_ucFQxuFmTLGiQIGazuOK7T4cIjRec3ecZ6odRMgTfFZfKFX_EQZLw34sTFfYZV9-g9kkH2K7FN5VoJMgSkfGuSltogRW3HHHv_0lnUYDX0HLCxMwcUHupnxbs2PS0bfsF4e_jOuMji3K8IQARBQ3aCOTb2W2232GJmxNh1GhDHiLtgaV1guUtRhOZ-D2Hnj6YnEiv-4KfP3IcoMe5B59BY70cmz3M)' }} />
<div>
<div className="flex gap-2 items-center">
<p className="text-sm font-bold">{c.name}</p>
<p className="text-xs text-[#b99da1]">{c.time}</p>
</div>
<p className="text-sm">{c.text}</p>
</div>
</div>
))}
</div>

<div className="px-4 py-3">
<button
onClick={() => navigate(`/story/${storyId}/reader/${currentChapter + 1}`)}
className="w-full h-12 rounded-lg bg-[#d41131] text-white text-base font-bold"
>
Next Chapter
</button>
</div>
</div>
);
}