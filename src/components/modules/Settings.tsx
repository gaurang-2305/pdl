import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Switch } from "../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Separator } from "../ui/separator";
import { 
  Building2, 
  Bell, 
  Shield, 
  CreditCard, 
  Globe, 
  Mail,
  Smartphone,
  Clock,
  DollarSign,
  Users,
  Database
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface HotelSettings {
  name: string;
  address: string;
  city: string;
  country: string;
  phone: string;
  email: string;
  website: string;
  taxId: string;
  currency: string;
  timezone: string;
  checkInTime: string;
  checkOutTime: string;
  cancellationPolicy: string;
  description: string;
}

interface NotificationSettings {
  emailNotifications: boolean;
  smsNotifications: boolean;
  newBookingAlerts: boolean;
  cancellationAlerts: boolean;
  paymentAlerts: boolean;
  maintenanceAlerts: boolean;
  reviewAlerts: boolean;
}

interface SecuritySettings {
  twoFactorAuth: boolean;
  sessionTimeout: number;
  passwordExpiry: number;
  loginAttempts: number;
  ipRestriction: boolean;
  auditLog: boolean;
}

interface PaymentSettings {
  acceptCreditCards: boolean;
  acceptDebitCards: boolean;
  acceptPaypal: boolean;
  acceptBankTransfer: boolean;
  requireDeposit: boolean;
  depositAmount: number;
  depositType: 'fixed' | 'percentage';
  refundPolicy: string;
}

export function Settings() {
  const [hotelSettings, setHotelSettings] = useState<HotelSettings>({
    name: 'LuxeStay Hotel',
    address: '123 Ocean Drive',
    city: 'Miami Beach',
    country: 'United States',
    phone: '+1 (555) 123-4567',
    email: 'info@luxestay.com',
    website: 'www.luxestay.com',
    taxId: 'US-TAX-123456',
    currency: 'USD',
    timezone: 'America/New_York',
    checkInTime: '15:00',
    checkOutTime: '11:00',
    cancellationPolicy: 'Free cancellation up to 24 hours before check-in',
    description: 'Luxury beachfront hotel offering world-class amenities and exceptional service.'
  });

  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    emailNotifications: true,
    smsNotifications: false,
    newBookingAlerts: true,
    cancellationAlerts: true,
    paymentAlerts: true,
    maintenanceAlerts: false,
    reviewAlerts: true
  });

  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>({
    twoFactorAuth: false,
    sessionTimeout: 30,
    passwordExpiry: 90,
    loginAttempts: 5,
    ipRestriction: false,
    auditLog: true
  });

  const [paymentSettings, setPaymentSettings] = useState<PaymentSettings>({
    acceptCreditCards: true,
    acceptDebitCards: true,
    acceptPaypal: true,
    acceptBankTransfer: false,
    requireDeposit: true,
    depositAmount: 100,
    depositType: 'fixed',
    refundPolicy: 'Full refund within 48 hours of cancellation'
  });

  const handleSaveHotelSettings = () => {
    toast.success('Hotel settings saved successfully!');
  };

  const handleSaveNotifications = () => {
    toast.success('Notification preferences updated!');
  };

  const handleSaveSecurity = () => {
    toast.success('Security settings updated!');
  };

  const handleSavePayment = () => {
    toast.success('Payment settings updated!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Settings</h1>
        <p className="text-muted-foreground">Configure your hotel management system settings</p>
      </div>

      <Tabs defaultValue="hotel" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="hotel">Hotel Info</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
        </TabsList>

        <TabsContent value="hotel">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Hotel Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="hotelName">Hotel Name</Label>
                  <Input
                    id="hotelName"
                    value={hotelSettings.name}
                    onChange={(e) => setHotelSettings({...hotelSettings, name: e.target.value})}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="taxId">Tax ID</Label>
                  <Input
                    id="taxId"
                    value={hotelSettings.taxId}
                    onChange={(e) => setHotelSettings({...hotelSettings, taxId: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={hotelSettings.address}
                    onChange={(e) => setHotelSettings({...hotelSettings, address: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={hotelSettings.city}
                    onChange={(e) => setHotelSettings({...hotelSettings, city: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Select value={hotelSettings.country} onValueChange={(value) => setHotelSettings({...hotelSettings, country: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="United States">United States</SelectItem>
                      <SelectItem value="Canada">Canada</SelectItem>
                      <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                      <SelectItem value="France">France</SelectItem>
                      <SelectItem value="Germany">Germany</SelectItem>
                      <SelectItem value="Australia">Australia</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={hotelSettings.phone}
                    onChange={(e) => setHotelSettings({...hotelSettings, phone: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={hotelSettings.email}
                    onChange={(e) => setHotelSettings({...hotelSettings, email: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    value={hotelSettings.website}
                    onChange={(e) => setHotelSettings({...hotelSettings, website: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Select value={hotelSettings.currency} onValueChange={(value) => setHotelSettings({...hotelSettings, currency: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD - US Dollar</SelectItem>
                      <SelectItem value="EUR">EUR - Euro</SelectItem>
                      <SelectItem value="GBP">GBP - British Pound</SelectItem>
                      <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                      <SelectItem value="AUD">AUD - Australian Dollar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select value={hotelSettings.timezone} onValueChange={(value) => setHotelSettings({...hotelSettings, timezone: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="America/New_York">Eastern Time</SelectItem>
                      <SelectItem value="America/Chicago">Central Time</SelectItem>
                      <SelectItem value="America/Denver">Mountain Time</SelectItem>
                      <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                      <SelectItem value="Europe/London">London</SelectItem>
                      <SelectItem value="Europe/Paris">Paris</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="checkInTime">Check-in Time</Label>
                  <Input
                    id="checkInTime"
                    type="time"
                    value={hotelSettings.checkInTime}
                    onChange={(e) => setHotelSettings({...hotelSettings, checkInTime: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="checkOutTime">Check-out Time</Label>
                  <Input
                    id="checkOutTime"
                    type="time"
                    value={hotelSettings.checkOutTime}
                    onChange={(e) => setHotelSettings({...hotelSettings, checkOutTime: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Hotel Description</Label>
                <Textarea
                  id="description"
                  value={hotelSettings.description}
                  onChange={(e) => setHotelSettings({...hotelSettings, description: e.target.value})}
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cancellationPolicy">Cancellation Policy</Label>
                <Textarea
                  id="cancellationPolicy"
                  value={hotelSettings.cancellationPolicy}
                  onChange={(e) => setHotelSettings({...hotelSettings, cancellationPolicy: e.target.value})}
                  rows={3}
                />
              </div>

              <Button onClick={handleSaveHotelSettings}>Save Hotel Settings</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      Email Notifications
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Receive notifications via email
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.emailNotifications}
                    onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, emailNotifications: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="flex items-center gap-2">
                      <Smartphone className="h-4 w-4" />
                      SMS Notifications
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Receive notifications via SMS
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.smsNotifications}
                    onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, smsNotifications: checked})}
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-medium">Alert Types</h3>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>New Booking Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Get notified when new bookings are made
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.newBookingAlerts}
                    onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, newBookingAlerts: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Cancellation Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Get notified when bookings are cancelled
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.cancellationAlerts}
                    onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, cancellationAlerts: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Payment Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Get notified about payment transactions
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.paymentAlerts}
                    onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, paymentAlerts: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Maintenance Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Get notified about maintenance requests
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.maintenanceAlerts}
                    onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, maintenanceAlerts: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Review Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Get notified about new guest reviews
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.reviewAlerts}
                    onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, reviewAlerts: checked})}
                  />
                </div>
              </div>

              <Button onClick={handleSaveNotifications}>Save Notification Settings</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Two-Factor Authentication</Label>
                    <p className="text-sm text-muted-foreground">
                      Add an extra layer of security to user accounts
                    </p>
                  </div>
                  <Switch
                    checked={securitySettings.twoFactorAuth}
                    onCheckedChange={(checked) => setSecuritySettings({...securitySettings, twoFactorAuth: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>IP Address Restriction</Label>
                    <p className="text-sm text-muted-foreground">
                      Restrict access to specific IP addresses
                    </p>
                  </div>
                  <Switch
                    checked={securitySettings.ipRestriction}
                    onCheckedChange={(checked) => setSecuritySettings({...securitySettings, ipRestriction: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Audit Logging</Label>
                    <p className="text-sm text-muted-foreground">
                      Keep detailed logs of all system activities
                    </p>
                  </div>
                  <Switch
                    checked={securitySettings.auditLog}
                    onCheckedChange={(checked) => setSecuritySettings({...securitySettings, auditLog: checked})}
                  />
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                  <Input
                    id="sessionTimeout"
                    type="number"
                    value={securitySettings.sessionTimeout}
                    onChange={(e) => setSecuritySettings({...securitySettings, sessionTimeout: parseInt(e.target.value)})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="passwordExpiry">Password Expiry (days)</Label>
                  <Input
                    id="passwordExpiry"
                    type="number"
                    value={securitySettings.passwordExpiry}
                    onChange={(e) => setSecuritySettings({...securitySettings, passwordExpiry: parseInt(e.target.value)})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="loginAttempts">Max Login Attempts</Label>
                  <Input
                    id="loginAttempts"
                    type="number"
                    value={securitySettings.loginAttempts}
                    onChange={(e) => setSecuritySettings({...securitySettings, loginAttempts: parseInt(e.target.value)})}
                  />
                </div>
              </div>

              <Button onClick={handleSaveSecurity}>Save Security Settings</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Payment Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-medium">Accepted Payment Methods</h3>
                
                <div className="flex items-center justify-between">
                  <Label>Credit Cards</Label>
                  <Switch
                    checked={paymentSettings.acceptCreditCards}
                    onCheckedChange={(checked) => setPaymentSettings({...paymentSettings, acceptCreditCards: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label>Debit Cards</Label>
                  <Switch
                    checked={paymentSettings.acceptDebitCards}
                    onCheckedChange={(checked) => setPaymentSettings({...paymentSettings, acceptDebitCards: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label>PayPal</Label>
                  <Switch
                    checked={paymentSettings.acceptPaypal}
                    onCheckedChange={(checked) => setPaymentSettings({...paymentSettings, acceptPaypal: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label>Bank Transfer</Label>
                  <Switch
                    checked={paymentSettings.acceptBankTransfer}
                    onCheckedChange={(checked) => setPaymentSettings({...paymentSettings, acceptBankTransfer: checked})}
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-medium">Deposit Settings</h3>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Require Deposit</Label>
                    <p className="text-sm text-muted-foreground">
                      Require a deposit for all bookings
                    </p>
                  </div>
                  <Switch
                    checked={paymentSettings.requireDeposit}
                    onCheckedChange={(checked) => setPaymentSettings({...paymentSettings, requireDeposit: checked})}
                  />
                </div>

                {paymentSettings.requireDeposit && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="depositAmount">Deposit Amount</Label>
                      <Input
                        id="depositAmount"
                        type="number"
                        value={paymentSettings.depositAmount}
                        onChange={(e) => setPaymentSettings({...paymentSettings, depositAmount: parseInt(e.target.value)})}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="depositType">Deposit Type</Label>
                      <Select value={paymentSettings.depositType} onValueChange={(value: 'fixed' | 'percentage') => setPaymentSettings({...paymentSettings, depositType: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="fixed">Fixed Amount</SelectItem>
                          <SelectItem value="percentage">Percentage</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="refundPolicy">Refund Policy</Label>
                <Textarea
                  id="refundPolicy"
                  value={paymentSettings.refundPolicy}
                  onChange={(e) => setPaymentSettings({...paymentSettings, refundPolicy: e.target.value})}
                  rows={3}
                />
              </div>

              <Button onClick={handleSavePayment}>Save Payment Settings</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}