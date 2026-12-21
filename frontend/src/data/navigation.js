
import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  PackageCheck,
  FileText,
  ClipboardList,
  AlertTriangle,
  CheckCircle,
  CreditCard,
  Receipt,
  MessageCircle,
  BarChart3,
  Link2,
  Settings,
  FileCheck,
  UserRound,
} from "lucide-react";

export const staffNavigation = [
  // Overview
  {
    name: "Dashboard",
    section: "Overview",
    icon: LayoutDashboard,
    path: "/app/dashboard",
  },

  // Vendor Management
  {
    name: "Vendors",
    section: "Vendor Management",
    icon: Users,
    path: "/app/vendors",
  },

  // Procurement
  {
    name: "Purchase Orders",
    section: "Procurement",
    icon: ShoppingCart,
    path: "/app/purchase-orders",
  },
  {
    name: "Goods Receipts",
    section: "Procurement",
    icon: PackageCheck,
    path: "/app/goods-receipts",
  },

  // Accounts Payable
  {
    name: "Invoices",
    section: "Accounts Payable",
    icon: FileText,
    path: "/app/invoices",
  },
  {
    name: "AP Work Queue",
    section: "Accounts Payable",
    icon: ClipboardList,
    path: "/app/ap-queue",
  },
  {
    name: "Exceptions",
    section: "Accounts Payable",
    icon: AlertTriangle,
    path: "/app/exceptions",
  },
  {
    name: "Approvals",
    section: "Accounts Payable",
    icon: CheckCircle,
    path: "/app/approvals",
    count: 12,
  },

  // Finance
  {
    name: "Payments",
    section: "Finance",
    icon: CreditCard,
    path: "/app/payments",
  },
  {
    name: "Statements",
    section: "Finance",
    icon: Receipt,
    path: "/app/statements",
  },

  // Collaboration
  {
    name: "Queries & Disputes",
    section: "Collaboration",
    icon: MessageCircle,
    path: "/app/queries",
  },

  // Insights & Administration
  {
    name: "Reports & Analytics",
    section: "Insights & Administration",
    icon: BarChart3,
    path: "/app/reports",
  },
  {
    name: "Integrations",
    section: "Insights & Administration",
    icon: Link2,
    path: "/app/integrations",
  },
  {
    name: "Audit Logs",
    section: "Insights & Administration",
    icon: FileCheck,
    path: "/app/audit",
  },
  {
    name: "Administration",
    section: "Insights & Administration",
    icon: Settings,
    path: "/app/administration",
  },
];

export const vendorNavigation = [
  {
    name: "Dashboard",
    section: "Overview",
    icon: LayoutDashboard,
    path: "/vendor/dashboard",
  },
  {
    name: "Company Profile",
    section: "Company Management",
    icon: UserRound,
    path: "/vendor/profile",
  },
  {
    name: "Users",
    section: "Company Management",
    icon: Users,
    path: "/vendor/users",
  },
  {
    name: "Purchase Orders",
    section: "Procurement",
    icon: ShoppingCart,
    path: "/vendor/purchase-orders",
  },
  {
    name: "Goods Receipts",
    section: "Procurement",
    icon: PackageCheck,
    path: "/vendor/goods-receipts",
  },
  {
    name: "Submit Invoice",
    section: "Invoices & Payments",
    icon: FileText,
    path: "/vendor/submit-invoice",
  },
  {
    name: "My Invoices",
    section: "Invoices & Payments",
    icon: ClipboardList,
    path: "/vendor/invoices",
  },
  {
    name: "Payments",
    section: "Invoices & Payments",
    icon: CreditCard,
    path: "/vendor/payments",
  },
  {
    name: "Account Statements",
    section: "Invoices & Payments",
    icon: Receipt,
    path: "/vendor/statements",
  },
  {
    name: "Documents",
    section: "Compliance",
    icon: FileCheck,
    path: "/vendor/documents",
  },
  {
    name: "Queries & Disputes",
    section: "Support",
    icon: MessageCircle,
    path: "/vendor/queries",
  },
];
