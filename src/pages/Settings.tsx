
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { useCurrency } from '@/contexts/CurrencyContext';
import { Plus } from 'lucide-react';

const Settings = () => {
  const { exchangeRate } = useCurrency();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">الإعدادات</h1>
      
      <Tabs defaultValue="general">
        <TabsList className="mb-6">
          <TabsTrigger value="general">عام</TabsTrigger>
          <TabsTrigger value="currency">العملات</TabsTrigger>
          <TabsTrigger value="invoice">الفواتير</TabsTrigger>
          <TabsTrigger value="users">المستخدمين</TabsTrigger>
        </TabsList>
        
        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>معلومات المتجر</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="storeName">اسم المتجر</Label>
                  <Input id="storeName" defaultValue="متجر الأجهزة الكهربائية العراقي" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ownerName">اسم المالك</Label>
                  <Input id="ownerName" defaultValue="أحمد العراقي" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">رقم الهاتف</Label>
                  <Input id="phone" defaultValue="07701234567" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">البريد الإلكتروني</Label>
                  <Input id="email" type="email" defaultValue="info@mizan-alhisab.com" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">العنوان</Label>
                <Input id="address" defaultValue="بغداد - شارع الرشيد" />
              </div>
              <div className="pt-4">
                <Button>حفظ التغييرات</Button>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>خيارات النظام</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">وضع الألوان الداكنة</p>
                  <p className="text-sm text-muted-foreground">تفعيل وضع الألوان الداكنة للنظام</p>
                </div>
                <Switch />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">إشعارات النظام</p>
                  <p className="text-sm text-muted-foreground">تفعيل إشعارات النظام</p>
                </div>
                <Switch defaultChecked />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">الاحتفاظ بتاريخ الدخول</p>
                  <p className="text-sm text-muted-foreground">حفظ سجل دخول المستخدمين</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="currency" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>إعدادات العملات</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="exchangeRate">سعر صرف الدولار الأمريكي مقابل الدينار العراقي</Label>
                <Input id="exchangeRate" type="number" defaultValue={exchangeRate} />
                <p className="text-sm text-muted-foreground">1 دولار أمريكي = {exchangeRate} دينار عراقي</p>
              </div>
              
              <div className="flex items-center justify-between pt-4">
                <div>
                  <p className="font-medium">العملة الافتراضية: الدينار العراقي</p>
                  <p className="text-sm text-muted-foreground">استخدام الدينار العراقي كعملة افتراضية</p>
                </div>
                <Switch defaultChecked />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">عرض العملتين معاً في التقارير</p>
                  <p className="text-sm text-muted-foreground">عرض قيم الدينار والدولار في التقارير</p>
                </div>
                <Switch defaultChecked />
              </div>
              
              <div className="pt-4">
                <Button>حفظ التغييرات</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="invoice" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>إعدادات الفواتير</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="invoicePrefix">بادئة رقم الفاتورة</Label>
                <Input id="invoicePrefix" defaultValue="INV-" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="taxRate">نسبة الضريبة</Label>
                  <Input id="taxRate" type="number" defaultValue="0" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="invoiceNotes">ملاحظات افتراضية للفاتورة</Label>
                  <Input id="invoiceNotes" defaultValue="شكراً لتعاملكم معنا" />
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-4">
                <div>
                  <p className="font-medium">إظهار توقيع العميل</p>
                  <p className="text-sm text-muted-foreground">إضافة مكان لتوقيع العميل في الفاتورة</p>
                </div>
                <Switch defaultChecked />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">إظهار شعار المتجر</p>
                  <p className="text-sm text-muted-foreground">إضافة شعار المتجر في الفاتورة</p>
                </div>
                <Switch defaultChecked />
              </div>
              
              <div className="pt-4">
                <Button>حفظ التغييرات</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>إدارة المستخدمين</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted rounded-md">
                  <div>
                    <p className="font-medium">أحمد العراقي</p>
                    <p className="text-sm text-muted-foreground">مدير</p>
                  </div>
                  <Button variant="outline" size="sm">تعديل</Button>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-muted rounded-md">
                  <div>
                    <p className="font-medium">محمد جاسم</p>
                    <p className="text-sm text-muted-foreground">محاسب</p>
                  </div>
                  <Button variant="outline" size="sm">تعديل</Button>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-muted rounded-md">
                  <div>
                    <p className="font-medium">علي حسن</p>
                    <p className="text-sm text-muted-foreground">موظف مبيعات</p>
                  </div>
                  <Button variant="outline" size="sm">تعديل</Button>
                </div>
              </div>
              
              <div className="pt-6">
                <Button className="gap-2">
                  <Plus size={16} />
                  <span>إضافة مستخدم جديد</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;
