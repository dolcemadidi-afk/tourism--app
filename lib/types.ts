export type Role = "super_admin" | "manager" | "staff" | "driver";

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "arrived"
  | "started"
  | "completed"
  | "cancelled";

export type DriverStatus =
  | "assigned"
  | "on_the_way"
  | "picked_up"
  | "arrived"
  | "completed";

export type TaskStatus = "pending" | "in_progress" | "completed";

export type Priority = "low" | "medium" | "high";

export type Company = {
  id: string;
  name: string;
  logo: string;
  email: string;
  phone: string;
  address: string;
  activityTypes: string[];
  plan: "starter" | "growth" | "scale";
};

export type User = {
  id: string;
  name: string;
  role: Role;
  companyId: string;
  phone: string;
  avatar: string;
};

export type Vehicle = {
  id: string;
  name: string;
  plateNumber: string;
  seats: number;
  status: "available" | "busy" | "maintenance";
  companyId: string;
};

export type Booking = {
  id: string;
  companyId: string;
  customerName: string;
  customerPhone: string;
  activityType: string;
  guests: number;
  startTime: string;
  pickupTime: string;
  pickupLocation: string;
  dropoffLocation: string;
  status: BookingStatus;
  staffIds: string[];
  driverId?: string;
  vehicleId?: string;
  notes: string;
  source: "hotel" | "website" | "partner" | "walk_in";
};

export type Task = {
  id: string;
  companyId: string;
  title: string;
  description: string;
  assigneeId: string;
  dueTime: string;
  priority: Priority;
  status: TaskStatus;
  notes: string;
};

export type ReviewRecord = {
  id: string;
  companyId: string;
  bookingId: string;
  customerName: string;
  rating: number;
  channel: "whatsapp" | "sms" | "email";
  followUpState: "queued" | "sent" | "responded" | "needs_attention";
  sentiment: "positive" | "neutral" | "negative";
  comment: string;
};

export type NotificationItem = {
  id: string;
  companyId: string;
  title: string;
  detail: string;
  tone: "info" | "warning" | "critical";
  time: string;
};
