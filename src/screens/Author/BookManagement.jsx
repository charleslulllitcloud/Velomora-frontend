import { useNavigate } from 'react-router-dom';
import AuthorBottomNav from '../../components/AuthorBottomNav';

export default function BookManagement() {
const navigate = useNavigate();

const books = [
{ id: 1, title: 'Midnight Whispers', genre: 'Romance', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5T7bMR7yfH87whEzp4d3kkIUpVOZambVCzDLtHsBk6RqEPvcrrfhDwSF2Pl05LyzOyaPwom13bM98EGF4H4e_WCLdqU2twKhjnPA41u02W11U8ZRaNT_OkVwGSzWKeloY0D63zOG4lK2xWcXMgzAG7KrBz6wnAhdeTI02aTtdh03_ENG3JZxRWwCyZiAoDcjLOJ1la9uAKn_XYPqEH24WnjYFj2gpm_tg3S6rv4VNkLKaiIq6aUngaWcIK8OsTrLzN47tleKDl8o' },
{ id: 2, title: 'Shadows of Deceit', genre: 'Thriller', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQzrcScQPraVVqO8DhYOWZCI2J7IKyq9XiIk6xexc8y5FgSL9ydXsJwZZ31dteYlLqxxrf2xoNnSi77S0cwDfRsWm4wRQCd70GN6V3DW0XBDZMOhUgMJychQ0e4hRxuMYcblhyGRV2ktUMSBNkCd7ytzxkQZyRSE0PwDSlsZltoncIf-qx5erRHd9Rs7zdlQ1mNjInpK6LlVnWyUrVP7ME0rjWRk7JYqSLBW1FDAGtgKdYg3Vy1Bdt2kuPbd24PAN9w19L9z19uxc' },
{ id: 3, title: 'Enchanted Realms', genre: 'Fantasy', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-qNZ5ktAt8SvoGD6GDw-BKU_SqGix9L2tQcuA3X4CF3WcVNQwPjJ5fIoKJS0MvQLi2G6x2eBjVMv9ENeYXmNPfa2fjuEkzJuZVECIk44UKKGvz-E4iO_9Vp--fDUYievbKW6JYePouGKIBvuHfBZrm3BWc0f3XQGaWyB_09gUj2QnaKXupOsDt9oTs-MIFv6FCz9A2AImf1vf_FxNh_66-vJhZNzZRFvj_UnlSFEKHJ-9g7iWpTZVZePflZ1F5g3jS_-WDc7vj1s' },
];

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
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">My Books</h2>
</div>

{/* Tabs */}
<div className="flex border-b border-[#543b3f] px-4 gap-8">
{['Drafts', 'Published', 'Under Review'].map((tab, idx) => (
<button key={idx} className={`pb-[13px] pt-4 ${idx === 1 ? 'border-b-[3px] border-b-white text-white' : 'border-b-[3px] border-b-transparent text-[#b99da1]'}`}>
<p className="text-sm font-bold">{tab}</p>
</button>
))}
</div>

{/* Book list */}
{books.map((book) => (
<div
key={book.id}
className="flex items-center justify-between bg-[#181112] px-4 py-3 cursor-pointer"
onClick={() => navigate(`/author-books/${book.id}/chapters`)}
>
<div className="flex items-center gap-4">
<div className="bg-cover aspect-[3/4] rounded-lg w-14" style={{ backgroundImage: `url(${book.img})` }} />
<div>
<p className="text-white font-medium">{book.title}</p>
<p className="text-[#b99da1] text-sm">{book.genre}</p>
</div>
</div>
<button className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" />
</svg>
</button>
</div>
))}
</div>

<AuthorBottomNav active="books" />
</div>
);
}
