export const DASHBOARD_STATS = [
  { label: 'Total Members', value: '1,248', trend: '+12.5%', isPositive: true, icon: 'Users' },
  { label: 'Active Members', value: '1,028', trend: '+8.3%', isPositive: true, icon: 'Activity' },
  { label: 'Monthly Revenue', value: '$42,560', trend: '+15.2%', isPositive: true, icon: 'DollarSign' },
  { label: 'Marketplace Rev.', value: '$12,400', trend: '+22.4%', isPositive: true, icon: 'Store' },
  { label: 'Product Sales', value: '$8,250', trend: '+5.1%', isPositive: true, icon: 'ShoppingBag' },
  { label: 'New Members', value: '86', trend: '+18.7%', isPositive: true, icon: 'UserPlus' },
  { label: 'Pending Orders', value: '24', trend: '-2.0%', isPositive: false, icon: 'Box' },
  { label: 'Trainer Bookings', value: '128', trend: '+10.5%', isPositive: true, icon: 'Dumbbell' },
];

export const ECOMMERCE_ACTIVITY = [
  { id: 1, action: 'New Order', item: 'Whey Protein Iso', status: 'Processing', time: '10 mins ago' },
  { id: 2, action: 'Low Stock', item: 'Resistance Bands', status: 'Alert', time: '1 hour ago' },
  { id: 3, action: 'Delivered', item: 'Yoga Mat Premium', status: 'Complete', time: '2 hours ago' },
];

export const NUTRITION_STATS = [
  { id: 1, nutritionist: 'Dr. Emily Green', clients: 45, rating: '4.9', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=EmilyG' },
  { id: 2, nutritionist: 'Marcus Dean', clients: 32, rating: '4.8', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus' },
];

export const MARKETPLACE_VENDORS = [
  { id: 1, name: 'Optimum Nutrition', sales: '$4,200', category: 'Supplements' },
  { id: 2, name: 'GymShark', sales: '$3,150', category: 'Apparel' },
  { id: 3, name: 'Rogue Fitness', sales: '$2,800', category: 'Equipment' },
];

export const REVENUE_DATA = [
  { name: 'May 20', total: 12000 },
  { name: 'May 21', total: 18000 },
  { name: 'May 22', total: 10000 },
  { name: 'May 23', total: 22000 },
  { name: 'May 24', total: 15000 },
  { name: 'May 25', total: 28000 },
  { name: 'May 26', total: 24560 },
];

export const MEMBERSHIP_STATUS_DATA = [
  { name: 'Active', value: 1028, color: '#10b981' },
  { name: 'Expired', value: 120, color: '#ef4444' },
  { name: 'Pending', value: 60, color: '#f59e0b' },
  { name: 'Frozen', value: 40, color: '#3b82f6' },
];

export const UPCOMING_CLASSES = [
  { id: 1, name: 'Yoga Flow', time: 'Today, 7:00 AM', enrolled: 12, capacity: 20, type: 'yoga' },
  { id: 2, name: 'HIIT Training', time: 'Today, 8:00 AM', enrolled: 18, capacity: 25, type: 'hiit' },
  { id: 3, name: 'Zumba Dance', time: 'Today, 9:00 AM', enrolled: 15, capacity: 20, type: 'dance' },
  { id: 4, name: 'Strength Training', time: 'Today, 10:00 AM', enrolled: 10, capacity: 15, type: 'strength' },
];

export const RECENT_CHECKINS = [
  { id: 1, name: 'Mike Johnson', time: '8:45 AM', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike' },
  { id: 2, name: 'Sarah Williams', time: '8:42 AM', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
  { id: 3, name: 'David Brown', time: '8:35 AM', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David' },
  { id: 4, name: 'Emily Davis', time: '8:30 AM', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily' },
  { id: 5, name: 'James Wilson', time: '8:25 AM', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James' },
];

export const TOP_TRAINERS = [
  { id: 1, name: 'Chris Evans', revenue: '$4,560', clients: 32, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Chris' },
  { id: 2, name: 'Sarah Mitchell', revenue: '$3,890', clients: 28, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=SarahM' },
  { id: 3, name: 'Michael Brown', revenue: '$3,210', clients: 24, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael' },
  { id: 4, name: 'Jessica Taylor', revenue: '$2,850', clients: 20, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica' },
  { id: 5, name: 'David Wilson', revenue: '$2,450', clients: 18, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DavidW' },
];

export const EXPIRING_MEMBERSHIPS = [
  { id: 1, name: 'Robert Johnson', date: 'May 27, 2024', plan: 'Premium Plan', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Robert' },
  { id: 2, name: 'Lisa Anderson', date: 'May 28, 2024', plan: 'Standard Plan', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa' },
  { id: 3, name: 'Mark Thompson', date: 'May 30, 2024', plan: 'Premium Plan', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mark' },
  { id: 4, name: 'Jennifer White', date: 'May 31, 2024', plan: 'Basic Plan', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer' },
  { id: 5, name: 'Daniel Harris', date: 'Jun 01, 2024', plan: 'Standard Plan', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Daniel' },
];
