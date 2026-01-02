import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createEqub } from '../services/store';

const CreateEqub: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    amountPerRound: 1000,
    totalRounds: 12,
    maxParticipants: 12,
    startDate: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await createEqub({
        ...formData,
        amountPerRound: Number(formData.amountPerRound),
        totalRounds: Number(formData.totalRounds),
        maxParticipants: Number(formData.maxParticipants)
    });
    setLoading(false);
    navigate('/dashboard');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-heading font-bold text-gray-900 mb-6">Create New Equb</h1>
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Equb Name</label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full border-gray-300 border rounded-md px-3 py-2 focus:ring-brand-blue focus:border-brand-blue"
            placeholder="e.g. Office Savings Circle"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            name="description"
            required
            value={formData.description}
            onChange={handleChange}
            className="w-full border-gray-300 border rounded-md px-3 py-2 focus:ring-brand-blue focus:border-brand-blue"
            rows={3}
            placeholder="Purpose of this Equb..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Amount per Round (ETB)</label>
            <input
              type="number"
              name="amountPerRound"
              required
              min="100"
              value={formData.amountPerRound}
              onChange={handleChange}
              className="w-full border-gray-300 border rounded-md px-3 py-2 focus:ring-brand-blue focus:border-brand-blue"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Max Participants</label>
            <input
              type="number"
              name="maxParticipants"
              required
              min="2"
              value={formData.maxParticipants}
              onChange={handleChange}
              className="w-full border-gray-300 border rounded-md px-3 py-2 focus:ring-brand-blue focus:border-brand-blue"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Total Rounds</label>
            <input
              type="number"
              name="totalRounds"
              required
              min="1"
              value={formData.totalRounds}
              onChange={handleChange}
              className="w-full border-gray-300 border rounded-md px-3 py-2 focus:ring-brand-blue focus:border-brand-blue"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
            <input
              type="date"
              name="startDate"
              required
              value={formData.startDate}
              onChange={handleChange}
              className="w-full border-gray-300 border rounded-md px-3 py-2 focus:ring-brand-blue focus:border-brand-blue"
            />
          </div>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-blue text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
          >
            {loading ? 'Creating...' : 'Create Equb'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateEqub;
