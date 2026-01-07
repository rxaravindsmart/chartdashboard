export interface Asset {
  id: string;
  name: string;
  code: string;
  startDate: string;
  clearDate: string;
  department: string;
}

export interface Incident {
  id: string;
  department: string;
  reported: number;
  open: number;
  closed: number;
  totalDowntime: string;
}

export interface WorkOrder {
  id: string;
  department: string;
  requested: number;
  open: number;
  closed: number;
  budgetSpent: number;
}

export interface DashboardStats {
  totalAssets: number;
  workingAssets: number;
  notWorkingAssets: number;
  discardedAssets: number;
  checkouts: {
    in: number;
    out: number;
  };
  incidents: {
    reported: number;
    totalDowntime: string;
    closed: number;
    open: number;
    budgetSpent: number;
  };
  workOrders: {
    requested: number;
    closed: number;
    open: number;
    budgetSpent: number;
  };
}
