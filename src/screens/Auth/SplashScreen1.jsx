import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SplashScreen1() {
const navigate = useNavigate();

useEffect(() => {
const timer = setTimeout(() => navigate('/splash2'), 1000);
return () => clearTimeout(timer);
}, [navigate]);

return (
<div
className="relative flex h-screen w-full flex-col bg-[#181112] overflow-hidden"
style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}
>
<div className="flex-1 flex items-center justify-center">
<div
className="w-full h-80 bg-center bg-no-repeat bg-cover rounded-lg"
style={{
backgroundImage:
'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCVV5kF5fCZ112GwlMC6MhIUqw3U53ZTlo4-pGwDskiN6bhpgi_b440Urs8vg-kY8nqJI2Yvmuc-4X6UPC40AOhqvzbRcEGKA7ZGuhK0H2k-TKGrWjWhJ4ggbaYfD0EJxgOpq28zJ_7JqoFsAnGjojFqy8_OiAgnOMKxLPAhioTsnrvE2_jZM8nXu7ufHsep7P-nDs-cyWGkuGqGpJG9zBUZOQ2rZxEohUGioDxCrflOWYKIO9tgXVhb_VgYkb0-LMCtPyK5Hm-5a0")',
}}
/>
</div>
<div className="h-5 bg-[#181112]" />
</div>
);
}