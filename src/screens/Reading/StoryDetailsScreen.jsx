import { useNavigate, useParams } from 'react-router-dom';
import BottomNav from '../../components/BottomNav';

export default function StoryDetailsScreen() {
const navigate = useNavigate();
const { storyId } = useParams();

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
<div className="flex w-12 justify-end">
<button className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,177.57-51.77-32.35a8,8,0,0,0-8.48,0L72,209.57V48H184Z" />
</svg>
</button>
</div>
</div>

{/* Book Cover */}
<div className="w-full h-80 bg-center bg-no-repeat bg-cover"
style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA4LYeajaVFZQZ3fAZwDIYQlijGdQk4OBZX6gBAA08OLGR85tkzdkrCp3VceOt9RcvcDNnKf4hlEbWBKTXsrH54vGn7WibDm8gRpyz3f_4QbDdatkJBrCC8Tu_nkX5PXsK3F4v_TdIKu22eOsschhP-JbajkRB0LDOGbkFHqae16W7wQnwoG-PD6iE2rVrsygn9389KHUXHH2RLhcGypSZSbO_coDu0OFGCEBTOgfV1OPi4inRb0QCltlnLU0uGeUH4l73oOl1dpkc")' }} />

<h1 className="text-[22px] font-bold px-4 pt-5 pb-3">Crimson Embrace</h1>
<p className="text-[#b99da1] text-sm px-4 pb-3">Intensity: 🔥🔥🔥🔥🔥</p>
<p className="text-white text-base px-4 pb-3 leading-normal">
In the shadows of a forgotten city, where secrets intertwine with desire, Elara finds herself drawn to the enigmatic Damien. Their connection ignites a dangerous dance between light and darkness…
</p>

<h3 className="text-lg font-bold px-4 pt-4 pb-2">Trigger Warnings</h3>
<p className="text-white text-base px-4 pb-3">Explicit Content, Violence, Dubious Consent</p>

<h3 className="text-lg font-bold px-4 pt-4 pb-2">Author</h3>
<div className="flex items-center gap-4 bg-[#181112] px-4 py-2">
<div
className="bg-center bg-no-repeat bg-cover rounded-full size-14"
style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB3LTziPu32_KB3VI1M8aXN9dwqlc3D3aG9aNaQv6DRkdO6_G_LTwje2dEb1AUQEfya8-4vzUx6L5ZbYfh7UrXS-6tgpVg8FD2Fyoe1nH09JMXw6U_Xj2mN6ByKCVm4WTTP5OqwZuvwl5AERw39_PCeWFLeruLd9_hgO2kIxymng3GuzErMqqZwoWOT7WYzqUePvF7753x2awyFv1R0vJqNimRjD4GV1TZkAaFDspOeDKk2Otl6rfUcG9NTfFcwLzmdme-Kn4g03eQ")' }}
/>
<div className="flex flex-col">
<p className="text-white text-base font-medium">Seraphina Blackwood</p>
<p className="text-[#b99da1] text-sm">Author</p>
</div>
</div>

<div className="px-4 py-3">
<button
onClick={() => navigate(`/story/${storyId}/reader/1`)}
className="w-full h-12 rounded-lg bg-[#d41131] text-white text-base font-bold"
>
Start Reading
</button>
</div>

{/* Comments placeholders */}
<h3 className="text-lg font-bold px-4 pt-4 pb-2">Comments</h3>
<div className="px-4 space-y-4">
{[
{ name: 'Isabelle Moreau', time: '2d', text: 'This story is absolutely captivating! Highly recommend.' },
{ name: 'Julian Thorne', time: '1w', text: 'Blackwood\'s writing is exquisite. I couldn\'t put this book down.' }
].map((c, idx) => (
<div key={idx} className="flex gap-3">
<div className="bg-cover rounded-full w-10 h-10 shrink-0" style={{ backgroundImage: 'url(https://lh3.googleusercontent.com/aida-public/AB6AXuANFcgY5RZzHk4pohndXr6QPtXgC-ZySox6TIMZoDaKmvxE90m_jhFYOis84pg4KF6ZQ7If8HWIxLe9bF1hMYlZTuYOt0RRcVs2njrrq90PvPRO3Wft0Sqf6qjURJPb_bO5UplASrlzsFv5Rl7bc_RCqtsAxTxaU3THc0MaDiszOzpBtJos4oYYhJWmaawFp_TpzBVAJolUz0oqByrMwrNeEijXKCfCgcfCNA_I2_JGYIqUJ1ruFZXt5rkDoYKd8PG_Vm35WC_ftww)' }} />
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
</div>

{/* Floating chapter list button */}
<div className="fixed bottom-20 right-4 z-40">
<button
onClick={() => navigate(`/story/${storyId}/chapters`)}
className="w-10 h-10 bg-[#d41131] rounded-lg flex items-center justify-center shadow-lg"
>
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z" />
</svg>
</button>
</div>

<BottomNav active="home" />
</div>
);
}