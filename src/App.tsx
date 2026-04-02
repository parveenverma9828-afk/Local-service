import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  User, 
  Wrench, 
  MapPin, 
  Mail, 
  LogOut, 
  Bell, 
  ChevronRight, 
  CheckCircle2, 
  XCircle, 
  Droplets, 
  Zap, 
  Hammer, 
  Sparkles, 
  MoreHorizontal,
  Star,
  Camera,
  ShieldCheck,
  Clock,
  CreditCard,
  ArrowRight,
  ArrowLeft,
  Loader2
} from 'lucide-react';
import { Role, View, UserProfile, ServiceRequest, SERVICES, MOCK_PROVIDERS } from './types';

export default function App() {
  // --- State ---
  const [role, setRole] = useState<Role | null>(null);
  const [view, setView] = useState<View>('LANDING');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  // --- Persistence ---
  useEffect(() => {
    const savedUser = localStorage.getItem('lsc_user');
    const savedRole = localStorage.getItem('lsc_role');
    const savedRequests = localStorage.getItem('lsc_requests');
    
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedRole) setRole(savedRole as Role);
    if (savedRequests) setRequests(JSON.parse(savedRequests));
    
    if (savedUser && savedRole) setView('DASHBOARD');
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem('lsc_user', JSON.stringify(user));
    if (role) localStorage.setItem('lsc_role', role);
    localStorage.setItem('lsc_requests', JSON.stringify(requests));
  }, [user, role, requests]);

  useEffect(() => {
    if (role === 'PROVIDER' && view === 'DASHBOARD') {
      const timer = setTimeout(() => {
        const mockReq: ServiceRequest = {
          id: 'mock-' + Date.now(),
          customerId: '9876543210',
          customerName: 'Alice Johnson',
          serviceType: user?.serviceType || 'Plumber',
          description: 'My kitchen sink is leaking and I need help urgently!',
          location: 'West Side Apartments',
          status: 'PENDING',
          createdAt: Date.now(),
        };
        setRequests(prev => {
          if (prev.some(r => r.id.startsWith('mock-'))) return prev;
          showNotification("New service request received!");
          return [mockReq, ...prev];
        });
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [role, view, user]);

  // --- Actions ---
  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    setRole(null);
    setView('LANDING');
    setMobileNumber('');
    setRequests([]);
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const simulateLoading = (callback: () => void) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      callback();
    }, 1500);
  };

  // --- Render Helpers ---
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Droplets': return <Droplets className="w-6 h-6" />;
      case 'Zap': return <Zap className="w-6 h-6" />;
      case 'Hammer': return <Hammer className="w-6 h-6" />;
      case 'Wrench': return <Wrench className="w-6 h-6" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6" />;
      default: return <MoreHorizontal className="w-6 h-6" />;
    }
  };

  const themeColor = role === 'CUSTOMER' ? 'blue' : 'green';
  const themeClass = role === 'CUSTOMER' ? 'bg-blue-600' : 'bg-green-600';
  const themeText = role === 'CUSTOMER' ? 'text-blue-600' : 'text-green-600';
  const themeBorder = role === 'CUSTOMER' ? 'border-blue-600' : 'border-green-600';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col max-w-md mx-auto shadow-2xl relative overflow-hidden">
      {/* Notification Toast */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 20, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            className="absolute top-0 left-4 right-4 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-3"
          >
            <Bell className="w-5 h-5 text-yellow-400" />
            <span className="text-sm font-medium">{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {view === 'LANDING' && (
            <motion.div 
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col overflow-y-auto"
            >
              {/* Hero Section */}
              <div className="relative h-[450px] flex flex-col justify-end p-8 overflow-hidden">
                <div className="absolute inset-0 z-0">
                  <img 
                    src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800" 
                    alt="Hero" 
                    className="w-full h-full object-cover brightness-50"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                </div>
                
                <div className="relative z-10 space-y-4">
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600/20 border border-blue-500/30 rounded-full backdrop-blur-md"
                  >
                    <Sparkles className="w-3 h-3 text-blue-400" />
                    <span className="text-[10px] font-bold text-blue-100 uppercase tracking-wider">Trusted by 10k+ Users</span>
                  </motion.div>
                  <motion.h1 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-4xl font-display font-bold text-white leading-tight"
                  >
                    Your Home, <br/>
                    <span className="text-blue-400">Perfectly Managed.</span>
                  </motion.h1>
                  <motion.p 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-slate-300 text-sm max-w-[280px]"
                  >
                    Connect with verified local professionals for plumbing, electrical, cleaning and more.
                  </motion.p>
                  <motion.button 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    onClick={() => setView('HOME')}
                    className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-xl shadow-blue-900/20 flex items-center justify-center gap-2 group"
                  >
                    Get Started Now
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </div>
              </div>

              {/* Features Section */}
              <div className="p-8 space-y-8">
                <div className="grid grid-cols-1 gap-6">
                  <div className="flex gap-4 items-start">
                    <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">Verified Professionals</h3>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">Every provider on our platform undergoes a rigorous background check for your safety.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">Quick Response</h3>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">Get connected with local experts in under 15 minutes for all your emergency needs.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center shrink-0">
                      <CreditCard className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">Fair & Transparent Pricing</h3>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">No hidden fees. Upfront quotes and secure payment options for every service.</p>
                    </div>
                  </div>
                </div>

                {/* Popular Services */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold font-display">Popular Services</h3>
                    <button onClick={() => setView('HOME')} className="text-xs font-bold text-blue-600">See All</button>
                  </div>
                  <div className="flex gap-4 overflow-x-auto pb-4 -mx-8 px-8 no-scrollbar">
                    {SERVICES.slice(0, 4).map((s) => (
                      <div key={s.id} className="min-w-[120px] p-4 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center gap-3">
                        <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-600">
                          {getIcon(s.icon)}
                        </div>
                        <span className="text-xs font-bold text-slate-700">{s.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Quote */}
                <div className="p-6 bg-slate-900 rounded-3xl text-center space-y-3">
                  <div className="flex justify-center gap-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />)}
                  </div>
                  <p className="text-xs text-slate-300 italic">"The easiest way to find a plumber I've ever used. Highly recommended!"</p>
                  <p className="text-[10px] font-bold text-white uppercase tracking-widest">— Sarah M., Customer</p>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'HOME' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col p-8 space-y-12 relative"
            >
              <button 
                onClick={() => setView('LANDING')} 
                className="absolute top-8 left-8 p-2 rounded-full bg-white shadow-sm border border-slate-100"
              >
                <ArrowLeft className="w-5 h-5 text-slate-600" />
              </button>

              <div className="flex-1 flex flex-col justify-center items-center text-center space-y-12">
                <div className="space-y-4">
                  <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto shadow-xl shadow-blue-200">
                    <Wrench className="w-10 h-10 text-white" />
                  </div>
                  <h1 className="text-3xl font-display font-bold tracking-tight text-slate-900">
                    Local Service <span className="text-blue-600">Connect</span>
                  </h1>
                  <p className="text-slate-500 max-w-[250px] mx-auto">
                    Find trusted professionals for your home needs in minutes.
                  </p>
                </div>

                <div className="w-full space-y-4">
                  <button 
                    onClick={() => { setRole('CUSTOMER'); setView('AUTH'); }}
                    className="w-full py-4 bg-blue-600 text-white rounded-2xl font-semibold shadow-lg shadow-blue-100 flex items-center justify-center gap-3 hover:bg-blue-700 transition-all"
                  >
                    <User className="w-5 h-5" />
                    I am a Customer
                  </button>
                  <button 
                    onClick={() => { setRole('PROVIDER'); setView('AUTH'); }}
                    className="w-full py-4 bg-white text-green-600 border-2 border-green-600 rounded-2xl font-semibold flex items-center justify-center gap-3 hover:bg-green-50 transition-all"
                  >
                    <Wrench className="w-5 h-5" />
                    I am a Provider
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'AUTH' && (
            <motion.div 
              key="auth"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              className="flex-1 flex flex-col p-8 space-y-8"
            >
              <button onClick={() => setView('HOME')} className="p-2 w-fit rounded-full bg-white shadow-sm border border-slate-100">
                <ArrowLeft className="w-5 h-5 text-slate-600" />
              </button>
              
              <div className="space-y-2">
                <h2 className="text-2xl font-display font-bold">Welcome Back!</h2>
                <p className="text-slate-500">Enter your mobile number to continue.</p>
              </div>

              <div className="space-y-6">
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input 
                    type="tel" 
                    placeholder="Mobile Number"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
                <button 
                  disabled={mobileNumber.length < 10}
                  onClick={() => simulateLoading(() => setView('OTP'))}
                  className={`w-full py-4 rounded-2xl font-semibold shadow-lg transition-all flex items-center justify-center gap-2 ${
                    mobileNumber.length >= 10 ? themeClass + ' text-white' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Send OTP'}
                </button>
              </div>
            </motion.div>
          )}

          {view === 'OTP' && (
            <motion.div 
              key="otp"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              className="flex-1 flex flex-col p-8 space-y-8"
            >
              <button onClick={() => setView('AUTH')} className="p-2 w-fit rounded-full bg-white shadow-sm border border-slate-100">
                <ArrowLeft className="w-5 h-5 text-slate-600" />
              </button>
              
              <div className="space-y-2">
                <h2 className="text-2xl font-display font-bold">Verify OTP</h2>
                <p className="text-slate-500">We've sent a 4-digit code to {mobileNumber}. <br/> <span className="font-bold text-slate-900">Hint: 1234</span></p>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between gap-4">
                  {[0,1,2,3].map((i) => (
                    <input 
                      key={i}
                      id={`otp-${i}`}
                      type="text"
                      maxLength={1}
                      className="w-full h-16 text-center text-2xl font-bold bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val) {
                          const next = document.getElementById(`otp-${i + 1}`);
                          if (next) next.focus();
                          setOtp(prev => {
                            const arr = prev.split('');
                            arr[i] = val;
                            return arr.join('');
                          });
                        }
                      }}
                    />
                  ))}
                </div>
                <button 
                  disabled={otp.length < 4}
                  onClick={() => simulateLoading(() => {
                    if (user) setView('DASHBOARD');
                    else setView('PROFILE_SETUP');
                  })}
                  className={`w-full py-4 rounded-2xl font-semibold shadow-lg transition-all flex items-center justify-center gap-2 ${
                    otp.length >= 4 ? themeClass + ' text-white' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Verify & Login'}
                </button>
              </div>
            </motion.div>
          )}

          {view === 'PROFILE_SETUP' && (
            <motion.div 
              key="profile"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              className="flex-1 flex flex-col p-8 space-y-8 overflow-y-auto"
            >
              <div className="space-y-2">
                <h2 className="text-2xl font-display font-bold">Complete Your Profile</h2>
                <p className="text-slate-500">Tell us a bit more about you.</p>
              </div>

              <form className="space-y-5" onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const profile: UserProfile = {
                  fullName: formData.get('fullName') as string,
                  mobileNumber: mobileNumber,
                  email: formData.get('email') as string,
                  location: formData.get('location') as string,
                  serviceType: formData.get('serviceType') as string,
                  experience: formData.get('experience') as string,
                };
                setUser(profile);
                simulateLoading(() => setView('DASHBOARD'));
              }}>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-slate-700">Full Name</label>
                    <input name="fullName" required placeholder="John Doe" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-slate-700">Mobile Number</label>
                    <input disabled value={mobileNumber} className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-500" />
                  </div>

                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-slate-700">Email (Optional)</label>
                    <input name="email" type="email" placeholder="john@example.com" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>

                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-slate-700">Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input 
                        id="location-input"
                        name="location" 
                        required 
                        placeholder="Enter your area" 
                        className="w-full pl-10 pr-24 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" 
                      />
                      <button 
                        type="button"
                        onClick={() => {
                          if (navigator.geolocation) {
                            navigator.geolocation.getCurrentPosition((position) => {
                              // Simulate reverse geocoding
                              const input = document.getElementById('location-input') as HTMLInputElement;
                              if (input) input.value = "Current Location (Detected)";
                              showNotification("Location detected!");
                            });
                          }
                        }}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg"
                      >
                        DETECT
                      </button>
                    </div>
                  </div>

                  {role === 'PROVIDER' && (
                    <>
                      <div className="space-y-1">
                        <label className="text-sm font-semibold text-slate-700">Service Type</label>
                        <select name="serviceType" required className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500">
                          {SERVICES.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-sm font-semibold text-slate-700">Experience (Years)</label>
                        <input name="experience" type="number" required placeholder="e.g. 5" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500" />
                      </div>
                    </>
                  )}
                </div>

                <button 
                  type="submit"
                  className={`w-full py-4 rounded-2xl font-semibold shadow-lg transition-all flex items-center justify-center gap-2 ${themeClass} text-white`}
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Save & Continue'}
                </button>
              </form>
            </motion.div>
          )}

          {view === 'DASHBOARD' && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col overflow-hidden"
            >
              {/* Header */}
              <header className="p-6 bg-white border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${themeClass} rounded-full flex items-center justify-center text-white font-bold`}>
                    {user?.fullName.charAt(0)}
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Welcome back,</p>
                    <p className="font-bold text-slate-900">{user?.fullName.split(' ')[0]}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-full bg-slate-50 text-slate-600 relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                  </button>
                  <button onClick={handleLogout} className="p-2 rounded-full bg-slate-50 text-slate-600">
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </header>

              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                {role === 'CUSTOMER' ? (
                  <>
                    {/* Customer Dashboard */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold font-display">What do you need help with?</h3>
                      <div className="grid grid-cols-3 gap-4">
                        {SERVICES.map((s) => (
                          <button 
                            key={s.id}
                            onClick={() => { setSelectedService(s.name); setView('REQUEST_FORM'); }}
                            className="flex flex-col items-center gap-2 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-blue-200 hover:bg-blue-50 transition-all group"
                          >
                            <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                              {getIcon(s.icon)}
                            </div>
                            <span className="text-xs font-semibold text-slate-700">{s.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold font-display">Nearby Providers</h3>
                        <button className="text-xs font-bold text-blue-600">View All</button>
                      </div>
                      <div className="space-y-3">
                        {MOCK_PROVIDERS.map((p) => (
                          <div key={p.id} className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                              <User className="w-6 h-6" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <p className="font-bold text-slate-900">{p.name}</p>
                                <div className="flex items-center gap-1 text-yellow-500">
                                  <Star className="w-3 h-3 fill-current" />
                                  <span className="text-xs font-bold">{p.rating}</span>
                                </div>
                              </div>
                              <p className="text-xs text-slate-500">{p.service} • {p.experience}</p>
                              <div className="flex items-center gap-1 mt-1 text-slate-400">
                                <MapPin className="w-3 h-3" />
                                <span className="text-[10px]">{p.location}</span>
                              </div>
                            </div>
                            <button className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Provider Dashboard */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold font-display">Incoming Requests</h3>
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded-full">
                          {requests.filter(r => r.status === 'PENDING').length} NEW
                        </span>
                      </div>
                      
                      {requests.length === 0 ? (
                        <div className="p-12 text-center space-y-4 bg-white rounded-3xl border border-dashed border-slate-200">
                          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300">
                            <Bell className="w-8 h-8" />
                          </div>
                          <p className="text-slate-400 text-sm">No requests yet. We'll notify you when someone needs your help!</p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {requests.map((req) => (
                            <motion.div 
                              layout
                              key={req.id} 
                              className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm space-y-4"
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                                    <User className="w-5 h-5" />
                                  </div>
                                  <div>
                                    <p className="font-bold text-slate-900">{req.customerName}</p>
                                    <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">{req.serviceType}</p>
                                  </div>
                                </div>
                                <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                                  req.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                                  req.status === 'ACCEPTED' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                }`}>
                                  {req.status}
                                </span>
                              </div>
                              
                              <div className="p-3 bg-slate-50 rounded-xl space-y-2">
                                <p className="text-sm text-slate-600 leading-relaxed italic">"{req.description}"</p>
                                <div className="flex items-center gap-2 text-slate-400">
                                  <MapPin className="w-3 h-3" />
                                  <span className="text-[10px]">{req.location}</span>
                                </div>
                              </div>

                              {req.status === 'PENDING' && (
                                <div className="flex gap-3">
                                  <button 
                                    onClick={() => {
                                      setRequests(prev => prev.map(r => r.id === req.id ? { ...r, status: 'ACCEPTED' } : r));
                                      showNotification("Request Accepted!");
                                    }}
                                    className="flex-1 py-3 bg-green-600 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2"
                                  >
                                    <CheckCircle2 className="w-4 h-4" />
                                    Accept
                                  </button>
                                  <button 
                                    onClick={() => {
                                      setRequests(prev => prev.map(r => r.id === req.id ? { ...r, status: 'REJECTED' } : r));
                                      showNotification("Request Rejected");
                                    }}
                                    className="flex-1 py-3 bg-white border border-red-200 text-red-600 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
                                  >
                                    <XCircle className="w-4 h-4" />
                                    Reject
                                  </button>
                                </div>
                              )}

                              {req.status === 'ACCEPTED' && (
                                <button 
                                  onClick={() => showNotification("Calling customer...")}
                                  className="w-full py-3 bg-blue-600 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2"
                                >
                                  <Phone className="w-4 h-4" />
                                  Call Customer
                                </button>
                              )}
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          )}

          {view === 'REQUEST_FORM' && (
            <motion.div 
              key="request-form"
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              className="flex-1 flex flex-col bg-white rounded-t-[40px] shadow-2xl mt-12 overflow-hidden"
            >
              <div className="p-8 space-y-8 overflow-y-auto">
                <div className="flex items-center justify-between">
                  <button onClick={() => setView('DASHBOARD')} className="p-2 rounded-full bg-slate-50">
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <h2 className="text-xl font-bold font-display">Request {selectedService}</h2>
                  <div className="w-9"></div>
                </div>

                <form className="space-y-6" onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const newRequest: ServiceRequest = {
                    id: Math.random().toString(36).substr(2, 9),
                    customerId: user?.mobileNumber || '',
                    customerName: user?.fullName || '',
                    serviceType: selectedService || '',
                    description: formData.get('description') as string,
                    location: user?.location || '',
                    status: 'PENDING',
                    createdAt: Date.now(),
                  };
                  setRequests(prev => [newRequest, ...prev]);
                  simulateLoading(() => {
                    setView('DASHBOARD');
                    showNotification("Request submitted successfully!");
                  });
                }}>
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-sm font-semibold text-slate-700">Problem Description</label>
                      <textarea 
                        name="description" 
                        required 
                        rows={4}
                        placeholder="Describe what needs to be fixed..." 
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-sm font-semibold text-slate-700">Upload Image (Optional)</label>
                      <div className="w-full h-32 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center gap-2 text-slate-400 cursor-pointer hover:bg-slate-50 transition-all">
                        <Camera className="w-8 h-8" />
                        <span className="text-xs">Tap to take a photo</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-sm font-semibold text-slate-700">Service Location</label>
                      <div className="flex items-center gap-2 p-4 bg-blue-50 rounded-2xl border border-blue-100">
                        <MapPin className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-800">{user?.location}</span>
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-4 bg-blue-600 text-white rounded-2xl font-semibold shadow-lg shadow-blue-100 flex items-center justify-center gap-2"
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Submit Request'}
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Nav (Only for Dashboard) */}
      {view === 'DASHBOARD' && (
        <nav className="bg-white border-t border-slate-100 px-8 py-4 flex justify-around items-center">
          <button className={`flex flex-col items-center gap-1 ${themeText}`}>
            <div className={`w-1 h-1 rounded-full ${themeClass} mb-1`}></div>
            <User className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase tracking-tighter">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-300">
            <Mail className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase tracking-tighter">Inbox</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-300">
            <User className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase tracking-tighter">Profile</span>
          </button>
        </nav>
      )}
    </div>
  );
}
