import { useNavigate } from 'react-router-dom';

export default function ForgotPasswordScreen() {
const navigate = useNavigate();

return (
<div
className="relative flex h-screen w-full flex-col bg-[#181112] justify-between overflow-hidden"
style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}
>
<div>
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<button onClick={() => navigate('/login')} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
</svg>
</button>
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">Forgot Password</h2>
</div>
<h1 className="text-white text-[22px] font-bold px-4 pt-5 pb-3">Enter your email</h1>
<p className="text-white text-base px-4 pb-3">
We'll send you a link to reset your password.
</p>
<div className="px-4">
<input
placeholder="Email"
className="w-full h-14 rounded-lg bg-[#39282b] text-white placeholder-[#b99da1] px-4"
/>
</div>
</div>
<div>
<div className="px-4 py-3">
<button className="w-full h-12 rounded-lg bg-[#d41131] text-white text-base font-bold">
Send Reset Link
</button>
</div>
<div className="flex justify-center py-8">
<div
className="w-48 h-48 bg-cover bg-no-repeat"
style={{ backgroundImage: 'url("/dark.svg")' }}
/>
</div>
<div className="h-5 bg-[#181112]" />
</div>
</div>
);
}