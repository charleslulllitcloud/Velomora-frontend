import { useNavigate, useParams } from 'react-router-dom';

export default function ChaptersScreen() {
const navigate = useNavigate();
const { storyId } = useParams();

const chapters = [
{ title: 'The First Encounter', locked: false },
{ title: 'Whispers in the Dark', locked: true },
{ title: 'The Forbidden Kiss', locked: true },
{ title: 'Secrets Unveiled', locked: true },
{ title: 'The Price of Desire', locked: true },
{ title: 'Shadows of the Past', locked: true },
{ title: 'The Turning Point', locked: true },
{ title: 'Betrayal and Redemption', locked: true },
{ title: 'The Final Confrontation', locked: true },
{ title: 'Epilogue', locked: true },
];

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between pb-20">
<div>
{/* Header */}
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<button onClick={() => navigate(`/story/${storyId}`)} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
</svg>
</button>
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">The Crimson Veil</h2>
</div>

{/* Progress */}
<div className="flex flex-col gap-2 p-4">
<p className="text-white text-base">Chapter 1 of 10</p>
<div className="rounded bg-[#543b3f]"><div className="h-2 rounded bg-white" style={{ width: '10%' }}></div></div>
</div>

{/* Chapter list */}
{chapters.map((ch, i) => (
<div
key={i}
className={`flex items-center justify-between px-4 min-h-14 bg-[#181112] ${!ch.locked ? 'cursor-pointer' : ''}`}
onClick={() => !ch.locked && navigate(`/story/${storyId}/reader/${i + 1}`)}
>
<p className="text-white text-base">{`Chapter ${i + 1}: ${ch.title}`}</p>
{ch.locked && (
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Zm-68-56a12,12,0,1,1-12-12A12,12,0,0,1,140,152Z" />
</svg>
)}
</div>
))}
</div>

<div className="px-4 py-3">
<button className="w-full h-12 rounded-lg bg-[#d41131] text-white text-base font-bold">
Binge Unlock (100 Credits)
</button>
</div>
</div>
);
}