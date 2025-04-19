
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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useQuery } from '@tanstack/react-query';
import { getMockExpenses } from '@/services/mockData';
import { useCurrency } from '@/contexts/CurrencyContext';
import { Search, Plus, Trash2, Edit } from 'lucide-react';
import { toast } from "@/components/ui/use-toast";
import { Expense } from '@/types';

const Expenses = () => {
  const { formatCurrency, currentCurrency } = useCurrency();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  
  const { data: expenses = [], isLoading } = useQuery({
    queryKey: ['expenses'],
    queryFn: getMockExpenses
  });

  const filteredExpenses = expenses.filter(expense => 
    expense.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    expense.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEditExpense = (expense: Expense) => {
    setSelectedExpense(expense);
    setIsEditDialogOpen(true);
  };

  const handleDeleteExpense = (expenseId: string) => {
    // In a real app, this would call an API to delete the expense
    toast({
      title: "حذف المصروف",
      description: `تم حذف المصروف بنجاح`,
      variant: "destructive",
    });
  };

  const handleSaveExpense = () => {
    // In a real app, this would save the expense data
    toast({
      title: "حفظ المصروف",
      description: "تم حفظ المصروف بنجاح",
    });
    setIsAddDialogOpen(false);
    setIsEditDialogOpen(false);
    setSelectedExpense(null);
  };

  if (isLoading) {
    return <div className="p-8 text-center">جاري التحميل...</div>;
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">المصروفات</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 bg-blue-500 hover:bg-blue-600">
              <Plus size={16} />
              <span>إضافة مصروف</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>إضافة مصروف جديد</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="date" className="text-right">
                  التاريخ
                </Label>
                <Input type="date" id="date" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="category" className="text-right">
                  الفئة
                </Label>
                <Input id="category" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description" className="text-right">
                  الوصف
                </Label>
                <Input id="description" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="amountIQD" className="text-right">
                  المبلغ (د.ع)
                </Label>
                <Input type="number" id="amountIQD" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="amountUSD" className="text-right">
                  المبلغ ($)
                </Label>
                <Input type="number" id="amountUSD" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="paymentMethod" className="text-right">
                  طريقة الدفع
                </Label>
                <Input id="paymentMethod" className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={handleSaveExpense}>
                حفظ
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      
      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>تعديل المصروف</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-date" className="text-right">
                التاريخ
              </Label>
              <Input 
                type="date" 
                id="edit-date" 
                className="col-span-3" 
                defaultValue={selectedExpense?.date} 
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-category" className="text-right">
                الفئة
              </Label>
              <Input 
                id="edit-category" 
                className="col-span-3" 
                defaultValue={selectedExpense?.category} 
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-description" className="text-right">
                الوصف
              </Label>
              <Input 
                id="edit-description" 
                className="col-span-3" 
                defaultValue={selectedExpense?.description} 
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-amountIQD" className="text-right">
                المبلغ (د.ع)
              </Label>
              <Input 
                type="number" 
                id="edit-amountIQD" 
                className="col-span-3" 
                defaultValue={selectedExpense?.amountIQD} 
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-amountUSD" className="text-right">
                المبلغ ($)
              </Label>
              <Input 
                type="number" 
                id="edit-amountUSD" 
                className="col-span-3" 
                defaultValue={selectedExpense?.amountUSD} 
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-paymentMethod" className="text-right">
                طريقة الدفع
              </Label>
              <Input 
                id="edit-paymentMethod" 
                className="col-span-3" 
                defaultValue={selectedExpense?.paymentMethod} 
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" onClick={handleSaveExpense}>
              حفظ التعديلات
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <div className="relative">
          <Search className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="بحث عن مصروف..."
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
              <TableHead className="text-right">التاريخ</TableHead>
              <TableHead className="text-right">الفئة</TableHead>
              <TableHead className="text-right">الوصف</TableHead>
              <TableHead className="text-right">المبلغ</TableHead>
              <TableHead className="text-right">طريقة الدفع</TableHead>
              <TableHead className="text-right">الإجراءات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredExpenses.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center">
                  لا توجد مصروفات
                </TableCell>
              </TableRow>
            ) : (
              filteredExpenses.map((expense) => (
                <TableRow key={expense.id}>
                  <TableCell>{expense.date}</TableCell>
                  <TableCell>{expense.category}</TableCell>
                  <TableCell>{expense.description}</TableCell>
                  <TableCell>
                    {formatCurrency(currentCurrency === 'IQD' ? expense.amountIQD : expense.amountUSD)}
                  </TableCell>
                  <TableCell>{expense.paymentMethod}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="xs" 
                        onClick={() => handleEditExpense(expense)}
                      >
                        <Edit size={14} className="ml-1" />
                        تعديل
                      </Button>
                      <Button 
                        variant="danger" 
                        size="xs" 
                        onClick={() => handleDeleteExpense(expense.id)}
                      >
                        <Trash2 size={14} className="ml-1" />
                        حذف
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Expenses;
