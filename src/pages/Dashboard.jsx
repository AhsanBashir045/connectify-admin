import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { Users2, Building2, Sparkles, Target, Clock9, Flame } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalBrands: 0,
    totalInfluencers: 0,
    totalCampaigns: 0,
    pendingCampaigns: 0,
    activeCampaigns: 0
  });
  const [recentCampaigns, setRecentCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [usersRes, campaignsRes] = await Promise.all([
        api.get('/admin/users'),
        api.get('/admin/campaigns?limit=5')
      ]);

      const users = usersRes.data.data || [];
      const campaigns = campaignsRes.data.data || [];

      const brands = users.filter(user => user.role === 'brand');
      const influencers = users.filter(user => user.role === 'influencer');
      const pendingCampaigns = campaigns.filter(camp => camp.status === 'pending');
      const activeCampaigns = campaigns.filter(camp => camp.status === 'active');

      setStats({
        totalUsers: users.length,
        totalBrands: brands.length,
        totalInfluencers: influencers.length,
        totalCampaigns: campaigns.length,
        pendingCampaigns: pendingCampaigns.length,
        activeCampaigns: activeCampaigns.length
      });

      setRecentCampaigns(campaigns.slice(0, 5));
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-white/90 p-6 shadow-lg shadow-indigo-900/5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-indigo-400">Connectify Admin</p>
            <h1 className="text-3xl font-semibold text-slate-900">Unified performance dashboard</h1>
            <p className="text-sm text-slate-500">Track growth, approvals and campaign momentum at a glance.</p>
          </div>
          <div className="flex gap-3">
            <button className="rounded-2xl border border-slate-200/60 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600">Export summary</button>
            <button className="rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30">Create campaign</button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Total Users"
          value={stats.totalUsers}
          description="Creators + brands"
          accent="from-sky-500 to-indigo-500"
          Icon={Users2}
        />
        <StatCard
          title="Brands"
          value={stats.totalBrands}
          description="Active partners"
          accent="from-emerald-500 to-lime-500"
          Icon={Building2}
        />
        <StatCard
          title="Influencers"
          value={stats.totalInfluencers}
          description="Verified talents"
          accent="from-fuchsia-500 to-purple-500"
          Icon={Sparkles}
        />
        <StatCard
          title="Total Campaigns"
          value={stats.totalCampaigns}
          description="Published briefings"
          accent="from-orange-500 to-amber-500"
          Icon={Target}
        />
        <StatCard
          title="Pending Campaigns"
          value={stats.pendingCampaigns}
          description="Awaiting approval"
          accent="from-yellow-400 to-amber-500"
          Icon={Clock9}
        />
        <StatCard
          title="Active Campaigns"
          value={stats.activeCampaigns}
          description="Live collabs"
          accent="from-rose-500 to-red-500"
          Icon={Flame}
        />
      </div>

      {/* Recent Campaigns */}
      <div className="rounded-3xl bg-white/90 p-6 shadow-lg shadow-slate-200/60">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-indigo-400">Pipeline</p>
            <h2 className="text-lg font-semibold text-slate-900">Recent Campaigns</h2>
          </div>
          <button className="text-sm font-medium text-indigo-600">View all</button>
        </div>
        <div className="overflow-hidden rounded-2xl border border-slate-100">
          <ul className="divide-y divide-slate-50">
            {recentCampaigns.map((campaign) => (
              <li key={campaign._id}>
                <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 to-transparent text-indigo-600">
                      <span className="text-lg font-semibold">{campaign.title.charAt(0).toUpperCase()}</span>
                    </div>
                    <div>
                      <p className="text-base font-semibold text-slate-900">{campaign.title}</p>
                      <p className="text-sm text-slate-500">Budget: ${campaign.budget} • {campaign.category}</p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize
                    ${campaign.status === 'active' ? 'bg-emerald-50 text-emerald-600' : ''}
                    ${campaign.status === 'pending' ? 'bg-amber-50 text-amber-600' : ''}
                    ${campaign.status === 'completed' ? 'bg-indigo-50 text-indigo-600' : ''}
                  `}>
                    {campaign.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, description, accent, Icon }) => {
  return (
    <div className="rounded-3xl border border-white/60 bg-white/90 p-5 shadow-lg shadow-slate-200/60">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="text-3xl font-semibold text-slate-900">{value}</p>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400 mt-1">{description}</p>
        </div>
        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} text-white shadow-inner shadow-black/10`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;