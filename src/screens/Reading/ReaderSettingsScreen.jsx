import { useNavigate } from 'react-router-dom';
import BottomNav from '../../components/BottomNav';

export default function ReaderSettingsScreen() {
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
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">Reading</h2>
</div>

{/* Theme */}
<h2 className="text-[22px] font-bold px-4 pt-5 pb-3">Theme</h2>
<div className="flex flex-wrap gap-3 px-4">
{['Blood Red', 'Midnight Black', 'Violet Smoke'].map(theme => (
<label key={theme} className="flex items-center justify-center rounded-lg border border-[#543b3f] px-4 h-11 text-white cursor-pointer hover:border-[#d41131]">
{theme}
<input type="radio" name="theme" className="hidden" />
</label>
))}
</div>

{/* Text Spacing */}
<h2 className="text-[22px] font-bold px-4 pt-5 pb-3">Text Spacing</h2>
<div className="space-y-3 px-4">
<div className="flex w-full items-center justify-between">
<p className="text-white">Line Spacing</p>
<div className="flex items-center gap-4 w-1/2">
<div className="h-1 flex-1 rounded-sm bg-[#543b3f] relative">
<div className="h-full w-[32%] rounded-sm bg-white" />
<div className="absolute -left-2 -top-1.5 size-4 rounded-full bg-white" />
</div>
<p className="text-white text-sm">1.5x</p>
</div>
</div>
<div className="flex w-full items-center justify-between">
<p className="text-white">Paragraph Spacing</p>
<div className="flex items-center gap-4 w-1/2">
<div className="h-1 flex-1 rounded-sm bg-[#543b3f] relative">
<div className="h-full w-[32%] rounded-sm bg-white" />
<div className="absolute -left-2 -top-1.5 size-4 rounded-full bg-white" />
</div>
<p className="text-white text-sm">1.2x</p>
</div>
</div>
</div>

{/* Accessibility */}
<h2 className="text-[22px] font-bold px-4 pt-5 pb-3">Accessibility</h2>
<div className="flex items-center justify-between px-4">
<p className="text-white">Dyslexia Font</p>
<label className="relative inline-flex items-center cursor-pointer">
<input type="checkbox" className="sr-only peer" />
<div className="w-11 h-6 bg-[#39282b] rounded-full peer peer-checked:bg-[#d41131] after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" />
</label>
</div>
</div>

<BottomNav active="library" />
</div>
);
}