import { useNavigate, useParams } from 'react-router-dom';
import AuthorBottomNav from '../../components/AuthorBottomNav';

export default function AuthorChapterList() {
const navigate = useNavigate();
const { bookId } = useParams();

const chapters = [
{ id: 1, title: 'The First Encounter', status: 'Published' },
{ id: 2, title: 'Whispers in the Dark', status: 'Published' },
{ id: 3, title: 'The Forbidden Kiss', status: 'Published' },
{ id: 4, title: 'Secrets Unveiled', status: 'Published' },
{ id: 5, title: 'The Price of Desire', status: 'Published' },
{ id: 6, title: 'Shadows of the Past', status: 'Published' },
{ id: 7, title: 'The Turning Point', status: 'Published' },
{ id: 8, title: 'The Final Confrontation', status: 'Published' },
];

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between pb-20">
<div>
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<button onClick={() => navigate(-1)} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
</svg>
</button>
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">The Crimson Veil</h2>
</div>

<h3 className="text-lg font-bold px-4 pt-4 pb-2">Chapters</h3>
{chapters.map((ch) => (
<div key={ch.id} className="flex items-center justify-between bg-[#181112] px-4 py-3">
<div>
<p className="text-white font-medium">{`Chapter ${ch.id}: ${ch.title}`}</p>
<p className="text-[#b99da1] text-sm">{ch.status}</p>
</div>
<button className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" />
</svg>
</button>
</div>
))}
</div>

<div className="flex justify-end px-5 pb-5">
<button
onClick={() => navigate(`/author-books/${bookId}/chapters/new`)}
className="flex items-center gap-2 h-14 px-6 rounded-lg bg-[#d41131] text-white font-bold"
>
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" />
</svg>
Add Chapter
</button>
</div>

<AuthorBottomNav active="books" />
</div>
);
}