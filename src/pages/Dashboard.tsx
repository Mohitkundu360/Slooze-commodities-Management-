import { useEffect, useState } from 'react';
import { Layout } from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  Package, 
  DollarSign, 
  AlertTriangle,
  Plus,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { DashboardStats, Product } from '@/types/auth';

// Mock data for dashboard
const mockStats: DashboardStats = {
  totalProducts: 156,
  totalValue: 45320.50,
  lowStockItems: 12,
  recentlyAdded: 8
};

const mockProducts: Product[] = [
  { id: '1', name: 'Coffee Beans - Colombian', category: 'Beverages', price: 24.99, stock: 5, description: 'Premium Colombian coffee', createdAt: '2024-01-15', updatedAt: '2024-01-15' },
  { id: '2', name: 'Organic Rice - Basmati', category: 'Grains', price: 8.50, stock: 2, description: 'Organic basmati rice', createdAt: '2024-01-14', updatedAt: '2024-01-14' },
  { id: '3', name: 'Extra Virgin Olive Oil', category: 'Oils', price: 15.75, stock: 1, description: 'Cold-pressed olive oil', createdAt: '2024-01-13', updatedAt: '2024-01-13' },
];

const recentActivities = [
  { id: 1, action: 'Product Added', product: 'Himalayan Pink Salt', time: '2 hours ago', type: 'add' },
  { id: 2, action: 'Stock Updated', product: 'Quinoa Seeds', time: '4 hours ago', type: 'update' },
  { id: 3, action: 'Product Added', product: 'Coconut Oil', time: '1 day ago', type: 'add' },
  { id: 4, action: 'Price Updated', product: 'Almond Flour', time: '2 days ago', type: 'update' },
];

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>(mockStats);
  const [lowStockProducts, setLowStockProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const fetchDashboardData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setStats(mockStats);
      setLowStockProducts(mockProducts.filter(p => p.stock <= 5));
      setLoading(false);
    };

    fetchDashboardData();
  }, []);

  const statCards = [
    {
      title: 'Total Products',
      value: stats.totalProducts.toLocaleString(),
      description: 'Active inventory items',
      icon: Package,
      change: '+12%',
      changeType: 'positive' as const
    },
    {
      title: 'Total Value',
      value: `$${stats.totalValue.toLocaleString()}`,
      description: 'Current inventory worth',
      icon: DollarSign,
      change: '+8.2%',
      changeType: 'positive' as const
    },
    {
      title: 'Low Stock Items',
      value: stats.lowStockItems.toString(),
      description: 'Items needing restock',
      icon: AlertTriangle,
      change: '+3',
      changeType: 'negative' as const
    },
    {
      title: 'Recently Added',
      value: stats.recentlyAdded.toString(),
      description: 'New products this week',
      icon: Plus,
      change: '+25%',
      changeType: 'positive' as const
    }
  ];

  if (loading) {
    return (
      <Layout>
        <div className="space-y-6">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                  <div className="h-8 bg-muted rounded w-1/2 mb-2"></div>
                  <div className="h-3 bg-muted rounded w-full"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <Badge variant="secondary" className="text-sm">
            Manager View
          </Badge>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        {card.title}
                      </p>
                      <p className="text-2xl font-bold">{card.value}</p>
                    </div>
                    <div className={`p-2 rounded-full ${
                      card.changeType === 'positive' 
                        ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400' 
                        : 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-400'
                    }`}>
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-sm">
                    {card.changeType === 'positive' ? (
                      <ArrowUpRight className="mr-1 h-3 w-3 text-green-600" />
                    ) : (
                      <ArrowDownRight className="mr-1 h-3 w-3 text-red-600" />
                    )}
                    <span className={
                      card.changeType === 'positive' 
                        ? 'text-green-600' 
                        : 'text-red-600'
                    }>
                      {card.change}
                    </span>
                    <span className="text-muted-foreground ml-1">
                      {card.description}
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Low Stock Items */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="mr-2 h-5 w-5 text-orange-500" />
                Low Stock Items
              </CardTitle>
              <CardDescription>
                Products that need restocking
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {lowStockProducts.map((product) => (
                  <div key={product.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-muted-foreground">{product.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">Stock: {product.stock}</p>
                      <Progress 
                        value={(product.stock / 20) * 100} 
                        className="w-20 h-2 mt-1"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="mr-2 h-5 w-5 text-blue-500" />
                Recent Activity
              </CardTitle>
              <CardDescription>
                Latest inventory changes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center">
                      <div className={`p-1.5 rounded-full mr-3 ${
                        activity.type === 'add' 
                          ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400' 
                          : 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400'
                      }`}>
                        {activity.type === 'add' ? (
                          <Plus className="h-3 w-3" />
                        ) : (
                          <Package className="h-3 w-3" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">{activity.product}</p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Inventory Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Inventory Overview</CardTitle>
            <CardDescription>
              Category distribution and performance metrics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { category: 'Beverages', count: 45, percentage: 28.8 },
                { category: 'Grains', count: 38, percentage: 24.4 },
                { category: 'Oils', count: 32, percentage: 20.5 },
              ].map((cat) => (
                <div key={cat.category} className="text-center p-4 rounded-lg bg-muted/50">
                  <p className="font-semibold text-lg">{cat.count}</p>
                  <p className="text-sm text-muted-foreground">{cat.category}</p>
                  <Progress value={cat.percentage} className="mt-2" />
                  <p className="text-xs text-muted-foreground mt-1">{cat.percentage}%</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}