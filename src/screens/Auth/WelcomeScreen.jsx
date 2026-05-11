import { useNavigate } from 'react-router-dom';

export default function WelcomeScreen() {
const navigate = useNavigate();

return (
<div
className="relative flex h-screen w-full flex-col bg-[#181112] justify-between overflow-hidden"
style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}
>
<div>
<div
className="w-full h-80 bg-center bg-no-repeat bg-cover rounded-lg"
style={{
backgroundImage:
'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBdrYZ-3f-UMXfuABcoYen9yjwY1al6Rk8KPeKy7KqKU5AvWl6m6WrJWqkCYKVD-bjPQI6sez_I-0BQxIVUCY1Em3Bag3Kkj0qgYQtnIyI7I_6ZvrNiSkg7WBwH5x3caDlgz7EWZLsybEwMizh90k7oME7_Ys7uyNSwPLkW1gny2JkoeHMemn9CbPE3AApg5VMazcwLM5ul_vDFCRUc9UpTxHwSAysdSMr9s3B_f92NNyuNiAuMyJtaiOa770A9yIm0m2x24fSeNVs")',
}}
/>
<h2 className="text-white text-[28px] font-bold text-center pt-5 pb-3 px-4">
Dive into Dark Romance
</h2>
<p className="text-white text-base text-center pb-3 px-4">
Explore a world of thrilling stories and passionate characters.
</p>
<div className="flex flex-col gap-3 px-4 pb-4">
<button
onClick={() => navigate('/signup')}
className="w-full h-12 rounded-lg bg-[#d41131] text-white text-base font-bold"
>
Create Account
</button>
<button
onClick={() => navigate('/login')}
className="w-full h-12 rounded-lg bg-[#39282b] text-white text-base font-bold"
>
Login
</button>
</div>
</div>
<div>
<p className="text-[#b99da1] text-sm text-center pb-3 px-4">
By continuing, you agree to our Terms of Service and Privacy Policy.
</p>
<div className="h-5 bg-[#181112]" />
</div>
</div>
);
}