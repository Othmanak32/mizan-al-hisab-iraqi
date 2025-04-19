
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { useQuery } from '@tanstack/react-query';
import { getMockInvoices, getMockExpenses, getMockProducts } from '@/services/mockData';
import { useCurrency } from '@/contexts/CurrencyContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Reports = () => {
  const { formatCurrency, currentCurrency } = useCurrency();
  
  const { data: invoices = [] } = useQuery({
    queryKey: ['invoices'],
    queryFn: getMockInvoices
  });

  const { data: expenses = [] } = useQuery({
    queryKey: ['expenses'],
    queryFn: getMockExpenses
  });
  
  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: getMockProducts
  });

  // Prepare chart data
  const salesVsExpenses = [
    {
      name: 'المبيعات',
      value: invoices.reduce((sum, invoice) => 
        sum + (currentCurrency === 'IQD' ? invoice.totalIQD : invoice.totalUSD), 0)
    },
    {
      name: 'المصروفات',
      value: expenses.reduce((sum, expense) => 
        sum + (currentCurrency === 'IQD' ? expense.amountIQD : expense.amountUSD), 0)
    }
  ];

  // Prepare product category distribution
  const categoryData = products.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = {
        name: product.category,
        count: 1,
        totalValue: currentCurrency === 'IQD' ? product.priceIQD * product.stockQuantity : product.priceUSD * product.stockQuantity
      };
    } else {
      acc[product.category].count += 1;
      acc[product.category].totalValue += currentCurrency === 'IQD' ? 
        product.priceIQD * product.stockQuantity : product.priceUSD * product.stockQuantity;
    }
    return acc;
  }, {} as Record<string, { name: string, count: number, totalValue: number }>);

  const productCategoryData = Object.values(categoryData);

  // Colors for pie chart
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">التقارير</h1>
      
      <Tabs defaultValue="sales">
        <TabsList className="mb-6">
          <TabsTrigger value="sales">المبيعات والمصروفات</TabsTrigger>
          <TabsTrigger value="inventory">المخزون</TabsTrigger>
        </TabsList>
        
        <TabsContent value="sales" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>المبيعات مقابل المصروفات</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={salesVsExpenses}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip 
                      formatter={(value) => formatCurrency(Number(value))}
                    />
                    <Legend />
                    <Bar dataKey="value" name={currentCurrency === 'IQD' ? 'القيمة (د.ع)' : 'القيمة ($)'} fill="#2196F3" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>ملخص المبيعات</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">إجمالي المبيعات:</span>
                    <span className="font-medium">
                      {formatCurrency(invoices.reduce((sum, invoice) => 
                        sum + (currentCurrency === 'IQD' ? invoice.totalIQD : invoice.totalUSD), 0)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">عدد الفواتير:</span>
                    <span className="font-medium">{invoices.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">متوسط قيمة الفاتورة:</span>
                    <span className="font-medium">
                      {formatCurrency(
                        invoices.length > 0 
                          ? invoices.reduce((sum, invoice) => 
                              sum + (currentCurrency === 'IQD' ? invoice.totalIQD : invoice.totalUSD), 0) / invoices.length
                          : 0
                      )}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>ملخص المصروفات</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">إجمالي المصروفات:</span>
                    <span className="font-medium">
                      {formatCurrency(expenses.reduce((sum, expense) => 
                        sum + (currentCurrency === 'IQD' ? expense.amountIQD : expense.amountUSD), 0)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">عدد المصروفات:</span>
                    <span className="font-medium">{expenses.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">أكبر فئة:</span>
                    <span className="font-medium">
                      {expenses.length > 0 
                        ? expenses.reduce((prev, current) => 
                            (currentCurrency === 'IQD' ? current.amountIQD : current.amountUSD) > 
                            (currentCurrency === 'IQD' ? prev.amountIQD : prev.amountUSD) 
                              ? current : prev).category
                        : '-'
                      }
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="inventory" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>توزيع المنتجات حسب الفئة</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={productCategoryData}
                      dataKey="count"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      label={(entry) => entry.name}
                    >
                      {productCategoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>قيمة المخزون حسب الفئة</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={productCategoryData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip 
                      formatter={(value) => formatCurrency(Number(value))}
                    />
                    <Legend />
                    <Bar dataKey="totalValue" name={currentCurrency === 'IQD' ? 'القيمة (د.ع)' : 'القيمة ($)'} fill="#009688" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>ملخص المخزون</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">عدد المنتجات:</span>
                  <span className="font-medium">{products.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">إجمالي قيمة المخزون:</span>
                  <span className="font-medium">
                    {formatCurrency(products.reduce((sum, product) => 
                      sum + (currentCurrency === 'IQD' 
                        ? product.priceIQD * product.stockQuantity 
                        : product.priceUSD * product.stockQuantity), 0)
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">متوسط قيمة المنتج:</span>
                  <span className="font-medium">
                    {formatCurrency(
                      products.length > 0 
                        ? products.reduce((sum, product) => 
                            sum + (currentCurrency === 'IQD' ? product.priceIQD : product.priceUSD), 0) / products.length
                        : 0
                    )}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Reports;
