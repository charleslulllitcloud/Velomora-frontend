import { useNavigate } from 'react-router-dom';

export default function QuoteDetailScreen() {
const navigate = useNavigate();

return (
<div className="relative min-h-screen bg-[#181112] text-white overflow-hidden">
{/* Background layer */}
<div className="fixed inset-0 z-0">
<img
className="w-full h-full object-cover opacity-60"
src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwSZyB4epPYMw4P5yyRTfKaN4ZuZvVLUeHnqXuOm2lokHvSet471S3RNP4eVrypaV0LA2uafLvnlCvjBUDKGX9KYq4XytAymOTjh8yCXJ6WaGkRj5H6IFvp8Zz3pjuJclIAI9RzlR0hQa7KVm5UkEHE29nDZrwE-tygQSEXQyLE3MQjG_ze-scxpEnEfG6u4R7XQwg5hiAkCY1_1wmoUc_2jT_8gXuor0q38o_n7mt_tFbLHj1EGS3NfRYVe19c1pCgpf693H_K8M"
alt=""
/>
<div className="absolute inset-0 bg-gradient-to-t from-[#181112] via-[rgba(24,17,18,0.4)] to-[rgba(24,17,18,0.8)]" />
</div>

{/* Header */}
<header className="fixed top-0 left-0 w-full z-40 flex justify-between items-center px-4 h-14">
<button
onClick={() => navigate('/home')}
className="w-10 h-10 flex items-center justify-center rounded-full bg-black/20 backdrop-blur-md text-white"
>
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
</svg>
</button>
<div className="text-white text-2xl font-bold opacity-40">Velmora</div>
<div className="w-10" />
</header>

{/* Quote content */}
<main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 pb-32 pt-20">
<div className="text-[40px] text-[#d41132] mb-6">❝</div>
<blockquote className="mb-6 px-4 text-center">
<p className="font-serif italic text-3xl leading-tight drop-shadow-lg">
"The shadows did not merely hide him; they seemed to breathe with him, a velvet pulse against the cold night air that promised both ruin and sanctuary."
</p>
</blockquote>
<div className="h-[1px] w-12 bg-[#d41132] mb-2" />
<cite className="not-italic text-lg uppercase tracking-widest text-[#b99da1]">Whispers of the Coven</cite>
<span className="text-sm text-[#b99da1]/60">Chapter XIV: The Velvet Pulse</span>
</main>

{/* Action bar */}
<section className="fixed bottom-0 left-0 w-full z-50 px-4 pb-10 bg-gradient-to-t from-[#181112] via-[#181112]/90 to-transparent">
<div className="flex flex-col gap-3 max-w-md mx-auto">
<button className="w-full h-12 bg-[#d41132] text-white rounded-lg flex items-center justify-center gap-2 font-bold">
❤️ Save to Favorites
</button>
<div className="flex gap-3">
<button className="flex-1 h-12 bg-[#271c1d] text-white rounded-lg flex items-center justify-center gap-2">
🔗 Share Quote
</button>
<button className="w-12 h-12 bg-[#271c1d] text-white rounded-lg flex items-center justify-center">
⬇️
</button>
</div>
<div className="mt-4 flex items-center justify-center gap-2 opacity-30 text-xs tracking-widest">
⭐ VELMORA ⭐
</div>
</div>
</section>
</div>
);
}