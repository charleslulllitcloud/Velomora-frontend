import { useNavigate } from 'react-router-dom';

export default function SplashScreen2() {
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
'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBi0IQ-UgrmV4rGt-ij8j4jIfBc0XXhc3-daebMJ0EATRxQtkwNAvndcCYYMnp3JFKjn91-z5ny2WWwi5cz9B-y7SiWBhqXEaHG-ErTnF42ef8LTPSfXZm9BWrYm_th6BSES1MxSj0o5CLrjsXnTXJmDYYG5x4IwQCZ_FAQy8ifecVnajUppbq_NY3flAnkZyK-e5DoyR3rJ2sKyP5WC7HL0V_tOk1BkYif4Da_ZgxZV0S_oONt6uc6IkVYu7Dll2rPxYUPzaWx54I")',
}}
/>
<h2 className="text-white text-[28px] font-bold text-center pt-5 pb-3 px-4">
Stories that hurt so good
</h2>
</div>
<div>
<div className="flex justify-stretch px-4 py-3 gap-3">
<button
onClick={() => navigate('/welcome')}
className="flex-1 min-w-[84px] h-10 rounded-lg bg-[#d41131] text-white text-sm font-bold"
>
Next
</button>
<button
onClick={() => navigate('/welcome')}
className="flex-1 min-w-[84px] h-10 rounded-lg bg-transparent text-white text-sm font-bold"
>
Skip
</button>
</div>
<div className="flex justify-center gap-3 py-5">
<div className="h-2 w-2 rounded-full bg-white" />
<div className="h-2 w-2 rounded-full bg-[#543b3f]" />
<div className="h-2 w-2 rounded-full bg-[#543b3f]" />
</div>
<div className="h-5 bg-[#181112]" />
</div>
</div>
);
}