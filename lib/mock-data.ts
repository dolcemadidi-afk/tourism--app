import {
  Booking,
  Company,
  NotificationItem,
  ReviewRecord,
  Task,
  User,
  Vehicle
} from "@/lib/types";

export const companies: Company[] = [
  {
    id: "cmp-desert-wings",
    name: "Desert Wings Adventures",
    logo: "DW",
    email: "ops@desertwings.com",
    phone: "+212 600 123 456",
    address: "Palm Route 8, Marrakech",
    activityTypes: ["Quad biking", "Camel ride", "Buggy", "Airport transfer"],
    plan: "scale"
  },
  {
    id: "cmp-atlas-sands",
    name: "Atlas Sands Tours",
    logo: "AS",
    email: "manager@atlassands.co",
    phone: "+212 600 999 202",
    address: "Agafay Service Road, Marrakech",
    activityTypes: ["Desert dinner", "Camel ride", "Private tour"],
    plan: "growth"
  }
];

export const users: User[] = [
  {
    id: "usr-super",
    name: "Nadia Platform",
    role: "super_admin",
    companyId: "platform",
    phone: "+212 611 100 100",
    avatar: "NP"
  },
  {
    id: "usr-manager-1",
    name: "Youssef Manager",
    role: "manager",
    companyId: "cmp-desert-wings",
    phone: "+212 622 410 200",
    avatar: "YM"
  },
  {
    id: "usr-staff-1",
    name: "Sara Camp Lead",
    role: "staff",
    companyId: "cmp-desert-wings",
    phone: "+212 622 888 200",
    avatar: "SC"
  },
  {
    id: "usr-staff-2",
    name: "Hamza Equipment",
    role: "staff",
    companyId: "cmp-desert-wings",
    phone: "+212 622 777 100",
    avatar: "HE"
  },
  {
    id: "usr-driver-1",
    name: "Rachid Driver",
    role: "driver",
    companyId: "cmp-desert-wings",
    phone: "+212 688 200 100",
    avatar: "RD"
  },
  {
    id: "usr-driver-2",
    name: "Khalid Driver",
    role: "driver",
    companyId: "cmp-desert-wings",
    phone: "+212 688 200 200",
    avatar: "KD"
  }
];

export const vehicles: Vehicle[] = [
  {
    id: "veh-1",
    name: "Mercedes Sprinter",
    plateNumber: "23874-A-6",
    seats: 14,
    status: "busy",
    companyId: "cmp-desert-wings"
  },
  {
    id: "veh-2",
    name: "Toyota Land Cruiser",
    plateNumber: "34871-B-6",
    seats: 6,
    status: "available",
    companyId: "cmp-desert-wings"
  },
  {
    id: "veh-3",
    name: "Ford Transit",
    plateNumber: "51891-C-6",
    seats: 12,
    status: "maintenance",
    companyId: "cmp-desert-wings"
  }
];

export const bookings: Booking[] = [
  {
    id: "BKG-2401",
    companyId: "cmp-desert-wings",
    customerName: "Emma & Group",
    customerPhone: "+44 7700 900111",
    activityType: "Quad biking sunset",
    guests: 6,
    startTime: "16:30",
    pickupTime: "15:20",
    pickupLocation: "Riad Bahia, Medina",
    dropoffLocation: "Agafay base camp",
    status: "confirmed",
    staffIds: ["usr-staff-1", "usr-staff-2"],
    driverId: "usr-driver-1",
    vehicleId: "veh-1",
    notes: "Need vegetarian tea stop after ride.",
    source: "website"
  },
  {
    id: "BKG-2402",
    companyId: "cmp-desert-wings",
    customerName: "Noah Family",
    customerPhone: "+1 213 555 7101",
    activityType: "Camel ride + dinner",
    guests: 4,
    startTime: "18:00",
    pickupTime: "16:50",
    pickupLocation: "Four Seasons Resort",
    dropoffLocation: "Desert camp entrance",
    status: "pending",
    staffIds: ["usr-staff-1"],
    driverId: "usr-driver-2",
    vehicleId: "veh-2",
    notes: "Two children under 10. Booster seats required.",
    source: "hotel"
  },
  {
    id: "BKG-2403",
    companyId: "cmp-desert-wings",
    customerName: "Lina Private Tour",
    customerPhone: "+33 612 000 123",
    activityType: "Buggy dunes premium",
    guests: 2,
    startTime: "11:00",
    pickupTime: "09:45",
    pickupLocation: "La Mamounia",
    dropoffLocation: "Buggy circuit",
    status: "arrived",
    staffIds: ["usr-staff-2"],
    driverId: "usr-driver-1",
    vehicleId: "veh-1",
    notes: "VIP guest. Manager greeting on arrival.",
    source: "partner"
  },
  {
    id: "BKG-2404",
    companyId: "cmp-desert-wings",
    customerName: "Omar Transfer",
    customerPhone: "+212 650 333 500",
    activityType: "Airport transport",
    guests: 3,
    startTime: "13:30",
    pickupTime: "12:55",
    pickupLocation: "Marrakech Menara Airport",
    dropoffLocation: "Palmeraie villa",
    status: "completed",
    staffIds: [],
    driverId: "usr-driver-2",
    vehicleId: "veh-2",
    notes: "Completed smoothly. Follow-up queued.",
    source: "walk_in"
  }
];

export const tasks: Task[] = [
  {
    id: "TSK-1",
    companyId: "cmp-desert-wings",
    title: "Prepare helmets for sunset ride",
    description: "Set 6 adult helmets and safety gloves at station 2.",
    assigneeId: "usr-staff-2",
    dueTime: "14:45",
    priority: "high",
    status: "in_progress",
    notes: "One XL helmet needed."
  },
  {
    id: "TSK-2",
    companyId: "cmp-desert-wings",
    title: "Call hotel concierge",
    description: "Confirm pickup gate access for Noah Family.",
    assigneeId: "usr-manager-1",
    dueTime: "13:15",
    priority: "medium",
    status: "pending",
    notes: "Need gate code for Sprinter."
  },
  {
    id: "TSK-3",
    companyId: "cmp-desert-wings",
    title: "Restock cold water",
    description: "Load 20 bottles in vehicle 23874-A-6.",
    assigneeId: "usr-staff-1",
    dueTime: "15:05",
    priority: "low",
    status: "completed",
    notes: "Done before noon departure."
  }
];

export const reviews: ReviewRecord[] = [
  {
    id: "REV-1",
    companyId: "cmp-desert-wings",
    bookingId: "BKG-2404",
    customerName: "Omar Transfer",
    rating: 5,
    channel: "whatsapp",
    followUpState: "responded",
    sentiment: "positive",
    comment: "Driver arrived early and the car was spotless."
  },
  {
    id: "REV-2",
    companyId: "cmp-desert-wings",
    bookingId: "BKG-2403",
    customerName: "Lina Private Tour",
    rating: 3,
    channel: "email",
    followUpState: "needs_attention",
    sentiment: "neutral",
    comment: "Buggy was great but pickup timing was unclear."
  },
  {
    id: "REV-3",
    companyId: "cmp-desert-wings",
    bookingId: "BKG-2401",
    customerName: "Emma & Group",
    rating: 0,
    channel: "sms",
    followUpState: "queued",
    sentiment: "positive",
    comment: "Request scheduled 90 minutes after completion."
  }
];

export const notifications: NotificationItem[] = [
  {
    id: "NTF-1",
    companyId: "cmp-desert-wings",
    title: "Missing assignment",
    detail: "Vehicle for BKG-2402 is confirmed, but booster seat note is still unassigned.",
    tone: "warning",
    time: "12 min ago"
  },
  {
    id: "NTF-2",
    companyId: "cmp-desert-wings",
    title: "Review needs attention",
    detail: "Lina Private Tour gave 3 stars. Route delay should be reviewed before the WhatsApp ask.",
    tone: "critical",
    time: "28 min ago"
  },
  {
    id: "NTF-3",
    companyId: "cmp-desert-wings",
    title: "Driver update",
    detail: "Rachid marked BKG-2403 as arrived at the buggy circuit.",
    tone: "info",
    time: "4 min ago"
  }
];
