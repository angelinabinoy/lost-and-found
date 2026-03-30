import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams, useLocation } from 'react-router-dom';

// --- API ---
const API_URL = '/api';

// --- Components ---
const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link 
          to="/" 
          style={{ 
            color: 'var(--primary)', 
            fontWeight: '700', 
            fontSize: '1.5rem',
            textDecoration: 'none' 
          }}
        >
          Lost & Found 💖
        </Link>
      </div>
      <div className="nav-links">
        <Link to="/items" className="btn btn-outline">Browse Items</Link>
        {user ? (
          <>
            <Link to="/dashboard" className="btn btn-primary">Dashboard</Link>
            <button onClick={handleLogout} className="btn" style={{backgroundColor: '#eee'}}>Logout</button>
          </>
        ) : (
          <Link to="/login" className="btn btn-primary">Login / Signup</Link>
        )}
      </div>
    </nav>
  );
};

// --- Pages ---
const Home = () => {
  return (
    <div className="main-content text-center">
      <div className="card" style={{ padding: '4rem 2rem', marginTop: '2rem', background: 'linear-gradient(135deg, var(--secondary) 0%, white 100%)' }}>
        <h1 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1rem' }}>Find What You’ve Lost, Help Others Too</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem', color: 'var(--text)' }}>
          A beautiful, simple platform to report lost items and submit found ones. Help your community today!
        </p>
        <div className="d-flex justify-center gap-2">
          <Link to="/report-lost" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '0.8rem 2rem' }}>Report Lost</Link>
          <Link to="/report-found" className="btn btn-accent" style={{ fontSize: '1.1rem', padding: '0.8rem 2rem' }}>Report Found</Link>
        </div>
      </div>

      <div className="item-grid" style={{ marginTop: '4rem' }}>
        <div className="card text-center">
          <h3 className="mb-2">📋 Simple Reporting</h3>
          <p>Easily log what you lost or found in seconds.</p>
        </div>
        <div className="card text-center">
          <h3 className="mb-2">🔍 Smart Search</h3>
          <p>Filter by keywords, categories, and tags to find matches quickly.</p>
        </div>
        <div className="card text-center">
          <h3 className="mb-2">🤝 Connect & Claim</h3>
          <p>Securely message finders through our simple claiming system.</p>
        </div>
      </div>
    </div>
  );
};

const LoginSignup = ({ setUser }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/users/login' : '/users/register';
    
    try {
      const res = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        setUser(data);
        localStorage.setItem('user', JSON.stringify(data));
        navigate('/dashboard');
      } else {
        alert(data.message || data.error);
      }
    } catch (err) {
      alert("Error connecting to server.");
    }
  };

  return (
    <div className="main-content d-flex justify-center align-center">
      <div className="card" style={{ maxWidth: '400px', width: '100%', marginTop: '3rem' }}>
        <h2 className="text-center mb-4">{isLogin ? 'Welcome Back!' : 'Create an Account'}</h2>
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" className="form-control" required onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
          )}
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" className="form-control" required onChange={e => setFormData({...formData, email: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" className="form-control" required onChange={e => setFormData({...formData, password: e.target.value})} />
          </div>
          {!isLogin && (
            <div className="form-group">
              <label>Phone Number (Optional)</label>
              <input type="text" className="form-control" onChange={e => setFormData({...formData, phone: e.target.value})} />
            </div>
          )}
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>
        <p className="text-center mt-4">
           {isLogin ? "Don't have an account? " : "Already have an account? "}
           <span style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 'bold' }} onClick={() => setIsLogin(!isLogin)}>
             {isLogin ? "Sign up" : "Login"}
           </span>
        </p>
      </div>
    </div>
  );
};

const Dashboard = ({ user }) => {
  return (
    <div className="main-content">
      <h2 className="mb-4">Welcome back, {user?.name || 'User'} 👋</h2>
      
      <div className="item-grid" style={{ gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
        <Link to="/report-lost" className="card text-center" style={{ textDecoration: 'none', background: 'var(--secondary)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>😞</div>
          <h3 style={{ color: 'var(--text)' }}>Report Lost Item</h3>
          <p style={{ color: '#666', marginTop: '0.5rem' }}>Lost something? Let the community help.</p>
        </Link>
        <Link to="/report-found" className="card text-center" style={{ textDecoration: 'none', background: 'var(--accent)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
          <h3 style={{ color: 'var(--text)' }}>Report Found Item</h3>
          <p style={{ color: '#666', marginTop: '0.5rem' }}>Found something? Help return it.</p>
        </Link>
        <Link to="/items" className="card text-center" style={{ textDecoration: 'none' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
          <h3 style={{ color: 'var(--text)' }}>View Items</h3>
          <p style={{ color: '#666', marginTop: '0.5rem' }}>Search through all reported items.</p>
        </Link>
      </div>
    </div>
  );
};

const ReportItem = ({ type, user }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', description: '', category: 'Accessories', location: '', date: '', type: type, reportedBy: user?._id
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert("Please log in to report items");
    
    try {
      const res = await fetch(`${API_URL}/items`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({...formData, reportedBy: user.userId})
      });
      if (res.ok) {
        alert("Item reported successfully!");
        navigate('/items');
      }
    } catch (err) {
      alert("Error reporting item.");
    }
  };

  return (
    <div className="main-content d-flex justify-center">
      <div className="card" style={{ maxWidth: '600px', width: '100%' }}>
        <h2 className="text-center mb-4">{type === 'lost' ? 'Report Lost Item' : 'Report Found Item'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Item Name</label>
            <input type="text" className="form-control" required placeholder="e.g. Blue Wallet" onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea className="form-control" rows="3" required placeholder="Detailed description..." onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
          </div>
          <div className="d-flex gap-2">
            <div className="form-group" style={{ flex: 1 }}>
              <label>Category</label>
              <select className="form-control" onChange={e => setFormData({...formData, category: e.target.value})}>
                <option>Accessories</option>
                <option>Electronics</option>
                <option>Documents</option>
                <option>Clothing</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-group" style={{ flex: 1 }}>
              <label>Date</label>
              <input type="date" className="form-control" required onChange={e => setFormData({...formData, date: e.target.value})} />
            </div>
          </div>
          <div className="form-group">
            <label>{type === 'lost' ? 'Location Lost' : 'Location Found'}</label>
            <input type="text" className="form-control" required placeholder="e.g. Main Library Floor 2" onChange={e => setFormData({...formData, location: e.target.value})} />
          </div>
          <button type="submit" className={`btn ${type === 'lost' ? 'btn-primary' : 'btn-accent'}`} style={{ width: '100%' }}>
            Submit Report
          </button>
        </form>
      </div>
    </div>
  );
};

const ViewItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ type: 'all', search: '', category: 'all' });

  useEffect(() => {
    fetchItems();
  }, [filters.type, filters.category]); // Also refetch on search could be added, or done on button click.

  const fetchItems = async () => {
    setLoading(true);
    try {
      let queryUrl = `${API_URL}/items?type=${filters.type}&category=${filters.category}`;
      if (filters.search) queryUrl += `&search=${filters.search}`;
      const res = await fetch(queryUrl);
      const data = await res.json();
      setItems(data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchItems();
  };

  return (
    <div className="main-content">
      <h2 className="mb-4">Browse Items</h2>
      
      <div className="card mb-4" style={{ padding: '1rem 2rem' }}>
        <form className="d-flex gap-2 align-center" style={{ flexWrap: 'wrap' }} onSubmit={handleSearch}>
          <input 
            type="text" 
            className="form-control" 
            placeholder="Search keyword..." 
            style={{ flex: 2, minWidth: '200px' }}
            onChange={e => setFilters({...filters, search: e.target.value})}
          />
          <select className="form-control" style={{ flex: 1, minWidth: '120px' }} onChange={e => setFilters({...filters, type: e.target.value})}>
            <option value="all">All Types</option>
            <option value="lost">Lost</option>
            <option value="found">Found</option>
          </select>
          <select className="form-control" style={{ flex: 1, minWidth: '120px' }} onChange={e => setFilters({...filters, category: e.target.value})}>
            <option value="all">All Categories</option>
            <option value="Accessories">Accessories</option>
            <option value="Electronics">Electronics</option>
            <option value="Documents">Documents</option>
          </select>
          <button type="submit" className="btn btn-primary" style={{ padding: '0.8rem 1.5rem' }}>Search</button>
        </form>
      </div>

      {loading ? (
        <p className="text-center" style={{ padding: '3rem' }}>Fetching items... 🔄</p>
      ) : items.length === 0 ? (
        <div className="text-center card">
          <h3>No items found 😕</h3>
          <p>Try adjusting your search filters.</p>
        </div>
      ) : (
        <div className="item-grid" style={{ marginTop: '0' }}>
          {items.map(item => (
            <div key={item._id} className="card d-flex" style={{ flexDirection: 'column' }}>
               <div style={{ flex: 1 }}>
                 <div className="d-flex justify-between align-center mb-2">
                   <span className={`badge ${item.type === 'lost' ? 'badge-lost' : 'badge-found'}`}>
                     {item.type.toUpperCase()}
                   </span>
                   <span style={{ fontSize: '0.85rem', color: '#888' }}>{item.date}</span>
                 </div>
                 <h3 className="mb-1">{item.name}</h3>
                 <p style={{ color: '#666', fontSize: '0.9rem' }} className="mb-2">{item.description}</p>
                 <p style={{ fontSize: '0.85rem', fontWeight: 500 }}>📍 {item.location}</p>
               </div>
               <div className="mt-4 text-center">
                 <Link to={`/item/${item._id}`} className="btn btn-outline" style={{ display: 'block' }}>View Details</Link>
               </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const ItemDetails = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [claimMsg, setClaimMsg] = useState('');
  const [showClaim, setShowClaim] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/items/${id}`)
      .then(res => res.json())
      .then(data => setItem(data))
      .catch(console.error);
  }, [id]);

  const handleClaim = async (e) => {
    e.preventDefault();
    if (!user) return alert("Please log in to make a claim or contact");
    
    try {
      const res = await fetch(`${API_URL}/claims`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemId: id, claimedBy: user.userId, message: claimMsg })
      });
      if (res.ok) {
        alert("Request sent successfully!");
        setShowClaim(false);
      }
    } catch (err) {
      alert("Error processing request.");
    }
  };

  if (!item) return <p className="text-center mt-4">Loading details...</p>;

  return (
    <div className="main-content">
      <div className="card d-flex" style={{ flexWrap: 'wrap', gap: '2rem' }}>
        <div style={{ flex: 1, minWidth: '300px', backgroundColor: '#eee', borderRadius: '12px', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: '4rem', color: '#ccc' }}>📷</span>
        </div>
        <div style={{ flex: 1, minWidth: '300px' }}>
          <div className="mb-2">
             <span className={`badge ${item.type === 'lost' ? 'badge-lost' : 'badge-found'}`}>
               {item.type.toUpperCase()}
             </span>
          </div>
          <h2 className="mb-2">{item.name}</h2>
          <p className="mb-4"><strong>Status:</strong> {item.status.toUpperCase()}</p>
          
          <div className="mb-4">
            <h4 className="mb-1">Description</h4>
            <p style={{ color: '#555' }}>{item.description}</p>
          </div>
          
          <div className="d-flex gap-2" style={{ flexDirection: 'column', marginBottom: '2rem' }}>
            <p><strong>Category:</strong> {item.category}</p>
            <p><strong>Location:</strong> {item.location}</p>
            <p><strong>Date:</strong> {item.date}</p>
            {item.reportedBy && <p><strong>Reported By:</strong> {item.reportedBy.name}</p>}
          </div>

          {!showClaim ? (
            <button className="btn btn-primary" onClick={() => setShowClaim(true)}>
              {item.type === 'lost' ? "I Found This Item" : "Claim This Item"}
            </button>
          ) : (
            <div className="card" style={{ padding: '1.5rem', marginTop: '1rem', background: 'var(--secondary)' }}>
              <h4 className="mb-2">Contact Context / Claim Request</h4>
              <form onSubmit={handleClaim}>
                <textarea 
                  className="form-control mb-2" 
                  rows="3" 
                  placeholder="E.g., This is my wallet, it has my ID inside." 
                  required
                  onChange={e => setClaimMsg(e.target.value)}
                ></textarea>
                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary">Send Request</button>
                  <button type="button" className="btn btn-outline" onClick={() => setShowClaim(false)}>Cancel</button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- App Container ---
const App = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('user');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  return (
    <Router>
      <div className="app-container">
        <Navbar user={user} setUser={setUser} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginSignup setUser={setUser} />} />
          <Route path="/dashboard" element={<Dashboard user={user} />} />
          <Route path="/report-lost" element={<ReportItem type="lost" user={user} />} />
          <Route path="/report-found" element={<ReportItem type="found" user={user} />} />
          <Route path="/items" element={<ViewItems />} />
          <Route path="/item/:id" element={<ItemDetails user={user} />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
