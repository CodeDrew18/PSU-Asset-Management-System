"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/components/auth-provider"
import { Building2, User, Mail, Shield } from "lucide-react"
import { toast } from "sonner"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import Link from "next/link"

export default function SettingsPage() {
  const { user, checkAuth } = useAuth()
  const [users, setUsers] = useState<any[]>([])
  const [departments, setDepartments] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const [profileData, setProfileData] = useState({
    full_name: "",
    email: "",
    phone: "",
  })

  const [preferences, setPreferences] = useState({
    email_notifications: true,
    maintenance_reminders: true,
    weekly_reports: false,
  })

  useEffect(() => {
    if (!user) return

    // Always fetch the user's profile data so admins can edit their own profile
    fetchUserProfile()

    // Admins also fetch global management data
    if (user.role === "admin") {
      fetchAdminData()
    }
  }, [user])

  const fetchAdminData = async () => {
    setIsLoading(true)
    try {
      const [usersRes, deptsRes, catsRes] = await Promise.all([
        fetch("/api/users"),
        fetch("/api/departments"),
        fetch("/api/categories"),
      ])

      const usersData = await usersRes.json()
      const deptsData = await deptsRes.json()
      const catsData = await catsRes.json()

      setUsers(usersData.users || [])
      setDepartments(deptsData.departments || [])
      setCategories(catsData.categories || [])
    } catch (error) {
      console.error("[v0] Fetch settings data error:", error)
      toast.error("Failed to load settings data")
    } finally {
      setIsLoading(false)
    }
  }

  const fetchUserProfile = async () => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/profile")
      const data = await response.json()

      if (data.user) {
        setProfileData({
          full_name: data.user.full_name || "",
          email: data.user.email || "",
          phone: data.user.phone || "",
        })
      }
    } catch (error) {
      console.error("[v0] Fetch profile error:", error)
      toast.error("Failed to load profile")
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profileData),
      })

      if (response.ok) {
        toast.success("Profile updated successfully")
        checkAuth()
      } else {
        toast.error("Failed to update profile")
      }
    } catch (error) {
      console.error("[v0] Update profile error:", error)
      toast.error("An error occurred")
    }
  }

  const handleUpdatePreferences = async () => {
    try {
      const response = await fetch("/api/profile/preferences", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(preferences),
      })

      if (response.ok) {
        toast.success("Preferences updated successfully")
      } else {
        toast.error("Failed to update preferences")
      }
    } catch (error) {
      console.error("[v0] Update preferences error:", error)
      toast.error("An error occurred")
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account settings and preferences</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-4">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your account details</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="full_name">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="full_name"
                      placeholder="Enter your full name"
                      className="pl-10"
                      value={profileData.full_name}
                      onChange={(e) => setProfileData({ ...profileData, full_name: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      className="pl-10"
                      value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    placeholder="Enter your phone number"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  />
                </div>

                <Button type="submit">Update Profile</Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Account Details</CardTitle>
              <CardDescription>Your role and permissions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4" />
                  <span>Role</span>
                </div>
                <Badge variant="default" className="capitalize">
                  {user?.role.replace("_", " ")}
                </Badge>
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Building2 className="h-4 w-4" />
                  <span>Department</span>
                </div>
                <p className="text-sm font-medium">{user?.department || "Not assigned"}</p>
              </div>

              <Separator />

              <div className="space-y-1">
                <h4 className="text-sm font-medium">Your Permissions</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {user?.role === "department_head" && (
                    <>
                      <li>✓ Manage department assets</li>
                      <li>✓ Schedule maintenance</li>
                      <li>✓ View reports</li>
                      <li>✓ Approve asset transfers</li>
                    </>
                  )}
                  {user?.role === "custodian" && (
                    <>
                      <li>✓ View assets</li>
                      <li>✓ Update maintenance records</li>
                      <li>✓ Complete maintenance tasks</li>
                      <li>✓ Record asset activities</li>
                    </>
                  )}
                  {user?.role === "viewer" && (
                    <>
                      <li>✓ View assets</li>
                      <li>✓ View reports</li>
                      <li>✓ View maintenance schedules</li>
                    </>
                  )}
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preferences" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Manage how you receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="email_notifications">Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive email updates about your assets</p>
                </div>
                <Switch
                  id="email_notifications"
                  checked={preferences.email_notifications}
                  onCheckedChange={(checked) => setPreferences({ ...preferences, email_notifications: checked })}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="maintenance_reminders">Maintenance Reminders</Label>
                  <p className="text-sm text-muted-foreground">Get notified before scheduled maintenance</p>
                </div>
                <Switch
                  id="maintenance_reminders"
                  checked={preferences.maintenance_reminders}
                  onCheckedChange={(checked) => setPreferences({ ...preferences, maintenance_reminders: checked })}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="weekly_reports">Weekly Reports</Label>
                  <p className="text-sm text-muted-foreground">Receive weekly summary of asset activities</p>
                </div>
                <Switch
                  id="weekly_reports"
                  checked={preferences.weekly_reports}
                  onCheckedChange={(checked) => setPreferences({ ...preferences, weekly_reports: checked })}
                />
              </div>

              <Button onClick={handleUpdatePreferences}>Save Preferences</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

