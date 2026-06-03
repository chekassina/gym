import React from 'react';
import { 
  Users, Activity, DollarSign, UserPlus, ArrowUpRight, 
  ArrowDownRight, Calendar as CalendarIcon, Clock, ChevronRight,
  UserPlus2, CreditCard, MessageCircle, MoreHorizontal,
  Bot, Sparkles, Store, ShoppingBag, Box, Dumbbell, Star, ShoppingCart, CheckCircle
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { 
  DASHBOARD_STATS, REVENUE_DATA, MEMBERSHIP_STATUS_DATA, 
  UPCOMING_CLASSES, RECENT_CHECKINS, TOP_TRAINERS, EXPIRING_MEMBERSHIPS,
  ECOMMERCE_ACTIVITY, MARKETPLACE_VENDORS, NUTRITION_STATS
} from '../data/mockData';

const iconMap: Record<string, React.ElementType> = {
  Users, Activity, DollarSign, UserPlus, Store, ShoppingBag, Box, Dumbbell
};

export default function Dashboard() {
  return (
    <div className="space-y-6 pb-8">
      {/* Date & Global Actions */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="text-sm font-medium text-slate-600 flex items-center gap-2">
          <CalendarIcon className="w-4 h-4 text-indigo-600" />
          May 20 - May 26, 2024
        </div>
        <div className="flex items-center gap-4 hidden sm:flex">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            Check-ins Today: 245
          </div>
          <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors">
            View attendance
          </button>
        </div>
      </div>

      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {DASHBOARD_STATS.map((stat, i) => {
          const Icon = iconMap[stat.icon];
          return (
            <Card key={i}>
              <CardContent className="p-4 flex items-center">
                <div className="flex-1 w-full">
                  <div className="flex justify-between items-start mb-2 w-full">
                    <div className="flex items-center gap-2">
                       <div className={`w-6 h-6 rounded flex items-center justify-center shrink-0 ${
                          i % 4 === 0 ? 'bg-indigo-100 text-indigo-600' :
                          i % 4 === 1 ? 'bg-emerald-100 text-emerald-600' :
                          i % 4 === 2 ? 'bg-blue-100 text-blue-600' :
                          'bg-orange-100 text-orange-600'
                        }`}>
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                       <span className="text-xs font-medium text-slate-500">{stat.label}</span>
                    </div>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${stat.isPositive ? 'text-emerald-600 bg-emerald-50' : 'text-red-600 bg-red-50'}`}>
                      {stat.trend}
                    </span>
                  </div>
                  <h4 className="text-2xl mt-1 font-bold text-slate-800">{stat.value}</h4>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Overview Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex flex-col">
              <CardTitle className="text-xs font-bold text-slate-800 uppercase tracking-wider">Revenue Overview</CardTitle>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-2xl font-bold text-slate-800">$24,560</span>
                <span className="text-sm font-medium text-emerald-500 flex items-center">
                  <ArrowUpRight className="w-3 h-3 mr-0.5" /> +12.5% vs last month
                </span>
              </div>
            </div>
            <select className="text-sm bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 outline-none font-medium text-slate-700">
              <option>This Week</option>
              <option>This Month</option>
              <option>This Year</option>
            </select>
          </CardHeader>
          <CardContent>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={REVENUE_DATA} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} tickFormatter={(val) => `$${val/1000}K`} />
                  <RechartsTooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
                  />
                  <Line type="monotone" dataKey="total" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4, fill: '#4f46e5', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Membership Status Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xs font-bold text-slate-800 uppercase tracking-wider">Membership Status</CardTitle>
            <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">View all</button>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center p-0 pb-6">
            <div className="h-[200px] w-full relative pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={MEMBERSHIP_STATUS_DATA}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                  >
                    {MEMBERSHIP_STATUS_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    formatter={(value: number) => [value, 'Members']}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-4">
                <span className="text-2xl font-bold text-slate-800">1,248</span>
                <span className="text-xs text-slate-500 font-medium">Total</span>
              </div>
            </div>
            <div className="w-full px-6 mt-2">
              <div className="space-y-3">
                {MEMBERSHIP_STATUS_DATA.map((status) => (
                  <div key={status.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: status.color }}></div>
                      <span className="font-medium text-slate-600">{status.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-800">{status.value}</span>
                      <span className="text-slate-400 text-xs w-10 text-right">
                        ({((status.value / 1248) * 100).toFixed(1)}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Recent Check-ins */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-xs font-bold text-slate-800 uppercase tracking-wider">Recent Check-ins</CardTitle>
            <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">View all</button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-100">
              {RECENT_CHECKINS.map((checkin) => (
                <div key={checkin.id} className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <img src={checkin.avatar} alt={checkin.name} className="w-10 h-10 rounded-full bg-slate-100" />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{checkin.name}</p>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3" /> {checkin.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Trainers */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-xs font-bold text-slate-800 uppercase tracking-wider">Top Trainers</CardTitle>
            <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">View all</button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-100">
              {TOP_TRAINERS.map((trainer, i) => (
                <div key={trainer.id} className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      i === 0 ? 'bg-amber-100 text-amber-600' :
                      i === 1 ? 'bg-slate-200 text-slate-600' :
                      i === 2 ? 'bg-orange-100 text-orange-600' :
                      'text-slate-400'
                    }`}>
                      {i + 1}
                    </div>
                    <img src={trainer.avatar} alt={trainer.name} className="w-8 h-8 rounded-full bg-slate-100" />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{trainer.name}</p>
                      <p className="text-xs text-slate-500">{trainer.clients} Clients</p>
                    </div>
                  </div>
                  <div className="text-sm font-bold text-slate-800">{trainer.revenue}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Expiring Memberships */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-xs font-bold text-slate-800 uppercase tracking-wider">Expiring Soon</CardTitle>
            <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">View all</button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-100">
              {EXPIRING_MEMBERSHIPS.map((member) => (
                <div key={member.id} className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full bg-slate-100" />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{member.name}</p>
                      <p className="text-xs text-slate-500">{member.date}</p>
                    </div>
                  </div>
                  <button className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2.5 py-1.5 rounded hover:bg-indigo-100 transition-colors">
                    Renew
                  </button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions & Upcoming Classes */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="bg-[#1e1b4b] shadow-xl shadow-indigo-900/10 border-none text-white">
            <CardHeader className="border-white/5">
              <CardTitle className="text-xs font-bold text-white uppercase tracking-wider">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3 flex-1">
              <button className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/10 border border-white/5 hover:bg-white/20 transition-all group">
                <UserPlus2 className="w-5 h-5 text-white mb-2 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold text-white tracking-wider">Add Member</span>
              </button>
              <button className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/10 border border-white/5 hover:bg-white/20 transition-all group">
                <CreditCard className="w-5 h-5 text-white mb-2 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold text-white tracking-wider">New Plan</span>
              </button>
              <button className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/10 border border-white/5 hover:bg-white/20 transition-all group">
                <DollarSign className="w-5 h-5 text-white mb-2 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold text-white tracking-wider">Payment</span>
              </button>
              <button className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/10 border border-white/5 hover:bg-white/20 transition-all group">
                <MessageCircle className="w-5 h-5 text-white mb-2 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold text-white tracking-wider">Message</span>
              </button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="py-3">
              <CardTitle className="text-xs font-bold text-slate-800 uppercase tracking-wider">Upcoming Classes</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-100">
                {UPCOMING_CLASSES.slice(0, 3).map((cls) => (
                  <div key={cls.id} className="flex items-center justify-between p-3.5 hover:bg-slate-50 transition-colors">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{cls.name}</p>
                      <p className="text-xs text-slate-500">{cls.time}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-slate-700">{cls.enrolled}/{cls.capacity}</p>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider">Booked</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Marketplace & Commerce Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* E-Commerce Recent Orders */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2"><ShoppingBag className="w-4 h-4 text-indigo-600" /> Store Activity</CardTitle>
            <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">View Store</button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-100">
              {ECOMMERCE_ACTIVITY.map((activity) => (
                <div key={activity.id} className="flex flex-col p-4 hover:bg-slate-50 transition-colors">
                    <div className="flex justify-between items-start mb-1.5">
                      <span className="text-sm font-semibold text-slate-900">{activity.item}</span>
                      <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border ${
                        activity.status === 'Alert' ? 'bg-red-50 text-red-600 border-red-200' : 
                        activity.status === 'Processing' ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-emerald-50 text-emerald-600 border-emerald-200'
                      }`}>{activity.status}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-slate-500 font-medium">
                      <span className="flex items-center gap-1.5"><ShoppingCart className="w-3.5 h-3.5 text-slate-400" /> {activity.action}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {activity.time}</span>
                    </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Marketplace Vendors */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2"><Store className="w-4 h-4 text-indigo-600" /> Top Vendors</CardTitle>
            <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">Marketplace</button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-100">
                {MARKETPLACE_VENDORS.map((vendor, i) => (
                  <div key={vendor.id} className="flex justify-between items-center p-4 hover:bg-slate-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm border border-indigo-100">{i+1}</div>
                        <div>
                            <p className="text-sm font-semibold text-slate-800">{vendor.name}</p>
                            <p className="text-xs text-slate-500 font-medium">{vendor.category}</p>
                        </div>
                      </div>
                      <div className="text-sm font-bold text-slate-800">{vendor.sales}</div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        {/* Nutrition Services */}
        <Card className="lg:col-span-1">
            <CardHeader>
            <CardTitle className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2"><CheckCircle className="w-4 h-4 text-indigo-600" /> Nutrition Services</CardTitle>
            <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">Diet Plans</button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-100">
                {NUTRITION_STATS.map((nutritionist) => (
                  <div key={nutritionist.id} className="flex justify-between items-center p-4 hover:bg-slate-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <img src={nutritionist.avatar} alt={nutritionist.nutritionist} className="w-9 h-9 rounded-full bg-slate-100 ring-2 ring-white shadow-sm" />
                        <div>
                            <p className="text-sm font-semibold text-slate-800">{nutritionist.nutritionist}</p>
                            <p className="text-xs text-slate-500 font-medium">{nutritionist.clients} Active Clients</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm font-bold text-slate-800 bg-slate-50 px-2 py-1 rounded-md border border-slate-200">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        {nutritionist.rating}
                      </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Promos & AI Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-gradient-to-br from-indigo-800 to-indigo-950 rounded-2xl p-6 text-white relative overflow-hidden flex flex-col justify-between min-h-[160px]">
          <div className="relative z-10">
            <h3 className="text-lg font-bold mb-1">Grow Your Gym Business</h3>
            <p className="text-indigo-200 text-sm mb-4 max-w-[200px]">Discover new ways to grow your membership and increase revenue.</p>
          </div>
          <button className="bg-white text-indigo-900 px-4 py-2 rounded-lg text-sm font-semibold self-start hover:bg-indigo-50 transition-colors z-10 shadow-sm">
            Explore Insights
          </button>
          
          {/* Abstract background shapes */}
          <div className="absolute right-0 bottom-0 w-32 h-32 bg-indigo-500/20 rounded-tl-full blur-2xl"></div>
          <div className="absolute -right-4 -bottom-4 opacity-50 z-0">
            <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-300/30 w-32 h-32">
              <path d="m3.3 7 8.7 5 8.7-5"></path>
              <path d="M12 22V12"></path>
              <path d="m5.2 7.1 2.8 1.6"></path>
              <path d="m5.2 16.9 2.8-1.6"></path>
              <path d="m16 9.3 2.8-1.6"></path>
              <path d="m16 14.7 2.8 1.6"></path>
              <polygon points="12 2 20.7 7 20.7 17 12 22 3.3 17 3.3 7 12 2"></polygon>
            </svg>
          </div>
        </div>

        <div className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm relative overflow-hidden">
          <div className="relative z-10 w-2/3">
            <h3 className="text-lg font-bold text-slate-800 mb-1">Marketplace</h3>
            <p className="text-slate-500 text-sm mb-4">Explore products, supplements, and equipment for your gym and members.</p>
          </div>
          <button className="text-indigo-600 bg-indigo-50 px-4 py-2 rounded-lg text-sm font-semibold self-start hover:bg-indigo-100 transition-colors z-10">
            Visit Marketplace
          </button>
          <div className="absolute right-2 bottom-2 text-slate-100 z-0 opacity-50">
            <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor" stroke="none" className="w-24 h-24 text-slate-200">
               <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
               <line x1="3" y1="6" x2="21" y2="6"></line>
               <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
          </div>
        </div>

        <div className="lg:col-span-1 bg-indigo-50/50 border border-indigo-100 rounded-2xl p-6 flex flex-col justify-between shadow-sm relative overflow-hidden">
           <div className="flex items-start gap-4 z-10">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl shadow-sm flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-indigo-900 mb-1 tracking-tight">AI Insights</h3>
                <p className="text-indigo-700 text-[11px] mb-4 leading-relaxed">Get AI-powered insights and recommendations for your gym's growth based on real-time data.</p>
              </div>
           </div>
          <button className="bg-indigo-600 text-white px-4 py-2.5 rounded-xl text-[11px] font-bold self-start hover:bg-indigo-700 transition-colors z-10 shadow-sm w-full sm:w-auto text-center transform hover:scale-[1.02] active:scale-[0.98]">
            <span className="flex items-center justify-center gap-2">
               <Sparkles className="w-3.5 h-3.5" /> Ask AI Assistant
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
