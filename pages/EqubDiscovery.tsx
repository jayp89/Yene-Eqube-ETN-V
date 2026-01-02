import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Users, Calendar, ArrowRight, Filter } from 'lucide-react';
import { getEqubs } from '../services/store';
import { Equb } from '../types';

const EqubDiscovery: React.FC = () => {
  const [equbs, setEqubs] = useState<Equb[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEqubs = async () => {
      setLoading(true);
      const data = await getEqubs();
      setEqubs(data);
      setLoading(false);
    };
    fetchEqubs();
  }, []);

  const filteredEqubs = equbs.filter(e => 
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    e.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
            <h1 className="text-4xl font-heading font-extrabold text-brand-darkBlue tracking-tight">Find your Circle</h1>
            <p className="text-gray-500 mt-3 text-lg">Join active savings groups tailored to your financial goals.</p>
        </div>
        
        {/* Search Bar */}
        <div className="relative w-full md:w-96 group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400 group-focus-within:text-brand-blue transition-colors" />
            </div>
            <input
            type="text"
            className="block w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue shadow-sm transition-all"
            placeholder="Search Equbs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                <button className="p-1.5 text-gray-400 hover:text-gray-600 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <Filter size={16} />
                </button>
            </div>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex justify-center py-32">
          <div className="relative">
             <div className="w-16 h-16 border-4 border-brand-blue/20 border-t-brand-blue rounded-full animate-spin"></div>
          </div>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredEqubs.map((equb) => (
            <div key={equb.id} className="group bg-white rounded-2xl shadow-sm hover:shadow-xl hover:shadow-brand-blue/5 border border-gray-100 transition-all duration-300 transform hover:-translate-y-1 overflow-hidden flex flex-col h-full">
              {/* Card Header Strip */}
              <div className={`h-2 w-full ${equb.status === 'OPEN' ? 'bg-green-500' : 'bg-brand-blue'}`}></div>
              
              <div className="p-7 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-5">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase ${
                    equb.status === 'OPEN' 
                        ? 'bg-green-50 text-green-700 border border-green-100' 
                        : 'bg-blue-50 text-brand-blue border border-blue-100'
                  }`}>
                    {equb.status}
                  </span>
                  <div className="flex items-center text-gray-400 text-xs font-semibold bg-gray-50 px-2 py-1 rounded-md">
                    <Calendar className="w-3 h-3 mr-1.5" />
                    {new Date(equb.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </div>
                </div>
                
                <h3 className="text-xl font-heading font-bold text-gray-900 mb-2 group-hover:text-brand-blue transition-colors line-clamp-1">{equb.name}</h3>
                <p className="text-gray-500 text-sm mb-6 line-clamp-2 leading-relaxed">{equb.description}</p>
                
                <div className="mt-auto pt-6 border-t border-dashed border-gray-100">
                    <div className="flex justify-between items-center mb-2">
                         <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Contribution</span>
                         <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Duration</span>
                    </div>
                    <div className="flex justify-between items-center mb-6">
                         <span className="text-xl font-bold text-brand-darkBlue">{equb.amountPerRound.toLocaleString()} <span className="text-xs text-gray-500 font-normal">ETB</span></span>
                         <span className="font-semibold text-gray-700">{equb.totalRounds} <span className="text-xs text-gray-500 font-normal">Rounds</span></span>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                             <div className="flex -space-x-2 overflow-hidden">
                                <div className="inline-block h-6 w-6 rounded-full ring-2 ring-white bg-gray-200"></div>
                                <div className="inline-block h-6 w-6 rounded-full ring-2 ring-white bg-gray-300"></div>
                             </div>
                             <span className="text-xs font-medium text-gray-500">{equb.currentParticipantsCount}/{equb.maxParticipants} Joined</span>
                        </div>
                        <button 
                            onClick={() => navigate(`/equb/${equb.id}`)}
                            className="w-8 h-8 rounded-full bg-brand-surface text-brand-blue flex items-center justify-center hover:bg-brand-blue hover:text-white transition-all"
                        >
                            <ArrowRight size={16} />
                        </button>
                    </div>
                </div>
              </div>
            </div>
          ))}
          
          {filteredEqubs.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
              <div className="bg-gray-100 p-4 rounded-full mb-4">
                  <Search className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">No Equbs found</h3>
              <p className="text-gray-500 max-w-sm mt-2">We couldn't find any Equbs matching your search. Try adjusting your filters or browse all.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default EqubDiscovery;