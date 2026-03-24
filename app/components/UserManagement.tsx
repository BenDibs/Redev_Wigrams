import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import {
  Users,
  Plus,
  Search,
  Edit,
  Trash2,
  Shield,
  Mail,
  Phone,
  Calendar,
  CheckCircle2,
  XCircle,
  Loader2,
  UserPlus,
  Download,
  Settings,
  Briefcase,
  FileText,
  Key,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "./ui/utils";
import { Badge } from "./ui/badge";
import { GlobalSidebar, GlobalSidebarItem } from "./GlobalSidebar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Checkbox } from "./ui/checkbox";

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  status: "Active" | "Inactive";
  lastLogin: string;
  createdDate: string;
}

interface ScreenPermission {
  screen: string;
  view: boolean;
  add: boolean;
  edit: boolean;
  delete: boolean;
}

interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  screenPermissions?: ScreenPermission[];
  userCount: number;
  createdDate: string;
}

interface Department {
  id: string;
  name: string;
  description: string;
  manager: string;
  userCount: number;
  createdDate: string;
}

type UserManagementSection = "user-setup" | "roles-department";

const SUBSYSTEMS = {
  "All Subsystems": [
    "User Management",
    "Network Management",
    "GIS Map",
    "Inventory Management",
    "Survey Management",
    "Mobile Staging",
    "Condition Surveys",
    "Condition Assessment",
    "Maintenance Programming",
    "Budgeting",
    "Prioritization",
    "Reports",
    "Pavement Management",
    "Pavement Inventory",
    "Pavement Condition",
    "Bridge Management",
    "Bridge Inventory",
    "Bridge Inspection",
    "Axle Load Management",
    "Axle Load Monitoring",
    "Weight Station Management",
  ],
  "Pavement Management System": [
    "Pavement Management",
    "Pavement Inventory",
    "Pavement Condition",
  ],
  "Bridge Management System": [
    "Bridge Management",
    "Bridge Inventory",
    "Bridge Inspection",
  ],
  "Axle Load": [
    "Axle Load Management",
    "Axle Load Monitoring",
    "Weight Station Management",
  ],
  "General": [
    "User Management",
    "Network Management",
    "GIS Map",
    "Inventory Management",
    "Survey Management",
    "Mobile Staging",
    "Condition Surveys",
    "Condition Assessment",
    "Maintenance Programming",
    "Budgeting",
    "Prioritization",
    "Reports",
  ],
};

const SYSTEM_SCREENS = SUBSYSTEMS["All Subsystems"];

const sidebarItems = [
  { id: "user-setup" as const, label: "User Setup", icon: Users },
  { id: "roles-department" as const, label: "Roles & Department", icon: Briefcase },
];

interface UserManagementProps {
  onNavigate?: (page: string) => void;
}

export function UserManagement({ onNavigate }: UserManagementProps = {}) {
  const [activeSection, setActiveSection] = useState<UserManagementSection>("user-setup");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showAddUserDialog, setShowAddUserDialog] = useState(false);
  const [showEditUserDialog, setShowEditUserDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showAddRoleDialog, setShowAddRoleDialog] = useState(false);
  const [showEditRoleDialog, setShowEditRoleDialog] = useState(false);
  const [showAddDepartmentDialog, setShowAddDepartmentDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [selectedSubsystem, setSelectedSubsystem] = useState<keyof typeof SUBSYSTEMS>("All Subsystems");
  const [isLoading, setIsLoading] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    department: "",
    status: "Active" as "Active" | "Inactive",
    password: "",
    confirmPassword: "",
    forcePasswordReset: false,
  });

  const [roleFormData, setRoleFormData] = useState({
    name: "",
    description: "",
    permissions: [] as string[],
    screenPermissions: SYSTEM_SCREENS.map(screen => ({
      screen,
      view: false,
      add: false,
      edit: false,
      delete: false,
    })) as ScreenPermission[],
  });

  const [departmentFormData, setDepartmentFormData] = useState({
    name: "",
    description: "",
    manager: "",
  });

  const [users, setUsers] = useState<User[]>([
    {
      id: "U001",
      name: "Kwame Mensah",
      email: "kwame.mensah@roads.gov.gh",
      phone: "+233 24-567-8901",
      role: "System Administrator",
      department: "IT & Infrastructure",
      status: "Active",
      lastLogin: "2026-03-16 09:30 AM",
      createdDate: "2025-01-15",
    },
    {
      id: "U002",
      name: "Ama Osei",
      email: "ama.osei@roads.gov.gh",
      phone: "+233 24-567-8902",
      role: "Road Engineer",
      department: "Pavement Management",
      status: "Active",
      lastLogin: "2026-03-16 08:15 AM",
      createdDate: "2025-02-20",
    },
    {
      id: "U003",
      name: "Kofi Asante",
      email: "kofi.asante@roads.gov.gh",
      phone: "+233 24-567-8903",
      role: "Bridge Inspector",
      department: "Bridge Management",
      status: "Active",
      lastLogin: "2026-03-15 04:45 PM",
      createdDate: "2025-03-10",
    },
    {
      id: "U004",
      name: "Akua Addo",
      email: "akua.addo@roads.gov.gh",
      phone: "+233 24-567-8904",
      role: "Data Analyst",
      department: "Planning & Analytics",
      status: "Active",
      lastLogin: "2026-03-16 10:00 AM",
      createdDate: "2025-04-05",
    },
    {
      id: "U005",
      name: "Yaw Boateng",
      email: "yaw.boateng@roads.gov.gh",
      phone: "+233 24-567-8905",
      role: "Budget Manager",
      department: "Finance",
      status: "Active",
      lastLogin: "2026-03-14 03:20 PM",
      createdDate: "2025-05-12",
    },
    {
      id: "U006",
      name: "Abena Owusu",
      email: "abena.owusu@roads.gov.gh",
      phone: "+233 24-567-8906",
      role: "Field Surveyor",
      department: "Survey Operations",
      status: "Inactive",
      lastLogin: "2026-02-28 11:30 AM",
      createdDate: "2024-11-08",
    },
    {
      id: "U007",
      name: "Kwabena Agyeman",
      email: "kwabena.agyeman@roads.gov.gh",
      phone: "+233 24-567-8907",
      role: "Maintenance Planner",
      department: "Maintenance Programming",
      status: "Active",
      lastLogin: "2026-03-16 07:50 AM",
      createdDate: "2025-06-18",
    },
    {
      id: "U008",
      name: "Efua Appiah",
      email: "efua.appiah@roads.gov.gh",
      phone: "+233 24-567-8908",
      role: "GIS Specialist",
      department: "Spatial Data Management",
      status: "Active",
      lastLogin: "2026-03-15 02:10 PM",
      createdDate: "2025-07-22",
    },
  ]);

  const [rolesData, setRolesData] = useState<Role[]>([
    {
      id: "R001",
      name: "System Administrator",
      description: "Full system access with all permissions",
      permissions: ["All Access"],
      userCount: 1,
      createdDate: "2024-01-01",
    },
    {
      id: "R002",
      name: "Road Engineer",
      description: "Access to pavement and road management modules",
      permissions: ["Pavement Management", "Network Management", "Reports"],
      userCount: 1,
      createdDate: "2024-02-15",
    },
    {
      id: "R003",
      name: "Bridge Inspector",
      description: "Access to bridge management and inspection modules",
      permissions: ["Bridge Management", "Inspections", "Reports"],
      userCount: 1,
      createdDate: "2024-03-10",
    },
    {
      id: "R004",
      name: "Data Analyst",
      description: "View and analyze road asset data",
      permissions: ["Reports", "Analytics", "Data Export"],
      userCount: 1,
      createdDate: "2024-04-05",
    },
    {
      id: "R005",
      name: "Budget Manager",
      description: "Manage budgets and financial planning",
      permissions: ["Budgeting", "Prioritization", "Reports"],
      userCount: 1,
      createdDate: "2024-05-12",
    },
  ]);

  const [departmentsData] = useState<Department[]>([
    {
      id: "D001",
      name: "IT & Infrastructure",
      description: "Information technology and system infrastructure",
      manager: "Kwame Mensah",
      userCount: 1,
      createdDate: "2024-01-01",
    },
    {
      id: "D002",
      name: "Pavement Management",
      description: "Road pavement maintenance and management",
      manager: "Ama Osei",
      userCount: 1,
      createdDate: "2024-02-15",
    },
    {
      id: "D003",
      name: "Bridge Management",
      description: "Bridge inspection and maintenance",
      manager: "Kofi Asante",
      userCount: 1,
      createdDate: "2024-03-10",
    },
    {
      id: "D004",
      name: "Planning & Analytics",
      description: "Data analysis and strategic planning",
      manager: "Akua Addo",
      userCount: 1,
      createdDate: "2024-04-05",
    },
    {
      id: "D005",
      name: "Finance",
      description: "Financial management and budgeting",
      manager: "Yaw Boateng",
      userCount: 1,
      createdDate: "2024-05-12",
    },
  ]);

  const roles = [
    "System Administrator",
    "Road Engineer",
    "Bridge Inspector",
    "Data Analyst",
    "Budget Manager",
    "Field Surveyor",
    "Maintenance Planner",
    "GIS Specialist",
    "Viewer",
  ];

  const departments = [
    "IT & Infrastructure",
    "Pavement Management",
    "Bridge Management",
    "Planning & Analytics",
    "Finance",
    "Survey Operations",
    "Maintenance Programming",
    "Spatial Data Management",
  ];

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = filterRole === "all" || user.role === filterRole;
    const matchesStatus = filterStatus === "all" || user.status === filterStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleAddUser = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      role: "",
      department: "",
      status: "Active",
      password: "",
      confirmPassword: "",
      forcePasswordReset: false,
    });
    setShowAddUserDialog(true);
  };

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      department: user.department,
      status: user.status,
      password: "",
      confirmPassword: "",
      forcePasswordReset: false,
    });
    setShowEditUserDialog(true);
  };

  const handleDeleteUser = (user: User) => {
    setSelectedUser(user);
    setShowDeleteDialog(true);
  };

  const handleSaveNewUser = () => {
    setIsLoading(true);
    setTimeout(() => {
      // Generate new user ID
      const newId = `U${String(users.length + 1).padStart(3, '0')}`;
      
      // Create new user object
      const newUser: User = {
        id: newId,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        role: formData.role,
        department: formData.department,
        status: formData.status,
        lastLogin: "Never",
        createdDate: new Date().toISOString().split('T')[0],
      };
      
      // Add user to the list
      setUsers(prevUsers => [...prevUsers, newUser]);
      
      toast.success("User created successfully", {
        description: `${formData.name} has been added to the system`,
      });
      setShowAddUserDialog(false);
      setIsLoading(false);
    }, 1000);
  };

  const handleSaveEditUser = () => {
    if (!selectedUser) return;
    
    setIsLoading(true);
    setTimeout(() => {
      // Update the user in the users array
      setUsers(prevUsers => 
        prevUsers.map(user => 
          user.id === selectedUser.id
            ? {
                ...user,
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                role: formData.role,
                department: formData.department,
                status: formData.status,
              }
            : user
        )
      );
      
      toast.success("User updated successfully", {
        description: `${formData.name}'s information has been updated`,
      });
      setShowEditUserDialog(false);
      setSelectedUser(null);
      setIsLoading(false);
    }, 1000);
  };

  const handleConfirmDelete = () => {
    if (!selectedUser) return;
    
    setIsLoading(true);
    setTimeout(() => {
      // Remove user from the list
      setUsers(prevUsers => prevUsers.filter(user => user.id !== selectedUser.id));
      
      toast.success("User deleted successfully", {
        description: `${selectedUser.name} has been removed from the system`,
      });
      setShowDeleteDialog(false);
      setSelectedUser(null);
      setIsLoading(false);
    }, 1000);
  };

  const handleExport = () => {
    toast.success("User list exported", {
      description: "File saved to downloads folder",
    });
  };

  const handleSaveRole = () => {
    setIsLoading(true);
    setTimeout(() => {
      // Generate new role ID
      const newId = `R${String(rolesData.length + 1).padStart(3, '0')}`;
      
      // Create new role object
      const newRole: Role = {
        id: newId,
        name: roleFormData.name,
        description: roleFormData.description,
        permissions: roleFormData.permissions,
        screenPermissions: roleFormData.screenPermissions,
        userCount: 0,
        createdDate: new Date().toISOString().split('T')[0],
      };
      
      // Add role to the list
      setRolesData(prevRoles => [...prevRoles, newRole]);
      
      toast.success("Role created successfully", {
        description: `${roleFormData.name} has been added`,
      });
      setShowAddRoleDialog(false);
      setIsLoading(false);
    }, 1000);
  };

  const handleEditRole = (role: Role) => {
    setSelectedRole(role);
    setRoleFormData({
      name: role.name,
      description: role.description,
      permissions: role.permissions,
      screenPermissions: role.screenPermissions || SYSTEM_SCREENS.map(screen => ({
        screen,
        view: false,
        add: false,
        edit: false,
        delete: false,
      })),
    });
    setShowEditRoleDialog(true);
  };

  const handleSaveEditRole = () => {
    if (!selectedRole) return;
    
    setIsLoading(true);
    setTimeout(() => {
      // Update the role in the roles array
      setRolesData(prevRoles => 
        prevRoles.map(role => 
          role.id === selectedRole.id
            ? {
                ...role,
                name: roleFormData.name,
                description: roleFormData.description,
                permissions: roleFormData.permissions,
                screenPermissions: roleFormData.screenPermissions,
              }
            : role
        )
      );
      
      toast.success("Role updated successfully", {
        description: `${roleFormData.name} has been updated`,
      });
      setShowEditRoleDialog(false);
      setSelectedRole(null);
      setIsLoading(false);
    }, 1000);
  };

  const handlePermissionChange = (screenIndex: number, permissionType: 'view' | 'add' | 'edit' | 'delete', checked: boolean) => {
    setRoleFormData(prev => {
      const newPermissions = [...prev.screenPermissions];
      newPermissions[screenIndex] = {
        ...newPermissions[screenIndex],
        [permissionType]: checked,
      };
      return {
        ...prev,
        screenPermissions: newPermissions,
      };
    });
  };

  const handleSelectAllPermissions = (permissionType: 'view' | 'add' | 'edit' | 'delete') => {
    const allChecked = roleFormData.screenPermissions.every(sp => sp[permissionType]);
    setRoleFormData(prev => ({
      ...prev,
      screenPermissions: prev.screenPermissions.map(sp => ({
        ...sp,
        [permissionType]: !allChecked,
      })),
    }));
  };

  const handleSaveDepartment = () => {
    setIsLoading(true);
    setTimeout(() => {
      toast.success("Department created successfully", {
        description: `${departmentFormData.name} has been added`,
      });
      setShowAddDepartmentDialog(false);
      setIsLoading(false);
    }, 1000);
  };

  const getStatusColor = (status: string) => {
    return status === "Active"
      ? "bg-green-50 text-green-700 border-green-200"
      : "bg-gray-50 text-gray-700 border-gray-200";
  };

  const getRoleIcon = (role: string) => {
    if (role.includes("Administrator")) return "👑";
    if (role.includes("Engineer")) return "🔧";
    if (role.includes("Inspector")) return "🔍";
    if (role.includes("Analyst")) return "📊";
    if (role.includes("Manager")) return "💼";
    if (role.includes("Surveyor")) return "📐";
    if (role.includes("Planner")) return "📋";
    if (role.includes("Specialist")) return "🗺️";
    return "👤";
  };

  const activeUsers = users.filter((u) => u.status === "Active").length;
  const inactiveUsers = users.filter((u) => u.status === "Inactive").length;

  return (
    <div className="flex h-full bg-background">
      {/* Sidebar */}
      <GlobalSidebar
        appName="User Management"
        appNameShort="UM"
        items={sidebarItems}
        activeItem={activeSection}
        onItemChange={(itemId) => setActiveSection(itemId as UserManagementSection)}
        onExit={onNavigate ? () => onNavigate("landing") : undefined}
        exitLabel="Exit"
      />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        {activeSection === "user-setup" && (
          <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg">
                    <Users className="size-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-semibold text-foreground">User Setup</h1>
                    <p className="text-muted-foreground mt-1">
                      Manage system users and their access
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="gap-2" onClick={handleExport}>
                  <Download className="w-4 h-4" />
                  Export Users
                </Button>
                <Button
                  className="gap-2"
                  onClick={handleAddUser}
                >
                  <UserPlus className="w-4 h-4" />
                  Add New User
                </Button>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="border-blue-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Users</p>
                      <p className="text-3xl font-bold text-blue-700">{users.length}</p>
                    </div>
                    <Users className="w-10 h-10 text-blue-500 opacity-20" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-green-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Active Users</p>
                      <p className="text-3xl font-bold text-green-700">{activeUsers}</p>
                    </div>
                    <CheckCircle2 className="w-10 h-10 text-green-500 opacity-20" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-gray-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Inactive Users</p>
                      <p className="text-3xl font-bold text-gray-700">{inactiveUsers}</p>
                    </div>
                    <XCircle className="w-10 h-10 text-gray-500 opacity-20" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-purple-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">User Roles</p>
                      <p className="text-3xl font-bold text-purple-700">{roles.length}</p>
                    </div>
                    <Shield className="w-10 h-10 text-purple-500 opacity-20" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Filters and Search */}
            <Card className="border-blue-200">
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="md:col-span-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        placeholder="Search by name, email, or department..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <Select value={filterRole} onValueChange={setFilterRole}>
                      <SelectTrigger>
                        <SelectValue placeholder="Filter by Role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Roles</SelectItem>
                        {roles.map((role) => (
                          <SelectItem key={role} value={role}>
                            {role}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Select value={filterStatus} onValueChange={setFilterStatus}>
                      <SelectTrigger>
                        <SelectValue placeholder="Filter by Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Users Table */}
            <Card className="border-blue-200">
              <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-700" />
                  User Directory
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                          User
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                          Contact
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                          Role & Department
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                          Status
                        </th>
                        <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                          Last Login
                        </th>
                        <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map((user) => (
                        <tr
                          key={user.id}
                          className="border-b hover:bg-blue-50/50 transition-colors"
                        >
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-medium">
                                {user.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </div>
                              <div>
                                <div className="font-medium text-foreground">{user.name}</div>
                                <div className="text-xs text-muted-foreground">{user.id}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 text-sm">
                                <Mail className="w-3 h-3 text-muted-foreground" />
                                <span className="text-muted-foreground">{user.email}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <Phone className="w-3 h-3 text-muted-foreground" />
                                <span className="text-muted-foreground">{user.phone}</span>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="text-lg">{getRoleIcon(user.role)}</span>
                                <span className="font-medium text-sm">{user.role}</span>
                              </div>
                              <div className="text-xs text-muted-foreground pl-7">
                                {user.department}
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                                user.status
                              )}`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  user.status === "Active" ? "bg-green-500" : "bg-gray-500"
                                }`}
                              />
                              {user.status}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Calendar className="w-3 h-3" />
                              {user.lastLogin}
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleEditUser(user)}
                                className="gap-1"
                              >
                                <Edit className="w-3 h-3" />
                                Edit
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteUser(user)}
                                className="gap-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="w-3 h-3" />
                                Delete
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-4 text-sm text-muted-foreground">
                  Showing {filteredUsers.length} of {users.length} users
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeSection === "roles-department" && (
          <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl shadow-lg">
                    <Briefcase className="size-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-semibold text-foreground">Roles & Department</h1>
                    <p className="text-muted-foreground mt-1">
                      Manage user roles, permissions, and departments
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="roles" className="w-full">
              <TabsList className="grid w-[400px] grid-cols-2">
                <TabsTrigger value="roles" className="gap-2">
                  <Shield className="w-4 h-4" />
                  User Roles
                </TabsTrigger>
                <TabsTrigger value="departments" className="gap-2">
                  <Briefcase className="w-4 h-4" />
                  Departments
                </TabsTrigger>
              </TabsList>

              {/* Roles Tab */}
              <TabsContent value="roles" className="mt-6">
                <Card className="border-purple-200">
                  <CardHeader className="bg-gradient-to-br from-purple-50 to-pink-50 border-b">
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Shield className="w-5 h-5 text-purple-700" />
                        User Roles
                      </CardTitle>
                      <Button
                        className="gap-2"
                        onClick={() => setShowAddRoleDialog(true)}
                      >
                        <Plus className="w-4 h-4" />
                        Add Role
                      </Button>
                    </div>
                    <CardDescription>Define roles and their permissions</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                              Role Name
                            </th>
                            <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                              Description
                            </th>
                            <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                              Permissions
                            </th>
                            <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                              Users
                            </th>
                            <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                              Created Date
                            </th>
                            <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {rolesData.map((role) => (
                            <tr
                              key={role.id}
                              className="border-b hover:bg-purple-50/50 transition-colors"
                            >
                              <td className="py-4 px-4">
                                <div className="font-medium text-foreground">{role.name}</div>
                                <div className="text-xs text-muted-foreground">{role.id}</div>
                              </td>
                              <td className="py-4 px-4">
                                <span className="text-sm text-muted-foreground">{role.description}</span>
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex flex-wrap gap-1">
                                  {role.permissions.slice(0, 3).map((permission, idx) => (
                                    <Badge key={idx} variant="secondary" className="text-xs">
                                      {permission}
                                    </Badge>
                                  ))}
                                  {role.permissions.length > 3 && (
                                    <Badge variant="secondary" className="text-xs">
                                      +{role.permissions.length - 3} more
                                    </Badge>
                                  )}
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                                  {role.userCount} users
                                </Badge>
                              </td>
                              <td className="py-4 px-4">
                                <span className="text-sm text-muted-foreground">{role.createdDate}</span>
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex items-center justify-end gap-2">
                                  <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    className="gap-1"
                                    onClick={() => handleEditRole(role)}
                                  >
                                    <Edit className="w-3 h-3" />
                                    Edit
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="gap-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                    Delete
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="mt-4 text-sm text-muted-foreground">
                      Showing {rolesData.length} roles
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Departments Tab */}
              <TabsContent value="departments" className="mt-6">
                <Card className="border-blue-200">
                  <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 border-b">
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Briefcase className="w-5 h-5 text-blue-700" />
                        Departments
                      </CardTitle>
                      <Button
                        className="gap-2"
                        onClick={() => setShowAddDepartmentDialog(true)}
                      >
                        <Plus className="w-4 h-4" />
                        Add Department
                      </Button>
                    </div>
                    <CardDescription>Organize users into departments</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                              Department
                            </th>
                            <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                              Description
                            </th>
                            <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                              Manager
                            </th>
                            <th className="text-left py-3 px-4 font-medium text-sm text-muted-foreground">
                              Users
                            </th>
                            <th className="text-right py-3 px-4 font-medium text-sm text-muted-foreground">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {departmentsData.map((dept) => (
                            <tr
                              key={dept.id}
                              className="border-b hover:bg-blue-50/50 transition-colors"
                            >
                              <td className="py-4 px-4">
                                <div className="font-medium text-foreground">{dept.name}</div>
                                <div className="text-xs text-muted-foreground">{dept.id}</div>
                              </td>
                              <td className="py-4 px-4">
                                <span className="text-sm text-muted-foreground">{dept.description}</span>
                              </td>
                              <td className="py-4 px-4">
                                <span className="text-sm text-foreground">{dept.manager}</span>
                              </td>
                              <td className="py-4 px-4">
                                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                                  {dept.userCount} users
                                </Badge>
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex items-center justify-end gap-2">
                                  <Button variant="ghost" size="sm" className="gap-1">
                                    <Edit className="w-3 h-3" />
                                    Edit
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="gap-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                    Delete
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="mt-4 text-sm text-muted-foreground">
                      Showing {departmentsData.length} departments
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>

      {/* Add User Dialog */}
      <Dialog open={showAddUserDialog} onOpenChange={(open) => {
        setShowAddUserDialog(open);
        if (!open) {
          // Reset form when dialog closes
          setFormData({
            name: "",
            email: "",
            phone: "",
            role: "",
            department: "",
            status: "Active",
            password: "",
            confirmPassword: "",
            forcePasswordReset: false,
          });
        }
      }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-blue-600" />
              Add New User
            </DialogTitle>
            <DialogDescription>
              Create a new user account and assign role and permissions
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="definition" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="definition" className="gap-2">
                <FileText className="w-4 h-4" />
                Definition
              </TabsTrigger>
              <TabsTrigger value="password" className="gap-2">
                <Key className="w-4 h-4" />
                Password
              </TabsTrigger>
            </TabsList>

            <TabsContent value="definition" className="mt-4">
              <div className="grid grid-cols-2 gap-4 py-2">
                <div className="col-span-2">
                  <Label>Full Name *</Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter full name"
                  />
                </div>

                <div>
                  <Label>Email Address *</Label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="user@roads.gov.gh"
                  />
                </div>

                <div>
                  <Label>Phone Number</Label>
                  <Input
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+233 24-567-8900"
                  />
                </div>

                <div>
                  <Label>Role *</Label>
                  <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role) => (
                        <SelectItem key={role} value={role}>
                          {role}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Department *</Label>
                  <Select value={formData.department} onValueChange={(value) => setFormData({ ...formData, department: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="col-span-2">
                  <Label>Status</Label>
                  <Select value={formData.status} onValueChange={(value: "Active" | "Inactive") => setFormData({ ...formData, status: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="password" className="mt-4">
              <div className="grid grid-cols-1 gap-4 py-2">
                <div className="space-y-2">
                  <Label>Password *</Label>
                  <Input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="Enter password"
                  />
                  <p className="text-xs text-muted-foreground">
                    Password must be at least 8 characters long
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Confirm Password *</Label>
                  <Input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    placeholder="Confirm password"
                  />
                  {formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword && (
                    <p className="text-xs text-red-600">
                      Passwords do not match
                    </p>
                  )}
                </div>

                <div className="flex items-center space-x-2 pt-2">
                  <Checkbox
                    id="forcePasswordReset"
                    checked={formData.forcePasswordReset}
                    onCheckedChange={(checked) => 
                      setFormData({ ...formData, forcePasswordReset: checked as boolean })
                    }
                  />
                  <label
                    htmlFor="forcePasswordReset"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Force Password Reset
                  </label>
                </div>
                <p className="text-xs text-muted-foreground -mt-2">
                  User will be required to change their password on first login
                </p>
              </div>
            </TabsContent>
          </Tabs>

          <DialogFooter className="mt-4">
            <Button
              variant="outline"
              onClick={() => setShowAddUserDialog(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveNewUser}
              disabled={isLoading || !formData.name || !formData.email || !formData.role || !formData.department || !formData.password || !formData.confirmPassword}
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create User
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit User Dialog */}
      <Dialog open={showEditUserDialog} onOpenChange={(open) => {
        setShowEditUserDialog(open);
        if (!open) {
          // Reset form and selected user when dialog closes
          setSelectedUser(null);
          setFormData({
            name: "",
            email: "",
            phone: "",
            role: "",
            department: "",
            status: "Active",
            password: "",
            confirmPassword: "",
            forcePasswordReset: false,
          });
        }
      }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Edit className="w-5 h-5 text-blue-600" />
              Edit User Information
            </DialogTitle>
            <DialogDescription>
              Update user details, role, and permissions
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="definition" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="definition" className="gap-2">
                <FileText className="w-4 h-4" />
                Definition
              </TabsTrigger>
              <TabsTrigger value="password" className="gap-2">
                <Key className="w-4 h-4" />
                Password
              </TabsTrigger>
            </TabsList>

            <TabsContent value="definition" className="mt-4">
              <div className="grid grid-cols-2 gap-4 py-2">
                <div className="col-span-2">
                  <Label>Full Name *</Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter full name"
                  />
                </div>

                <div>
                  <Label>Email Address *</Label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="user@roads.gov.gh"
                  />
                </div>

                <div>
                  <Label>Phone Number</Label>
                  <Input
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+233 24-567-8900"
                  />
                </div>

                <div>
                  <Label>Role *</Label>
                  <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role) => (
                        <SelectItem key={role} value={role}>
                          {role}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Department *</Label>
                  <Select value={formData.department} onValueChange={(value) => setFormData({ ...formData, department: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="col-span-2">
                  <Label>Status</Label>
                  <Select value={formData.status} onValueChange={(value: "Active" | "Inactive") => setFormData({ ...formData, status: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="password" className="mt-4">
              <div className="grid grid-cols-1 gap-4 py-2">
                <div className="space-y-2">
                  <Label>New Password</Label>
                  <Input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="Enter new password (leave blank to keep current)"
                  />
                  <p className="text-xs text-muted-foreground">
                    Leave blank if you don't want to change the password
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Confirm New Password</Label>
                  <Input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    placeholder="Confirm new password"
                  />
                  {formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword && (
                    <p className="text-xs text-red-600">
                      Passwords do not match
                    </p>
                  )}
                </div>

                <div className="flex items-center space-x-2 pt-2">
                  <Checkbox
                    id="forcePasswordResetEdit"
                    checked={formData.forcePasswordReset}
                    onCheckedChange={(checked) => 
                      setFormData({ ...formData, forcePasswordReset: checked as boolean })
                    }
                  />
                  <label
                    htmlFor="forcePasswordResetEdit"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Force Password Reset
                  </label>
                </div>
                <p className="text-xs text-muted-foreground -mt-2">
                  User will be required to change their password on next login
                </p>
              </div>
            </TabsContent>
          </Tabs>

          <DialogFooter className="mt-4">
            <Button
              variant="outline"
              onClick={() => setShowEditUserDialog(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveEditUser}
              disabled={isLoading || !formData.name || !formData.email || !formData.role || !formData.department}
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={(open) => {
        setShowDeleteDialog(open);
        if (!open) {
          setSelectedUser(null);
        }
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <Trash2 className="w-5 h-5" />
              Delete User
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this user? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          <div className="py-4 px-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="font-medium text-red-900">{selectedUser?.name}</p>
            <p className="text-sm text-red-700">{selectedUser?.email}</p>
            <p className="text-sm text-red-700">{selectedUser?.role}</p>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowDeleteDialog(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmDelete}
              disabled={isLoading}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete User
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Role Dialog */}
      <Dialog open={showAddRoleDialog} onOpenChange={(open) => {
        setShowAddRoleDialog(open);
        if (!open) {
          setRoleFormData({
            name: "",
            description: "",
            permissions: [],
            screenPermissions: SYSTEM_SCREENS.map(screen => ({
              screen,
              view: false,
              add: false,
              edit: false,
              delete: false,
            })),
          });
        }
      }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-purple-600" />
              Add New Role
            </DialogTitle>
            <DialogDescription>
              Create a new role and define its permissions
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <Label>Role Name *</Label>
              <Input
                value={roleFormData.name}
                onChange={(e) => setRoleFormData({ ...roleFormData, name: e.target.value })}
                placeholder="e.g., Project Manager"
              />
            </div>

            <div>
              <Label>Description</Label>
              <Input
                value={roleFormData.description}
                onChange={(e) => setRoleFormData({ ...roleFormData, description: e.target.value })}
                placeholder="Brief description of role responsibilities"
              />
            </div>

            <div className="border rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <Label className="text-base font-semibold">Screen Permissions</Label>
                <span className="text-xs text-muted-foreground">
                  {roleFormData.screenPermissions.filter(sp => sp.view || sp.add || sp.edit || sp.delete).length} of {SYSTEM_SCREENS.length} screens configured
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <Label className="text-sm">Filter by Subsystem:</Label>
                <Select
                  value={selectedSubsystem}
                  onValueChange={(value) => setSelectedSubsystem(value as keyof typeof SUBSYSTEMS)}
                >
                  <SelectTrigger className="w-64">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.keys(SUBSYSTEMS).map((subsystem) => (
                      <SelectItem key={subsystem} value={subsystem}>
                        {subsystem}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="overflow-x-auto max-h-80 overflow-y-auto">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-background border-b">
                    <tr>
                      <th className="text-left py-2 px-2 font-medium">Screen</th>
                      <th className="text-center py-2 px-2 font-medium">
                        <div className="flex flex-col items-center gap-1">
                          <span>View</span>
                          <Checkbox
                            checked={roleFormData.screenPermissions.every(sp => sp.view)}
                            onCheckedChange={() => handleSelectAllPermissions('view')}
                            className="h-3 w-3"
                          />
                        </div>
                      </th>
                      <th className="text-center py-2 px-2 font-medium">
                        <div className="flex flex-col items-center gap-1">
                          <span>Add</span>
                          <Checkbox
                            checked={roleFormData.screenPermissions.every(sp => sp.add)}
                            onCheckedChange={() => handleSelectAllPermissions('add')}
                            className="h-3 w-3"
                          />
                        </div>
                      </th>
                      <th className="text-center py-2 px-2 font-medium">
                        <div className="flex flex-col items-center gap-1">
                          <span>Edit</span>
                          <Checkbox
                            checked={roleFormData.screenPermissions.every(sp => sp.edit)}
                            onCheckedChange={() => handleSelectAllPermissions('edit')}
                            className="h-3 w-3"
                          />
                        </div>
                      </th>
                      <th className="text-center py-2 px-2 font-medium">
                        <div className="flex flex-col items-center gap-1">
                          <span>Delete</span>
                          <Checkbox
                            checked={roleFormData.screenPermissions.every(sp => sp.delete)}
                            onCheckedChange={() => handleSelectAllPermissions('delete')}
                            className="h-3 w-3"
                          />
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {roleFormData.screenPermissions
                      .filter(permission => SUBSYSTEMS[selectedSubsystem].includes(permission.screen))
                      .map((permission) => {
                        const actualIndex = roleFormData.screenPermissions.findIndex(sp => sp.screen === permission.screen);
                        return (
                      <tr key={permission.screen} className="border-b hover:bg-muted/50">
                        <td className="py-2 px-2 font-medium text-sm">{permission.screen}</td>
                        <td className="py-2 px-2 text-center">
                          <Checkbox
                            checked={permission.view}
                            onCheckedChange={(checked) => handlePermissionChange(actualIndex, 'view', checked as boolean)}
                          />
                        </td>
                        <td className="py-2 px-2 text-center">
                          <Checkbox
                            checked={permission.add}
                            onCheckedChange={(checked) => handlePermissionChange(actualIndex, 'add', checked as boolean)}
                          />
                        </td>
                        <td className="py-2 px-2 text-center">
                          <Checkbox
                            checked={permission.edit}
                            onCheckedChange={(checked) => handlePermissionChange(actualIndex, 'edit', checked as boolean)}
                          />
                        </td>
                        <td className="py-2 px-2 text-center">
                          <Checkbox
                            checked={permission.delete}
                            onCheckedChange={(checked) => handlePermissionChange(actualIndex, 'delete', checked as boolean)}
                          />
                        </td>
                      </tr>
                    )})}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowAddRoleDialog(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveRole}
              disabled={isLoading || !roleFormData.name}
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Role
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Role Dialog */}
      <Dialog open={showEditRoleDialog} onOpenChange={(open) => {
        setShowEditRoleDialog(open);
        if (!open) {
          setSelectedRole(null);
          setRoleFormData({
            name: "",
            description: "",
            permissions: [],
            screenPermissions: SYSTEM_SCREENS.map(screen => ({
              screen,
              view: false,
              add: false,
              edit: false,
              delete: false,
            })),
          });
        }
      }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-purple-600" />
              Edit Role
            </DialogTitle>
            <DialogDescription>
              Update role details and permissions
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <Label>Role Name *</Label>
              <Input
                value={roleFormData.name}
                onChange={(e) => setRoleFormData({ ...roleFormData, name: e.target.value })}
                placeholder="e.g., Project Manager"
              />
            </div>

            <div>
              <Label>Description</Label>
              <Input
                value={roleFormData.description}
                onChange={(e) => setRoleFormData({ ...roleFormData, description: e.target.value })}
                placeholder="Brief description of role responsibilities"
              />
            </div>

            <div className="border rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <Label className="text-base font-semibold">Screen Permissions</Label>
                <span className="text-xs text-muted-foreground">
                  {roleFormData.screenPermissions.filter(sp => sp.view || sp.add || sp.edit || sp.delete).length} of {SYSTEM_SCREENS.length} screens configured
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <Label className="text-sm">Filter by Subsystem:</Label>
                <Select
                  value={selectedSubsystem}
                  onValueChange={(value) => setSelectedSubsystem(value as keyof typeof SUBSYSTEMS)}
                >
                  <SelectTrigger className="w-64">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.keys(SUBSYSTEMS).map((subsystem) => (
                      <SelectItem key={subsystem} value={subsystem}>
                        {subsystem}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="overflow-x-auto max-h-80 overflow-y-auto">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-background border-b">
                    <tr>
                      <th className="text-left py-2 px-2 font-medium">Screen</th>
                      <th className="text-center py-2 px-2 font-medium">
                        <div className="flex flex-col items-center gap-1">
                          <span>View</span>
                          <Checkbox
                            checked={roleFormData.screenPermissions.every(sp => sp.view)}
                            onCheckedChange={() => handleSelectAllPermissions('view')}
                            className="h-3 w-3"
                          />
                        </div>
                      </th>
                      <th className="text-center py-2 px-2 font-medium">
                        <div className="flex flex-col items-center gap-1">
                          <span>Add</span>
                          <Checkbox
                            checked={roleFormData.screenPermissions.every(sp => sp.add)}
                            onCheckedChange={() => handleSelectAllPermissions('add')}
                            className="h-3 w-3"
                          />
                        </div>
                      </th>
                      <th className="text-center py-2 px-2 font-medium">
                        <div className="flex flex-col items-center gap-1">
                          <span>Edit</span>
                          <Checkbox
                            checked={roleFormData.screenPermissions.every(sp => sp.edit)}
                            onCheckedChange={() => handleSelectAllPermissions('edit')}
                            className="h-3 w-3"
                          />
                        </div>
                      </th>
                      <th className="text-center py-2 px-2 font-medium">
                        <div className="flex flex-col items-center gap-1">
                          <span>Delete</span>
                          <Checkbox
                            checked={roleFormData.screenPermissions.every(sp => sp.delete)}
                            onCheckedChange={() => handleSelectAllPermissions('delete')}
                            className="h-3 w-3"
                          />
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {roleFormData.screenPermissions
                      .filter(permission => SUBSYSTEMS[selectedSubsystem].includes(permission.screen))
                      .map((permission) => {
                        const actualIndex = roleFormData.screenPermissions.findIndex(sp => sp.screen === permission.screen);
                        return (
                      <tr key={permission.screen} className="border-b hover:bg-muted/50">
                        <td className="py-2 px-2 font-medium text-sm">{permission.screen}</td>
                        <td className="py-2 px-2 text-center">
                          <Checkbox
                            checked={permission.view}
                            onCheckedChange={(checked) => handlePermissionChange(actualIndex, 'view', checked as boolean)}
                          />
                        </td>
                        <td className="py-2 px-2 text-center">
                          <Checkbox
                            checked={permission.add}
                            onCheckedChange={(checked) => handlePermissionChange(actualIndex, 'add', checked as boolean)}
                          />
                        </td>
                        <td className="py-2 px-2 text-center">
                          <Checkbox
                            checked={permission.edit}
                            onCheckedChange={(checked) => handlePermissionChange(actualIndex, 'edit', checked as boolean)}
                          />
                        </td>
                        <td className="py-2 px-2 text-center">
                          <Checkbox
                            checked={permission.delete}
                            onCheckedChange={(checked) => handlePermissionChange(actualIndex, 'delete', checked as boolean)}
                          />
                        </td>
                      </tr>
                    )})}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowEditRoleDialog(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveEditRole}
              disabled={isLoading || !roleFormData.name}
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Department Dialog */}
      <Dialog open={showAddDepartmentDialog} onOpenChange={setShowAddDepartmentDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-blue-600" />
              Add New Department
            </DialogTitle>
            <DialogDescription>
              Create a new department and assign a manager
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <Label>Department Name *</Label>
              <Input
                value={departmentFormData.name}
                onChange={(e) => setDepartmentFormData({ ...departmentFormData, name: e.target.value })}
                placeholder="e.g., Road Safety"
              />
            </div>

            <div>
              <Label>Description</Label>
              <Input
                value={departmentFormData.description}
                onChange={(e) => setDepartmentFormData({ ...departmentFormData, description: e.target.value })}
                placeholder="Brief description of department"
              />
            </div>

            <div>
              <Label>Department Manager *</Label>
              <Select value={departmentFormData.manager} onValueChange={(value) => setDepartmentFormData({ ...departmentFormData, manager: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select manager" />
                </SelectTrigger>
                <SelectContent>
                  {users.map((user) => (
                    <SelectItem key={user.id} value={user.name}>
                      {user.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowAddDepartmentDialog(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveDepartment}
              disabled={isLoading || !departmentFormData.name || !departmentFormData.manager}
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Department
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
