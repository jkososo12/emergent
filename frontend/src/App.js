import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import { 
  Home, Users, Calendar, Trophy, Image, Server, 
  MessageCircle, Settings, Menu, X, User, LogIn, 
  UserPlus, Shield, Star, Gamepad2, Crown, Zap,
  Target, Award, Camera, Globe
} from 'lucide-react';

// Import all components
import RecruitmentPage from './components/RecruitmentPage';
import MembersPage from './components/MembersPage';
import EventsPage from './components/EventsPage';
import LeaderboardsPage from './components/LeaderboardsPage';
import GalleryPage from './components/GalleryPage';
import ServersPage from './components/ServersPage';
import ContactPage from './components/ContactPage';
import LoginPage from './components/LoginPage';

// API Configuration
const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Navbar Component with extensive navigation
const Navbar = ({ isAuthenticated, user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'About', path: '/about', icon: Shield },
    { name: 'Recruitment', path: '/recruitment', icon: UserPlus },
    { name: 'Members', path: '/members', icon: Users },
    { name: 'Events', path: '/events', icon: Calendar },
    { name: 'Leaderboards', path: '/leaderboards', icon: Trophy },
    { name: 'Gallery', path: '/gallery', icon: Camera },
    { name: 'Servers', path: '/servers', icon: Server },
    { name: 'Contact', path: '/contact', icon: MessageCircle },
  ];

  const authItems = isAuthenticated ? [
    { name: 'Dashboard', path: '/dashboard', icon: User },
    { name: 'Settings', path: '/settings', icon: Settings },
  ] : [
    { name: 'Login', path: '/login', icon: LogIn },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-nexus-dark/95 backdrop-blur-lg shadow-2xl' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-gradient-to-r from-nexus-primary to-nexus-secondary rounded-lg flex items-center justify-center group-hover:animate-pulse">
              <Crown className="w-7 h-7 text-white" />
            </div>
            <div className="hidden md:block">
              <h1 className="text-2xl font-gaming font-bold text-transparent bg-clip-text bg-gradient-to-r from-nexus-primary to-nexus-secondary">
                NEXUS TEAM
              </h1>
              <p className="text-xs text-gray-400">Roblox Gaming Community</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-nexus-primary text-white shadow-lg'
                      : 'navbar-item hover:bg-nexus-primary/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Auth Section */}
          <div className="hidden lg:flex items-center space-x-4">
            {authItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center space-x-2 navbar-item"
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
            {isAuthenticated && (
              <button
                onClick={onLogout}
                className="btn-secondary text-sm py-2 px-4"
              >
                Logout
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-nexus-primary transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-nexus-dark/95 backdrop-blur-lg border-t border-nexus-primary/20">
            {[...navItems, ...authItems].map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-base font-medium transition-all ${
                    isActive
                      ? 'bg-nexus-primary text-white'
                      : 'text-gray-300 hover:text-nexus-primary hover:bg-nexus-primary/10'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
            {isAuthenticated && (
              <button
                onClick={() => {
                  onLogout();
                  setIsOpen(false);
                }}
                className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-base font-medium text-gray-300 hover:text-nexus-primary hover:bg-nexus-primary/10"
              >
                <LogIn className="w-5 h-5" />
                <span>Logout</span>
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

// Home Page Component
const HomePage = () => {
  const [stats, setStats] = useState({});
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchStats();
    fetchEvents();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/api/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchEvents = async () => {
    try {
      const response = await api.get('/api/events');
      setEvents(response.data.events.slice(0, 3));
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e" 
            alt="Gaming Setup"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-nexus-dark/90 to-nexus-darker/80"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-6xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-6xl md:text-8xl font-gaming font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-nexus-primary via-nexus-secondary to-nexus-accent animate-gradient">
              NEXUS TEAM
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-4 font-medium">
              Komunitas Roblox Gaming Terdepan di Indonesia
            </p>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
              Bergabunglah dengan ribuan gamer elit dalam petualangan gaming yang tak terlupakan
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/recruitment" className="btn-primary text-lg py-4 px-8 animate-pulse">
              <UserPlus className="w-5 h-5 mr-2 inline" />
              Join Nexus Team
            </Link>
            <Link to="/about" className="btn-secondary text-lg py-4 px-8">
              <Shield className="w-5 h-5 mr-2 inline" />
              Learn More
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="card-gaming text-center animate-float">
              <Users className="w-8 h-8 text-nexus-primary mx-auto mb-2" />
              <div className="text-3xl font-bold text-nexus-primary">{stats.total_members || 0}</div>
              <div className="text-gray-400">Members</div>
            </div>
            <div className="card-gaming text-center animate-float" style={{animationDelay: '0.5s'}}>
              <Calendar className="w-8 h-8 text-nexus-secondary mx-auto mb-2" />
              <div className="text-3xl font-bold text-nexus-secondary">{stats.total_events || 0}</div>
              <div className="text-gray-400">Events</div>
            </div>
            <div className="card-gaming text-center animate-float" style={{animationDelay: '1s'}}>
              <Trophy className="w-8 h-8 text-nexus-accent mx-auto mb-2" />
              <div className="text-3xl font-bold text-nexus-accent">{stats.upcoming_events || 0}</div>
              <div className="text-gray-400">Tournaments</div>
            </div>
            <div className="card-gaming text-center animate-float" style={{animationDelay: '1.5s'}}>
              <Server className="w-8 h-8 text-nexus-success mx-auto mb-2" />
              <div className="text-3xl font-bold text-nexus-success">{stats.active_servers || 0}</div>
              <div className="text-gray-400">Servers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-title text-center mb-16">Why Choose Nexus Team?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card-gaming text-center group hover:bg-nexus-primary/10">
              <div className="w-16 h-16 bg-gradient-to-r from-nexus-primary to-nexus-secondary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:animate-pulse">
                <Crown className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Elite Community</h3>
              <p className="text-gray-400">Bergabung dengan gamer berpengalaman dan skilled player dari seluruh Indonesia</p>
            </div>
            
            <div className="card-gaming text-center group hover:bg-nexus-secondary/10">
              <div className="w-16 h-16 bg-gradient-to-r from-nexus-secondary to-nexus-accent rounded-full flex items-center justify-center mx-auto mb-6 group-hover:animate-pulse">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Professional Training</h3>
              <p className="text-gray-400">Program training khusus untuk meningkatkan skill gaming dan teamwork</p>
            </div>
            
            <div className="card-gaming text-center group hover:bg-nexus-accent/10">
              <div className="w-16 h-16 bg-gradient-to-r from-nexus-accent to-nexus-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:animate-pulse">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Tournaments & Prizes</h3>
              <p className="text-gray-400">Kompetisi rutin dengan hadiah menarik dan pengakuan achievement</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Events */}
      <section className="py-20 px-4 bg-nexus-dark/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-title text-center mb-16">Upcoming Events</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {events.length > 0 ? events.map((event, index) => (
              <div key={event.id} className="card-gaming">
                <div className="flex items-center mb-4">
                  <Calendar className="w-5 h-5 text-nexus-primary mr-2" />
                  <span className="text-sm text-gray-400">
                    {new Date(event.date).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                <p className="text-gray-400 mb-4">{event.description}</p>
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    event.type === 'Tournament' ? 'bg-nexus-accent/20 text-nexus-accent' :
                    event.type === 'Training' ? 'bg-nexus-secondary/20 text-nexus-secondary' :
                    'bg-nexus-primary/20 text-nexus-primary'
                  }`}>
                    {event.type}
                  </span>
                  <Link to="/events" className="text-nexus-primary hover:text-nexus-secondary transition-colors">
                    Learn More →
                  </Link>
                </div>
              </div>
            )) : (
              <div className="col-span-3 text-center text-gray-400">
                <Calendar className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>No upcoming events yet. Check back soon!</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Gaming Gallery Preview */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-title text-center mb-16">Community Highlights</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1725272532764-183d164c722b",
              "https://images.unsplash.com/photo-1511512578047-dfb367046420", 
              "https://images.unsplash.com/photo-1593305841991-05c297ba4575",
              "https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg"
            ].map((img, index) => (
              <div key={index} className="relative group overflow-hidden rounded-lg">
                <img 
                  src={img} 
                  alt={`Gaming ${index + 1}`}
                  className="w-full h-48 object-cover transform transition duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nexus-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/gallery" className="btn-primary">
              <Image className="w-5 h-5 mr-2 inline" />
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

// About Page Component
const AboutPage = () => {
  return (
    <div className="min-h-screen pt-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="section-title">About Nexus Team</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Komunitas gaming elit yang didedikasikan untuk membangun ekosistem Roblox gaming terbaik di Indonesia
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6">
            <div className="card-gaming">
              <h3 className="text-2xl font-bold mb-4 flex items-center">
                <Shield className="w-6 h-6 text-nexus-primary mr-3" />
                Our Mission
              </h3>
              <p className="text-gray-400">
                Menciptakan komunitas gaming yang profesional, kompetitif, dan suportif untuk semua anggota. 
                Kami berkomitmen untuk mengembangkan talenta gaming Indonesia di kancah internasional.
              </p>
            </div>

            <div className="card-gaming">
              <h3 className="text-2xl font-bold mb-4 flex items-center">
                <Target className="w-6 h-6 text-nexus-secondary mr-3" />
                Our Vision
              </h3>
              <p className="text-gray-400">
                Menjadi komunitas Roblox gaming terdepan yang diakui secara nasional dan internasional, 
                dengan anggota yang skilled, sportif, dan berprestasi.
              </p>
            </div>
          </div>

          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1725272333962-b8c0b20788cc"
              alt="Gaming Community" 
              className="w-full h-full object-cover rounded-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-nexus-primary/20 to-nexus-secondary/20 rounded-xl"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="card-gaming text-center">
            <Crown className="w-12 h-12 text-nexus-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-4">Elite Standards</h3>
            <p className="text-gray-400">Standar tinggi dalam setiap aspek gaming dan komunitas</p>
          </div>
          
          <div className="card-gaming text-center">
            <Users className="w-12 h-12 text-nexus-secondary mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-4">Strong Community</h3>
            <p className="text-gray-400">Ikatan yang kuat antar member dengan dukungan penuh</p>
          </div>
          
          <div className="card-gaming text-center">
            <Zap className="w-12 h-12 text-nexus-accent mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-4">Innovation</h3>
            <p className="text-gray-400">Selalu mengikuti perkembangan terbaru dalam dunia gaming</p>
          </div>
        </div>

        {/* Leadership Team */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold font-gaming mb-8 text-transparent bg-clip-text bg-gradient-to-r from-nexus-primary to-nexus-secondary">
            Leadership Team
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Alex Commander", role: "Founder & Leader", avatar: "https://images.unsplash.com/photo-1725272480173-c858b5acbc82" },
              { name: "Sarah Elite", role: "Co-Leader & Strategist", avatar: "https://images.unsplash.com/photo-1725272333962-b8c0b20788cc" },
              { name: "Mike Pro", role: "Training Manager", avatar: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd" }
            ].map((leader, index) => (
              <div key={index} className="card-gaming text-center">
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 border-4 border-nexus-primary">
                  <img 
                    src={leader.avatar} 
                    alt={leader.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold">{leader.name}</h3>
                <p className="text-nexus-primary font-medium">{leader.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setIsAuthenticated(true);
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogin = (token, userData) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setIsAuthenticated(true);
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <Router>
      <div className="App">
        <Navbar 
          isAuthenticated={isAuthenticated}
          user={user}
          onLogout={handleLogout}
        />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/recruitment" element={<RecruitmentPage />} />
          <Route path="/members" element={<MembersPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/leaderboards" element={<LeaderboardsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/servers" element={<ServersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="/dashboard" element={
            <div className="min-h-screen pt-24 flex items-center justify-center">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-nexus-primary mb-4">Member Dashboard</h2>
                <p className="text-gray-400 mb-8">Welcome to your dashboard! More features coming soon.</p>
                <Link to="/" className="btn-primary">
                  Back to Home
                </Link>
              </div>
            </div>
          } />
          <Route path="/settings" element={
            <div className="min-h-screen pt-24 flex items-center justify-center">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-nexus-primary mb-4">Settings</h2>
                <p className="text-gray-400 mb-8">Account settings coming soon!</p>
                <Link to="/" className="btn-primary">
                  Back to Home
                </Link>
              </div>
            </div>
          } />
          <Route path="*" element={
            <div className="min-h-screen pt-24 flex items-center justify-center">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-nexus-primary mb-4">Page Not Found</h2>
                <p className="text-gray-400 mb-8">The page you're looking for doesn't exist.</p>
                <Link to="/" className="btn-primary">
                  Back to Home
                </Link>
              </div>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;