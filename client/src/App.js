import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import Dashboard from "./Dashboard";
import Login from "./Login";
import ProtectedRoute from "./ProtectedRoute";
import Register from "./Register";
import Profile from "./Profile";
import Search from "./Search";
import UserProfile from "./UserProfile";
import ForgotPassword from "./ForgotPassword";
import ResetPassword from "./ResetPassword";
import Notifications from "./Notifications";
import Chat from "./Chat";
import ChatList from "./ChatList";
import AnonymousFeed from "./AnonymousFeed";
import LostAndFound from "./LostAndFound";


function App() {
  return (
    <Router>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Route */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/profile" element={<Profile />} />
        <Route path="/search" element={<Search />} />
        <Route path="/user/:id" element={<UserProfile />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
  <Route path="/reset-password" element={<ResetPassword />} />
  <Route path="/notifications" element={<Notifications />} />
  <Route path="/chat/:id" element={<Chat />} />
  <Route path="/chat-list" element={<ChatList />} />
  <Route path="/anonymous" element={<AnonymousFeed />} />
  <Route path="/lost-found" element={<LostAndFound />} />


      </Routes>

      
    </Router>
  );
}

export default App;