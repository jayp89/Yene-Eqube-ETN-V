import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, Wallet, AlertCircle, TrendingUp, ChevronRight, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area } from 'recharts';
import { User, Equb, Penalty } from '../types';
import { getMyEqubs, getPenalties } from '../services/store';

interface DashboardProps {
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [myEqubs, setMyEqubs] = useState<Equb[]>([]);
  const [penalties, setPenalties] = useState<Penalty[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const [equbsData, penaltiesData] = await Promise.all([
        getMyEqubs(user.id),
        getPenalties(user.id)
      ]);
      setMyEqubs(equbsData);
      setPenalties(penaltiesData);
      setLoading(false);
    };
    loadData();
  }, [user.id]);

  const totalContribution = myEqubs.reduce((acc, curr) => acc + (curr.amountPerRound * curr.currentRound), 0);
  const activeEqubsCount = myEqubs.filter(e => e.status === 'ACTIVE').length;

  // Mock data for the chart
  const chartData = myEqubs.map(e => ({
    name: e.name.length > 15 ? e.name.substring(0, 15) + '...' : e.name,
    amount: e.amountPerRound * e.currentRound,
    target: e.amountPerRound * e.totalRounds
  }));

  if (loading) {
    return <div className="min-h-screen flex justify-center items-center"><div className="w-12 h-12 border-4 border-brand-blue/20 border-t-brand-blue rounded-full animate-spin"></div></div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
        <div>
          <h1 className="text-3xl font-heading font-extrabold text-brand-darkBlue">Overview</h1>
          <p className="text-gray-500 mt-1">Welcome back, <span className="font-semibold text-gray-800">{user.name}</span></p>
        </div>
        <button
          onClick={() => navigate('/create-equb')}
          className="mt-4 md:mt-0 flex items-center bg-brand-darkBlue text-white px-5 py-2.5 rounded-full hover:shadow-lg hover:shadow-brand-darkBlue/25 transition-all transform hover:-translate-y-0.5 text-sm font-bold"
        >
          <PlusCircle className="w-4 h-4 mr-2" />
          Create New Equb
        </button>
      </div>

      {/* Stats Cards - Gradients */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="relative overflow-hidden bg-gradient-to-br from-brand-blue to-blue-600 rounded-2xl p-6 text-white shadow-lg shadow-blue-500/20 group hover:scale-[1.02] transition-transform">
          <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 rounded-full bg-white/10 blur-xl"></div>
          <div className="relative z-10">
             <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                    <Wallet className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded text-blue-50">+12% this month</span>
             </div>
             <p className="text-blue-100 text-sm font-medium">Total Contributed</p>
             <h3 className="text-3xl font-bold mt-1 tracking-tight">{totalContribution.toLocaleString()} <span className="text-lg opacity-80 font-normal">ETB</span></h3>
          </div>
        </div>

        <div className="relative overflow-hidden bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
           <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-green-50 rounded-lg text-green-600">
                    <TrendingUp className="w-6 h-6" />
                </div>
           </div>
           <p className="text-gray-500 text-sm font-medium">Active Equbs</p>
           <h3 className="text-3xl font-bold mt-1 text-gray-900 tracking-tight">{activeEqubsCount}</h3>
           <div className="absolute bottom-0 left-0 w-full h-1 bg-green-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
        </div>

        <div className="relative overflow-hidden bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
           <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-brand-accent/10 rounded-lg text-brand-accent">
                    <AlertCircle className="w-6 h-6" />
                </div>
           </div>
           <p className="text-gray-500 text-sm font-medium">Next Payment</p>
           <h3 className="text-xl font-bold mt-2 text-gray-900">Nov 15, 2023</h3>
           <p className="text-xs text-gray-400 mt-1">3 days remaining</p>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-brand-accent transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Chart Section */}
          <div className="bg-white p-7 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-900">Contribution Analytics</h3>
                <select className="text-sm border-gray-200 rounded-md text-gray-500 focus:ring-brand-blue focus:border-brand-blue">
                    <option>This Year</option>
                    <option>Last 6 Months</option>
                </select>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} barSize={40}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="name" tick={{fontSize: 12, fill: '#6B7280'}} axisLine={false} tickLine={false} dy={10} />
                  <YAxis tick={{fontSize: 12, fill: '#6B7280'}} axisLine={false} tickLine={false} />
                  <Tooltip 
                    cursor={{fill: '#F3F4F6'}}
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
                  />
                  <Bar dataKey="amount" fill="url(#colorGradient)" radius={[6, 6, 0, 0]} />
                  <defs>
                    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0A66C2" stopOpacity={1}/>
                        <stop offset="100%" stopColor="#0A66C2" stopOpacity={0.6}/>
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* List of Equbs */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-7 py-5 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-gray-900">My Equbs</h3>
              <button onClick={() => navigate('/browse')} className="text-sm text-brand-blue font-medium hover:text-blue-700">View All</button>
            </div>
            <div className="divide-y divide-gray-50">
              {myEqubs.length > 0 ? (
                myEqubs.map((equb) => (
                  <div key={equb.id} className="p-6 hover:bg-gray-50 transition-colors group cursor-pointer" onClick={() => navigate(`/equb/${equb.id}`)}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold text-white shadow-md ${equb.status === 'ACTIVE' ? 'bg-gradient-to-br from-green-400 to-green-600' : 'bg-gradient-to-br from-blue-400 to-blue-600'}`}>
                                {equb.name.charAt(0)}
                            </div>
                            <div>
                                <h4 className="text-base font-bold text-gray-900 group-hover:text-brand-blue transition-colors">{equb.name}</h4>
                                <div className="flex items-center space-x-3 mt-1 text-sm text-gray-500">
                                    <span className="flex items-center"><Clock size={12} className="mr-1"/> Round {equb.currentRound}/{equb.totalRounds}</span>
                                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                                    <span>{equb.amountPerRound.toLocaleString()} ETB</span>
                                </div>
                            </div>
                        </div>
                        <ChevronRight className="text-gray-300 group-hover:text-brand-blue transition-colors" />
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-10 text-center flex flex-col items-center">
                   <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 text-gray-300">
                        <Wallet size={24} />
                   </div>
                  <p className="text-gray-500 font-medium">You haven't joined any Equbs yet.</p>
                  <button onClick={() => navigate('/browse')} className="mt-4 text-brand-blue font-bold text-sm">Browse Active Equbs</button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Penalties */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 bg-red-50/50 flex items-center justify-between">
              <h3 className="text-base font-bold text-red-900 flex items-center">
                <AlertCircle className="w-4 h-4 mr-2" />
                Attention Needed
              </h3>
              {penalties.filter(p => p.status === 'UNPAID').length > 0 && <span className="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded-full font-bold">{penalties.filter(p => p.status === 'UNPAID').length}</span>}
            </div>
            <div className="p-6">
              {penalties.filter(p => p.status === 'UNPAID').length > 0 ? (
                <ul className="space-y-4">
                  {penalties.filter(p => p.status === 'UNPAID').map(p => (
                    <li key={p.id} className="bg-white border border-red-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-red-500">Late Payment</span>
                        <span className="text-sm font-bold text-gray-900">{p.amount} ETB</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-4">{p.reason}</p>
                      <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/equb/${p.equbId}`);
                        }}
                        className="w-full bg-red-600 text-white text-xs font-bold py-2.5 rounded-lg hover:bg-red-700 transition-colors shadow-sm"
                      >
                        Resolve Now
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center py-4">
                    <div className="inline-block p-3 rounded-full bg-green-50 text-green-500 mb-2">
                        <TrendingUp size={20} />
                    </div>
                    <p className="text-sm text-gray-600 font-medium">You're all caught up!</p>
                    <p className="text-xs text-gray-400">No outstanding penalties.</p>
                </div>
              )}
            </div>
          </div>

          {/* Promo/Ad */}
          <div className="relative overflow-hidden rounded-2xl shadow-lg group cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-b from-brand-darkBlue/80 to-brand-darkBlue/95 z-10"></div>
            <img src="https://images.unsplash.com/photo-1633158829585-23ba8f7c8caf?auto=format&fit=crop&q=80&w=500" className="absolute inset-0 w-full h-full object-cover" alt="Premium"/>
            <div className="relative z-20 p-6 text-white text-center">
                <h3 className="text-xl font-bold mb-2">YeneEqub Premium</h3>
                <p className="text-blue-100 text-sm mb-6 opacity-90">Unlock advanced analytics, priority support, and lower transaction fees.</p>
                <button className="bg-white text-brand-darkBlue px-6 py-2 rounded-lg text-sm font-bold w-full hover:bg-gray-50 transition-colors shadow-lg">
                Upgrade Plan
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;