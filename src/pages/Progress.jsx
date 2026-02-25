import { useStudy } from '../context/StudyContext';
import { CheckCircle2 } from 'lucide-react';

export default function Progress() {
  const { sessions } = useStudy();
  const completedSessions = sessions.filter(s => s.isCompleted).sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h2 className="text-3xl font-bold text-gray-800">Study History</h2>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {completedSessions.length === 0 ? (
          <p className="p-8 text-center text-gray-500">You haven't completed any sessions yet.</p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {completedSessions.map(session => (
              <li key={session.id} className="p-4 flex items-start gap-4 hover:bg-gray-50 transition-colors">
                <div className="mt-1">
                  <CheckCircle2 className="text-green-500" size={24} />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800 text-lg">{session.subject}</h4>
                  <p className="text-gray-600">{session.topic}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                    <span className="bg-gray-100 px-2 py-1 rounded-md">{session.date}</span>
                    <span>{session.durationHours} hours logged</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}