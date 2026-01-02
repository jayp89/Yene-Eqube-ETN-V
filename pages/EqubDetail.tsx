import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle, Clock, Shield, CreditCard, User as UserIcon, Calendar, ArrowLeft, Smartphone } from 'lucide-react';
import { Equb, Transaction, User, Penalty } from '../types';
import { getEqubDetails, joinEqub, processPayment, getTransactions, getPenalties, payPenalty } from '../services/store';

interface EqubDetailProps {
  user: User | null;
}

const EqubDetail: React.FC<EqubDetailProps> = ({ user }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [equb, setEqub] = useState<Equb | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [penalties, setPenalties] = useState<Penalty[]>([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [penaltyToPay, setPenaltyToPay] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      setLoading(true);
      const data = await getEqubDetails(id);
      if (data && user) {
        const txs = await getTransactions(user.id);
        const pens = await getPenalties(user.id);
        setTransactions(txs.filter(t => t.equbId === id));
        setPenalties(pens.filter(p => p.equbId === id));
      }
      setEqub(data || null);
      setLoading(false);
    };
    load();
  }, [id, user]);

  const handleJoin = async () => {
    if (!user) {
      alert("Please login to join");
      return;
    }
    if (equb) {
      setProcessing(true);
      const success = await joinEqub(equb.id, user.id);
      setProcessing(false);
      if (success) {
        // Refresh
        const updated = await getEqubDetails(equb.id);
        setEqub(updated || null);
      }
    }
  };

  const handlePayment = async (method: 'TELEBIRR' | 'ETHSWITCH') => {
    setProcessing(true);
    await processPayment(equb?.amountPerRound || 0, method);
    
    if (penaltyToPay) {
        await payPenalty(penaltyToPay);
        const pens = await getPenalties(user!.id);
        setPenalties(pens.filter(p => p.equbId === id));
        setPenaltyToPay(null);
    } else {
        alert("Payment Successful!");
    }
    
    setProcessing(false);
    setPaymentModalOpen(false);
  };

  if (loading) return <div className="min-h-screen flex justify-center items-center"><div className="w-12 h-12 border-4 border-brand-blue/20 border-t-brand-blue rounded-full animate-spin"></div></div>;
  if (!equb) return <div className="p-10 text-center">Equb not found</div>;

  const isParticipant = user && equb.participants.includes(user.id);
  const isHost = user && equb.hostId === user.id;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button onClick={() => navigate(-1)} className="mb-6 flex items-center text-gray-500 hover:text-brand-blue transition-colors font-medium">
        <ArrowLeft size={18} className="mr-2" /> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-blue to-brand-teal"></div>
                
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <div className="flex items-center space-x-3 mb-2">
                             <h1 className="text-3xl font-heading font-extrabold text-gray-900">{equb.name}</h1>
                             <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide border ${equb.status === 'OPEN' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-blue-50 text-brand-blue border-blue-100'}`}>
                                {equb.status}
                             </span>
                        </div>
                        <p className="text-gray-500 text-lg leading-relaxed">{equb.description}</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-t border-b border-gray-50">
                    <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Contribution</p>
                        <p className="text-xl font-bold text-brand-darkBlue">{equb.amountPerRound.toLocaleString()}<span className="text-xs font-normal text-gray-400"> ETB</span></p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Duration</p>
                        <p className="text-xl font-bold text-gray-800">{equb.totalRounds}<span className="text-xs font-normal text-gray-400"> Rnds</span></p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Members</p>
                        <p className="text-xl font-bold text-gray-800">{equb.currentParticipantsCount}<span className="text-xs font-normal text-gray-400">/{equb.maxParticipants}</span></p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Start Date</p>
                        <p className="text-xl font-bold text-gray-800">{new Date(equb.startDate).toLocaleDateString('en-US', {month: 'short', day: 'numeric'})}</p>
                    </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                    {!isParticipant ? (
                        <button 
                            onClick={handleJoin} 
                            disabled={processing}
                            className="flex-1 bg-brand-blue text-white py-3.5 rounded-xl font-bold hover:bg-brand-darkBlue transition-all shadow-lg shadow-brand-blue/30 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:transform-none"
                        >
                            {processing ? 'Joining...' : 'Join this Equb'}
                        </button>
                    ) : (
                        <button 
                            onClick={() => setPaymentModalOpen(true)}
                            className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-3.5 rounded-xl font-bold hover:shadow-lg hover:shadow-green-500/30 transition-all transform hover:-translate-y-0.5 flex justify-center items-center"
                        >
                            <CreditCard className="mr-2 w-5 h-5" /> Make Contribution
                        </button>
                    )}
                    
                    {isHost && (
                        <button className="flex-1 bg-gray-50 text-gray-700 border border-gray-200 py-3.5 rounded-xl font-bold hover:bg-gray-100 transition-all">
                            Host Settings
                        </button>
                    )}
                </div>
            </div>

            {/* Rules Section */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                 <h3 className="font-heading font-bold text-lg mb-6 flex items-center">
                    <Shield className="w-5 h-5 mr-2 text-brand-blue" />
                    Equb Rules & Agreement
                 </h3>
                 <div className="space-y-4">
                    <div className="flex">
                        <div className="flex-shrink-0 mr-4">
                            <div className="w-8 h-8 rounded-full bg-blue-50 text-brand-blue flex items-center justify-center font-bold text-sm">1</div>
                        </div>
                        <div>
                            <h4 className="text-sm font-bold text-gray-900">Regular Contributions</h4>
                            <p className="text-sm text-gray-500 mt-1">Members must contribute {equb.amountPerRound} ETB every round without delay.</p>
                        </div>
                    </div>
                    <div className="flex">
                        <div className="flex-shrink-0 mr-4">
                            <div className="w-8 h-8 rounded-full bg-blue-50 text-brand-blue flex items-center justify-center font-bold text-sm">2</div>
                        </div>
                        <div>
                            <h4 className="text-sm font-bold text-gray-900">Penalty Policy</h4>
                            <p className="text-sm text-gray-500 mt-1">Late payments incur a 5% penalty fee which goes to the community pot.</p>
                        </div>
                    </div>
                    <div className="flex">
                        <div className="flex-shrink-0 mr-4">
                            <div className="w-8 h-8 rounded-full bg-blue-50 text-brand-blue flex items-center justify-center font-bold text-sm">3</div>
                        </div>
                        <div>
                            <h4 className="text-sm font-bold text-gray-900">Payout Order</h4>
                            <p className="text-sm text-gray-500 mt-1">Payouts are determined by lottery at the beginning of the Equb cycle.</p>
                        </div>
                    </div>
                 </div>
            </div>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
            {/* Host Info */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Organized by</h3>
                <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
                        <img src={`https://i.pravatar.cc/150?u=${equb.hostId}`} alt="Host" className="w-full h-full object-cover"/>
                    </div>
                    <div>
                        <p className="font-bold text-gray-900">{equb.hostName}</p>
                        <div className="flex items-center text-xs text-green-600 mt-0.5">
                            <CheckCircle size={12} className="mr-1" /> Verified Host
                        </div>
                    </div>
                </div>
                <button className="w-full mt-4 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-50 transition">
                    Contact Host
                </button>
            </div>

            {/* Penalties Widget */}
            {isParticipant && penalties.length > 0 && (
                 <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
                    <h3 className="font-bold text-red-900 mb-4 flex items-center">
                        <div className="w-2 h-2 rounded-full bg-red-500 mr-2 animate-pulse"></div>
                        Outstanding Penalties
                    </h3>
                    <ul className="space-y-3">
                        {penalties.map(p => (
                             <li key={p.id} className="bg-red-50 rounded-lg p-3 border border-red-100">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-xs font-semibold text-red-800">{p.reason}</span>
                                    <span className="font-bold text-red-600">{p.amount} ETB</span>
                                </div>
                                {p.status === 'UNPAID' ? (
                                    <button 
                                        onClick={() => {
                                            setPenaltyToPay(p.id);
                                            setPaymentModalOpen(true);
                                        }}
                                        className="w-full mt-2 bg-red-600 text-white text-xs font-bold py-1.5 rounded hover:bg-red-700 transition"
                                    >
                                        Pay Now
                                    </button>
                                ) : (
                                    <div className="w-full mt-2 bg-green-100 text-green-700 text-xs font-bold py-1.5 rounded text-center">
                                        Paid
                                    </div>
                                )}
                             </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
      </div>

      {/* Payment Modal */}
      {paymentModalOpen && (
        <div className="fixed inset-0 bg-brand-darkBlue/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative">
                <button 
                    onClick={() => {
                        setPaymentModalOpen(false);
                        setPenaltyToPay(null);
                    }}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                >
                    <UserIcon size={20} className="rotate-45" /> {/* Using rotate for Close icon simulation or import X */}
                </button>

                <h3 className="text-2xl font-bold text-center mb-2">Secure Payment</h3>
                <p className="text-center text-gray-500 text-sm mb-8">
                    {penaltyToPay ? 'Settle Penalty Charge' : `Contribution for Round ${equb.currentRound + 1}`}
                </p>
                
                <div className="space-y-4">
                    <button 
                        onClick={() => handlePayment('TELEBIRR')}
                        disabled={processing}
                        className="group w-full border border-gray-200 p-4 rounded-xl flex items-center justify-between hover:border-brand-blue hover:bg-blue-50/50 transition-all duration-200"
                    >
                        <div className="flex items-center">
                             <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center mr-4 group-hover:bg-white transition-colors">
                                <Smartphone size={20} className="text-gray-600 group-hover:text-brand-blue" />
                             </div>
                             <div className="text-left">
                                 <span className="block font-bold text-gray-900">Telebirr</span>
                                 <span className="text-xs text-gray-500">Mobile Money</span>
                             </div>
                        </div>
                        <div className="w-5 h-5 rounded-full border-2 border-gray-300 group-hover:border-brand-blue"></div>
                    </button>

                    <button 
                        onClick={() => handlePayment('ETHSWITCH')}
                        disabled={processing}
                        className="group w-full border border-gray-200 p-4 rounded-xl flex items-center justify-between hover:border-brand-blue hover:bg-blue-50/50 transition-all duration-200"
                    >
                        <div className="flex items-center">
                             <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center mr-4 group-hover:bg-white transition-colors">
                                <CreditCard size={20} className="text-gray-600 group-hover:text-brand-blue" />
                             </div>
                             <div className="text-left">
                                 <span className="block font-bold text-gray-900">EthSwitch</span>
                                 <span className="text-xs text-gray-500">Bank Transfer</span>
                             </div>
                        </div>
                        <div className="w-5 h-5 rounded-full border-2 border-gray-300 group-hover:border-brand-blue"></div>
                    </button>
                </div>

                <div className="mt-8 flex justify-center">
                    <button 
                        onClick={() => {
                            setPaymentModalOpen(false);
                            setPenaltyToPay(null);
                        }}
                        disabled={processing}
                        className="text-gray-400 hover:text-gray-600 text-sm font-medium px-4 py-2 hover:bg-gray-100 rounded-lg transition"
                    >
                        Cancel Transaction
                    </button>
                </div>
                
                {processing && (
                    <div className="absolute inset-0 bg-white/90 rounded-2xl flex flex-col items-center justify-center z-10">
                        <div className="w-12 h-12 border-4 border-brand-blue/20 border-t-brand-blue rounded-full animate-spin mb-4"></div>
                        <p className="text-sm font-bold text-brand-blue">Processing Payment...</p>
                        <p className="text-xs text-gray-500 mt-1">Please wait, do not close this window.</p>
                    </div>
                )}
            </div>
        </div>
      )}
    </div>
  );
};

export default EqubDetail;