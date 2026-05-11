import { useNavigate } from 'react-router-dom';
import BottomNav from '../../components/BottomNav';

export default function WithdrawalScreen() {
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
<h2 className="text-white text-lg font-bold flex-1 text-center pr-12">Withdrawal</h2>
</div>

<h2 className="text-white text-[22px] font-bold px-4 pt-5 pb-3">Available Balance</h2>
<div className="flex items-center gap-4 bg-[#181112] px-4 py-2">
<p className="text-white">$1,250.00</p>
</div>

<h2 className="text-white text-[22px] font-bold px-4 pt-5 pb-3">Withdrawal Amount</h2>
<div className="px-4">
<input
placeholder="$0.00"
className="w-full h-14 rounded-lg bg-[#39282b] text-white placeholder-[#b99da1] p-4"
/>
</div>

<h2 className="text-white text-[22px] font-bold px-4 pt-5 pb-3">Select Payment Method</h2>

<div className="flex items-center gap-4 bg-[#181112] px-4 py-3">
<div className="bg-[#39282b] rounded-lg size-12 flex items-center justify-center text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" />
</svg>
</div>
<div>
<p className="text-white font-medium">Bank Account</p>
<p className="text-[#b99da1] text-sm">Bank of America</p>
</div>
</div>

<div className="flex items-center gap-4 bg-[#181112] px-4 py-3">
<div className="bg-[#39282b] rounded-lg size-12 flex items-center justify-center text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
<path d="M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z" />
</svg>
</div>
<div>
<p className="text-white font-medium">Mobile Money</p>
<p className="text-[#b99da1] text-sm">Mobile Money</p>
</div>
</div>
</div>

<div className="px-4 py-3">
<button className="w-full h-12 rounded-lg bg-[#d41131] text-white text-base font-bold">
Confirm Withdrawal
</button>
</div>

<BottomNav active="home" />
</div>
);
}