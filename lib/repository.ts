import {
  bookings,
  companies,
  notifications,
  reviews,
  tasks,
  users,
  vehicles
} from "@/lib/mock-data";
import {
  Booking,
  BookingStatus,
  Company,
  NotificationItem,
  ReviewRecord,
  Role,
  Task,
  TaskStatus,
  User,
  Vehicle
} from "@/lib/types";

export type WorkspaceMetrics = {
  bookings: number;
  activeBookings: number;
  tasks: number;
  completionRate: number;
  driversAssigned: number;
  alertCount: number;
  reviewAverage: number;
  reviewQueue: number;
};

export type ResourceConflict = {
  title: string;
  detail: string;
};

export type WorkspaceSnapshot = {
  company: Company;
  users: User[];
  bookings: Booking[];
  tasks: Task[];
  reviews: ReviewRecord[];
  notifications: NotificationItem[];
  vehicles: Vehicle[];
  metrics: WorkspaceMetrics;
  resourceConflicts: ResourceConflict[];
};

export type BookingInput = {
  customerName: string;
  customerPhone: string;
  activityType: string;
  guests: number;
  startTime: string;
  pickupTime: string;
  pickupLocation: string;
  dropoffLocation: string;
  notes: string;
  source: Booking["source"];
  staffIds?: string[];
  driverId?: string;
  vehicleId?: string;
  status?: BookingStatus;
};

export type TaskInput = {
  title: string;
  description: string;
  assigneeId: string;
  dueTime: string;
  priority: Task["priority"];
  notes: string;
  status?: TaskStatus;
};

export function getCompany(companyId: string): Company | undefined {
  return companies.find((company) => company.id === companyId);
}

export function listCompanies() {
  return companies;
}

export function listUsersByCompany(companyId: string) {
  return users.filter((user) => user.companyId === companyId);
}

export const getUsersByCompany = listUsersByCompany;

export function listBookingsByCompany(companyId: string) {
  return bookings.filter((booking) => booking.companyId === companyId);
}

export const getBookingsByCompany = listBookingsByCompany;

export function listTasksByCompany(companyId: string) {
  return tasks.filter((task) => task.companyId === companyId);
}

export const getTasksByCompany = listTasksByCompany;

export function listReviewsByCompany(companyId: string) {
  return reviews.filter((review) => review.companyId === companyId);
}

export const getReviewsByCompany = listReviewsByCompany;

export function listNotificationsByCompany(companyId: string) {
  return notifications.filter((notification) => notification.companyId === companyId);
}

export const getNotificationsByCompany = listNotificationsByCompany;

export function listVehiclesByCompany(companyId: string) {
  return vehicles.filter((vehicle) => vehicle.companyId === companyId);
}

export const getVehiclesByCompany = listVehiclesByCompany;

export function listDriversByCompany(companyId: string) {
  return users.filter(
    (user) => user.companyId === companyId && user.role === "driver"
  );
}

export const getDriversByCompany = listDriversByCompany;

export function listStaffByCompany(companyId: string) {
  return users.filter(
    (user) => user.companyId === companyId && user.role === "staff"
  );
}

export const getStaffByCompany = listStaffByCompany;

export function listManagersByCompany(companyId: string) {
  return users.filter(
    (user) => user.companyId === companyId && user.role === "manager"
  );
}

export const getManagersByCompany = listManagersByCompany;

export function getUserById(userId?: string) {
  return users.find((user) => user.id === userId);
}

export const getUser = getUserById;

export function getVehicleById(vehicleId?: string) {
  return vehicles.find((vehicle) => vehicle.id === vehicleId);
}

export const getVehicle = getVehicleById;

export function getBookingById(companyId: string, bookingId: string) {
  return bookings.find(
    (booking) => booking.companyId === companyId && booking.id === bookingId
  );
}

export function getTaskById(companyId: string, taskId: string) {
  return tasks.find((task) => task.companyId === companyId && task.id === taskId);
}

export function statusLabel(value: string) {
  return value.replaceAll("_", " ");
}

export function getBookingHealth(booking: Booking) {
  if (booking.status === "pending") return "Action needed";
  if (!booking.driverId || !booking.vehicleId) return "Assignment gap";
  if (booking.status === "arrived" || booking.status === "started") return "In motion";
  if (booking.status === "completed") return "Completed";
  return "Ready";
}

export function getMetrics(companyId: string): WorkspaceMetrics {
  const scopedBookings = listBookingsByCompany(companyId);
  const scopedTasks = listTasksByCompany(companyId);
  const scopedReviews = listReviewsByCompany(companyId);
  const scopedNotifications = listNotificationsByCompany(companyId);
  const activeBookings = scopedBookings.filter((booking) =>
    ["pending", "confirmed", "arrived", "started"].includes(booking.status)
  );
  const completedTasks = scopedTasks.filter(
    (task) => task.status === "completed"
  ).length;
  const ratings = scopedReviews.filter((review) => review.rating > 0);

  return {
    bookings: scopedBookings.length,
    activeBookings: activeBookings.length,
    tasks: scopedTasks.length,
    completionRate:
      scopedTasks.length === 0
        ? 0
        : Math.round((completedTasks / scopedTasks.length) * 100),
    driversAssigned: scopedBookings.filter((booking) => booking.driverId).length,
    alertCount: scopedNotifications.filter((item) => item.tone !== "info").length,
    reviewAverage:
      ratings.length === 0
        ? 0
        : ratings.reduce((sum, review) => sum + review.rating, 0) / ratings.length,
    reviewQueue: scopedReviews.filter((review) => review.followUpState !== "responded")
      .length
  };
}

export function getPlatformSummary() {
  return {
    companies: companies.length,
    users: users.filter((user) => user.role !== "super_admin").length,
    bookings: bookings.length,
    reviews: reviews.length,
    scalePlanCompanies: companies.filter((company) => company.plan === "scale")
      .length
  };
}

export function getResourceConflicts(companyId: string): ResourceConflict[] {
  const scopedBookings = listBookingsByCompany(companyId);
  const conflicts: ResourceConflict[] = [];
  const byDriver = new Map<string, Booking[]>();

  for (const booking of scopedBookings) {
    if (!booking.driverId) continue;
    const existing = byDriver.get(booking.driverId) ?? [];
    existing.push(booking);
    byDriver.set(booking.driverId, existing);
  }

  for (const [driverId, driverBookings] of byDriver.entries()) {
    const sameDriverCount = driverBookings.filter(
      (booking) => booking.status !== "completed" && booking.status !== "cancelled"
    ).length;

    if (sameDriverCount > 1) {
      conflicts.push({
        title: `${getUserById(driverId)?.name ?? "Driver"} has stacked trips`,
        detail: `${sameDriverCount} active bookings need route and timing validation.`
      });
    }
  }

  return conflicts;
}

export function sortTasksByTime(companyId: string): Task[] {
  return [...listTasksByCompany(companyId)].sort((left, right) =>
    left.dueTime.localeCompare(right.dueTime)
  );
}

export function getWorkspaceSnapshot(companyId: string): WorkspaceSnapshot | undefined {
  const company = getCompany(companyId);

  if (!company) {
    return undefined;
  }

  return {
    company,
    users: listUsersByCompany(companyId),
    bookings: listBookingsByCompany(companyId),
    tasks: listTasksByCompany(companyId),
    reviews: listReviewsByCompany(companyId),
    notifications: listNotificationsByCompany(companyId),
    vehicles: listVehiclesByCompany(companyId),
    metrics: getMetrics(companyId),
    resourceConflicts: getResourceConflicts(companyId)
  };
}

export function createBooking(companyId: string, input: BookingInput) {
  const booking: Booking = {
    id: `BKG-${Date.now().toString().slice(-6)}`,
    companyId,
    customerName: input.customerName,
    customerPhone: input.customerPhone,
    activityType: input.activityType,
    guests: input.guests,
    startTime: input.startTime,
    pickupTime: input.pickupTime,
    pickupLocation: input.pickupLocation,
    dropoffLocation: input.dropoffLocation,
    status: input.status ?? "pending",
    staffIds: input.staffIds ?? [],
    driverId: input.driverId,
    vehicleId: input.vehicleId,
    notes: input.notes,
    source: input.source
  };

  bookings.unshift(booking);

  notifications.unshift({
    id: `NTF-${Date.now().toString().slice(-6)}`,
    companyId,
    title: "New booking created",
    detail: `${booking.customerName} was added to today's operations board.`,
    tone: "info",
    time: "just now"
  });

  return booking;
}

export function updateBookingStatus(
  companyId: string,
  bookingId: string,
  status: BookingStatus
) {
  const booking = getBookingById(companyId, bookingId);

  if (!booking) {
    return undefined;
  }

  booking.status = status;

  notifications.unshift({
    id: `NTF-${Date.now().toString().slice(-6)}`,
    companyId,
    title: "Booking status updated",
    detail: `${booking.id} is now ${statusLabel(status)}.`,
    tone: status === "cancelled" ? "warning" : "info",
    time: "just now"
  });

  return booking;
}

export function createTask(companyId: string, input: TaskInput) {
  const task: Task = {
    id: `TSK-${Date.now().toString().slice(-6)}`,
    companyId,
    title: input.title,
    description: input.description,
    assigneeId: input.assigneeId,
    dueTime: input.dueTime,
    priority: input.priority,
    status: input.status ?? "pending",
    notes: input.notes
  };

  tasks.unshift(task);

  notifications.unshift({
    id: `NTF-${Date.now().toString().slice(-6)}`,
    companyId,
    title: "New task assigned",
    detail: `${task.title} was assigned to ${getUserById(task.assigneeId)?.name ?? "team member"}.`,
    tone: "info",
    time: "just now"
  });

  return task;
}

export function updateTaskStatus(
  companyId: string,
  taskId: string,
  status: TaskStatus
) {
  const task = getTaskById(companyId, taskId);

  if (!task) {
    return undefined;
  }

  task.status = status;

  notifications.unshift({
    id: `NTF-${Date.now().toString().slice(-6)}`,
    companyId,
    title: "Task status updated",
    detail: `${task.title} is now ${statusLabel(status)}.`,
    tone: status === "completed" ? "info" : "warning",
    time: "just now"
  });

  return task;
}

export const roleLabels: Record<Role, string> = {
  super_admin: "Super Admin",
  manager: "Company Manager",
  staff: "Staff Member",
  driver: "Driver"
};

export const primaryCompany = companies[0];

export const statusTone: Record<string, string> = {
  pending: "bg-slate-100 text-slate-700",
  confirmed: "bg-teal-100 text-teal-700",
  arrived: "bg-sky-100 text-sky-700",
  started: "bg-orange-100 text-orange-700",
  completed: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-rose-100 text-rose-700",
  in_progress: "bg-amber-100 text-amber-700",
  assigned: "bg-slate-100 text-slate-700",
  on_the_way: "bg-indigo-100 text-indigo-700",
  picked_up: "bg-cyan-100 text-cyan-700",
  needs_attention: "bg-rose-100 text-rose-700",
  queued: "bg-orange-100 text-orange-700",
  responded: "bg-emerald-100 text-emerald-700",
  sent: "bg-sky-100 text-sky-700",
  info: "bg-sky-100 text-sky-700",
  warning: "bg-amber-100 text-amber-700",
  critical: "bg-rose-100 text-rose-700",
  available: "bg-emerald-100 text-emerald-700",
  busy: "bg-orange-100 text-orange-700",
  maintenance: "bg-rose-100 text-rose-700"
};
