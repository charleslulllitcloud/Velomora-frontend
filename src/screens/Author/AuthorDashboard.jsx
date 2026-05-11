import { useNavigate } from 'react-router-dom';
import AuthorBottomNav from '../../components/AuthorBottomNav';

export default function AuthorDashboard() {
const navigate = useNavigate();

const stats = [
{ label: 'Reads', value: '12,345' },
{ label: 'Earnings', value: '$5,678' },
{ label: 'Active Books', value: '3' },
{ label: 'Comments', value: '234' },
];

const recentBooks = [
{ title: 'Book Title 1', reads: '123 reads', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMLKba8PvS1KqVC7PaAqtn9C2qSUoYbEjxmGAZMa3IhgcJC3dMyGozar2vUa5kKrL_DaFyiYxZF_HszjJikr3V1-zjEnw7UsSnb0ohZ1w3OLWA9xQiNBUkyN5UpgGtcHCunTqvSPcQZornFgiOjN_SfOkU-jt0JY1MQ6HkOHRuPVM85MJLsBvNZq49E4ctTiNHFDUkt0pW23UeMPIr9WCirvjNh0C6o_gExYo4nQeV5AD_R7JZjLWKPnoDfB_zJTWuNvs74KpW6u8' },
{ title: 'Book Title 2', reads: '456 reads', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7VV3zg7O9CTsRadL3So3Ms3OjpMEPUbZre5aWvWz0hUhaO-AaxApNbTdRXOL9GdSNQOx9KqegtcuH_acrodh3qaAz5LBSeVT-fEeNCtTU1LuRJdzJCPCSQmJ2HcH6XMnOndY7B4TeoQP3DfGhkHTlqAD6r_VC5pnygcO7QTyUfTrxtwbyL7tQk8hC9SmwD7GPWtJ9HAanGh4JbdsdzjI0a75fsiNmuRawwgqG8SGmYLVQx7LaHbacC26gz_SfFXCl5XaO9x7tC3Q' },
{ title: 'Book Title 3', reads: '789 reads', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZIDeKHe9RxaiYKfFxzoPut8bX8fC45y42FAqpVoY_lCUghxq6oS4yDuKlHFDKw_17DeZYsyCJdNEoGM6TuYm40jiYKFoyQT04E5aeDB_rkwMevUR1LiZy8Kv89q2O8A1OJwhnfrURpqyB6L46JKCbymy7s4dg2X975m4rkDp53YmdOVi6cmWrSdf4peEKOItbnh8YkSxRX64-cRSExX0SQiFKSKbmk3KvuAf4oapHNfFqI1bnrQGyNUPEmvLP8OzqNAt7IKbu4_4' },
];

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between pb-20">
<div>
{/* Header */}
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<h2 className="text-white text-lg font-bold flex-1 text-center pl-12">Dashboard</h2>
<div className="flex w-12 items-center justify-end">
<button onClick={() => navigate('/settings')} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z" />
</svg>
</button>
</div>
</div>

{/* Stats */}
<div className="flex flex-wrap gap-4 p-4">
{stats.map((stat, idx) => (
<div key={idx} className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 bg-[#39282b]">
<p className="text-white text-base font-medium">{stat.label}</p>
<p className="text-white text-2xl font-bold">{stat.value}</p>
</div>
))}
</div>

{/* Quick Actions */}
<h2 className="text-white text-[22px] font-bold px-4 pt-5 pb-3">Quick Actions</h2>
<div className="flex gap-3 px-4 pb-4">
<button
onClick={() => navigate('/author-books/new')}
className="flex-1 h-10 rounded-lg bg-[#d41131] text-white text-sm font-bold"
>
Create New Book
</button>
<button
onClick={() => navigate('/author-books')}
className="flex-1 h-10 rounded-lg bg-[#39282b] text-white text-sm font-bold"
>
View All Books
</button>
</div>

{/* Recent Activity */}
<h2 className="text-white text-[22px] font-bold px-4 pt-5 pb-3">Recent Activity</h2>
{recentBooks.map((book, idx) => (
<div
key={idx}
className="flex items-center gap-4 bg-[#181112] px-4 py-3 cursor-pointer"
onClick={() => navigate(`/author-book-insights/${idx + 1}`)}
>
<div
className="bg-cover aspect-[3/4] rounded-lg w-14"
style={{ backgroundImage: `url(${book.img})` }}
/>
<div>
<p className="text-white font-medium">{book.title}</p>
<p className="text-[#b99da1] text-sm">{book.reads}</p>
</div>
</div>
))}
</div>

<AuthorBottomNav active="dashboard" />
</div>
);
}