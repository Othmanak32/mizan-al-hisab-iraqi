
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useQuery } from '@tanstack/react-query';
import { getMockFinancialSummary, getMockInvoices, getMockExpenses } from '@/services/mockData';
import { useCurrency } from '@/contexts/CurrencyContext';

const Dashboard = () => {
  const { formatCurrency, currentCurrency } = useCurrency();
  
  const { data: financialSummary, isLoading: summaryLoading } = useQuery({
    queryKey: ['financialSummary'],
    queryFn: getMockFinancialSummary
  });

  const { data: invoices, isLoading: invoicesLoading } = useQuery({
    queryKey: ['invoices'],
    queryFn: getMockInvoices
  });

  const { data: expenses, isLoading: expensesLoading } = useQuery({
    queryKey: ['expenses'],
    queryFn: getMockExpenses
  });

  const recentTransactions = React.useMemo(() => {
    if (!invoices || !expenses) return [];
    
    const sales = invoices.map(invoice => ({
      id: invoice.id,
      date: invoice.date,
      type: 'مبيعات',
      description: `فاتورة ${invoice.customerName}`,
      amount: currentCurrency === 'IQD' ? invoice.totalIQD : invoice.totalUSD
    }));
    
    const expenseItems = expenses.map(expense => ({
      id: expense.id,
      date: expense.date,
      type: 'مصروفات',
      description: expense.description,
      amount: -(currentCurrency === 'IQD' ? expense.amountIQD : expense.amountUSD)
    }));
    
    return [...sales, ...expenseItems]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);
  }, [invoices, expenses, currentCurrency]);

  const chartData = React.useMemo(() => {
    if (!invoices) return [];
    
    // Group by date and sum totals
    const salesByDate = invoices.reduce((acc, invoice) => {
      const date = invoice.date;
      if (!acc[date]) {
        acc[date] = {
          date,
          sales: currentCurrency === 'IQD' ? invoice.totalIQD : invoice.totalUSD
        };
      } else {
        acc[date].sales += currentCurrency === 'IQD' ? invoice.totalIQD : invoice.totalUSD;
      }
      return acc;
    }, {} as Record<string, { date: string; sales: number }>);
    
    return Object.values(salesByDate).sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }, [invoices, currentCurrency]);

  if (summaryLoading || invoicesLoading || expensesLoading) {
    return <div className="p-8 text-center">جاري التحميل...</div>;
  }

  if (!financialSummary) {
    return <div className="p-8 text-center">لا توجد بيانات متاحة</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">لوحة التحكم</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              إجمالي المبيعات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(currentCurrency === 'IQD' ? financialSummary.salesIQD : financialSummary.salesUSD)}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              إجمالي المصروفات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(currentCurrency === 'IQD' ? financialSummary.expensesIQD : financialSummary.expensesUSD)}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              صافي الربح
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(currentCurrency === 'IQD' ? financialSummary.profitIQD : financialSummary.profitUSD)}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              المستحقات المالية
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(currentCurrency === 'IQD' ? financialSummary.receivablesIQD : financialSummary.receivablesUSD)}
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>المبيعات</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="sales" fill="#2196F3" name="المبيعات" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>آخر المعاملات</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="all">الكل</TabsTrigger>
                <TabsTrigger value="sales">المبيعات</TabsTrigger>
              </TabsList>
              <TabsContent value="all" className="space-y-4 mt-4">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex justify-between items-center border-b pb-2">
                    <div>
                      <p className="font-medium">{transaction.description}</p>
                      <p className="text-sm text-muted-foreground">{transaction.date}</p>
                    </div>
                    <div className={transaction.amount < 0 ? "text-red-500" : "text-green-500"}>
                      {formatCurrency(Math.abs(transaction.amount))}
                    </div>
                  </div>
                ))}
              </TabsContent>
              <TabsContent value="sales" className="space-y-4 mt-4">
                {recentTransactions
                  .filter(t => t.type === 'مبيعات')
                  .map((transaction) => (
                    <div key={transaction.id} className="flex justify-between items-center border-b pb-2">
                      <div>
                        <p className="font-medium">{transaction.description}</p>
                        <p className="text-sm text-muted-foreground">{transaction.date}</p>
                      </div>
                      <div className="text-green-500">
                        {formatCurrency(transaction.amount)}
                      </div>
                    </div>
                  ))
                }
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
