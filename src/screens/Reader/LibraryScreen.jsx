import { useNavigate } from 'react-router-dom';
import BottomNav from '../../components/BottomNav';

export default function LibraryScreen() {
const navigate = useNavigate();

const books = [
{ title: 'Midnight Whispers', author: 'Seraphina Blackwood', progress: 75, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuktfZzCgreyTquojCUwq9jIEc1ox2OeJ2ibrmdPbOHBLae9m2KAF5iHl9DiCt9hJLu0GReecPpzI75vebXH8sgSc8nKl8cIN7a4fpGf9VtHuPbcZaQ-lwuj-2NwtG0cAwlS1j9yytvkaBhKROJDJWip3boh5DYJbH5Qe3V7lJDuNINNEkaT3NA1vBXmlidk3hfMgrZvYEwm_fEo1-33jmyDQ0tcl8Shhy2t5dlfHXBpIuOO-LB5HCB5EXPhGepuSYbTGJin6_7fE' },
{ title: 'Crimson Embrace', author: 'Damien Thorne', progress: 20, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2HWgwnftGGd2J-K12xRSm-1VY6JslWbvg8a7qV0tEjn5DRx11rG2S3R5NQ6QKt8z-bCU9v380BmJ5SOKhVwL9-c_LBf9A108fz-OJx2tnhqwK7WarjrMSP9ZN7Mw3d_nX313jg4g57i35qPNKdBUgzJAN20zScTwNnBPYBkjQWIrgrcSmKhLo2UZ55PQIdM_As0cINi1Efbh6yUPZCtQ5ZL_5E9AlzcMBqpq6i-w1gcGv33qQ0DD3UmubjtKYuEA1xcbbQVDM2yg' },
{ title: 'Shadows of Desire', author: 'Isabella Nightshade', progress: 5, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzG1AaXEUGl6ZdKL0ThSaulHGpPeS-E0yAmwnUAruwXhEBh7mKIVxyAi7v3ViW8O2SBpR2PRFkX07r6-xSthQRJIdPXqJnNotmR9mPk7YhRsHmdmUeRBmRDWvLKVsc1rAmlTcgVps8F8xAhC9uCHKBPJQleF_EofFpHn7__A9_fFqBgnt3UghAMKm_XnMCDM-xJILe3N9Wxs582_SMUYwYOpVQo-h4KXB7USduYvUIF15Dw-nf6Snh3crJ--_tMoJIGvRs_UUfng0' }
];

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between pb-20">
<div>
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<div className="text-white flex size-12 shrink-0 items-center">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z" />
</svg>
</div>
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">My Library</h2>
</div>

<div className="flex border-b border-[#543b3f] px-4 gap-8">
{['Currently Reading', 'Saved', 'Completed', 'Abandoned'].map((tab, idx) => (
<button
key={idx}
className={`flex flex-col items-center justify-center pb-[13px] pt-4 ${
idx === 0 ? 'border-b-[3px] border-b-white text-white' : 'border-b-[3px] border-b-transparent text-[#b99da1]'
}`}
>
<p className="text-sm font-bold whitespace-nowrap">{tab}</p>
</button>
))}
</div>

{books.map((book, idx) => (
<div key={idx} className="flex gap-4 bg-[#181112] px-4 py-3" onClick={() => navigate('/story/1')}>
<div
className="w-[70px] aspect-[3/4] bg-cover rounded-lg shrink-0"
style={{ backgroundImage: `url(${book.img})` }}
/>
<div className="flex flex-1 flex-col justify-center">
<p className="text-white text-base font-medium">{book.title}</p>
<p className="text-[#b99da1] text-sm">Progress: {book.progress}%</p>
<p className="text-[#b99da1] text-sm">Author: {book.author}</p>
</div>
<div className="flex flex-col items-end justify-center">
<div className="w-[88px] h-1 rounded-sm bg-[#543b3f]">
<div className="h-full rounded-full bg-white" style={{ width: `${(book.progress / 100) * 88}px` }} />
</div>
<p className="text-white text-sm mt-1">{book.progress}</p>
</div>
</div>
))}
</div>

<BottomNav active="library" />
</div>
);
}