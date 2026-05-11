import { useNavigate } from 'react-router-dom';
import BottomNav from '../../components/BottomNav';

export default function NoInternetScreen() {
const navigate = useNavigate();

const handleRetry = () => {
// Try to go back, or reload if no history
if (window.history.length > 1) {
navigate(-1);
} else {
navigate('/home');
}
};

return (
<div className="min-h-screen bg-[#181112] text-white flex flex-col justify-between pb-20">
<div>
<div className="flex items-center bg-[#181112] p-4 pb-2 justify-between">
<h2 className="text-white text-lg font-bold flex-1 text-center pl-12 pr-12">Dark Romance</h2>
</div>

<div className="flex flex-col items-center gap-6 px-4 py-6">
<div
className="bg-center bg-no-repeat aspect-video bg-cover rounded-lg w-full max-w-[360px]"
style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDkGBO6qRssrEBxNJ3CZMYltVymgjg1JfKK3vLsqylnNklrS9Znj2g1yt1YNjtu1difMnjqAcpJ7YozGfyX1Y8RtcAJ3EDomb01oIPxMzL1MA5DTCEUreT4rq0O68Ryp_mzNBe7V_x-TH13iqVhlTkwqkHy_Wr-N13mISGJ5J4aHjZIQJiotjOkVuxyIASsEiD1bjUXQKMp3reu1kXS9IULcn0eI4pMWYkgsOGtK_7HS8Stm8onar7WponnwdioHq9d89e5uh5LEyQ")' }}
/>

<div className="flex max-w-[480px] flex-col items-center gap-2 text-center">
<p className="text-white text-lg font-bold">No Internet Connection</p>
<p className="text-white text-sm">Please check your internet connection and try again.</p>
</div>

<button
onClick={handleRetry}
className="h-10 px-4 rounded-lg bg-[#39282b] text-white text-sm font-bold"
>
Retry
</button>
</div>
</div>

<BottomNav active="home" />
</div>
);
}
