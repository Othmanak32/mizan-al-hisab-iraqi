
import { 
  Sidebar, 
  SidebarContent, 
  SidebarHeader, 
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter
} from "@/components/ui/sidebar";
import { useCurrency } from "@/contexts/CurrencyContext";
import { Home, BarChart, Users, ShoppingCart, Calculator, FileText, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export function AppSidebar() {
  const { currentCurrency, toggleCurrency } = useCurrency();

  const menuItems = [
    {
      title: "الرئيسية",
      url: "/",
      icon: Home,
    },
    {
      title: "المبيعات",
      url: "/sales",
      icon: ShoppingCart,
    },
    {
      title: "المنتجات",
      url: "/products",
      icon: FileText,
    },
    {
      title: "العملاء",
      url: "/customers",
      icon: Users,
    },
    {
      title: "المصروفات",
      url: "/expenses",
      icon: Calculator,
    },
    {
      title: "التقارير",
      url: "/reports",
      icon: BarChart,
    },
    {
      title: "الإعدادات",
      url: "/settings",
      icon: Settings,
    },
  ];

  return (
    <Sidebar>
      <SidebarHeader className="text-center py-5">
        <h1 className="text-2xl font-bold">ميزان الحساب</h1>
        <p className="text-sm text-muted-foreground">نظام محاسبة الأجهزة الكهربائية</p>
        <div className="mt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleCurrency}
            className="font-bold"
          >
            {currentCurrency === 'IQD' ? 'د.ع' : '$'} - تبديل العملة
          </Button>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>القائمة الرئيسية</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link to={item.url} className="flex gap-2 items-center">
                      <item.icon className="ltr:mr-2 rtl:ml-2" size={18} />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="text-center py-4">
        <p className="text-sm text-muted-foreground">الإصدار 1.0.0</p>
      </SidebarFooter>
    </Sidebar>
  );
}
