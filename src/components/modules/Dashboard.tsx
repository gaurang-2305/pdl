import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Button } from "../ui/button";
import { 
  Bed, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Calendar,
  Clock,
  AlertTriangle,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface DashboardProps {
  rooms: any[];
  bookings: any[];
  employees: any[];
}

export function Dashboard({ rooms, bookings, employees }: DashboardProps) {
  // Chain-wide statistics simulation
  const chainStats = {
    totalProperties: 10,
    totalRooms: 2850, // Across all properties
    totalStaff: 650,
    avgOccupancy: 89,
    chainRevenue: 12500000, // Monthly
    avgRating: 4.7
  };

  const stats = {
    totalRooms: rooms.length,
    availableRooms: rooms.filter(r => r.availability).length,
    occupancyRate: Math.round(((rooms.length - rooms.filter(r => r.availability).length) / rooms.length) * 100),
    totalBookings: bookings.length,
    todayCheckIns: bookings.filter(b => {
      if (!b.checkIn) return false;
      const today = new Date().toDateString();
      return new Date(b.checkIn).toDateString() === today;
    }).length,
    todayCheckOuts: bookings.filter(b => {
      if (!b.checkOut) return false;
      const today = new Date().toDateString();
      return new Date(b.checkOut).toDateString() === today;
    }).length,
    revenue: bookings.reduce((sum, booking) => sum + (booking.total || 0), 0),
    avgDailyRate: rooms.reduce((sum, room) => sum + room.price, 0) / rooms.length,
    staffOnDuty: employees.filter(e => e.status === 'active').length
  };

  const recentActivity = [
    { type: 'check_in', guest: 'Alexander Morrison', room: '4502', time: '1 hour ago', details: 'Presidential Central Park Suite - VIP Guest' },
    { type: 'maintenance', room: '1801', issue: 'Bathroom fixture repair completed', time: '2 hours ago', details: 'Deluxe Garden Court Room' },
    { type: 'check_out', guest: 'Emma Thompson', room: '1201', time: '3 hours ago', details: 'Superior King Room - Express checkout' },
    { type: 'booking', guest: 'Sophia Chen', room: '3401', time: '4 hours ago', details: 'Executive Business Suite - Corporate booking' },
    { type: 'vip_arrival', guest: 'James Wilson', room: '4501', time: '5 hours ago', details: 'Presidential Manhattan Suite - Butler service activated' },
  ];

  const upcomingTasks = [
    { task: 'Presidential Suite 4502 turnover service', priority: 'high', time: '45 mins', department: 'Housekeeping' },
    { task: 'Front desk evening shift handover', priority: 'medium', time: '2 hours', department: 'Guest Services' },
    { task: 'VIP guest arrival preparation (Room 4501)', priority: 'high', time: '3 hours', department: 'Concierge' },
    { task: 'Weekly linen inventory audit', priority: 'low', time: '4 hours', department: 'Housekeeping' },
    { task: 'HVAC system maintenance check (Floors 20-25)', priority: 'medium', time: '6 hours', department: 'Engineering' },
    { task: 'Security rounds documentation review', priority: 'low', time: '8 hours', department: 'Security' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1>Chain Operations Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening across Grand Vista Hotels worldwide.</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => toast.info('Opening room occupancy details...')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Room Occupancy</CardTitle>
            <Bed className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.occupancyRate}%</div>
            <div className="text-xs text-muted-foreground">
              {stats.totalRooms - stats.availableRooms} of {stats.totalRooms} rooms occupied
            </div>
            <Progress value={stats.occupancyRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => toast.info('Opening revenue breakdown...')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.revenue.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">
              ADR: ${Math.round(stats.avgDailyRate)}
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => toast.info('Opening activity log...')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Activity</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.todayCheckIns + stats.todayCheckOuts}</div>
            <div className="text-xs text-muted-foreground">
              {stats.todayCheckIns} check-ins, {stats.todayCheckOuts} check-outs
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => toast.info('Opening staff overview...')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Staff on Duty</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.staffOnDuty}</div>
            <div className="text-xs text-muted-foreground">
              {employees.length} total employees
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div 
                key={index} 
                className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                onClick={() => toast.info(`Viewing details for ${activity.guest || 'Room ' + activity.room}`)}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.type === 'check_in' ? 'bg-green-500' :
                    activity.type === 'check_out' ? 'bg-blue-500' :
                    activity.type === 'maintenance' ? 'bg-orange-500' :
                    'bg-purple-500'
                  }`} />
                  <div>
                    <p className="text-sm font-medium">
                      {activity.type === 'check_in' && `${activity.guest} checked into Room ${activity.room}`}
                      {activity.type === 'check_out' && `${activity.guest} checked out of Room ${activity.room}`}
                      {activity.type === 'maintenance' && `Room ${activity.room}: ${activity.issue}`}
                      {activity.type === 'booking' && `New booking: ${activity.guest} - Room ${activity.room}`}
                      {activity.type === 'vip_arrival' && `VIP Arrival: ${activity.guest} - Room ${activity.room}`}
                    </p>
                    {activity.details && (
                      <p className="text-xs text-muted-foreground">{activity.details}</p>
                    )}
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Upcoming Tasks */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Tasks</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingTasks.map((task, index) => (
              <div 
                key={index} 
                className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                onClick={() => toast.success(`Task marked as acknowledged: ${task.task.substring(0, 30)}...`)}
              >
                <div className="flex items-center gap-3">
                  {task.priority === 'high' ? (
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                  ) : task.priority === 'medium' ? (
                    <Clock className="h-4 w-4 text-yellow-500" />
                  ) : (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  )}
                  <div>
                    <p className="text-sm font-medium">{task.task}</p>
                    <p className="text-xs text-muted-foreground">Due in {task.time}</p>
                    {task.department && (
                      <p className="text-xs text-blue-600">{task.department}</p>
                    )}
                  </div>
                </div>
                <Badge variant={
                  task.priority === 'high' ? 'destructive' :
                  task.priority === 'medium' ? 'default' : 'secondary'
                }>
                  {task.priority}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Room Status Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Current Room Status - Grand Vista Hotel</CardTitle>
          <p className="text-sm text-muted-foreground">Live status across all floors</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {rooms.slice(0, 12).map((room) => (
              <div 
                key={room.id} 
                className="text-center p-3 border rounded-lg hover:shadow-md transition-all cursor-pointer hover:scale-105"
                onClick={() => toast.info(`Opening details for ${room.name} - ${room.id}`)}
              >
                <div className="font-medium mb-1">Room {room.id}</div>
                <div className="text-xs text-muted-foreground mb-2">{room.type}</div>
                <div className="text-xs text-muted-foreground mb-2">${room.price}/night</div>
                <Badge 
                  variant={room.availability ? "default" : "destructive"}
                  className={room.availability ? "bg-green-600" : "bg-red-600"}
                >
                  {room.availability ? "Available" : "Occupied"}
                </Badge>
              </div>
            ))}
          </div>
          <div className="mt-4 text-center">
            <p className="text-sm text-muted-foreground">
              Showing rooms from floors 4-45 • Total inventory: {rooms.length} rooms
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}