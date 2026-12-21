
import { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";

import {
  Users,
  ShoppingCart,
  FileText,
  CreditCard,
  AlertTriangle,
  BarChart3,
  Clock3,
  ArrowUpRight,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const activities = [
  {
    activity: "Invoice submitted by vendor",
    ref: "INV-2026-0987",
    vendor: "Global Services Pvt. Ltd.",
    date: "14 Dec 2026, 11:24 AM",
    status: "In Approval",
  },
  {
    activity: "Purchase Order created",
    ref: "PO-2026-1145",
    vendor: "Prime Tech Solutions",
    date: "14 Dec 2026, 10:05 AM",
    status: "Completed",
  },
  {
    activity: "Dispute raised by vendor",
    ref: "DIS-1043",
    vendor: "Apex Infra Projects",
    date: "13 Dec 2026, 04:32 PM",
    status: "Open",
  },
  {
    activity: "Payment released",
    ref: "PAY-2026-0721",
    vendor: "Metro Supplies Ltd.",
    date: "13 Dec 2026, 12:18 PM",
    status: "Paid",
  },
];

const trend = [
  { date: "01 Dec", invoices: 220 },
  { date: "05 Dec", invoices: 470 },
  { date: "10 Dec", invoices: 360 },
  { date: "15 Dec", invoices: 450 },
  { date: "20 Dec", invoices: 620 },
  { date: "25 Dec", invoices: 660 },
  { date: "30 Dec", invoices: 880 },
];

const invoiceStatus = [
  { name: "Paid", value: 645, color: "#20bf68" },
  { name: "In Approval", value: 89, color: "#3986f7" },
  { name: "Under Validation", value: 71, color: "#f6b52d" },
  { name: "Exception", value: 47, color: "#9560fa" },
  { name: "Draft", value: 120, color: "#cbd1df" },
];

const poStatus = [
  { name: "Completed", value: 738, color: "#20bf9b" },
  { name: "In Progress", value: 308, color: "#5794f5" },
  { name: "Pending", value: 142, color: "#f6b52d" },
  { name: "Overdue", value: 98, color: "#f04e69" },
];

function StaffDashboard() {
  const outletContext = useOutletContext();
  const searchQuery = outletContext?.searchQuery || "";

  const [period, setPeriod] = useState("30 Days");

  // Temporarily filters the prototype activity records.
  // Later this will use the backend global search API.
  const filteredActivities = useMemo(() => {
    const term = searchQuery.toLowerCase().trim();

    if (!term) return activities;

    return activities.filter((item) =>
      Object.values(item).some((value) =>
        value.toLowerCase().includes(term)
      )
    );
  }, [searchQuery]);

  return (
    <>
      <div className="welcome-row">
        <div>
          <div className="eyebrow">OVERVIEW / DASHBOARD</div>
          <h1>Welcome back, Aman Shukla</h1>
          <p>
            Here is an overview of your vendor and procurement operations.
          </p>
        </div>

        <select
          className="period-select"
          value={period}
          onChange={(event) => setPeriod(event.target.value)}
        >
          <option>7 Days</option>
          <option>30 Days</option>
          <option>90 Days</option>
          <option>This Year</option>
        </select>
      </div>

      <section className="metrics-grid">
        <Metric
          title="Total Vendors"
          value="542"
          sub="Registered & Active"
          change="+8%"
          icon={Users}
          color="blue"
        />

        <Metric
          title="Purchase Orders"
          value="1,286"
          sub="Total PO Created"
          change="+12%"
          icon={ShoppingCart}
          color="green"
        />

        <Metric
          title="Invoices"
          value="972"
          sub="Submitted by Vendors"
          change="+9%"
          icon={FileText}
          color="orange"
        />

        <Metric
          title="Payments Released"
          value="₹ 3.42 Cr"
          sub="Total Disbursed"
          change="+18%"
          icon={CreditCard}
          color="pink"
        />

        <Metric
          title="Open Disputes"
          value="28"
          sub="Needs Attention"
          change="Review"
          icon={AlertTriangle}
          color="purple"
        />
      </section>

      <section className="analytics-grid">
        <div className="panel trend-panel">
          <PanelTitle icon={BarChart3} title="Invoice Trend" />

          <ResponsiveContainer width="100%" height={220}>
            <AreaChart
              data={trend}
              margin={{ top: 12, right: 10, left: -18, bottom: 0 }}
            >
              <defs>
                <linearGradient
                  id="invoiceFill"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#7551f6" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#7551f6" stopOpacity={0.02} />
                </linearGradient>
              </defs>

              <CartesianGrid stroke="#edf0f8" vertical={false} />

              <XAxis
                dataKey="date"
                tick={{ fill: "#8290a9", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                tick={{ fill: "#8290a9", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip />

              <Area
                type="monotone"
                dataKey="invoices"
                stroke="#7551f6"
                strokeWidth={3}
                fill="url(#invoiceFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="panel invoice-panel">
          <PanelTitle icon={FileText} title="Invoice Status" />

          <div className="donut-layout">
            <div className="donut-chart">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={invoiceStatus}
                    dataKey="value"
                    innerRadius="63%"
                    outerRadius="92%"
                    paddingAngle={2}
                    stroke="none"
                  >
                    {invoiceStatus.map((item) => (
                      <Cell key={item.name} fill={item.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>

              <div className="donut-label">
                <strong>972</strong>
                <span>Invoices</span>
              </div>
            </div>

            <div className="legend-list">
              {invoiceStatus.map((item) => (
                <div className="legend-row" key={item.name}>
                  <i style={{ background: item.color }} />
                  <span>{item.name}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="panel po-panel">
          <PanelTitle icon={BarChart3} title="PO Status" />

          <div className="po-list">
            {poStatus.map((item) => (
              <div className="po-row" key={item.name}>
                <span>{item.name}</span>

                <div className="progress-track">
                  <div
                    style={{
                      width: `${(item.value / 738) * 100}%`,
                      background: item.color,
                    }}
                  />
                </div>

                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="panel activity-panel">
        <div className="activity-heading">
          <PanelTitle
            icon={Clock3}
            title="Recent Activity & Approvals"
          />

          <span className="result-count">
            {filteredActivities.length} records
          </span>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Activity</th>
                <th>Reference No.</th>
                <th>Vendor</th>
                <th>Date & Time</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredActivities.length ? (
                filteredActivities.map((item) => (
                  <tr key={item.ref}>
                    <td>{item.activity}</td>
                    <td className="ref-code">{item.ref}</td>
                    <td>{item.vendor}</td>
                    <td>{item.date}</td>
                    <td>
                      <span
                        className={`status status-${item.status
                          .toLowerCase()
                          .replaceAll(" ", "-")}`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="empty-state">
                    No matching records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function Metric({ title, value, sub, change, icon: Icon, color }) {
  return (
    <div className={`metric-card ${color}`}>
      <div className="metric-icon">
        <Icon size={23} />
      </div>

      <div className="metric-info">
        <span>{title}</span>
        <strong>{value}</strong>
        <small>{sub}</small>
      </div>

      <div className="metric-change">
        <ArrowUpRight size={15} />
        {change}
      </div>
    </div>
  );
}

function PanelTitle({ icon: Icon, title }) {
  return (
    <div className="panel-title">
      <div className="panel-icon">
        <Icon size={18} />
      </div>
      <h3>{title}</h3>
    </div>
  );
}

export default StaffDashboard;
