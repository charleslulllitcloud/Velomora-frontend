import { useNavigate } from 'react-router-dom';

export default function AuthorBottomNav({ active }) {
const navigate = useNavigate();

const tabs = [
{ label: 'Dashboard', icon: 'house', route: '/author-dashboard' },
{ label: 'Books', icon: 'book-open', route: '/author-books' },
{ label: 'Earnings', icon: 'currency-dollar', route: '/author-earnings' },
{ label: 'Community', icon: 'users', route: '/author-comments' },
{ label: 'Profile', icon: 'person', route: '/profile' },
];

return (
<nav className="fixed bottom-0 left-0 w-full bg-[#271c1d] border-t border-[#39282b] z-50">
<div className="flex justify-around items-center h-16 px-1 max-w-screen-sm mx-auto">
{tabs.map((tab) => {
const isActive = active === tab.label.toLowerCase();
return (
<button
key={tab.route}
onClick={() => navigate(tab.route)}
className={`flex flex-col items-center justify-center min-w-0 flex-1 h-full transition-colors ${isActive ? 'text-white' : 'text-[#b99da1]'}`}
>
<span
className="material-symbols-outlined text-[clamp(14px,4vw,24px)] leading-none"
style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
>
{tab.icon}
</span>
<span className="text-[clamp(8px,2vw,12px)] font-medium leading-tight mt-1">{tab.label}</span>
</button>
);
})}
</div>
</nav>
);
}