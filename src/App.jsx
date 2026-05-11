import { Routes, Route } from 'react-router-dom';

// Auth (Batch 1)
import SplashScreen1 from './screens/Auth/SplashScreen1';
import SplashScreen2 from './screens/Auth/SplashScreen2';
import WelcomeScreen from './screens/Auth/WelcomeScreen';
import SignUpScreen from './screens/Auth/SignUpScreen';
import LoginScreen from './screens/Auth/LoginScreen';
import ForgotPasswordScreen from './screens/Auth/ForgotPasswordScreen';

// Reader Discovery (Batch 2)
import HomeScreen from './screens/Reader/HomeScreen';
import NotificationsScreen from './screens/Reader/NotificationsScreen';
import MoodsScreen from './screens/Reader/MoodsScreen';
import ExploreScreen from './screens/Reader/ExploreScreen';
import LibraryScreen from './screens/Reader/LibraryScreen';
import QuoteDetailScreen from './screens/Reader/QuoteDetailScreen';
import SettingsScreen from './screens/Reader/SettingsScreen';

// Reading Flow (Batch 3)
import StoryDetailsScreen from './screens/Reading/StoryDetailsScreen';
import ChaptersScreen from './screens/Reading/ChaptersScreen';
import ReaderScreen from './screens/Reading/ReaderScreen';
import ReaderSettingsScreen from './screens/Reading/ReaderSettingsScreen';

// Coven (Batch 4)
import CovenScreen from './screens/Coven/CovenScreen';
import NewCovenPostScreen from './screens/Coven/NewCovenPostScreen';
import CovenPostDetailScreen from './screens/Coven/CovenPostDetailScreen';

// Wallet & Transactions (Batch 5)
import WalletScreen from './screens/Wallet/WalletScreen';
import TransactionHistoryScreen from './screens/Wallet/TransactionHistoryScreen';
import WithdrawalScreen from './screens/Wallet/WithdrawalScreen';

// Profile & Author Onboarding (Batch 6)
import ProfileScreen from './screens/Profile/ProfileScreen';
import BecomeAuthorScreen from './screens/Profile/BecomeAuthorScreen';
import AuthorRegisterScreen from './screens/Profile/AuthorRegisterScreen';

// Author Tools Part 1 (Batch 7A)
import AuthorDashboard from './screens/Author/AuthorDashboard';
import AuthorEarnings from './screens/Author/AuthorEarnings';
import PerformanceAnalytics from './screens/Author/PerformanceAnalytics';
import BookInsights from './screens/Author/BookInsights';

// Author Tools Part 2 (Batch 7B)
import BookManagement from './screens/Author/BookManagement';
import BookSetup from './screens/Author/BookSetup';
import AuthorChapterList from './screens/Author/AuthorChapterList';
import ChapterEditor from './screens/Author/ChapterEditor';
import ChapterPublishConfirmation from './screens/Author/ChapterPublishConfirmation';
import AuthorComments from './screens/Author/AuthorComments';

// Utility (Batch 8)
import NoInternetScreen from './screens/Utility/NoInternetScreen';
import ServerDowntimeScreen from './screens/Utility/ServerDowntimeScreen';
import RetryErrorScreen from './screens/Utility/RetryErrorScreen';

export default function App() {
return (
<Routes>
{/* Auth */}
<Route path="/" element={<SplashScreen1 />} />
<Route path="/splash2" element={<SplashScreen2 />} />
<Route path="/welcome" element={<WelcomeScreen />} />
<Route path="/signup" element={<SignUpScreen />} />
<Route path="/login" element={<LoginScreen />} />
<Route path="/forgot-password" element={<ForgotPasswordScreen />} />

{/* Reader Discovery */}
<Route path="/home" element={<HomeScreen />} />
<Route path="/notifications" element={<NotificationsScreen />} />
<Route path="/moods" element={<MoodsScreen />} />
<Route path="/explore" element={<ExploreScreen />} />
<Route path="/library" element={<LibraryScreen />} />
<Route path="/quote-of-the-night" element={<QuoteDetailScreen />} />
<Route path="/settings" element={<SettingsScreen />} />

{/* Reading Flow */}
<Route path="/story/:storyId" element={<StoryDetailsScreen />} />
<Route path="/story/:storyId/chapters" element={<ChaptersScreen />} />
<Route path="/story/:storyId/reader/:chapterId" element={<ReaderScreen />} />
<Route path="/reader/settings" element={<ReaderSettingsScreen />} />

{/* Coven */}
<Route path="/coven" element={<CovenScreen />} />
<Route path="/coven/new-post" element={<NewCovenPostScreen />} />
<Route path="/coven/post/:postId" element={<CovenPostDetailScreen />} />

{/* Wallet & Transactions */}
<Route path="/wallet" element={<WalletScreen />} />
<Route path="/transaction-history" element={<TransactionHistoryScreen />} />
<Route path="/withdrawal" element={<WithdrawalScreen />} />

{/* Profile & Author Onboarding */}
<Route path="/profile" element={<ProfileScreen />} />
<Route path="/become-author" element={<BecomeAuthorScreen />} />
<Route path="/author-register" element={<AuthorRegisterScreen />} />

{/* Author Tools Part 1 */}
<Route path="/author-dashboard" element={<AuthorDashboard />} />
<Route path="/author-earnings" element={<AuthorEarnings />} />
<Route path="/author-analytics" element={<PerformanceAnalytics />} />
<Route path="/author-book-insights/:bookId" element={<BookInsights />} />

{/* Author Tools Part 2 */}
<Route path="/author-books" element={<BookManagement />} />
<Route path="/author-books/new" element={<BookSetup />} />
<Route path="/author-books/:bookId/chapters" element={<AuthorChapterList />} />
<Route path="/author-books/:bookId/chapters/new" element={<ChapterEditor />} />
<Route path="/chapter-published" element={<ChapterPublishConfirmation />} />
<Route path="/author-comments" element={<AuthorComments />} />

{/* Utility */}
<Route path="/offline" element={<NoInternetScreen />} />
<Route path="/server-maintenance" element={<ServerDowntimeScreen />} />
<Route path="/error" element={<RetryErrorScreen />} />
</Routes>
);
}
