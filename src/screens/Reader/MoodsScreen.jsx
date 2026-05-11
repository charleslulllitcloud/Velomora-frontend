import { useNavigate } from 'react-router-dom';
import BottomNav from '../../components/BottomNav';

export default function MoodsScreen() {
const navigate = useNavigate();

const moods = [
{ name: 'Angsty', active: true },
{ name: 'Possessive', active: false },
{ name: 'Forbidden', active: false },
{ name: 'Slow Burn', active: false }
];

const books = [
{ title: 'The Enigma of Shadows', desc: 'A tale of forbidden love and hidden identities.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABNDIf72juTJBuVBcH1bkdYD2yEvINBlcDcY7IaY7bcbGPrVrOq-zjNb-BEqIG4TYJTVgTTJpQiruitoXHX8xOp-GMACCnXqwG5NH0gfi9CkFRfDOBMnUD59oWs7dHDRNkMGB2xNUMxMUQPZ0vsPShr0pvNni4MpfWvWFZ7HbB3sSYa76V9BdokDoGNsBBerz2DqgxwUKq3AMhFs0fcgjJ2L8x6RDD9S1ZLfCeANdHFjp_LQQJ6S8fLKpGltfKF_Pj0eHHkFpJoDs' },
{ title: 'Whispers of the Abyss', desc: 'A journey into the depths of desire and obsession.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD49H7yR8CMN-Jm5V1whbyg7833XRCWxRU-vx31W6C7qWpSMb86uyjDE6Q7O62Oan_iMQ9rNWcQYXQaORy1zyvpwICQDbgxqUgz3002gFZWkrwiqzlUyvg2mW-4q1F6qXywnFE5Lwxkf5aqS2Ha1ghn6vLEZLMObS-G1zHtann8Uu4IWZWdH1-5YjoerQ33MtyKLU5k9bpBVIiiyLJ1DKA0LlYJdpkr4cFQ3_a0yGR0EYNjM6fR4E5EEooQk5mk0iZLBtsr36wV55M' },
{ title: 'Crimson Embrace', desc: 'A passionate story of love and danger.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB23dswdfY-Fq3wfTEEE9PDXknsiFt9ZLWpqkIQIQuEZnKgQzYngta40h74tiiZS7a98q9JczcgasI3WFWQJBO0rv0cLiWHW0SPXRlJVWDk5HgHxUTx0k_vFEu9r5ztPTOrRby9zzZXT3fk_fnZy4qys0f5Y3hXq9VbdAj35RDgxQZCOOQZwYsevEfGTIa1ZMZj8L6ZRWnRtPOygwkTbc-wLS7lC9H2jFoghUjTPWjmyMUhNdcQBDdwLZk1zEB1evZ9E-8WhrkuViI' }
];

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between pb-20">
<div>
{/* Header */}
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<button onClick={() => navigate('/home')} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
</svg>
</button>
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">Moods</h2>
</div>

{/* Mood tabs */}
<div className="flex border-b border-[#543b3f] px-4 gap-8">
{moods.map((mood, idx) => (
<button
key={idx}
className={`flex flex-col items-center justify-center pb-[13px] pt-4 ${
mood.active ? 'border-b-[3px] border-b-white text-white' : 'border-b-[3px] border-b-transparent text-[#b99da1]'
}`}
>
<p className="text-sm font-bold">{mood.name}</p>
</button>
))}
</div>

{/* Book list */}
<div className="flex overflow-x-auto gap-3 p-4">
{books.map((book, idx) => (
<div key={idx} className="flex-shrink-0 w-60 cursor-pointer" onClick={() => navigate('/story/1')}>
<div
className="w-full aspect-[3/4] bg-cover rounded-lg"
style={{ backgroundImage: `url(${book.img})` }}
/>
<p className="text-white text-base font-medium mt-2">{book.title}</p>
<p className="text-[#b99da1] text-sm">{book.desc}</p>
</div>
))}
</div>
</div>

<BottomNav active="explore" />
</div>
);
}