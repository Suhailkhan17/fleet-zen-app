import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Customer App
import { CustomerSplash } from "./pages/customer/Splash";
import { CustomerLogin } from "./pages/customer/Login";
import { CustomerOTP } from "./pages/customer/OTP";
import { CustomerProfileSetup } from "./pages/customer/ProfileSetup";
import { CustomerHome } from "./pages/customer/Home";
import { CustomerVehicleSelect } from "./pages/customer/VehicleSelect";
import { CustomerFareEstimate } from "./pages/customer/FareEstimate";
import { CustomerBookingConfirm } from "./pages/customer/BookingConfirm";
import { CustomerBookingSuccess } from "./pages/customer/BookingSuccess";
import { CustomerTracking } from "./pages/customer/Tracking";
import { CustomerOrderStatus } from "./pages/customer/OrderStatus";
import { CustomerHistory } from "./pages/customer/History";
import { CustomerOrderDetails } from "./pages/customer/OrderDetails";
import { CustomerInvoice } from "./pages/customer/Invoice";
import { CustomerFeedback } from "./pages/customer/Feedback";
import { CustomerSupport } from "./pages/customer/Support";
import { CustomerProfile } from "./pages/customer/Profile";

// Driver App
import { DriverHome } from "./pages/driver/Home";
import { DriverEarnings } from "./pages/driver/Earnings";
import { DriverProfile } from "./pages/driver/Profile";

// Admin Panel
import { AdminDashboard } from "./pages/admin/Dashboard";
import { AdminBookings } from "./pages/admin/Bookings";
import { AdminDrivers } from "./pages/admin/Drivers";
import { AdminCustomers } from "./pages/admin/Customers";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          
          {/* Customer App Routes */}
          <Route path="/customer" element={<CustomerSplash />} />
          <Route path="/customer/login" element={<CustomerLogin />} />
          <Route path="/customer/otp" element={<CustomerOTP />} />
          <Route path="/customer/profile-setup" element={<CustomerProfileSetup />} />
          <Route path="/customer/home" element={<CustomerHome />} />
          <Route path="/customer/vehicle-select" element={<CustomerVehicleSelect />} />
          <Route path="/customer/fare-estimate" element={<CustomerFareEstimate />} />
          <Route path="/customer/booking-confirm" element={<CustomerBookingConfirm />} />
          <Route path="/customer/booking-success" element={<CustomerBookingSuccess />} />
          <Route path="/customer/tracking" element={<CustomerTracking />} />
          <Route path="/customer/order-status" element={<CustomerOrderStatus />} />
          <Route path="/customer/history" element={<CustomerHistory />} />
          <Route path="/customer/order/:orderId" element={<CustomerOrderDetails />} />
          <Route path="/customer/invoice/:orderId" element={<CustomerInvoice />} />
          <Route path="/customer/feedback" element={<CustomerFeedback />} />
          <Route path="/customer/support" element={<CustomerSupport />} />
          <Route path="/customer/profile" element={<CustomerProfile />} />

          {/* Driver App Routes */}
          <Route path="/driver" element={<DriverHome />} />
          <Route path="/driver/home" element={<DriverHome />} />
          <Route path="/driver/earnings" element={<DriverEarnings />} />
          <Route path="/driver/profile" element={<DriverProfile />} />

          {/* Admin Panel Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/bookings" element={<AdminBookings />} />
          <Route path="/admin/drivers" element={<AdminDrivers />} />
          <Route path="/admin/customers" element={<AdminCustomers />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
