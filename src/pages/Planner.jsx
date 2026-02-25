import { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { PlusCircle, Trash2, CheckCircle } from 'lucide-react';

export default function Planner() {
  const { sessions, addSession, toggleComplete, deleteSession } = useStudy();
  const [formData, setFormData] = useState({ subject: '', topic: '', date: '', durationHours: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.subject || !formData.date) return;
    addSession(formData);
    setFormData({ subject: '', topic: '', date: '', durationHours: '' });
  };

  const upcomingSessions = sessions.filter(s => !s.isCompleted);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Add Session Form */}
      <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Plan Session</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
            <input type="text" required value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="e.g. Biology" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Topic</label>
            <input type="text" value={formData.topic} onChange={e => setFormData({...formData, topic: e.target.value})} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="e.g. Cell Structure" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input type="date" required value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Duration (Hours)</label>
            <input type="number" step="0.5" required value={formData.durationHours} onChange={e => setFormData({...formData, durationHours: e.target.value})} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="2" />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 transition-colors">
            <PlusCircle size={20} /> Add Session
          </button>
        </form>
      </div>

      {/* Upcoming Sessions List */}
      <div className="lg:col-span-2 space-y-4">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Upcoming Sessions</h3>
        {upcomingSessions.length === 0 ? (
          <p className="text-gray-500 bg-white p-6 rounded-xl border border-gray-100 text-center">No upcoming sessions. Time to plan!</p>
        ) : (
          upcomingSessions.map(session => (
            <div key={session.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between group hover:border-blue-200 transition-all">
              <div>
                <h4 className="font-bold text-gray-800">{session.subject} <span className="text-gray-400 font-normal text-sm">| {session.topic}</span></h4>
                <p className="text-sm text-gray-500 mt-1">{session.date} • {session.durationHours} hours</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => toggleComplete(session.id)} className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors" title="Mark as Done">
                  <CheckCircle size={24} />
                </button>
                <button onClick={() => deleteSession(session.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all" title="Delete">
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}