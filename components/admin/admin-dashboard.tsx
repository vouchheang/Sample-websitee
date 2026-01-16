"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  BarChart3, 
  BookOpen, 
  Calendar,
  FileText,
  Users,
  TrendingUp,
  Settings,
  Plus,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal,
  UserCheck,
  Clock,
  Award,
  Target,
  Zap,
  Globe
} from "lucide-react"

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  // Static demo data
  const stats = [
    { title: "Total Courses", value: "24", change: "+2", icon: BookOpen },
    { title: "Total Students", value: "1,234", change: "+12%", icon: Users },
    { title: "News Articles", value: "18", change: "+3", icon: FileText },
    { title: "Applications", value: "89", change: "+15%", icon: TrendingUp },
  ]

  const courses = [
    { id: 1, title: "Agricultural Technology", students: 45, status: "Active", category: "Agriculture" },
    { id: 2, title: "Web Development", students: 67, status: "Active", category: "Technology" },
    { id: 3, title: "Construction Management", students: 38, status: "Active", category: "Construction" },
    { id: 4, title: "Automotive Mechanics", students: 52, status: "Draft", category: "Mechanics" },
  ]

  const news = [
    { id: 1, title: "New Agricultural Program Launch", date: "2024-01-15", status: "Published", views: 234 },
    { id: 2, title: "TechVoc Partners with Local Industry", date: "2024-01-12", status: "Published", views: 189 },
    { id: 3, title: "Student Success Stories", date: "2024-01-10", status: "Draft", views: 0 },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Manage your educational institute content</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" className="hover-scale">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button size="sm" className="hover-glow">
                <Plus className="h-4 w-4 mr-2" />
                Quick Add
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 gpu-accelerated">
            <TabsTrigger value="overview" className="hover-scale">Overview</TabsTrigger>
            <TabsTrigger value="courses" className="hover-scale">Courses</TabsTrigger>
            <TabsTrigger value="news" className="hover-scale">News</TabsTrigger>
            <TabsTrigger value="students" className="hover-scale">Students</TabsTrigger>
            <TabsTrigger value="pages" className="hover-scale">Pages</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <Card key={index} className="hover-lift card-tilt gpu-accelerated">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                      <Icon className="h-4 w-4 text-muted-foreground group-hover:animate-bounce-subtle" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <p className="text-xs text-green-600">
                        {stat.change} from last month
                      </p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Card className="hover-glow gpu-accelerated">
                <CardHeader>
                  <CardTitle>Recent Courses</CardTitle>
                  <CardDescription>Latest course additions and updates</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {courses.slice(0, 3).map((course) => (
                      <div key={course.id} className="flex items-center justify-between hover-scale p-2 rounded transition-colors">
                        <div>
                          <p className="font-medium">{course.title}</p>
                          <p className="text-sm text-gray-600">{course.students} students</p>
                        </div>
                        <Badge variant={course.status === "Active" ? "default" : "secondary"}>
                          {course.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="hover-glow gpu-accelerated">
                <CardHeader>
                  <CardTitle>Recent News</CardTitle>
                  <CardDescription>Latest news articles and updates</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {news.slice(0, 3).map((article) => (
                      <div key={article.id} className="flex items-center justify-between hover-scale p-2 rounded transition-colors">
                        <div>
                          <p className="font-medium">{article.title}</p>
                          <p className="text-sm text-gray-600">{article.views} views</p>
                        </div>
                        <Badge variant={article.status === "Published" ? "default" : "secondary"}>
                          {article.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="courses" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Course Management</CardTitle>
                    <CardDescription>Manage your course catalog and content</CardDescription>
                  </div>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Course
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {courses.map((course) => (
                    <div key={course.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-medium">{course.title}</h3>
                          <Badge variant="outline">{course.category}</Badge>
                          <Badge variant={course.status === "Active" ? "default" : "secondary"}>
                            {course.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{course.students} enrolled students</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="news" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>News Management</CardTitle>
                    <CardDescription>Manage news articles and announcements</CardDescription>
                  </div>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Article
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {news.map((article) => (
                    <div key={article.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-medium">{article.title}</h3>
                          <Badge variant={article.status === "Published" ? "default" : "secondary"}>
                            {article.status}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                          <span className="flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            {article.date}
                          </span>
                          <span>{article.views} views</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="students" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Student Management</CardTitle>
                <CardDescription>View and manage student information</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Users className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium mb-2">Student Management</h3>
                  <p className="text-gray-600 mb-4">Manage student enrollment, records, and performance</p>
                  <Button>View All Students</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pages" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Page Management</CardTitle>
                <CardDescription>Manage static pages and website content</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "Home Page", path: "/", lastModified: "2024-01-15", status: "Published" },
                    { name: "About Us", path: "/about", lastModified: "2024-01-14", status: "Published" },
                    { name: "Courses", path: "/courses", lastModified: "2024-01-13", status: "Published" },
                    { name: "Contact", path: "/contact", lastModified: "2024-01-12", status: "Published" },
                    { name: "Admissions", path: "/admissions", lastModified: "2024-01-11", status: "Draft" },
                  ].map((page, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-medium">{page.name}</h3>
                          <Badge variant="outline">{page.path}</Badge>
                          <Badge variant={page.status === "Published" ? "default" : "secondary"}>
                            {page.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">Last modified: {page.lastModified}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
