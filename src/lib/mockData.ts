// Mock data for the logistics application

export const savedAddresses = [
  { id: '1', label: 'Home', address: '42 Sunrise Avenue, Koramangala', city: 'Bangalore', pincode: '560034' },
  { id: '2', label: 'Office', address: 'WeWork Galaxy, Residency Road', city: 'Bangalore', pincode: '560025' },
  { id: '3', label: 'Warehouse', address: '156 Industrial Area, Phase 2', city: 'Bangalore', pincode: '560058' },
];

export const vehicleTypes = [
  { 
    id: '2w', 
    name: 'Two Wheeler', 
    icon: '🏍️', 
    capacity: 'Up to 20kg', 
    description: 'Quick delivery for small packages',
    basePrice: 49,
    perKm: 8,
    eta: '15-25 min'
  },
  { 
    id: '3w', 
    name: 'Three Wheeler', 
    icon: '🛺', 
    capacity: 'Up to 150kg', 
    description: 'Ideal for medium sized goods',
    basePrice: 99,
    perKm: 12,
    eta: '20-35 min'
  },
  { 
    id: 'mini', 
    name: 'Mini Truck', 
    icon: '🚐', 
    capacity: 'Up to 500kg', 
    description: 'Perfect for furniture & appliances',
    basePrice: 299,
    perKm: 18,
    eta: '30-45 min'
  },
  { 
    id: 'truck', 
    name: 'Full Truck', 
    icon: '🚛', 
    capacity: 'Up to 2000kg', 
    description: 'Large shipments & bulk orders',
    basePrice: 799,
    perKm: 25,
    eta: '45-60 min'
  },
];

export const mockDriver = {
  id: 'DRV001',
  name: 'Rajesh Kumar',
  phone: '+91 98765 43210',
  rating: 4.8,
  totalTrips: 1247,
  vehicleNumber: 'KA 01 AB 1234',
  vehicleType: 'Mini Truck',
  photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
};

export const orderHistory = [
  {
    id: 'ORD001',
    date: '2024-01-15',
    pickup: 'Koramangala, Bangalore',
    drop: 'Whitefield, Bangalore',
    status: 'delivered',
    amount: 349,
    vehicleType: 'Mini Truck',
    driver: mockDriver,
  },
  {
    id: 'ORD002',
    date: '2024-01-12',
    pickup: 'Indiranagar, Bangalore',
    drop: 'Electronic City, Bangalore',
    status: 'delivered',
    amount: 199,
    vehicleType: 'Three Wheeler',
    driver: mockDriver,
  },
  {
    id: 'ORD003',
    date: '2024-01-10',
    pickup: 'MG Road, Bangalore',
    drop: 'Jayanagar, Bangalore',
    status: 'delivered',
    amount: 89,
    vehicleType: 'Two Wheeler',
    driver: mockDriver,
  },
  {
    id: 'ORD004',
    date: '2024-01-08',
    pickup: 'HSR Layout, Bangalore',
    drop: 'Marathahalli, Bangalore',
    status: 'cancelled',
    amount: 0,
    vehicleType: 'Mini Truck',
    driver: null,
  },
];

export const tripStatuses = [
  { status: 'confirmed', label: 'Booking Confirmed', time: '10:30 AM', completed: true },
  { status: 'driver_assigned', label: 'Driver Assigned', time: '10:32 AM', completed: true },
  { status: 'on_way_pickup', label: 'On the way to pickup', time: '10:35 AM', completed: true },
  { status: 'reached_pickup', label: 'Reached pickup location', time: '10:48 AM', completed: true },
  { status: 'picked_up', label: 'Goods picked up', time: '10:55 AM', completed: false },
  { status: 'in_transit', label: 'In transit', time: '', completed: false },
  { status: 'delivered', label: 'Delivered', time: '', completed: false },
];

export const driverStats = {
  todayEarnings: 2450,
  weeklyEarnings: 15780,
  monthlyEarnings: 62500,
  totalTrips: 1247,
  todayTrips: 8,
  rating: 4.8,
  acceptanceRate: 92,
};

export const tripRequests = [
  {
    id: 'REQ001',
    pickup: '42 Sunrise Avenue, Koramangala',
    drop: 'WeWork Galaxy, Residency Road',
    distance: '8.5 km',
    estimatedTime: '25 min',
    fare: 249,
    goodsType: 'Documents & Files',
  },
  {
    id: 'REQ002',
    pickup: 'HSR Layout, Sector 7',
    drop: 'Electronic City, Phase 1',
    distance: '12.3 km',
    estimatedTime: '40 min',
    fare: 399,
    goodsType: 'Furniture',
  },
];

export const adminStats = {
  totalBookings: 15847,
  activeTrips: 234,
  todayRevenue: 185400,
  monthlyRevenue: 4250000,
  totalDrivers: 892,
  activeDrivers: 456,
  totalCustomers: 12500,
  pendingApprovals: 28,
};

export const recentBookings = [
  { id: 'BK001', customer: 'Priya Sharma', pickup: 'Koramangala', drop: 'Whitefield', status: 'in_transit', amount: 349, time: '10:30 AM' },
  { id: 'BK002', customer: 'Amit Patel', pickup: 'Indiranagar', drop: 'Marathahalli', status: 'delivered', amount: 199, time: '10:15 AM' },
  { id: 'BK003', customer: 'Sneha Reddy', pickup: 'MG Road', drop: 'JP Nagar', status: 'pending', amount: 279, time: '10:45 AM' },
  { id: 'BK004', customer: 'Rahul Verma', pickup: 'HSR Layout', drop: 'Sarjapur', status: 'in_transit', amount: 449, time: '10:20 AM' },
  { id: 'BK005', customer: 'Kavitha Nair', pickup: 'Jayanagar', drop: 'BTM Layout', status: 'delivered', amount: 129, time: '09:55 AM' },
];

export const pendingDrivers = [
  { id: 'DRV101', name: 'Suresh Babu', phone: '+91 98765 12345', vehicle: 'Tata Ace', documents: 'Verified', appliedDate: '2024-01-14' },
  { id: 'DRV102', name: 'Mohammed Ali', phone: '+91 87654 23456', vehicle: 'Mahindra Bolero', documents: 'Pending', appliedDate: '2024-01-13' },
  { id: 'DRV103', name: 'Venkatesh R', phone: '+91 76543 34567', vehicle: 'Ashok Leyland Dost', documents: 'Verified', appliedDate: '2024-01-12' },
];

export const allDrivers = [
  { id: 'DRV001', name: 'Rajesh Kumar', phone: '+91 98765 43210', vehicle: 'Tata Ace', status: 'active', rating: 4.8, trips: 1247, earnings: 62500 },
  { id: 'DRV002', name: 'Ganesh Patil', phone: '+91 87654 32109', vehicle: 'Mahindra Bolero', status: 'active', rating: 4.6, trips: 982, earnings: 48900 },
  { id: 'DRV003', name: 'Kiran Rao', phone: '+91 76543 21098', vehicle: 'Ashok Leyland Dost', status: 'inactive', rating: 4.5, trips: 756, earnings: 38200 },
  { id: 'DRV004', name: 'Naveen Singh', phone: '+91 65432 10987', vehicle: 'Maruti Eeco', status: 'active', rating: 4.9, trips: 1589, earnings: 78500 },
];

export const allCustomers = [
  { id: 'CST001', name: 'Priya Sharma', phone: '+91 98765 11111', orders: 45, totalSpent: 12500, joined: '2023-06-15' },
  { id: 'CST002', name: 'Amit Patel', phone: '+91 87654 22222', orders: 32, totalSpent: 8900, joined: '2023-08-20' },
  { id: 'CST003', name: 'Sneha Reddy', phone: '+91 76543 33333', orders: 78, totalSpent: 24500, joined: '2023-03-10' },
  { id: 'CST004', name: 'Rahul Verma', phone: '+91 65432 44444', orders: 23, totalSpent: 5600, joined: '2023-11-05' },
];

export const helpTopics = [
  { id: '1', title: 'Track my order', icon: '📍' },
  { id: '2', title: 'Cancel booking', icon: '❌' },
  { id: '3', title: 'Payment issues', icon: '💳' },
  { id: '4', title: 'Report damage', icon: '📦' },
  { id: '5', title: 'Driver behavior', icon: '🚗' },
  { id: '6', title: 'Refund status', icon: '💰' },
];
