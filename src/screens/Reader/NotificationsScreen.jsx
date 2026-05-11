import { useNavigate } from 'react-router-dom';
import BottomNav from '../../components/BottomNav';

export default function NotificationsScreen() {
const navigate = useNavigate();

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
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">Notifications</h2>
</div>

<h3 className="text-white text-lg font-bold px-4 pb-2 pt-4">Today</h3>

{[
{ title: 'New Chapter Drop', desc: 'Chapter 12: The Revelation', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6bz1U3b9VTGN9prahd0evIgAFpdP3Oboqr6HWBE-jLeHMVRdU4ZWJCD81fDAqK67e9Cz8Vvv9LG21enPi4cFK5_KZ9Gna3-I_JbzJs-ngvI1bbrE1cRF-BNZ6Bq0IpWCHIOXPlhzMl80r2rx-UJilTvW9_3Q_0S7riCZ7SjIefET9n2444dfJzNbQDutwfiE1knOw_q3_KCp6w4MT3O6uxcIpeKUoayUSettDMVHgYelKxnpqnpM6iAZdBfIhPli-eP1x17AZF9I', type: 'book' },
{ title: 'Author Reply', desc: 'Author replied to your comment', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrrmM3I4KeTQ8gS96REe7n_EWt72L49lwVu2eNF6ShLM8HfmbO9wwma77ATVWMtnGSK6qIICXcWb0opeYpNcVx__naG1kyB8OiUqmSyFHq4ERXjUdDN4iEUOCeqed8UbWq0QPJbvXlqochmrqNBvTCD64Ye1f4_2TSgeEySSow4V0GqcDg8rlvIuvZcxhimq6uCHia3QYgLNT6DNDv2XJbLEAiNBiBosq1q9BWdcZH2gS2d4EfbXnIVKOC4A7aKOEgtGZENhg-c5U', type: 'user' }
].map((item, idx) => (
<div key={idx} className="flex items-center gap-4 bg-[#181112] px-4 min-h-[72px] py-2">
<div
className={`bg-center bg-no-repeat bg-cover shrink-0 ${item.type === 'book' ? 'rounded-lg size-14' : 'rounded-full size-14'}`}
style={{ backgroundImage: `url(${item.img})` }}
/>
<div className="flex flex-col justify-center">
<p className="text-white text-base font-medium">{item.title}</p>
<p className="text-[#b99da1] text-sm">{item.desc}</p>
</div>
</div>
))}

<h3 className="text-white text-lg font-bold px-4 pb-2 pt-4">Yesterday</h3>

{[
{ title: 'Coven Interaction', desc: 'New member joined your Coven', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC47zw5KjOHLvQKWOtWK-NHvuPGRM2nrGHulZssFNHqG7HY-5hCSdt6POMFKFE1qAfTElj7eCSQ3dd5hn0lgYYMF3Q9h3nixCvNp5AktC2yTE-qXYB8WGpqxTv-B9oBTl2VwogDkrICuP3g2Vuaq-Q-juB10fPWlWLZgI7-qbD9fxKG62305b6FaFUA8bGRm1K34UGkBI3BI3D1mw-9nJqXQZkIZ2vytVrL-ob40IfBZRLx9Dl6H4fk97VkeGjLwVCJcg5Hha3WpSM', type: 'user' },
{ title: 'Wallet Alert', desc: 'Transaction successful', img: '', type: 'icon' }
].map((item, idx) => (
<div key={idx} className="flex items-center gap-4 bg-[#181112] px-4 min-h-[72px] py-2">
{item.type === 'icon' ? (
<div className="text-white flex items-center justify-center rounded-lg bg-[#39282b] shrink-0 size-12">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M216,72H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,64V192a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V88A16,16,0,0,0,216,72Zm0,128H56a8,8,0,0,1-8-8V86.63A23.84,23.84,0,0,0,56,88H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,140Z" />
</svg>
</div>
) : (
<div
className="bg-center bg-no-repeat bg-cover rounded-full size-14 shrink-0"
style={{ backgroundImage: `url(${item.img})` }}
/>
)}
<div className="flex flex-col justify-center">
<p className="text-white text-base font-medium">{item.title}</p>
<p className="text-[#b99da1] text-sm">{item.desc}</p>
</div>
</div>
))}
</div>

<BottomNav active="notifications" />
</div>
);
}