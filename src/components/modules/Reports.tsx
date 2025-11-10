import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Button } from "../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Calendar } from "../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Label } from "../ui/label";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign, 
  Users, 
  Bed, 
  Calendar as CalendarIcon,
  Download,
  Filter,
  BarChart3,
  PieChart as PieChartIcon,
  FileText,
  MapPin,
  Activity,
  Target,
  Award
} from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner@2.0.3";

const COLORS = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#06b6d4', '#ec4899'];

// Combined data from both modules
const mockRevenueData = [
  { month: 'Jan', revenue: 985000, bookings: 1240, occupancy: 78 },
  { month: 'Feb', revenue: 1120000, bookings: 1380, occupancy: 82 },
  { month: 'Mar', revenue: 1350000, bookings: 1650, occupancy: 89 },
  { month: 'Apr', revenue: 1280000, bookings: 1520, occupancy: 85 },
  { month: 'May', revenue: 1450000, bookings: 1780, occupancy: 91 },
  { month: 'Jun', revenue: 1620000, bookings: 1920, occupancy: 94 },
  { month: 'Jul', revenue: 1780000, bookings: 2050, occupancy: 96 },
  { month: 'Aug', revenue: 1690000, bookings: 1950, occupancy: 93 },
  { month: 'Sep', revenue: 1520000, bookings: 1780, occupancy: 88 },
  { month: 'Oct', revenue: 1420000, bookings: 1680, occupancy: 86 },
  { month: 'Nov', revenue: 1380000, bookings: 1620, occupancy: 84 },
  { month: 'Dec', revenue: 1580000, bookings: 1850, occupancy: 90 }
];

const propertyPerformance = [
  { property: 'Manhattan', revenue: 4250000, rooms: 485, occupancy: 92 },
  { property: 'Miami Beach', revenue: 3180000, rooms: 320, occupancy: 88 },
  { property: 'London', revenue: 3650000, rooms: 380, occupancy: 90 },
  { property: 'Paris', revenue: 3420000, rooms: 350, occupancy: 89 },
  { property: 'Tokyo', revenue: 3980000, rooms: 420, occupancy: 91 },
  { property: 'Dubai', revenue: 4120000, rooms: 380, occupancy: 93 },
  { property: 'Singapore', revenue: 3520000, rooms: 310, occupancy: 87 },
  { property: 'Sydney', revenue: 2980000, rooms: 280, occupancy: 85 },
  { property: 'Rome', revenue: 3150000, rooms: 295, occupancy: 86 },
  { property: 'Maldives', revenue: 2850000, rooms: 180, occupancy: 94 }
];

const mockRoomTypeData = [
  { name: 'Standard', bookings: 980, revenue: 3920000, color: '#3b82f6' },
  { name: 'Deluxe', bookings: 720, revenue: 6480000, color: '#10b981' },
  { name: 'Executive', bookings: 450, revenue: 5850000, color: '#8b5cf6' },
  { name: 'Suite', bookings: 380, revenue: 8360000, color: '#f59e0b' },
  { name: 'Presidential', bookings: 120, revenue: 9600000, color: '#ec4899' }
];

const guestSegmentation = [
  { segment: 'Leisure', percentage: 45, bookings: 8520 },
  { segment: 'Business', percentage: 35, bookings: 6630 },
  { segment: 'VIP', percentage: 12, bookings: 2268 },
  { segment: 'Corporate Contracts', percentage: 8, bookings: 1512 }
];

export function Reports() {
  const [dateRange, setDateRange] = useState({
    from: new Date(2024, 0, 1),
    to: new Date()
  });
  const [reportType, setReportType] = useState('monthly');
  const [selectedProperty, setSelectedProperty] = useState('all');

  const totalRevenue = mockRevenueData.reduce((sum, item) => sum + item.revenue, 0);
  const totalBookings = mockRevenueData.reduce((sum, item) => sum + item.bookings, 0);
  const avgOccupancy = mockRevenueData.reduce((sum, item) => sum + item.occupancy, 0) / mockRevenueData.length;
  const avgDailyRate = totalRevenue / totalBookings;

  const currentMonth = mockRevenueData[mockRevenueData.length - 1];
  const previousMonth = mockRevenueData[mockRevenueData.length - 2];
  const revenueGrowth = ((currentMonth.revenue - previousMonth.revenue) / previousMonth.revenue) * 100;
  const bookingGrowth = ((currentMonth.bookings - previousMonth.bookings) / previousMonth.bookings) * 100;

  const handleExportReport = (format: string) => {
    toast.success(`${format} report exported successfully!`, {
      description: `Your report has been downloaded`
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Reports & Analytics</h1>
          <p className="text-muted-foreground">Comprehensive business intelligence and performance insights</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={reportType} onValueChange={setReportType}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedProperty} onValueChange={setSelectedProperty}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Properties</SelectItem>
              <SelectItem value="manhattan">Manhattan</SelectItem>
              <SelectItem value="miami">Miami Beach</SelectItem>
              <SelectItem value="london">London</SelectItem>
              <SelectItem value="paris">Paris</SelectItem>
              <SelectItem value="tokyo">Tokyo</SelectItem>
            </SelectContent>
          </Select>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4" />
                {format(dateRange.from, "MMM dd")} - {format(dateRange.to, "MMM dd, yyyy")}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="range"
                selected={{ from: dateRange.from, to: dateRange.to }}
                onSelect={(range) => {
                  if (range?.from && range?.to) {
                    setDateRange({ from: range.from, to: range.to });
                  }
                }}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => toast.info('Revenue details opened')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${(totalRevenue / 1000000).toFixed(2)}M</div>
            <div className="flex items-center gap-1 text-xs">
              <TrendingUp className={`h-3 w-3 ${revenueGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`} />
              <span className={revenueGrowth >= 0 ? 'text-green-600' : 'text-red-600'}>
                {revenueGrowth >= 0 ? '+' : ''}{revenueGrowth.toFixed(1)}%
              </span>
              <span className="text-muted-foreground">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => toast.info('Booking details opened')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalBookings.toLocaleString()}</div>
            <div className="flex items-center gap-1 text-xs">
              <TrendingUp className={`h-3 w-3 ${bookingGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`} />
              <span className={bookingGrowth >= 0 ? 'text-green-600' : 'text-red-600'}>
                {bookingGrowth >= 0 ? '+' : ''}{bookingGrowth.toFixed(1)}%
              </span>
              <span className="text-muted-foreground">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => toast.info('Occupancy details opened')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Occupancy</CardTitle>
            <Bed className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgOccupancy.toFixed(1)}%</div>
            <Progress value={avgOccupancy} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => toast.info('Performance details opened')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Daily Rate</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${avgDailyRate.toFixed(0)}</div>
            <div className="text-xs text-muted-foreground">Revenue per booking</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="revenue" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="occupancy">Occupancy</TabsTrigger>
          <TabsTrigger value="properties">Properties</TabsTrigger>
          <TabsTrigger value="rooms">Rooms</TabsTrigger>
          <TabsTrigger value="export">Export</TabsTrigger>
        </TabsList>

        {/* Revenue Analysis Tab */}
        <TabsContent value="revenue" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Trends</CardTitle>
                <CardDescription>Monthly revenue performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={mockRevenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Revenue']} />
                      <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Bookings Trend</CardTitle>
                <CardDescription>Monthly booking volume</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={mockRevenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="bookings" fill="#10b981" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Current Month</span>
                    <span className="font-medium">${currentMonth.revenue.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Previous Month</span>
                    <span className="font-medium">${previousMonth.revenue.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Growth</span>
                    <Badge variant={revenueGrowth >= 0 ? "default" : "destructive"}>
                      {revenueGrowth >= 0 ? '+' : ''}{revenueGrowth.toFixed(1)}%
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Peak Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[...mockRevenueData]
                    .sort((a, b) => b.revenue - a.revenue)
                    .slice(0, 3)
                    .map((month, index) => (
                      <div key={month.month} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Badge variant="outline">#{index + 1}</Badge>
                          <span>{month.month}</span>
                        </div>
                        <span className="font-medium">${month.revenue.toLocaleString()}</span>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Occupancy Trends Tab */}
        <TabsContent value="occupancy" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Occupancy Rate Over Time</CardTitle>
              <CardDescription>Track occupancy performance across all properties</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={mockRevenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip formatter={(value) => [`${value}%`, 'Occupancy Rate']} />
                    <Line 
                      type="monotone" 
                      dataKey="occupancy" 
                      stroke="#10b981" 
                      strokeWidth={3}
                      dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Highest Occupancy</CardTitle>
              </CardHeader>
              <CardContent>
                {[...mockRevenueData]
                  .sort((a, b) => b.occupancy - a.occupancy)
                  .slice(0, 3)
                  .map((month) => (
                    <div key={month.month} className="flex items-center justify-between mb-3">
                      <span>{month.month}</span>
                      <Badge variant="secondary">{month.occupancy}%</Badge>
                    </div>
                  ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Lowest Occupancy</CardTitle>
              </CardHeader>
              <CardContent>
                {[...mockRevenueData]
                  .sort((a, b) => a.occupancy - b.occupancy)
                  .slice(0, 3)
                  .map((month) => (
                    <div key={month.month} className="flex items-center justify-between mb-3">
                      <span>{month.month}</span>
                      <Badge variant="outline">{month.occupancy}%</Badge>
                    </div>
                  ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Target vs Actual</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span>Target Occupancy</span>
                    <span className="font-medium">85%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Current Average</span>
                    <span className="font-medium">{avgOccupancy.toFixed(1)}%</span>
                  </div>
                  <Progress value={avgOccupancy} className="mt-2" />
                  <div className="text-xs text-muted-foreground">
                    {avgOccupancy >= 85 ? 'Target achieved!' : `${(85 - avgOccupancy).toFixed(1)}% below target`}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Property Performance Tab */}
        <TabsContent value="properties" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Property Revenue Comparison</CardTitle>
              <CardDescription>Performance across all Grand Vista locations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={propertyPerformance} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="property" type="category" width={100} />
                    <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Revenue']} />
                    <Bar dataKey="revenue" fill="#8b5cf6" radius={[0, 8, 8, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {propertyPerformance.slice(0, 5).map((property) => (
              <Card 
                key={property.property} 
                className="cursor-pointer hover:shadow-lg transition-all hover:scale-105"
                onClick={() => toast.info(`Viewing ${property.property} details`)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <Badge variant={property.occupancy >= 90 ? "default" : "secondary"}>
                      {property.occupancy}% occ
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-1">
                  <h3 className="font-semibold">{property.property}</h3>
                  <p className="text-xs text-muted-foreground">{property.rooms} rooms</p>
                  <p className="text-sm font-medium">${(property.revenue / 1000000).toFixed(2)}M</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Room Performance Tab */}
        <TabsContent value="rooms" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Room Type Performance</CardTitle>
                <CardDescription>Revenue distribution by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={mockRoomTypeData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="revenue"
                      >
                        {mockRoomTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Revenue']} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Booking Volume</CardTitle>
                <CardDescription>Bookings by room type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={mockRoomTypeData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="bookings" fill="#f59e0b" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Room Type Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockRoomTypeData.map((roomType, index) => (
                  <div 
                    key={roomType.name} 
                    className="space-y-2 cursor-pointer hover:bg-muted/50 p-3 rounded-lg transition-colors"
                    onClick={() => toast.info(`Viewing ${roomType.name} details`)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: roomType.color }}
                        />
                        <span className="font-medium">{roomType.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {roomType.bookings} bookings
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Revenue: ${roomType.revenue.toLocaleString()}</span>
                      <span>Avg: ${Math.round(roomType.revenue / roomType.bookings)}</span>
                    </div>
                    <Progress 
                      value={(roomType.revenue / Math.max(...mockRoomTypeData.map(r => r.revenue))) * 100} 
                      className="h-2"
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Export Reports Tab */}
        <TabsContent value="export" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => handleExportReport('Financial Report (PDF)')}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Financial Report
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Comprehensive financial analysis including revenue, expenses, and profit margins
                </p>
                <div className="space-y-2">
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExportReport('Financial Report (PDF)');
                    }}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export as PDF
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExportReport('Financial Report (Excel)');
                    }}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export as Excel
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => handleExportReport('Occupancy Report (PDF)')}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Occupancy Report
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Detailed occupancy statistics and trends analysis
                </p>
                <div className="space-y-2">
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExportReport('Occupancy Report (PDF)');
                    }}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export as PDF
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExportReport('Occupancy Report (CSV)');
                    }}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export as CSV
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => handleExportReport('Guest Analysis (Excel)')}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChartIcon className="h-5 w-5" />
                  Guest Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Guest demographics, preferences, and booking patterns
                </p>
                <div className="space-y-2">
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExportReport('Guest Analysis (Excel)');
                    }}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export as Excel
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExportReport('Guest Analysis (CSV)');
                    }}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export as CSV
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Custom Report Builder</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Report Type</Label>
                  <Select defaultValue="revenue">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="revenue">Revenue Analysis</SelectItem>
                      <SelectItem value="occupancy">Occupancy Report</SelectItem>
                      <SelectItem value="guest">Guest Analysis</SelectItem>
                      <SelectItem value="room">Room Performance</SelectItem>
                      <SelectItem value="property">Property Comparison</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Date Range</Label>
                  <Select defaultValue="monthly">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Last 30 Days</SelectItem>
                      <SelectItem value="monthly">Last 12 Months</SelectItem>
                      <SelectItem value="quarterly">Last 4 Quarters</SelectItem>
                      <SelectItem value="yearly">Last 3 Years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Format</Label>
                  <Select defaultValue="pdf">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF</SelectItem>
                      <SelectItem value="excel">Excel</SelectItem>
                      <SelectItem value="csv">CSV</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <Button 
                className="w-full md:w-auto"
                onClick={() => handleExportReport('Custom Report')}
              >
                <Download className="h-4 w-4 mr-2" />
                Generate Custom Report
              </Button>
            </CardContent>
          </Card>

          {/* Quick Export Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Export Options</CardTitle>
              <CardDescription>Download comprehensive reports for detailed analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button 
                  variant="outline" 
                  className="h-auto flex-col gap-2 py-4"
                  onClick={() => handleExportReport('Complete Financial Report')}
                >
                  <DollarSign className="h-5 w-5" />
                  <span>Financial Report</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-auto flex-col gap-2 py-4"
                  onClick={() => handleExportReport('Occupancy Report')}
                >
                  <Activity className="h-5 w-5" />
                  <span>Occupancy Report</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-auto flex-col gap-2 py-4"
                  onClick={() => handleExportReport('Performance KPIs')}
                >
                  <Target className="h-5 w-5" />
                  <span>Performance KPIs</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-auto flex-col gap-2 py-4"
                  onClick={() => handleExportReport('Custom Analytics')}
                >
                  <BarChart3 className="h-5 w-5" />
                  <span>Custom Report</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
