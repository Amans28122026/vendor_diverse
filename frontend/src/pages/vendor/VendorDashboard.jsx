
import {
  ShoppingCart,
  FileText,
  CreditCard,
  MessageCircle,
} from "lucide-react";

function VendorDashboard() {
  return (
    <>
      <div className="welcome-row">
        <div>
          <div className="eyebrow">VENDOR / OVERVIEW</div>
          <h1>Welcome to Vendor Portal</h1>
          <p>
            Manage your purchase orders, invoices and payments.
          </p>
        </div>
      </div>

      <section className="metrics-grid vendor-metrics">
        <VendorCard
          title="Open Purchase Orders"
          value="14"
          icon={ShoppingCart}
          color="blue"
        />

        <VendorCard
          title="Submitted Invoices"
          value="28"
          icon={FileText}
          color="orange"
        />

        <VendorCard
          title="Payments Received"
          value="12"
          icon={CreditCard}
          color="green"
        />

        <VendorCard
          title="Open Queries"
          value="3"
          icon={MessageCircle}
          color="purple"
        />
      </section>

      <div className="panel module-placeholder">
        <h2>Vendor Workspace</h2>
        <p>
          Purchase orders, invoice tracking, documents and payment
          details will be developed in their respective modules.
        </p>
        <span>Prototype data only</span>
      </div>
    </>
  );
}

function VendorCard({ title, value, icon: Icon, color }) {
  return (
    <div className={`metric-card ${color}`}>
      <div className="metric-icon">
        <Icon size={23} />
      </div>
      <div className="metric-info">
        <span>{title}</span>
        <strong>{value}</strong>
        <small>Sample data</small>
      </div>
    </div>
  );
}

export default VendorDashboard;
