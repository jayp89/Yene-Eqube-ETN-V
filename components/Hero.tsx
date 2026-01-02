import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Users, Smartphone, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-brand-teal rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto pt-10 pb-20 sm:pt-16 sm:pb-24 lg:pb-32 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-brand-blue/30 bg-brand-blue/10 text-brand-blue text-xs font-bold tracking-wide uppercase mb-6">
                <span className="flex h-2 w-2 rounded-full bg-brand-blue mr-2"></span>
                The Future of Equb is Here
            </div>
            <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl font-heading leading-tight">
              <span className="block">Modernize your</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-teal pb-2">Financial Circle</span>
            </h1>
            <p className="mt-4 text-base text-gray-600 sm:mt-5 sm:text-xl lg:text-lg xl:text-xl leading-relaxed">
              Yene Equb brings the traditional Ethiopian savings model to the digital age. Secure, transparent, and accessible anywhere.
            </p>
            <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0">
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate('/browse')}
                  className="flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-bold rounded-full text-white bg-brand-blue hover:bg-brand-darkBlue md:text-lg transition-all shadow-lg shadow-brand-blue/30 transform hover:-translate-y-1"
                >
                  Find an Equb
                  <ArrowRight className="ml-2 -mr-1 w-5 h-5" />
                </button>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="flex items-center justify-center px-8 py-3.5 border-2 border-gray-200 text-base font-bold rounded-full text-gray-700 bg-white hover:bg-gray-50 hover:border-brand-blue/50 md:text-lg transition-all"
                >
                  Start Hosting
                </button>
              </div>
              <p className="mt-4 text-sm text-gray-400">
                Trusted by 5,000+ members • Secure Payments
              </p>
            </div>
          </div>

          {/* Hero Image / Visual */}
          <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
            <div className="relative mx-auto w-full rounded-2xl shadow-2xl lg:max-w-md overflow-hidden transform rotate-2 hover:rotate-0 transition-transform duration-500 border-4 border-white">
                <div className="absolute inset-0 bg-gradient-to-t from-brand-darkBlue/80 to-transparent z-10"></div>
                <img 
                    className="w-full h-full object-cover"
                    src="https://images.unsplash.com/photo-1577054946399-633054394980?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                    alt="Community Gathering"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-white">
                    <div className="flex items-center space-x-2 mb-2">
                        <div className="flex -space-x-2">
                            <img className="w-8 h-8 rounded-full border-2 border-white" src="https://i.pravatar.cc/100?u=a" alt=""/>
                            <img className="w-8 h-8 rounded-full border-2 border-white" src="https://i.pravatar.cc/100?u=b" alt=""/>
                            <img className="w-8 h-8 rounded-full border-2 border-white" src="https://i.pravatar.cc/100?u=c" alt=""/>
                        </div>
                        <span className="text-xs font-bold bg-white/20 backdrop-blur-md px-2 py-1 rounded-md">Active Now</span>
                    </div>
                    <p className="font-heading font-bold text-lg">Addis Business Group</p>
                    <p className="text-sm opacity-90">Round 3 of 12 • Payout next week</p>
                </div>
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl z-30 animate-bounce-slow hidden sm:block">
                <div className="flex items-center space-x-3">
                    <div className="bg-green-100 p-2 rounded-full text-green-600">
                        <ShieldCheck size={24} />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 font-semibold">Payment Secured</p>
                        <p className="font-bold text-gray-900">via EthSwitch</p>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Feature Strip */}
      <div className="bg-white border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex flex-col items-center text-center group">
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 text-brand-blue flex items-center justify-center mb-4 group-hover:bg-brand-blue group-hover:text-white transition-colors duration-300">
                        <Smartphone size={28} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Mobile First</h3>
                    <p className="text-sm text-gray-500 max-w-xs">Manage your Equb entirely from your phone. Integrated with Telebirr for instant payments.</p>
                </div>
                <div className="flex flex-col items-center text-center group">
                    <div className="w-14 h-14 rounded-2xl bg-teal-50 text-brand-teal flex items-center justify-center mb-4 group-hover:bg-brand-teal group-hover:text-white transition-colors duration-300">
                        <Zap size={28} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Automated Tracking</h3>
                    <p className="text-sm text-gray-500 max-w-xs">No more manual ledgers. Real-time updates on contributions, payouts, and penalties.</p>
                </div>
                <div className="flex flex-col items-center text-center group">
                    <div className="w-14 h-14 rounded-2xl bg-yellow-50 text-brand-accent flex items-center justify-center mb-4 group-hover:bg-brand-accent group-hover:text-white transition-colors duration-300">
                        <ShieldCheck size={28} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Trust & Safety</h3>
                    <p className="text-sm text-gray-500 max-w-xs">Identity verification and transparent rules ensure a secure environment for all.</p>
                </div>
            </div>
          </div>
      </div>
    </div>
  );
};

export default Hero;