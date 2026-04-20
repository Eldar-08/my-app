import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import List from './pages/List';
import Details from './pages/Details';
import Create from './pages/Create';
import Edit from './pages/Edit';
import Profile from './pages/Profile';
import Dashboard from './pages/Dashboard';
import Favourites from './pages/Favourites';
import MyItems from './pages/MyItems';
import Login from './pages/Login';
import Register from './pages/Register';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<List />} />
          <Route path="/course/:id" element={<Details />} />
          <Route path="/edit/:id" element={
            <ProtectedRoute requireAuth={true} requireInstructor={true}>
              <Edit />
            </ProtectedRoute>
          } />
          <Route path="/create" element={
            <ProtectedRoute requireAuth={true} requireInstructor={true}>
              <Create />
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute requireAuth={true}>
              <Profile />
            </ProtectedRoute>
          } />
          <Route path="/dashboard" element={
            <ProtectedRoute requireAuth={true}>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/favourites" element={
            <ProtectedRoute requireAuth={true}>
              <Favourites />
            </ProtectedRoute>
          } />
          <Route path="/my-items" element={
            <ProtectedRoute requireAuth={true} requireInstructor={true}>
              <MyItems />
            </ProtectedRoute>
          } />
          <Route path="/login" element={
            <ProtectedRoute requireAuth={false}>
              <Login />
            </ProtectedRoute>
          } />
          <Route path="/register" element={
            <ProtectedRoute requireAuth={false}>
              <Register />
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
