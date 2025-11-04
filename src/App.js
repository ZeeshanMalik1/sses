import * as Router from 'react-router-dom';
import Home from './pages/Home.jsx';
import Events from './pages/Events.jsx';
import Gallery from './pages/Gallery.jsx';
import Team from './pages/Team.jsx';
import Contact from './pages/Contact.jsx';
import Login from './pages/Login';
import Register from './pages/Register';
import Nav from './components/Nav';
import './styles/App.css';
import './styles/pages.css';
import Footer from './components/Footer.jsx';
import { AuthProvider as AdminAuthProvider } from './contexts/AuthContext';
import { AuthProvider as UserAuthProvider } from './contexts/UserAuthContext';
import ProtectedRoute from './components/admin/ProtectedRoute';
import AdminLayout from './components/admin/AdminLayout';
import AdminLogin from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import ManageEvents from './pages/admin/ManageEvents';
import ManageTeam from './pages/admin/ManageTeam';
import ManageGallery from './pages/admin/ManageGallery';
import AdminDashboard from './components/AdminDashboard';

function App() {
  return (
    <UserAuthProvider>
      <AdminAuthProvider>
        <Router.BrowserRouter>
          <Router.Routes>
            {/* Admin Routes */}
            <Router.Route path="/admin/login" element={<AdminLogin />} />
            <Router.Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Router.Route path="dashboard" element={<Dashboard />} />
              <Router.Route path="events" element={<ManageEvents />} />
              <Router.Route path="team" element={<ManageTeam />} />
              <Router.Route path="gallery" element={<ManageGallery />} />
              <Router.Route path="content" element={<AdminDashboard />} />
            </Router.Route>

            {/* Public Routes */}
            <Router.Route
              path="/"
              element={
                <>
                  <Nav />
                  <Router.Outlet />
                  <Footer />
                </>
              }
            >
              <Router.Route index element={<Home/>} />
              <Router.Route path="login" element={<Login />} />
              <Router.Route path="register" element={<Register />} />
              <Router.Route path="events" element={<Events/>} />
              <Router.Route path="gallery" element={<Gallery/>} />
              <Router.Route path="team" element={<Team/>} />
              <Router.Route path="contact" element={<Contact/>} />
            </Router.Route>
          </Router.Routes>
        </Router.BrowserRouter>
      </AdminAuthProvider>
    </UserAuthProvider>
  );
}
//           </Router.Route>
//         </Router.Routes>
//       </Router.BrowserRouter>
//     </AuthProvider>
//   );
// }

export default App;
