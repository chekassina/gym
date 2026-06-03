import React, { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Search, Plus, Filter, Download, MoreHorizontal, Edit2, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';

const MODULE_CONFIGS: Record<string, { title: string; columns: string[]; data: any[] }> = {
  members: {
    title: 'Members',
    columns: ['Name', 'Email', 'Plan', 'Join Date', 'Status'],
    data: [
      { id: 1, Name: 'Sarah Williams', Email: 'sarah.w@example.com', Plan: 'Pro Plan', 'Join Date': '2023-01-15', Status: 'Active' },
      { id: 2, Name: 'James Wilson', Email: 'james.w@example.com', Plan: 'Basic Plan', 'Join Date': '2023-03-22', Status: 'Active' },
      { id: 3, Name: 'Robert Johnson', Email: 'robert.j@example.com', Plan: 'Premium Plan', 'Join Date': '2022-11-10', Status: 'Pending' },
      { id: 4, Name: 'Emily Davis', Email: 'emily.d@example.com', Plan: 'Basic Plan', 'Join Date': '2023-05-05', Status: 'Inactive' },
      { id: 5, Name: 'Michael Brown', Email: 'michael.b@example.com', Plan: 'Pro Plan', 'Join Date': '2022-08-19', Status: 'Active' },
    ]
  },
  'leads-crm': {
    title: 'Leads & CRM',
    columns: ['Lead Name', 'Source', 'Probability', 'Next Contact', 'Status'],
    data: [
      { id: 1, 'Lead Name': 'John Smith', Source: 'Website', Probability: '80%', 'Next Contact': 'Today', Status: 'Hot' },
      { id: 2, 'Lead Name': 'Alice Wonderland', Source: 'Referral', Probability: '50%', 'Next Contact': 'Tomorrow', Status: 'Warm' },
      { id: 3, 'Lead Name': 'David Copper', Source: 'Walk-in', Probability: '20%', 'Next Contact': 'May 30', Status: 'Cold' },
    ]
  },
  classes: {
    title: 'Classes',
    columns: ['Class Name', 'Instructor', 'Schedule', 'Capacity', 'Status'],
    data: [
      { id: 1, 'Class Name': 'Yoga Flow', Instructor: 'Sarah Chen', Schedule: 'Mon, Wed 7:00 AM', Capacity: '15/20', Status: 'Active' },
      { id: 2, 'Class Name': 'HIIT Training', Instructor: 'Mike Tyson', Schedule: 'Tue, Thu 6:00 PM', Capacity: '25/25', Status: 'Full' },
      { id: 3, 'Class Name': 'Zumba Dance', Instructor: 'Elena G.', Schedule: 'Fri 5:00 PM', Capacity: '10/30', Status: 'Active' },
    ]
  },
  trainers: {
    title: 'Trainers',
    columns: ['Trainer Name', 'Specialty', 'Clients', 'Rating', 'Status'],
    data: [
      { id: 1, 'Trainer Name': 'Alex Rivera', Specialty: 'Weightlifting', Clients: 14, Rating: '4.9', Status: 'Active' },
      { id: 2, 'Trainer Name': 'Sarah Chen', Specialty: 'Yoga', Clients: 22, Rating: '4.8', Status: 'Active' },
      { id: 3, 'Trainer Name': 'Mike Tyson', Specialty: 'Boxing', Clients: 8, Rating: '4.7', Status: 'Active' },
    ]
  },
  inventory: {
    title: 'Inventory',
    columns: ['Item Name', 'Category', 'Stock', 'Unit Price', 'Status'],
    data: [
      { id: 1, 'Item Name': 'Whey Protein Isolate', Category: 'Supplements', Stock: 12, 'Unit Price': '$45.00', Status: 'Low Stock' },
      { id: 2, 'Item Name': 'Resistance Bands Set', Category: 'Equipment', Stock: 45, 'Unit Price': '$20.00', Status: 'In Stock' },
      { id: 3, 'Item Name': 'Yoga Mat Premium', Category: 'Equipment', Stock: 8, 'Unit Price': '$35.00', Status: 'Low Stock' },
    ]
  },
  memberships: {
    title: 'Memberships',
    columns: ['Plan Name', 'Billing Cycle', 'Price', 'Active Subscribers', 'Status'],
    data: [
      { id: 1, 'Plan Name': 'Basic Plan', 'Billing Cycle': 'Monthly', Price: '$29.99', 'Active Subscribers': 450, Status: 'Active' },
      { id: 2, 'Plan Name': 'Pro Plan', 'Billing Cycle': 'Monthly', Price: '$49.99', 'Active Subscribers': 612, Status: 'Active' },
      { id: 3, 'Plan Name': 'Premium Plan', 'Billing Cycle': 'Yearly', Price: '$499.99', 'Active Subscribers': 186, Status: 'Active' },
    ]
  },
  employees: {
    title: 'Employees',
    columns: ['Name', 'Role', 'Department', 'Hire Date', 'Status'],
    data: [
      { id: 1, Name: 'Marcus Johnson', Role: 'Manager', Department: 'Operations', 'Hire Date': '2021-02-15', Status: 'Active' },
      { id: 2, Name: 'Emma Torres', Role: 'Front Desk', Department: 'Customer Service', 'Hire Date': '2023-06-01', Status: 'Active' },
      { id: 3, Name: 'Liam Smith', Role: 'Maintenance', Department: 'Facilities', 'Hire Date': '2022-11-20', Status: 'On Leave' },
    ]
  },
  'personal-training': {
    title: 'Personal Training',
    columns: ['Client', 'Trainer', 'Session Date', 'Duration', 'Status'],
    data: [
      { id: 1, Client: 'James Wilson', Trainer: 'Alex Rivera', 'Session Date': 'Today, 4:00 PM', Duration: '60 min', Status: 'Scheduled' },
      { id: 2, Client: 'Sarah Williams', Trainer: 'Sarah Chen', 'Session Date': 'Tomorrow, 8:00 AM', Duration: '45 min', Status: 'Scheduled' },
      { id: 3, Client: 'Michael Brown', Trainer: 'Mike Tyson', 'Session Date': 'Yesterday, 5:00 PM', Duration: '60 min', Status: 'Completed' },
    ]
  },
  workouts: {
    title: 'Workouts',
    columns: ['Workout Name', 'Target Area', 'Difficulty', 'Popularity', 'Status'],
    data: [
      { id: 1, 'Workout Name': 'Full Body Blast', 'Target Area': 'Full Body', Difficulty: 'Intermediate', Popularity: 'High', Status: 'Published' },
      { id: 2, 'Workout Name': 'Core Crusher', 'Target Area': 'Abs/Core', Difficulty: 'Advanced', Popularity: 'Medium', Status: 'Published' },
      { id: 3, 'Workout Name': 'Beginner Basics', 'Target Area': 'Full Body', Difficulty: 'Beginner', Popularity: 'High', Status: 'Published' },
    ]
  },
  nutrition: {
    title: 'Nutrition',
    columns: ['Plan Name', 'Focus', 'Calories/Day', 'Active Clients', 'Status'],
    data: [
      { id: 1, 'Plan Name': 'Weight Loss Pro', Focus: 'Fat Loss', 'Calories/Day': '1800', 'Active Clients': 124, Status: 'Active' },
      { id: 2, 'Plan Name': 'Muscle Builder', Focus: 'Hypertrophy', 'Calories/Day': '3200', 'Active Clients': 86, Status: 'Active' },
      { id: 3, 'Plan Name': 'Lean Maintenance', Focus: 'Maintenance', 'Calories/Day': '2400', 'Active Clients': 215, Status: 'Active' },
    ]
  },
  attendance: {
    title: 'Attendance',
    columns: ['Member', 'Check-in Time', 'Facility Area', 'Duration', 'Status'],
    data: [
      { id: 1, Member: 'John Doe', 'Check-in Time': 'Today, 08:15 AM', 'Facility Area': 'Cardio Zone', Duration: '45 mins', Status: 'Present' },
      { id: 2, Member: 'Jane Smith', 'Check-in Time': 'Today, 09:30 AM', 'Facility Area': 'Free Weights', Duration: 'Active', Status: 'Present' },
      { id: 3, Member: 'Mark Johnson', 'Check-in Time': 'Yesterday, 18:00 PM', 'Facility Area': 'Studio 1', Duration: '60 mins', Status: 'Completed' },
    ]
  },
  marketing: {
    title: 'Marketing',
    columns: ['Campaign Name', 'Platform', 'Budget', 'Conversion Rate', 'Status'],
    data: [
      { id: 1, 'Campaign Name': 'Summer Promo 2024', Platform: 'Instagram', Budget: '$1,500', 'Conversion Rate': '4.2%', Status: 'Active' },
      { id: 2, 'Campaign Name': 'New Year Resolution', Platform: 'Facebook', Budget: '$3,000', 'Conversion Rate': '8.5%', Status: 'Completed' },
      { id: 3, 'Campaign Name': 'Referral Bonus', Platform: 'Email', Budget: '$500', 'Conversion Rate': '12.1%', Status: 'Active' },
    ]
  },
  'sales-pos': {
    title: 'Sales & POS',
    columns: ['Transaction ID', 'Customer', 'Items', 'Total Amount', 'Status'],
    data: [
      { id: 1, 'Transaction ID': 'TRX-9901', Customer: 'Sarah Williams', Items: 'Water, Protein Bar', 'Total Amount': '$8.50', Status: 'Completed' },
      { id: 2, 'Transaction ID': 'TRX-9902', Customer: 'Walk-in', Items: 'Day Pass', 'Total Amount': '$15.00', Status: 'Completed' },
      { id: 3, 'Transaction ID': 'TRX-9903', Customer: 'Mike Tyson', Items: 'Boxing Gloves', 'Total Amount': '$45.00', Status: 'Refunded' },
    ]
  },
  payments: {
    title: 'Payments',
    columns: ['Invoice ID', 'Member', 'Description', 'Amount', 'Status'],
    data: [
      { id: 1, 'Invoice ID': 'INV-2024-05-01', Member: 'Robert Johnson', Description: 'Premium Plan - Monthly', Amount: '$49.99', Status: 'Paid' },
      { id: 2, 'Invoice ID': 'INV-2024-05-02', Member: 'Emily Davis', Description: 'Basic Plan - Monthly', Amount: '$29.99', Status: 'Overdue' },
      { id: 3, 'Invoice ID': 'INV-2024-05-03', Member: 'Alex Rivera', Description: 'Personal Training (5 Sessions)', Amount: '$250.00', Status: 'Pending' },
    ]
  },
  finance: {
    title: 'Finance',
    columns: ['Record Date', 'Category', 'Description', 'Amount', 'Type'],
    data: [
      { id: 1, 'Record Date': '2024-05-25', Category: 'Revenue', Description: 'Daily POS Sales', Amount: '+$1,245.50', Type: 'Income' },
      { id: 2, 'Record Date': '2024-05-24', Category: 'Expense', Description: 'Equipment Maintenance', Amount: '-$450.00', Type: 'Expense' },
      { id: 3, 'Record Date': '2024-05-24', Category: 'Revenue', Description: 'Membership Renewals', Amount: '+$3,400.00', Type: 'Income' },
    ]
  },
  ecommerce: {
    title: 'E-Commerce Store',
    columns: ['Order ID', 'Customer', 'Products', 'Total', 'Status'],
    data: [
      { id: 1, 'Order ID': 'ORD-501', Customer: 'Jane Miller', Products: 'Whey Protein (Vanilla)', Total: '$45.00', Status: 'Shipped' },
      { id: 2, 'Order ID': 'ORD-502', Customer: 'Tom Harris', Products: 'Resistance Bands, Yoga Mat', Total: '$55.00', Status: 'Processing' },
      { id: 3, 'Order ID': 'ORD-503', Customer: 'Lucy Grant', Products: 'Pre-workout', Total: '$30.00', Status: 'Delivered' },
    ]
  },
  marketplace: {
    title: 'Fitness Marketplace',
    columns: ['Vendor Name', 'Category', 'Total Sales', 'Rating', 'Status'],
    data: [
      { id: 1, 'Vendor Name': 'Optimum Nutrition', Category: 'Supplements', 'Total Sales': '$12,450', Rating: '4.9', Status: 'Active' },
      { id: 2, 'Vendor Name': 'GymShark', Category: 'Apparel', 'Total Sales': '$8,320', Rating: '4.8', Status: 'Active' },
      { id: 3, 'Vendor Name': 'Rogue Fitness', Category: 'Equipment', 'Total Sales': '$15,600', Rating: '4.9', Status: 'Active' },
    ]
  },
  reports: {
    title: 'Reports & Analytics',
    columns: ['Report Name', 'Generated Date', 'Type', 'Size', 'Status'],
    data: [
      { id: 1, 'Report Name': 'Monthly Revenue Summary', 'Generated Date': '2024-05-01', Type: 'PDF', Size: '2.4 MB', Status: 'Ready' },
      { id: 2, 'Report Name': 'Member Churn Analysis', 'Generated Date': '2024-05-15', Type: 'Excel', Size: '1.1 MB', Status: 'Ready' },
      { id: 3, 'Report Name': 'Trainer Performance Q1', 'Generated Date': '2024-04-01', Type: 'PDF', Size: '3.5 MB', Status: 'Ready' },
    ]
  },
  'ai-assistant': {
    title: 'AI Assistant Queries',
    columns: ['Query ID', 'Topic', 'User', 'Date', 'Status'],
    data: [
      { id: 1, 'Query ID': 'Q-001', Topic: 'Predict retention rate for next month', User: 'Admin', Date: '2024-05-28', Status: 'Completed' },
      { id: 2, 'Query ID': 'Q-002', Topic: 'Generate marketing copy for summer promo', User: 'Marketing Dept', Date: '2024-05-27', Status: 'Completed' },
      { id: 3, 'Query ID': 'Q-003', Topic: 'Analyze low attendance classes', User: 'Admin', Date: '2024-05-26', Status: 'Completed' },
    ]
  },
  settings: {
    title: 'System Settings Logs',
    columns: ['Log ID', 'Module', 'Action', 'User', 'Date'],
    data: [
      { id: 1, 'Log ID': 'LOG-1', Module: 'Billing', Action: 'Updated tax rate', User: 'Admin', Date: '2024-05-20' },
      { id: 2, 'Log ID': 'LOG-2', Module: 'Users', Action: 'Added new role "Trainer"', User: 'Admin', Date: '2024-05-18' },
      { id: 3, 'Log ID': 'LOG-3', Module: 'Integrations', Action: 'Connected Stripe API', User: 'Admin', Date: '2024-05-15' },
    ]
  }
};

const getStatusColor = (status: string) => {
  const s = status.toLowerCase();
  if (s.includes('active') || s.includes('hot') || s.includes('in stock')) return 'bg-emerald-50 text-emerald-600 border-emerald-200';
  if (s.includes('pending') || s.includes('warm') || s.includes('low')) return 'bg-amber-50 text-amber-600 border-amber-200';
  if (s.includes('inactive') || s.includes('cold') || s.includes('full')) return 'bg-red-50 text-red-600 border-red-200';
  return 'bg-slate-100 text-slate-600 border-slate-200';
};

export default function ModulePage() {
  const { pageName } = useParams<{ pageName: string }>();
  const [searchTerm, setSearchTerm] = useState('');
  
  const config = pageName && MODULE_CONFIGS[pageName] ? MODULE_CONFIGS[pageName] : {
    title: pageName ? pageName.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : 'Module',
    columns: ['ID', 'Name', 'Date Created', 'Last Updated', 'Status'],
    data: [
      { id: 1, Name: 'Sample Record A', 'Date Created': '2024-05-01', 'Last Updated': '2024-05-20', Status: 'Active' },
      { id: 2, Name: 'Sample Record B', 'Date Created': '2024-05-05', 'Last Updated': '2024-05-21', Status: 'Pending' },
      { id: 3, Name: 'Sample Record C', 'Date Created': '2024-05-10', 'Last Updated': '2024-05-22', Status: 'Inactive' },
    ]
  };

  const filteredData = useMemo(() => {
    return config.data.filter(row => 
      Object.values(row).some(val => 
        String(val).toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [config.data, searchTerm]);

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{config.title}</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your {config.title.toLowerCase()} and view detailed reports.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
            <Download className="w-4 h-4" />
            Export
          </button>
          <button className="flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors shadow-sm flex-1 sm:flex-none">
            <Plus className="w-4 h-4" />
            Add New
          </button>
        </div>
      </div>

      <Card className="rounded-2xl border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-white">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder={`Search ${config.title.toLowerCase()}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-100 transition-colors w-full sm:w-auto justify-center">
            <Filter className="w-4 h-4" />
            Filter Views
          </button>
        </div>
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {config.columns.map((col, index) => (
                  <th key={index} className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">
                    {col}
                  </th>
                ))}
                <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filteredData.length > 0 ? (
                filteredData.map((row, i) => (
                  <tr key={row.id} className="hover:bg-slate-50/50 transition-colors">
                    {config.columns.map((col, colIndex) => (
                      <td key={colIndex} className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">
                        {col.toLowerCase() === 'status' ? (
                          <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${getStatusColor(row[col])}`}>
                            {row[col]}
                          </span>
                        ) : colIndex === 0 ? (
                          <span className="font-semibold text-slate-900">{row[col]}</span>
                        ) : (
                          row[col]
                        )}
                      </td>
                    ))}
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={config.columns.length + 1} className="px-6 py-12 text-center text-slate-500">
                    <div className="flex flex-col items-center justify-center">
                      <Search className="w-8 h-8 text-slate-300 mb-3" />
                      <p className="text-sm font-medium text-slate-900">No results found</p>
                      <p className="text-xs text-slate-500 mt-1">We couldn't find anything matching "{searchTerm}".</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <p className="text-xs text-slate-500 font-medium">Showing <span className="font-bold text-slate-800">{filteredData.length}</span> entries</p>
          <div className="flex gap-1">
            <button className="px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-md hover:bg-slate-50 disabled:opacity-50">Prev</button>
            <button className="px-3 py-1.5 text-xs font-medium text-white bg-indigo-600 rounded-md">1</button>
            <button className="px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-md hover:bg-slate-50">Next</button>
          </div>
        </div>
      </Card>
    </div>
  );
}
