
import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useQuery } from '@tanstack/react-query';
import { getMockInvoices } from '@/services/mockData';
import { useCurrency } from '@/contexts/CurrencyContext';
import { Search, Plus, FileText, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from "@/components/ui/use-toast";
import { Invoice } from '@/types';
import InvoicePreview from '@/components/InvoicePreview';

const Sales = () => {
  const { formatCurrency, currentCurrency } = useCurrency();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  
  const { data: invoices = [], isLoading } = useQuery({
    queryKey: ['invoices'],
    queryFn: getMockInvoices
  });

  const filteredInvoices = invoices.filter(invoice => 
    invoice.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    invoice.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-green-500">مدفوعة</Badge>;
      case 'partial':
        return <Badge className="bg-yellow-500">مدفوعة جزئياً</Badge>;
      case 'unpaid':
        return <Badge className="bg-red-500">غير مدفوعة</Badge>;
      default:
        return null;
    }
  };

  const handleViewInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsPreviewOpen(true);
  };

  const handlePrintInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsPreviewOpen(true);
    
    // We'll use a small delay to ensure the dialog is open before triggering print
    setTimeout(() => {
      const printButton = document.querySelector('[data-action="print"]') as HTMLButtonElement;
      if (printButton) {
        printButton.click();
      }
    }, 300);
  };

  const handleClosePreview = () => {
    setIsPreviewOpen(false);
    setSelectedInvoice(null);
  };

  if (isLoading) {
    return <div className="p-8 text-center">جاري التحميل...</div>;
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">المبيعات</h1>
        <Button className="gap-2 bg-blue-500 hover:bg-blue-600" asChild>
          <Link to="/create-invoice">
            <Plus size={16} />
            <span>إنشاء فاتورة</span>
          </Link>
        </Button>
      </div>
      
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <div className="relative">
          <Search className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="بحث عن فاتورة..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pr-10 w-full md:w-1/3"
          />
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-right">رقم الفاتورة</TableHead>
              <TableHead className="text-right">التاريخ</TableHead>
              <TableHead className="text-right">العميل</TableHead>
              <TableHead className="text-right">الإجمالي</TableHead>
              <TableHead className="text-right">المبلغ المدفوع</TableHead>
              <TableHead className="text-right">الرصيد المتبقي</TableHead>
              <TableHead className="text-right">الحالة</TableHead>
              <TableHead className="text-right">الإجراءات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredInvoices.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center">
                  لا توجد فواتير
                </TableCell>
              </TableRow>
            ) : (
              filteredInvoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-medium">{invoice.id}</TableCell>
                  <TableCell>{invoice.date}</TableCell>
                  <TableCell>{invoice.customerName}</TableCell>
                  <TableCell>
                    {formatCurrency(currentCurrency === 'IQD' ? invoice.totalIQD : invoice.totalUSD)}
                  </TableCell>
                  <TableCell>
                    {formatCurrency(currentCurrency === 'IQD' ? invoice.paidAmountIQD : invoice.paidAmountUSD)}
                  </TableCell>
                  <TableCell className={invoice.balanceIQD > 0 ? "text-red-500" : ""}>
                    {formatCurrency(currentCurrency === 'IQD' ? invoice.balanceIQD : invoice.balanceUSD)}
                  </TableCell>
                  <TableCell>{getStatusBadge(invoice.paymentStatus)}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="xs" 
                        onClick={() => handleViewInvoice(invoice)}
                      >
                        عرض
                      </Button>
                      <Button 
                        variant="outline" 
                        size="xs"
                        onClick={() => handlePrintInvoice(invoice)}
                      >
                        طباعة
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      
      <InvoicePreview 
        invoice={selectedInvoice}
        isOpen={isPreviewOpen}
        onClose={handleClosePreview}
      />
    </div>
  );
};

export default Sales;
