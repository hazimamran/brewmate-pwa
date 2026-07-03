import { Routes, Route, Navigate } from 'react-router-dom';

import Splash from './screens/Splash';
import Onboarding1 from './screens/Onboarding1';
import Onboarding2 from './screens/Onboarding2';
import Onboarding3 from './screens/Onboarding3';
import Login from './screens/Login';
import Signup from './screens/Signup';
import Home from './screens/Home';
import MenuList from './screens/MenuList';
import MenuDetail from './screens/MenuDetail';
import SearchFilters from './screens/SearchFilters';
import Cart from './screens/Cart';
import Checkout from './screens/Checkout';
import Payment from './screens/Payment';
import OrderConfirmation from './screens/OrderConfirmation';
import OrderTracking from './screens/OrderTracking';
import OrderHistory from './screens/OrderHistory';
import RatingReview from './screens/RatingReview';
import Profile from './screens/Profile';
import Addresses from './screens/Addresses';
import Favorites from './screens/Favorites';
import FavoritesEmpty from './screens/FavoritesEmpty';
import Notifications from './screens/Notifications';
import Settings from './screens/Settings';

export default function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/onboarding/1" element={<Onboarding1 />} />
        <Route path="/onboarding/2" element={<Onboarding2 />} />
        <Route path="/onboarding/3" element={<Onboarding3 />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/menu" element={<MenuList />} />
        <Route path="/menu/detail" element={<MenuDetail />} />
        <Route path="/search" element={<SearchFilters />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/order-tracking" element={<OrderTracking />} />
        <Route path="/order-history" element={<OrderHistory />} />
        <Route path="/rating-review" element={<RatingReview />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/addresses" element={<Addresses />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/favorites/empty" element={<FavoritesEmpty />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
