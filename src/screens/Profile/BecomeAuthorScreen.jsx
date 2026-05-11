import { useNavigate } from 'react-router-dom';

export default function BecomeAuthorScreen() {
const navigate = useNavigate();

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between">
<div>
{/* Header */}
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<button onClick={() => navigate('/profile')} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
</svg>
</button>
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">Become an Author</h2>
</div>

{/* Hero */}
<div
className="w-full h-[218px] bg-center bg-no-repeat bg-cover"
style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAu3KbFejJY7tHKdIMc60RjrrMVQu5G9twVdGhm9R-KNeVthlVxkyAda-2TNJ0XKbm63WSYTMf1gem4l9ZNKL96_LcfzG-uvte7NsMrZb_sOjZuMKnW8RBMxDCCAWuStYj1OGSHER8jIBVBZq9P0oXbgXSChT-dzfoRg1NKOehMP1qfzFTvalYLtQfYDafuvrVjLX7V5s5qGKXUMmu4UQPrXcg3p3EGLwiKtlCXXMxWSf3nnN0tDS-mNVa1j_kQEraCujK7vWLx9JE")' }}
/>

<h1 className="text-[22px] font-bold px-4 pt-5 pb-3">Monetize Your Stories</h1>
<p className="text-white text-base px-4 pb-3">
Unlock the potential of your dark romance tales. Earn revenue through our reader engagement model, where your stories captivate and convert readers into loyal fans.
</p>

<h3 className="text-lg font-bold px-4 pt-4 pb-2">Content Rules</h3>
<p className="text-white text-base px-4 pb-3">
Ensure your stories align with our platform's guidelines. We celebrate dark romance, but content must respect boundaries and avoid explicit depictions of non-consensual acts.
</p>

<h3 className="text-lg font-bold px-4 pt-4 pb-2">Revenue Split</h3>
<p className="text-white text-base px-4 pb-3">
Authors receive a competitive 70% of the revenue generated from their stories, reflecting our commitment to supporting your creative journey.
</p>
</div>

<div className="px-4 py-3">
<button
onClick={() => navigate('/author-register')}
className="w-full h-12 rounded-lg bg-[#d41131] text-white text-base font-bold"
>
Claim Your Pen Name
</button>
</div>
</div>
);
}