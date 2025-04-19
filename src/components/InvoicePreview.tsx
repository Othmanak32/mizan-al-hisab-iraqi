
import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCurrency } from '@/contexts/CurrencyContext';
import { Invoice, InvoiceItem } from '@/types';
import { Printer } from 'lucide-react';

interface InvoicePreviewProps {
  invoice: Invoice | null;
  isOpen: boolean;
  onClose: () => void;
}

const InvoicePreview: React.FC<InvoicePreviewProps> = ({ invoice, isOpen, onClose }) => {
  const { formatCurrency, currentCurrency } = useCurrency();

  const handlePrint = () => {
    const printContent = document.getElementById('invoice-print-content');
    const originalContent = document.body.innerHTML;
    
    if (printContent) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <html dir="rtl">
            <head>
              <title>طباعة الفاتورة ${invoice?.id}</title>
              <style>
                body { font-family: Arial, sans-serif; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: right; }
                th { background-color: #f2f2f2; }
                .invoice-header { display: flex; justify-content: space-between; }
                .invoice-title { font-size: 24px; font-weight: bold; margin-bottom: 20px; }
                .company-info { margin-bottom: 20px; }
                .customer-info { margin-bottom: 20px; }
                .invoice-total { margin-top: 20px; font-weight: bold; text-align: left; }
                .footer { margin-top: 30px; text-align: center; font-size: 12px; }
              </style>
            </head>
            <body>
              <div class="invoice-title">فاتورة رقم: ${invoice?.id}</div>
              <div class="company-info">
                <div>شركة الميزان للأدوات الكهربائية</div>
                <div>بغداد، العراق</div>
                <div>هاتف: 07xx-xxx-xxxx</div>
              </div>
              <div class="customer-info">
                <div>العميل: ${invoice?.customerName}</div>
                <div>التاريخ: ${invoice?.date}</div>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>المنتج</th>
                    <th>الكمية</th>
                    <th>السعر</th>
                    <th>المجموع</th>
                  </tr>
                </thead>
                <tbody>
                  ${invoice?.items.map(item => `
                    <tr>
                      <td>${item.productName}</td>
                      <td>${item.quantity}</td>
                      <td>${currentCurrency === 'IQD' ? 
                        `${item.unitPriceIQD.toLocaleString('ar-IQ')} د.ع` : 
                        `$${item.unitPriceUSD.toLocaleString('en-US')}`
                      }</td>
                      <td>${currentCurrency === 'IQD' ? 
                        `${item.totalIQD.toLocaleString('ar-IQ')} د.ع` : 
                        `$${item.totalUSD.toLocaleString('en-US')}`
                      }</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
              <div class="invoice-total">
                <div>المجموع: ${currentCurrency === 'IQD' ? 
                  `${invoice?.totalIQD.toLocaleString('ar-IQ')} د.ع` : 
                  `$${invoice?.totalUSD.toLocaleString('en-US')}`
                }</div>
                <div>المدفوع: ${currentCurrency === 'IQD' ? 
                  `${invoice?.paidAmountIQD.toLocaleString('ar-IQ')} د.ع` : 
                  `$${invoice?.paidAmountUSD.toLocaleString('en-US')}`
                }</div>
                <div>الرصيد المتبقي: ${currentCurrency === 'IQD' ? 
                  `${invoice?.balanceIQD.toLocaleString('ar-IQ')} د.ع` : 
                  `$${invoice?.balanceUSD.toLocaleString('en-US')}`
                }</div>
              </div>
              <div class="footer">
                شكراً لتعاملكم معنا
              </div>
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
        printWindow.onafterprint = () => {
          printWindow.close();
        };
      }
    }
  };

  if (!invoice) return null;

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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-xl">عرض الفاتورة #{invoice.id}</DialogTitle>
        </DialogHeader>
        
        <div id="invoice-print-content" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <h3 className="font-semibold mb-2">معلومات الفاتورة</h3>
              <div className="space-y-1">
                <p>رقم الفاتورة: {invoice.id}</p>
                <p>التاريخ: {invoice.date}</p>
                <p>الحالة: {getStatusBadge(invoice.paymentStatus)}</p>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-2">معلومات العميل</h3>
              <div className="space-y-1">
                <p>العميل: {invoice.customerName}</p>
                <p>رقم العميل: {invoice.customerId}</p>
              </div>
            </div>
          </div>
          
          <h3 className="font-semibold mb-2">المنتجات</h3>
          <div className="border rounded-md overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">المنتج</TableHead>
                  <TableHead className="text-right">الكمية</TableHead>
                  <TableHead className="text-right">السعر</TableHead>
                  <TableHead className="text-right">المجموع</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoice.items.map((item: InvoiceItem, index: number) => (
                  <TableRow key={index}>
                    <TableCell>{item.productName}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>
                      {formatCurrency(
                        currentCurrency === 'IQD' ? item.unitPriceIQD : item.unitPriceUSD
                      )}
                    </TableCell>
                    <TableCell>
                      {formatCurrency(
                        currentCurrency === 'IQD' ? item.totalIQD : item.totalUSD
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          <div className="flex flex-col gap-2 mt-6 items-end">
            <div className="flex justify-between w-64">
              <span>المجموع:</span>
              <span className="font-semibold">
                {formatCurrency(currentCurrency === 'IQD' ? invoice.totalIQD : invoice.totalUSD)}
              </span>
            </div>
            <div className="flex justify-between w-64">
              <span>المدفوع:</span>
              <span className="font-semibold">
                {formatCurrency(currentCurrency === 'IQD' ? invoice.paidAmountIQD : invoice.paidAmountUSD)}
              </span>
            </div>
            <div className="flex justify-between w-64">
              <span>الرصيد المتبقي:</span>
              <span className={`font-semibold ${invoice.balanceIQD > 0 ? 'text-red-500' : ''}`}>
                {formatCurrency(currentCurrency === 'IQD' ? invoice.balanceIQD : invoice.balanceUSD)}
              </span>
            </div>
          </div>
          
          {invoice.notes && (
            <div className="mt-6">
              <h3 className="font-semibold mb-2">ملاحظات</h3>
              <div className="border p-3 rounded bg-gray-50">
                {invoice.notes}
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            إغلاق
          </Button>
          <Button onClick={handlePrint}>
            <Printer className="ml-2" />
            طباعة الفاتورة
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default InvoicePreview;
