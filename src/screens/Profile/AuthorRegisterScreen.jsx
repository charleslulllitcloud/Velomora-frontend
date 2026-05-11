import { useNavigate } from 'react-router-dom';

export default function AuthorRegisterScreen() {
const navigate = useNavigate();

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between">
<div>
{/* Header */}
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<button onClick={() => navigate('/become-author')} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
</svg>
</button>
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">Author Registration</h2>
</div>

<div className="px-4 py-3 space-y-3">
<input
placeholder="Pen Name"
className="w-full h-14 rounded-lg bg-[#39282b] text-white placeholder-[#b99da1] p-4"
/>
<textarea
placeholder="Bio"
className="w-full min-h-36 rounded-lg bg-[#39282b] text-white placeholder-[#b99da1] p-4 resize-none"
/>
<input
placeholder="Payment Details"
className="w-full h-14 rounded-lg bg-[#39282b] text-white placeholder-[#b99da1] p-4"
/>
</div>

<div className="px-4 py-3">
<label className="flex items-center gap-3">
<input type="checkbox" className="h-5 w-5 rounded border-[#543b3f] bg-transparent checked:bg-[#d41131]" />
<span className="text-white">I agree to the content policies</span>
</label>
</div>
</div>

<div className="px-4 py-3">
<button
onClick={() => navigate('/author-dashboard')}
className="w-full h-12 rounded-lg bg-[#d41131] text-white text-base font-bold"
>
Register
</button>
</div>
</div>
);
}