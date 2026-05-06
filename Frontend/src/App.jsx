import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BucketProvider } from './context/BucketContext';
import { AllBuckets } from './pages/AllBuckets';
import { SingleBucket } from './pages/SingleBucket';
import { AuthProvider } from "./context/AuthContext";
import Login from "./pages/Login";
import Signup from "./pages/Signup";  
import { ProtectedDashboard } from './components/ProtectedDashboard';
import ResetPassword from "./components/ResetPassword"; 


export default function App() {
  return (
      <AuthProvider>
    <BucketProvider>
      <Router>
        <Routes>
          <Route path="/" element={<ProtectedDashboard  />} />
          <Route path="/buckets" element={<AllBuckets />} />
          <Route path="/bucket/:bucketId" element={<SingleBucket />} />

          <Route path="/reset-password/:token" element={<ResetPassword />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        </Routes>
      </Router>
    </BucketProvider>     
      </AuthProvider>
  );
}