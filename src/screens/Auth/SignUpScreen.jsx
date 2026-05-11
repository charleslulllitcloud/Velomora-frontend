import { useNavigate } from 'react-router-dom';

export default function SignUpScreen() {
const navigate = useNavigate();

return (
<div
className="relative flex h-screen w-full flex-col bg-[#181112] justify-between overflow-hidden"
style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}
>
<div>
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<button onClick={() => navigate('/welcome')} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
</svg>
</button>
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">Sign Up</h2>
</div>
<div className="px-4 py-3">
<input
placeholder="Email"
className="w-full h-14 rounded-lg bg-[#39282b] text-white placeholder-[#b99da1] px-4 mb-3"
/>
<input
type="password"
placeholder="Password"
className="w-full h-14 rounded-lg bg-[#39282b] text-white placeholder-[#b99da1] px-4 mb-3"
/>
<div className="flex justify-between gap-3 mb-4">
<button className="flex-1 h-10 rounded-lg bg-[#39282b] text-white text-sm font-bold">Facebook</button>
<button className="flex-1 h-10 rounded-lg bg-[#39282b] text-white text-sm font-bold">Google</button>
</div>
<label className="flex items-center gap-3 py-3">
<input type="checkbox" className="h-5 w-5 rounded border-[#543b3f] bg-transparent checked:bg-[#d41131]" />
<span className="text-white text-base">I am 18 years or older</span>
</label>
<label className="flex items-center gap-3 py-3">
<input type="checkbox" className="h-5 w-5 rounded border-[#543b3f] bg-transparent checked:bg-[#d41131]" />
<span className="text-white text-base">I understand that this app contains mature content</span>
</label>
<button
onClick={() => navigate('/home')}
className="w-full h-12 rounded-lg bg-[#d41131] text-white text-base font-bold mt-4"
>
Sign Up
</button>
</div>
</div>
<div>
<p
onClick={() => navigate('/login')}
className="text-[#b99da1] text-sm underline text-center pb-3"
>
Already have an account? Sign In
</p>
<div className="h-5 bg-[#181112]" />
</div>
</div>
);
}