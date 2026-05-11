import { useNavigate } from 'react-router-dom';
import BottomNav from '../../components/BottomNav';

export default function CovenScreen() {
const navigate = useNavigate();

const posts = [
{
id: 1,
type: 'Author Teaser',
spoiler: true,
time: '1d',
content: 'Just finished writing a scene where Elara confronts the Shadow Lord. It\'s intense, emotional, and might just change everything. What do you think will happen next?',
likes: 234,
comments: 56,
saves: 12,
avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFCe3kJ0TsUadUDzQXHhavI3jMOULIGaa0kxOaDChXV-mHkpyMLW4WHAlSPUf66ob--JtiZpBCsP61iUjoV5RZfPFqhThokx5huT4I8zApM9puYTSoNvtdsxCk-D4_F5OOfdUnEHRX4pLe2PxtQcFPYdDIiXzYOP4aOKnV1die-6NPyqGH8AEo6thxtFf1EcqeLiZRCVQv2Dj4mMkKWPsH3qugvmEJBGfMERR31UiyBHgt-yqypimJ-2KBTZ1jgK5AjetjvoPF3qE'
},
{
id: 2,
type: 'Reader Reaction',
spoiler: true,
time: '2d',
content: 'OMG! The twist at the end of Chapter 12 left me speechless. I never saw that coming! I\'m so invested in this story and can\'t wait to see where it goes.',
likes: 189,
comments: 32,
saves: 8,
avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBD2-GUIZEHr1_dhcDgLxN_6LrBwNGaC6IqdpLLxhtipbax28TE5Zfljg6ZCcBv-V5yngkQGTFqHormhyMqpWNXNhEMnkGWX1ebcYHBz8Gpd3QNgK4zJ6jGSJkKWRY1MARlNW6r99R8v013Fdc7g8pnu1wea4HebccThcD-Al6Um6emdbPjV1enU2WdglFlS_MWie-H3XKB6Yne8zuvcGOXBH2R2tJ1thlnjUtPTZ9SuwUZtFgK_HNFdrQsNBXPgrqeFTHzvJ0SNNk'
},
{
id: 3,
type: 'Fan Art',
spoiler: true,
time: '3d',
content: 'Drew this piece inspired by the latest chapter. Elara\'s strength and resilience really resonated with me. Hope you all like it!',
likes: 312,
comments: 78,
saves: 25,
avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCd_c_t6LDDEEOI0CMbU7J8hQiCDZPeVXXJ_6BX1_O10TOTLhFDqnOiTojCTX2tEgOKAWV5bFKTX42RhvoPN7lLJYJPN9WmVQmWkNxLtAztkPc1dYudHSKeUee1s6J1aH_cPV-M6WxYBxOwcYcaKItAZF8CCkC7BMmFc5G35MJTzGX7PGqAG57cYpjxjd4DEOu4Z64mrTHt_lm09Nd1eNa7o7ztg7CEZvnzu8cHoXrr9JJlhZGfXHERqYoaEjj7xGzCVtJ0hJ83Lpw',
image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMDv5PS0g8m6dl1h_LzRIXt3VM6nk_ipR6ARKO4xWFcMc7eIzDjqtMudMTN4suKMrEyKuzyZITRCkik7gNO8ZQSt7V277ZeBFwD_YD-PzU0Z5fBxCbgemvekHy_jjGD4S8sWzKj43KVZyVv-eikPJB7nC8z9a_3rOAPb0jGAgrOfxnsS8w5NqY4tM9OlJJgEEwIfMFyL9rWfVpQsg8J7AhJT9GJp_e2FoWZrHHGu5yqishOaD4VUWdnw78XDPhA3Y3xzsE6Am8l1w'
},
{
id: 4,
type: 'Quote',
spoiler: true,
time: '4d',
content: '"The darkness within her was a reflection of the world she inhabited, but it was also the source of her power." - A quote that perfectly captures the essence of Elara\'s journey.',
likes: 256,
comments: 45,
saves: 15,
avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvxwQQelHqeyo4b4G83wq4DfOa-L31VR29NAdJ77v-NfM4ERq1gwSHA5yGilbNwX4SW-oyUaCGIEPI34swp-NomSPVQKqTf9Xf8AQojJ4eDaOXe9_LgBFqmOWtuNvIr0xPM5sn4zSjrpwpBO3HOMHfDggL3ld3jtQhKu8wQ-1d0SrvsjSKFBWpnkERfNQEeS-FFxESX5A26hv0nEsHoJliZKsafKKdTtweaksEt0n8ZXDu9Xccwi7HaV-5d_1u65sSC-OG6T7ak1U'
}
];

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between pb-20">
<div>
{/* Header */}
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<h2 className="text-white text-lg font-bold flex-1 text-center pl-12">Coven</h2>
<button onClick={() => navigate('/coven/new-post')} className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" />
</svg>
</button>
</div>

{/* Filter tabs */}
<div className="flex gap-3 px-4 pb-4 overflow-x-auto">
{['All', 'Reactions', 'Teasers', 'Fan Art'].map(f => (
<div key={f} className="flex h-8 shrink-0 items-center rounded-lg bg-[#39282b] px-4">
<p className="text-white text-sm font-medium">{f}</p>
</div>
))}
</div>

{/* Posts */}
{posts.map(post => (
<div key={post.id} onClick={() => navigate(`/coven/post/${post.id}`)} className="cursor-pointer">
<div className="flex gap-4 bg-[#181112] px-4 py-3 justify-between">
<div className="flex items-start gap-4">
<div className="bg-center bg-no-repeat bg-cover rounded-full size-[70px]" style={{ backgroundImage: `url(${post.avatar})` }} />
<div className="flex flex-col">
<p className="text-white text-base font-medium">{post.type}</p>
<p className="text-[#b99da1] text-sm">{post.spoiler ? 'Spoiler' : ''}</p>
<p className="text-[#b99da1] text-sm">{post.time}</p>
</div>
</div>
<button className="text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" />
</svg>
</button>
</div>
{post.image && (
<div className="px-4 py-2">
<div className="w-full aspect-[3/2] bg-cover bg-no-repeat rounded-lg" style={{ backgroundImage: `url(${post.image})` }} />
</div>
)}
<p className="text-white text-base px-4 pb-3 pt-1">{post.content}</p>
<div className="flex flex-wrap gap-4 px-4 pb-4 justify-between">
<div className="flex items-center gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="#b99da1" viewBox="0 0 256 256">
<path d="M178,32c-20.65,0-38.73,8.88-50,23.89C116.73,40.88,98.65,32,78,32A62.07,62.07,0,0,0,16,94c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,220.66,240,164,240,94A62.07,62.07,0,0,0,178,32ZM128,206.8C109.74,196.16,32,147.69,32,94A46.06,46.06,0,0,1,78,48c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,147.61,146.24,196.15,128,206.8Z" />
</svg>
<p className="text-[#b99da1] text-sm font-bold">{post.likes}</p>
</div>
<div className="flex items-center gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="#b99da1" viewBox="0 0 256 256">
<path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128ZM84,116a12,12,0,1,0,12,12A12,12,0,0,0,84,116Zm88,0a12,12,0,1,0,12,12A12,12,0,0,0,172,116Zm60,12A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Zm-16,0A88,88,0,1,0,51.81,172.06a8,8,0,0,1,.66,6.54L40,216,77.4,203.53a7.85,7.85,0,0,1,2.53-.42,8,8,0,0,1,4,1.08A88,88,0,0,0,216,128Z" />
</svg>
<p className="text-[#b99da1] text-sm font-bold">{post.comments}</p>
</div>
<div className="flex items-center gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="#b99da1" viewBox="0 0 256 256">
<path d="M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,16V161.57l-51.77-32.35a8,8,0,0,0-8.48,0L72,161.56V48ZM132.23,177.22a8,8,0,0,0-8.48,0L72,209.57V180.43l56-35,56,35v29.14Z" />
</svg>
<p className="text-[#b99da1] text-sm font-bold">{post.saves}</p>
</div>
</div>
</div>
))}
</div>

<BottomNav active="coven" />
</div>
);
}