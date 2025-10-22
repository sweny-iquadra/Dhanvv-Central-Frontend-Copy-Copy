import { useState, useMemo, useCallback, useEffect, memo } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { usePharmacySelection } from '../contexts/PharmacySelectionContext';
import {
  Building2, Search, Filter, TrendingUp, Package, FileText, Users, DollarSign,
  Truck, ArrowRight, Clock, AlertCircle, CheckCircle, Plus, Activity,
  MapPin, Phone, ChevronLeft, ChevronRight, Zap, BarChart3, Bell
} from 'lucide-react';
import { apiRequestWithAuth, API_CONFIG } from '../config/api';
import { useToast } from '../contexts/ToastContext';
// All data now comes from backend API
const inventory = [];
const prescriptions = [];
const deliveries = [];
const payments = [];
const employees = [];
import { UserRole } from '../constants/userRoles';
import { OrderStatus, DeliveryStatus } from '../constants/orderStatus';

const ITEMS_PER_PAGE = 20;

const Overview = () => {
  const { hasAccess, user } = useAuth();
  const { selectPharmacy } = usePharmacySelection();
  const navigate = useNavigate();
  const toast = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCard, setSelectedCard] = useState(null);
  const [pharmacies, setPharmacies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch pharmacies from API
  useEffect(() => {
    const fetchPharmacies = async () => {
      setIsLoading(true);
      const result = await apiRequestWithAuth(API_CONFIG.endpoints.getPharmacies, {
        method: 'GET',
      });

      if (result.success && result.data && result.data.data) {
        setPharmacies(result.data.data);
      } else {
        toast.error(result.error || 'Failed to load pharmacies');
      }
      setIsLoading(false);
    };

    if (hasAccess('pharmacy')) {
      fetchPharmacies();
    }
  }, [hasAccess, toast]);

  // Debounce search for performance
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  if (!hasAccess('pharmacy')) {
    return <Navigate to="/dashboard" replace />;
  }

  // All users with pharmacy access see all pharmacies
  const accessibleProviders = useMemo(() => {
    return pharmacies;
  }, [pharmacies]);

  const handleSelectPharmacy = useCallback((pharmacy) => {
    setSelectedCard(pharmacy._id);
    setTimeout(() => {
      selectPharmacy(pharmacy);
      navigate('/employees');
    }, 300);
  }, [selectPharmacy, navigate]);

  // Calculate statistics
  const stats = useMemo(() => {
    const totalPharmacies = accessibleProviders.length;
    const totalInventory = inventory.filter(item =>
      accessibleProviders.some(p => p.id === item.providerId)
    ).length;
    const pendingPrescriptions = prescriptions.filter(p =>
      (p.status === OrderStatus.PENDING || p.status === OrderStatus.PROCESSING) &&
      accessibleProviders.some(prov => prov.id === p.providerId)
    ).length;
    const activeDeliveries = deliveries.filter(d =>
      (d.status === DeliveryStatus.IN_TRANSIT || d.status === DeliveryStatus.PENDING) &&
      accessibleProviders.some(prov => prov.id === d.providerId)
    ).length;
    const totalRevenue = payments.filter(p =>
      accessibleProviders.some(prov => prov.id === p.providerId)
    ).reduce((sum, p) => sum + p.amount, 0);
    const totalEmployees = employees.filter(e =>
      accessibleProviders.some(p => p.id === e.providerId)
    ).length;
    const lowStockItems = inventory.filter(item =>
      item.stock <= item.minStock &&
      accessibleProviders.some(p => p.id === item.providerId)
    ).length;
    const completedOrders = prescriptions.filter(p =>
      p.status === OrderStatus.COMPLETED &&
      accessibleProviders.some(prov => prov.id === p.providerId)
    ).length;
    const totalOrders = prescriptions.filter(p =>
      accessibleProviders.some(prov => prov.id === p.providerId)
    ).length;
    const totalPayments = payments.filter(p =>
      accessibleProviders.some(prov => prov.id === p.providerId)
    ).length;

    return {
      totalPharmacies,
      totalInventory,
      pendingPrescriptions,
      activeDeliveries,
      totalRevenue,
      totalEmployees,
      lowStockItems,
      completedOrders,
      totalOrders,
      totalPayments
    };
  }, [accessibleProviders]);

  // Get 10 most recent pharmacies for directory display
  const recentPharmacies = useMemo(() => {
    return accessibleProviders
      .slice()
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 10);
  }, [accessibleProviders]);

  // Filter pharmacies
  const filteredProviders = useMemo(() => {
    return accessibleProviders.filter(provider => {
      const matchesSearch = provider.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        provider.address.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        (provider.phone && provider.phone.includes(debouncedSearch));
      const matchesFilter = filterType === 'All' ||
        (filterType === 'Active' && provider.isActive) ||
        (filterType === 'Inactive' && !provider.isActive);
      return matchesSearch && matchesFilter;
    });
  }, [accessibleProviders, debouncedSearch, filterType]);

  // Pagination
  const totalPages = Math.ceil(filteredProviders.length / ITEMS_PER_PAGE);
  const paginatedProviders = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProviders.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProviders, currentPage]);

  const pharmacyStatuses = ['All', 'Active', 'Inactive'];

  return (
    <div className="space-y-5">
      {/* Compact Header */}
      <div className="bg-white rounded-lg border border-gray-200 px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <h1 className="text-base font-bold text-gray-900">Pharmacy Overview</h1>
            <span className="px-2 py-0.5 bg-violet-100 text-violet-700 text-xs font-semibold rounded">{user?.name}</span>
          </div>
          <div className="h-4 w-px bg-gray-300"></div>
          <div className="text-xs text-gray-600">
            <span className="font-medium">{stats.totalPharmacies}</span> {stats.totalPharmacies === 1 ? 'Pharmacy' : 'Pharmacies'}
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-emerald-600">
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="font-medium">System Active</span>
        </div>
      </div>

      {/* Alert Banner */}
      {(stats.pendingPrescriptions > 0 || stats.lowStockItems > 0 || stats.activeDeliveries > 0) && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg px-5 py-3">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-amber-900">Action Required</p>
              <div className="flex items-center gap-4 mt-1 text-xs text-amber-700">
                {stats.pendingPrescriptions > 0 && (
                  <span><strong>{stats.pendingPrescriptions}</strong> pending orders</span>
                )}
                {stats.lowStockItems > 0 && (
                  <span><strong>{stats.lowStockItems}</strong> low stock items</span>
                )}
                {stats.activeDeliveries > 0 && (
                  <span><strong>{stats.activeDeliveries}</strong> active deliveries</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Key Statistics - Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Pharmacies - Clickable */}
        <button
          onClick={() => navigate('/pharmacies-list')}
          className="p-4 rounded-xl border border-gray-200 hover:border-violet-300 hover:bg-violet-50 transition-all group cursor-pointer text-left bg-white"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500 group-hover:text-violet-600 font-medium">Pharmacies</span>
            <Building2 className="w-5 h-5 text-violet-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats.totalPharmacies}</p>
          <p className="text-xs text-gray-400 mt-2 group-hover:text-violet-600">View all →</p>
        </button>

        {/* Orders - Clickable */}
        <button
          onClick={() => navigate('/orders-list')}
          className="p-4 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all group cursor-pointer text-left bg-white"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500 group-hover:text-blue-600 font-medium">Orders</span>
            <FileText className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats.totalOrders}</p>
          <p className="text-xs text-gray-400 mt-2 group-hover:text-blue-600">View all →</p>
        </button>

        {/* Payments - Clickable */}
        <button
          onClick={() => navigate('/payments-list')}
          className="p-4 rounded-xl border border-gray-200 hover:border-green-300 hover:bg-green-50 transition-all group cursor-pointer text-left bg-white"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500 group-hover:text-green-600 font-medium">Payments</span>
            <DollarSign className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">${stats.totalRevenue.toFixed(0)}</p>
          <p className="text-xs text-gray-400 mt-2 group-hover:text-green-600">View all →</p>
        </button>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-bold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <button className="flex items-center gap-3 px-4 py-3 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg transition-all group text-left">
            <BarChart3 className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-semibold">View Reports</span>
          </button>
          <button className="flex items-center gap-3 px-4 py-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg transition-all group text-left">
            <TrendingUp className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-semibold">Analytics</span>
          </button>
        </div>
      </div>

      {/* Pharmacy Directory - Full Width */}
      <div className="bg-white rounded-xl border border-gray-200">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Pharmacy Directory</h2>
            <p className="text-xs text-gray-500 mt-1">
              {isLoading ? 'Loading...' : `${recentPharmacies.length} most recent pharmacies`}
            </p>
          </div>
          <button
            onClick={() => navigate('/pharmacies-list')}
            className="text-sm text-violet-600 hover:text-violet-700 font-medium flex items-center gap-1"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Pharmacy List */}
        <div className="p-5">
          {isLoading ? (
            <div className="text-center py-12">
              <Activity className="w-12 h-12 text-violet-300 mx-auto mb-3 animate-pulse" />
              <p className="text-gray-500 font-medium">Loading pharmacies...</p>
            </div>
          ) : recentPharmacies.length === 0 ? (
            <div className="text-center py-12">
              <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">No pharmacies found</p>
              <p className="text-gray-400 text-sm mt-1">No pharmacies available</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentPharmacies.map((provider) => (
                <PharmacyCard
                  key={provider._id}
                  provider={provider}
                  isSelected={selectedCard === provider._id}
                  onSelect={handleSelectPharmacy}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Memoized Pharmacy Card Component
const PharmacyCard = memo(({ provider, isSelected, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(provider)}
      className={`p-4 rounded-lg border transition-all duration-200 cursor-pointer group ${isSelected
          ? 'border-violet-500 bg-violet-50 shadow-md'
          : 'border-gray-200 hover:border-violet-300 hover:bg-gray-50'
        }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className={`p-2 rounded-lg transition-all ${isSelected
              ? 'bg-violet-600'
              : 'bg-violet-100 group-hover:bg-violet-200'
            }`}>
            <Building2 className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-violet-700'}`} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-base font-semibold text-gray-900 truncate">{provider.name}</h3>
              {provider.isActive && (
                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-full whitespace-nowrap">
                  Active
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-600">
              <div className="flex items-center gap-1 truncate">
                <MapPin className="w-3 h-3 text-gray-400 flex-shrink-0" />
                <span className="truncate">{provider.address}</span>
              </div>
              {provider.phone && (
                <div className="flex items-center gap-1">
                  <Phone className="w-3 h-3 text-gray-400 flex-shrink-0" />
                  <span>{provider.phone}</span>
                </div>
              )}
              {provider.license && (
                <div className="flex items-center gap-1">
                  <FileText className="w-3 h-3 text-gray-400" />
                  <span>{provider.license}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-all text-sm font-medium whitespace-nowrap">
          <span>Select</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
});

export default Overview;
