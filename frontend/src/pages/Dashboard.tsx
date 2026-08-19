import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { session, user } = useAuth();
  const navigate = useNavigate();
  const [totalChats, setTotalChats] = useState(0);

  useEffect(() => {
    const fetchStats = async () => {
      if (!session) return;
      try {
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/conversations/stats`, {
          headers: {
            'Authorization': `Bearer ${session.access_token}`
          }
        });
        if (res.ok) {
          const data = await res.json();
          setTotalChats(data.total);
        }
      } catch (err) {
        console.error('Failed to fetch stats', err);
      }
    };
    fetchStats();
  }, [session]);

  const userName = user?.user_metadata?.full_name || 'User';

  return (
    <div className="flex-1 p-8 overflow-y-auto">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {userName}! 👋</h1>
          <p className="text-gray-500">Ready to AskFlow AI today? Let's dive in.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Stats Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
              <MessageSquare size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total Conversations</p>
              <p className="text-3xl font-bold text-gray-900">{totalChats}</p>
            </div>
          </div>

          {/* Action Card */}
          <div 
            onClick={() => navigate('/chat')}
            className="bg-indigo-600 rounded-2xl p-6 shadow-sm cursor-pointer hover:bg-indigo-700 transition-colors flex items-center justify-between text-white group"
          >
            <div>
              <p className="text-lg font-semibold mb-1">Start New Chat</p>
              <p className="text-indigo-200 text-sm">Ask questions, generate content, and more.</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Plus size={24} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
