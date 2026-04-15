import React, { useState } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import {
  LayoutDashboard,
  TrendingUp,
  TrendingDown,
  WalletCards,
  Target,
  RefreshCw,
  FileText,
  Lightbulb,
  Sparkles,
  Settings,
  LogOut,
  Download,
  Plus,
  Wallet,
  PiggyBank,
  Activity,
  Menu,
  ChevronLeft,
  PieChart,
  BarChart3,
  Receipt,
  CircleDollarSign,
  X,
  Calendar,
  Package,
  Check,
  FileSpreadsheet
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer
} from 'recharts';

const emptyData = [
  { name: 'Oct', Ingresos: 0, Gastos: 0 },
  { name: 'Nov', Ingresos: 0, Gastos: 0 },
  { name: 'Dic', Ingresos: 0, Gastos: 0 },
  { name: 'Ene', Ingresos: 0, Gastos: 0 },
  { name: 'Feb', Ingresos: 0, Gastos: 0 },
  { name: 'Mar', Ingresos: 0, Gastos: 0 },
];

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('Dashboard');
  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);
  const [transactionType, setTransactionType] = useState<'Gasto' | 'Ingreso'>('Gasto');
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState({ id: 'otros', label: 'Otros', icon: '📦' });

  const [isNewCategoryModalOpen, setIsNewCategoryModalOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryIcon, setNewCategoryIcon] = useState('📋');
  const [newCategoryType, setNewCategoryType] = useState('Solo Gastos');

  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState<'PDF' | 'Excel'>('PDF');
  const [isExportTypeDropdownOpen, setIsExportTypeDropdownOpen] = useState(false);
  const [exportReportType, setExportReportType] = useState({ id: 'completo', label: 'Reporte Completo', icon: '📊' });

  const reportTypes = [
    { id: 'completo', label: 'Reporte Completo', icon: '📊' },
    { id: 'ingresos', label: 'Solo Ingresos', icon: '📈' },
    { id: 'gastos', label: 'Solo Gastos', icon: '📉' }
  ];

  const [isPeriodDropdownOpen, setIsPeriodDropdownOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState({ id: 'este-mes', label: 'Este mes' });

  const periods = [
    { id: 'este-mes', label: 'Este mes' },
    { id: 'mes-pasado', label: 'Mes pasado' },
    { id: 'ultimos-3', label: 'Últimos 3 meses' },
    { id: 'ultimos-6', label: 'Últimos 6 meses' },
    { id: 'este-ano', label: 'Este año' }
  ];

  const availableIcons = [
    '📋', '💰', '🏪', '🎁', '✈️', '🎓', '💻', '🏋️',
    '🎵', '📱', '🚀', '💡', '🔧', '📦', '🛒', '💳'
  ];

  const categories = [
    { id: 'hogar', label: 'Hogar', icon: '🏠' },
    { id: 'negocio', label: 'Negocio', icon: '💼' },
    { id: 'trabajo', label: 'Trabajo', icon: '👔' },
    { id: 'alimentacion', label: 'Alimentación', icon: '🍽️' },
    { id: 'transporte', label: 'Transporte', icon: '🚗' },
    { id: 'entretenimiento', label: 'Entretenimiento', icon: '🎬' },
    { id: 'salud', label: 'Salud', icon: '💊' },
    { id: 'educacion', label: 'Educación', icon: '📚' },
    { id: 'servicios', label: 'Servicios', icon: '⚡' },
    { id: 'otros', label: 'Otros', icon: '📦' },
  ];

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard' },
    { icon: TrendingUp, label: 'Ingresos' },
    { icon: TrendingDown, label: 'Gastos' },
    { icon: WalletCards, label: 'Presupuestos' },
    { icon: Target, label: 'Metas' },
    { icon: RefreshCw, label: 'Recurrentes' },
    { icon: FileText, label: 'Reportes' },
    { icon: Lightbulb, label: 'Consejos' },
    { icon: Sparkles, label: 'IA de FinanTrack' },
    { icon: Settings, label: 'Configuración' },
  ];

  const handleExportPDF = async () => {
    const reportElement = document.getElementById('report-content');
    if (!reportElement) return;

    try {
      // Add a temporary class to ensure the background is white for the PDF
      reportElement.classList.add('bg-gray-50/50', 'p-8');
      
      const canvas = await html2canvas(reportElement, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#f9fafb'
      });
      
      reportElement.classList.remove('bg-gray-50/50', 'p-8');
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      
      // Open in new window
      const pdfBlob = pdf.output('blob');
      const pdfUrl = URL.createObjectURL(pdfBlob);
      window.open(pdfUrl, '_blank');
      
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50/50 font-sans text-gray-800 text-sm">
      {/* Sidebar */}
      <aside 
        className={`bg-indigo-700 text-white border-r border-indigo-800 flex flex-col justify-between shrink-0 transition-all duration-300 z-20 shadow-xl shadow-indigo-900/20 ${
          isSidebarOpen ? 'w-64' : 'w-20'
        }`}
      >
        <div className="flex flex-col h-full overflow-hidden">
          {/* Logo */}
          <div className={`p-5 flex items-center ${isSidebarOpen ? 'justify-between' : 'justify-center'} min-h-[80px]`}>
            <div className="flex items-center overflow-hidden">
              <div className="bg-white/20 p-2 rounded-xl text-white shrink-0 shadow-inner">
                <CircleDollarSign size={22} strokeWidth={2.5} />
              </div>
              <span 
                className={`font-bold text-white tracking-tight transition-all duration-300 whitespace-nowrap ${
                  isSidebarOpen ? 'ml-3 opacity-100 w-auto text-lg' : 'opacity-0 w-0 hidden'
                }`}
              >
                FinanTRACK
              </span>
            </div>
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
              className={`p-1.5 rounded-lg bg-white/10 hover:bg-white/25 text-white transition-all duration-200 hover:scale-105 active:scale-95 shrink-0 ${!isSidebarOpen && 'hidden'}`}
              title="Colapsar menú"
            >
              <ChevronLeft size={18} />
            </button>
          </div>

          {/* Expand button when collapsed */}
          {!isSidebarOpen && (
            <div className="flex justify-center pb-4">
              <button 
                onClick={() => setIsSidebarOpen(true)} 
                className="p-2 rounded-lg bg-white/10 hover:bg-white/25 text-white transition-all duration-200 hover:scale-105 active:scale-95"
                title="Expandir menú"
              >
                <Menu size={18} />
              </button>
            </div>
          )}

          {/* Navigation */}
          <nav className="px-3 space-y-1.5 mt-2 flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar">
            {navItems.map((item, index) => (
              <a 
                key={index} 
                href="#" 
                onClick={(e) => { e.preventDefault(); setActiveSection(item.label); }}
                className={`flex items-center ${isSidebarOpen ? 'px-3' : 'justify-center'} py-2.5 rounded-xl font-medium transition-all duration-300 group ${
                  activeSection === item.label 
                    ? 'bg-white/20 text-white shadow-sm' 
                    : 'text-indigo-100 hover:bg-white/20 hover:text-white hover:translate-x-1'
                }`}
                title={!isSidebarOpen ? item.label : undefined}
              >
                <item.icon 
                  size={20} 
                  className={`shrink-0 transition-transform duration-300 group-hover:scale-110 ${
                    activeSection === item.label ? 'text-white' : 'text-indigo-200 group-hover:text-white'
                  }`} 
                />
                <span 
                  className={`overflow-hidden whitespace-nowrap transition-all duration-300 ${
                    isSidebarOpen ? 'ml-3 opacity-100 w-auto' : 'opacity-0 w-0 hidden'
                  }`}
                >
                  {item.label}
                </span>
              </a>
            ))}
          </nav>
        </div>

        {/* User Profile & Logout */}
        <div className="p-3 border-t border-indigo-600/50 bg-indigo-800/30">
          <div className={`flex items-center ${isSidebarOpen ? 'px-3' : 'justify-center'} py-3 rounded-xl hover:bg-white/10 cursor-pointer transition-all duration-300 group`}>
            <div className="w-9 h-9 shrink-0 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold border border-indigo-400 group-hover:scale-110 transition-transform shadow-sm">
              G
            </div>
            <div className={`flex flex-col overflow-hidden transition-all duration-300 whitespace-nowrap ${isSidebarOpen ? 'ml-3 opacity-100 w-auto' : 'opacity-0 w-0 hidden'}`}>
              <span className="text-sm font-bold text-white">GrLaz</span>
              <span className="text-xs text-indigo-200">gr.laz@hotmail.com</span>
            </div>
          </div>
          <button 
            className={`flex items-center ${isSidebarOpen ? 'px-3' : 'justify-center'} py-3 w-full text-indigo-200 hover:bg-white/10 hover:text-white rounded-xl font-medium transition-all duration-300 mt-1 group`}
            title={!isSidebarOpen ? "Cerrar sesión" : undefined}
          >
            <LogOut size={20} className="shrink-0 group-hover:scale-110 transition-transform text-rose-300 group-hover:text-rose-200" />
            <span className={`overflow-hidden whitespace-nowrap transition-all duration-300 text-rose-200 ${isSidebarOpen ? 'ml-3 opacity-100 w-auto' : 'opacity-0 w-0 hidden'}`}>
              Cerrar sesión
            </span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6 lg:p-8 transition-all duration-300">
        {activeSection === 'Dashboard' && (
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <header className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 mb-8">
            <div className="group cursor-default">
              <h1 className="text-2xl font-bold text-gray-900 mb-1 tracking-tight group-hover:text-indigo-600 transition-colors duration-300">¡Hola, GrLaz!</h1>
              <p className="text-gray-500 font-medium text-sm">Resumen de marzo 2026</p>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => setIsExportModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 hover:border-gray-300 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-200 shadow-sm"
              >
                <Download size={16} />
                Exportar
              </button>
              <button 
                onClick={() => {
                  setTransactionType('Gasto');
                  setIsTransactionModalOpen(true);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-200 shadow-sm"
              >
                <Plus size={16} />
                Nueva transacción
              </button>
            </div>
          </header>

          {/* Top Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
            {/* Balance */}
            <div className="group bg-gradient-to-br from-indigo-600 via-indigo-500 to-violet-600 rounded-2xl p-5 text-white shadow-md hover:shadow-xl hover:shadow-indigo-200/50 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden flex flex-col justify-between min-h-[130px] border border-indigo-400/30 cursor-pointer">
              <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-colors duration-500"></div>
              <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-black/10 rounded-full blur-xl"></div>
              <Wallet className="absolute -right-4 -bottom-4 w-32 h-32 text-white/10 group-hover:scale-110 transition-transform duration-500" />
              
              <div className="relative z-10">
                <h3 className="text-indigo-100 font-medium mb-1 text-xs tracking-wide uppercase">Balance</h3>
                <div className="text-2xl font-bold mb-1 tracking-tight">S/ 0.00</div>
                <p className="text-xs text-indigo-100 font-medium">Vas bien 💪</p>
              </div>
              <div className="absolute top-5 right-5 bg-white/20 p-2 rounded-xl backdrop-blur-md border border-white/20 shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                <Wallet size={18} className="text-white" />
              </div>
            </div>

            {/* Ingresos */}
            <div className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex justify-between items-start min-h-[130px] hover:shadow-lg hover:border-emerald-100 hover:-translate-y-1 transition-all duration-300 cursor-pointer relative overflow-hidden">
              <TrendingUp className="absolute -right-4 -bottom-4 w-32 h-32 text-emerald-50 group-hover:scale-110 transition-transform duration-500" />
              <div className="relative z-10">
                <h3 className="text-gray-500 font-medium mb-1 text-xs tracking-wide uppercase">Ingresos</h3>
                <div className="text-2xl font-bold text-gray-900 tracking-tight">S/ 0.00</div>
              </div>
              <div className="relative z-10 bg-emerald-50 p-2.5 rounded-xl border border-emerald-100/50 group-hover:bg-emerald-100 group-hover:scale-110 transition-all duration-300">
                <TrendingUp size={18} className="text-emerald-600" />
              </div>
            </div>

            {/* Gastos */}
            <div className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex justify-between items-start min-h-[130px] hover:shadow-lg hover:border-rose-100 hover:-translate-y-1 transition-all duration-300 cursor-pointer relative overflow-hidden">
              <TrendingDown className="absolute -right-4 -bottom-4 w-32 h-32 text-rose-50 group-hover:scale-110 transition-transform duration-500" />
              <div className="relative z-10">
                <h3 className="text-gray-500 font-medium mb-1 text-xs tracking-wide uppercase">Gastos</h3>
                <div className="text-2xl font-bold text-gray-900 tracking-tight">S/ 0.00</div>
              </div>
              <div className="relative z-10 bg-rose-50 p-2.5 rounded-xl border border-rose-100/50 group-hover:bg-rose-100 group-hover:scale-110 transition-all duration-300">
                <TrendingDown size={18} className="text-rose-600" />
              </div>
            </div>

            {/* Ahorro */}
            <div className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex justify-between items-start min-h-[130px] hover:shadow-lg hover:border-indigo-100 hover:-translate-y-1 transition-all duration-300 cursor-pointer relative overflow-hidden">
              <PiggyBank className="absolute -right-4 -bottom-4 w-32 h-32 text-indigo-50 group-hover:scale-110 transition-transform duration-500" />
              <div className="relative z-10">
                <h3 className="text-gray-500 font-medium mb-1 text-xs tracking-wide uppercase">Ahorro</h3>
                <div className="text-2xl font-bold text-gray-900 mb-1 tracking-tight">0%</div>
                <p className="text-xs text-gray-400 font-medium">Meta: 20%</p>
              </div>
              <div className="relative z-10 bg-indigo-50 p-2.5 rounded-xl border border-indigo-100/50 group-hover:bg-indigo-100 group-hover:scale-110 transition-all duration-300">
                <PiggyBank size={18} className="text-indigo-600" />
              </div>
            </div>
          </div>

          {/* Middle Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
            {/* Ingresos del mes */}
            <div className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 min-h-[150px] flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer relative overflow-hidden">
              <TrendingUp className="absolute -right-10 -bottom-10 w-48 h-48 text-emerald-50/50 group-hover:scale-110 transition-transform duration-500" />
              <div className="relative z-10 flex justify-between items-center mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="bg-emerald-100 p-1.5 rounded-lg text-emerald-600 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                    <TrendingUp size={16} strokeWidth={2.5} />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-base">Ingresos del mes</h3>
                </div>
                <span className="text-emerald-600 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg text-xs group-hover:bg-emerald-100 transition-colors">
                  +S/ 0.00
                </span>
              </div>
              <div className="relative z-10 flex-1 flex items-center justify-center">
                <div className="text-xs text-gray-400 bg-gray-50/50 w-full h-full min-h-[70px] flex items-center justify-center rounded-xl border border-dashed border-gray-200 font-medium group-hover:border-emerald-200 group-hover:bg-emerald-50/30 transition-colors duration-300">
                  Sin ingresos este mes
                </div>
              </div>
            </div>

            {/* Gastos del mes */}
            <div className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 min-h-[150px] flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer relative overflow-hidden">
              <TrendingDown className="absolute -right-10 -bottom-10 w-48 h-48 text-rose-50/50 group-hover:scale-110 transition-transform duration-500" />
              <div className="relative z-10 flex justify-between items-center mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="bg-rose-100 p-1.5 rounded-lg text-rose-600 group-hover:scale-110 group-hover:bg-rose-500 group-hover:text-white transition-all duration-300">
                    <TrendingDown size={16} strokeWidth={2.5} />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-base">Gastos del mes</h3>
                </div>
                <span className="text-rose-600 font-bold bg-rose-50 px-2.5 py-1 rounded-lg text-xs group-hover:bg-rose-100 transition-colors">
                  -S/ 0.00
                </span>
              </div>
              <div className="relative z-10 flex-1 flex items-center justify-center">
                <div className="text-xs text-gray-400 bg-gray-50/50 w-full h-full min-h-[70px] flex items-center justify-center rounded-xl border border-dashed border-gray-200 font-medium group-hover:border-rose-200 group-hover:bg-rose-50/30 transition-colors duration-300">
                  Sin gastos este mes
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
            {/* Gastos por categoría */}
            <div className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 min-h-[300px] flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer relative overflow-hidden">
              <PieChart className="absolute -right-10 -bottom-10 w-64 h-64 text-indigo-50/50 group-hover:scale-110 transition-transform duration-500" />
              <div className="relative z-10 flex items-center gap-2.5 mb-5">
                <div className="bg-indigo-50 p-1.5 rounded-lg text-indigo-600 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                  <PieChart size={16} strokeWidth={2.5} />
                </div>
                <h3 className="font-semibold text-gray-900 text-base">Gastos por categoría</h3>
              </div>
              <div className="relative z-10 flex-1 flex items-center justify-center">
                <div className="text-xs text-gray-400 bg-gray-50/50 w-full h-full min-h-[180px] flex items-center justify-center rounded-xl border border-dashed border-gray-200 font-medium group-hover:border-indigo-200 group-hover:bg-indigo-50/30 transition-colors duration-300">
                  No hay gastos para mostrar
                </div>
              </div>
            </div>

            {/* Resumen mensual */}
            <div className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 min-h-[300px] flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer relative overflow-hidden">
              <BarChart3 className="absolute -right-10 -bottom-10 w-64 h-64 text-indigo-50/50 group-hover:scale-110 transition-transform duration-500" />
              <div className="relative z-10 flex items-center gap-2.5 mb-5">
                <div className="bg-indigo-50 p-1.5 rounded-lg text-indigo-600 group-hover:scale-110 transition-all duration-300">
                  <BarChart3 size={16} strokeWidth={2.5} />
                </div>
                <h3 className="font-semibold text-gray-900 text-base">Resumen mensual</h3>
              </div>
              <div className="relative z-10 flex-1 w-full h-full min-h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={emptyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 500 }} 
                      dy={10} 
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 500 }} 
                      tickFormatter={() => `S/ 0k`} 
                      domain={[0, 4]} 
                      tickCount={5} 
                      dx={-10} 
                    />
                    <Legend 
                      iconType="circle" 
                      wrapperStyle={{ fontSize: '12px', fontWeight: 500, color: '#64748b', paddingTop: '15px' }} 
                    />
                    <Bar dataKey="Ingresos" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={35} className="group-hover:opacity-90 transition-opacity" />
                    <Bar dataKey="Gastos" fill="#f43f5e" radius={[6, 6, 0, 0]} maxBarSize={35} className="group-hover:opacity-90 transition-opacity" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Full Width Card */}
          <div className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 min-h-[180px] flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer relative overflow-hidden">
            <Receipt className="absolute -right-10 -bottom-10 w-64 h-64 text-indigo-50/50 group-hover:scale-110 transition-transform duration-500" />
            <div className="relative z-10 flex items-center gap-2.5 mb-5">
              <div className="bg-indigo-50 p-1.5 rounded-lg text-indigo-600 group-hover:scale-110 transition-all duration-300">
                <Receipt size={16} strokeWidth={2.5} />
              </div>
              <h3 className="font-semibold text-gray-900 text-base">Todas las transacciones recientes</h3>
            </div>
            <div className="relative z-10 flex-1 flex items-center justify-center">
              <div className="text-xs text-gray-400 bg-gray-50/50 w-full h-full min-h-[80px] flex items-center justify-center rounded-xl border border-dashed border-gray-200 font-medium group-hover:border-indigo-200 group-hover:bg-indigo-50/30 transition-colors duration-300">
                No hay transacciones para mostrar
              </div>
            </div>
          </div>
        </div>
        )}

        {activeSection === 'Ingresos' && (
          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
              <div className="flex items-center gap-4">
                <div className="bg-emerald-500 p-3 rounded-2xl text-white shadow-lg shadow-emerald-200">
                  <TrendingUp size={24} strokeWidth={2.5} />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-1 tracking-tight">Ingresos</h1>
                  <p className="text-gray-500 font-medium text-sm">Gestiona todos tus ingresos</p>
                </div>
              </div>
              <button 
                onClick={() => {
                  setTransactionType('Ingreso');
                  setIsTransactionModalOpen(true);
                }}
                className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-200 shadow-sm"
              >
                <Plus size={18} />
                Nueva transacción
              </button>
            </header>

            {/* Main Card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6 relative overflow-hidden flex justify-between items-center group">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-emerald-500 rounded-l-2xl"></div>
              <TrendingUp className="absolute -right-10 -bottom-10 w-64 h-64 text-emerald-50 group-hover:scale-105 transition-transform duration-500" />
              
              <div className="relative z-10 pl-4">
                <h3 className="text-gray-500 font-medium mb-2 text-sm">Ingresos de marzo 2026</h3>
                <div className="text-4xl font-bold text-emerald-600 tracking-tight">+S/ 0.00</div>
              </div>
              
              <div className="relative z-10 bg-emerald-500 p-4 rounded-2xl text-white shadow-lg shadow-emerald-200 group-hover:scale-105 transition-transform duration-300 cursor-pointer">
                <TrendingUp size={32} strokeWidth={2.5} />
              </div>
            </div>

            {/* History Card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 min-h-[300px] flex flex-col relative overflow-hidden group">
              <FileText className="absolute -right-10 -bottom-10 w-64 h-64 text-gray-50/50 group-hover:scale-105 transition-transform duration-500" />
              <div className="relative z-10">
                <h3 className="font-bold text-gray-900 text-lg mb-6">Historial de ingresos</h3>
              </div>
              <div className="relative z-10 flex-1 flex items-center justify-center">
                <div className="text-sm text-gray-400 font-medium">
                  No hay transacciones para mostrar
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'Gastos' && (
          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
              <div className="flex items-center gap-4">
                <div className="bg-rose-500 p-3 rounded-2xl text-white shadow-lg shadow-rose-200">
                  <TrendingDown size={24} strokeWidth={2.5} />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-1 tracking-tight">Gastos</h1>
                  <p className="text-gray-500 font-medium text-sm">Controla todos tus gastos</p>
                </div>
              </div>
              <button 
                onClick={() => {
                  setTransactionType('Gasto');
                  setIsTransactionModalOpen(true);
                }}
                className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-200 shadow-sm"
              >
                <Plus size={18} />
                Nueva transacción
              </button>
            </header>

            {/* Main Card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6 relative overflow-hidden flex justify-between items-center group">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-rose-500 rounded-l-2xl"></div>
              <TrendingDown className="absolute -right-10 -bottom-10 w-64 h-64 text-rose-50 group-hover:scale-105 transition-transform duration-500" />
              
              <div className="relative z-10 pl-4">
                <h3 className="text-gray-500 font-medium mb-2 text-sm">Gastos de marzo 2026</h3>
                <div className="text-4xl font-bold text-rose-600 tracking-tight">-S/ 0.00</div>
              </div>
              
              <div className="relative z-10 bg-rose-500 p-4 rounded-2xl text-white shadow-lg shadow-rose-200 group-hover:scale-105 transition-transform duration-300 cursor-pointer">
                <TrendingDown size={32} strokeWidth={2.5} />
              </div>
            </div>

            {/* History Card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 min-h-[300px] flex flex-col relative overflow-hidden group">
              <FileText className="absolute -right-10 -bottom-10 w-64 h-64 text-gray-50/50 group-hover:scale-105 transition-transform duration-500" />
              <div className="relative z-10">
                <h3 className="font-bold text-gray-900 text-lg mb-6">Historial de gastos</h3>
              </div>
              <div className="relative z-10 flex-1 flex items-center justify-center">
                <div className="text-sm text-gray-400 font-medium">
                  No hay transacciones para mostrar
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'Reportes' && (
          <div id="report-content" className="max-w-5xl mx-auto">
            {/* Header */}
            <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
              <div className="flex items-center gap-4">
                <div className="bg-blue-500 p-3 rounded-2xl text-white shadow-lg shadow-blue-200">
                  <FileText size={24} strokeWidth={2.5} />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-1 tracking-tight">Reportes</h1>
                  <p className="text-gray-500 font-medium text-sm">Análisis detallado de tus finanzas</p>
                </div>
              </div>
              <div className="flex items-center gap-3" data-html2canvas-ignore="true">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsPeriodDropdownOpen(!isPeriodDropdownOpen)}
                    className="w-48 flex items-center justify-between pl-4 pr-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm bg-white transition-shadow outline-none"
                  >
                    <span className="text-gray-700 font-medium">{selectedPeriod.label}</span>
                    <svg className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${isPeriodDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isPeriodDropdownOpen && (
                    <>
                      <div 
                        className="fixed inset-0 z-40" 
                        onClick={() => setIsPeriodDropdownOpen(false)}
                      ></div>
                      <div className="absolute z-50 w-full mt-1 bg-white border border-gray-100 rounded-xl shadow-lg max-h-60 overflow-auto py-1 animate-in fade-in slide-in-from-top-2 duration-200">
                        {periods.map((period) => (
                          <button
                            key={period.id}
                            onClick={() => {
                              setSelectedPeriod(period);
                              setIsPeriodDropdownOpen(false);
                            }}
                            className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                              selectedPeriod.id === period.id 
                                ? 'bg-[#facc15] text-gray-900 font-medium' 
                                : 'text-gray-700 hover:bg-gray-50'
                            }`}
                          >
                            <div className="w-4 flex justify-center">
                              {selectedPeriod.id === period.id && <Check size={16} className="text-gray-900" />}
                            </div>
                            <span>{period.label}</span>
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
                <button 
                  onClick={handleExportPDF}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all duration-200 shadow-sm text-sm"
                >
                  <Download size={16} />
                  Exportar PDF
                </button>
              </div>
            </header>

            <p className="text-gray-500 text-sm mb-6">1 de marzo - 31 de marzo de 2026</p>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp size={16} className="text-emerald-500" />
                  <span className="text-gray-500 text-xs font-medium">Ingresos</span>
                </div>
                <div className="text-2xl font-bold text-emerald-500">+S/ 0.00</div>
              </div>
              
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingDown size={16} className="text-rose-500" />
                  <span className="text-gray-500 text-xs font-medium">Gastos</span>
                </div>
                <div className="text-2xl font-bold text-rose-500">-S/ 0.00</div>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-2">
                  <Wallet size={16} className="text-gray-400" />
                  <span className="text-gray-500 text-xs font-medium">Balance</span>
                </div>
                <div className="text-2xl font-bold text-emerald-500">S/ 0.00</div>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-2">
                  <PiggyBank size={16} className="text-gray-400" />
                  <span className="text-gray-500 text-xs font-medium">Tasa de ahorro</span>
                </div>
                <div className="text-2xl font-bold text-rose-500">0.0%</div>
              </div>
            </div>

            {/* Categories Cards */}
            <div className="space-y-6 mb-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 min-h-[200px] flex flex-col">
                <div className="flex items-center gap-2 mb-6">
                  <TrendingUp size={18} className="text-emerald-500" />
                  <h3 className="font-bold text-gray-900 text-base">Ingresos por categoría</h3>
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <span className="text-gray-400 text-sm">Sin ingresos en este período</span>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 min-h-[200px] flex flex-col">
                <div className="flex items-center gap-2 mb-6">
                  <TrendingDown size={18} className="text-rose-500" />
                  <h3 className="font-bold text-gray-900 text-base">Gastos por categoría</h3>
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <span className="text-gray-400 text-sm">Sin gastos en este período</span>
                </div>
              </div>
            </div>

            {/* Total Transactions */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex justify-between items-center">
              <span className="text-gray-500 text-sm">Total de transacciones</span>
              <span className="font-bold text-gray-900 text-lg">0</span>
            </div>
          </div>
        )}

        {activeSection !== 'Dashboard' && activeSection !== 'Ingresos' && activeSection !== 'Gastos' && activeSection !== 'Reportes' && (
          <div className="max-w-5xl mx-auto h-full flex flex-col">
            {/* Header */}
            <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
              <div className="flex items-center gap-4">
                <div className="bg-indigo-500 p-3 rounded-2xl text-white shadow-lg shadow-indigo-200">
                  {React.createElement(navItems.find(item => item.label === activeSection)?.icon || LayoutDashboard, { size: 24, strokeWidth: 2.5 })}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-1 tracking-tight">{activeSection}</h1>
                  <p className="text-gray-500 font-medium text-sm">Gestiona tu información de {activeSection.toLowerCase()}</p>
                </div>
              </div>
              <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-200 shadow-sm">
                <Plus size={18} />
                Nuevo registro
              </button>
            </header>

            {/* Main Content Area - Coming Soon */}
            <div className="flex-1 bg-white rounded-2xl p-8 shadow-sm border border-gray-100 relative overflow-hidden flex flex-col items-center justify-center group">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-indigo-500 rounded-l-2xl"></div>
              
              {/* Background Icon */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-50/50 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                {React.createElement(navItems.find(item => item.label === activeSection)?.icon || LayoutDashboard, { size: 300, strokeWidth: 1 })}
              </div>
              
              <div className="relative z-10 flex flex-col items-center text-center max-w-md">
                <div className="bg-indigo-50 p-4 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Settings size={48} className="text-indigo-600 animate-[spin_4s_linear_infinite]" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3 tracking-tight">Sección en construcción</h2>
                <p className="text-gray-500 font-medium leading-relaxed mb-8">
                  Estamos trabajando duro para traerte las mejores herramientas para gestionar tus <span className="text-indigo-600 font-semibold">{activeSection.toLowerCase()}</span>. ¡Vuelve pronto!
                </p>
                
                <button 
                  onClick={() => setActiveSection('Dashboard')}
                  className="px-6 py-2.5 bg-white border-2 border-indigo-100 text-indigo-600 rounded-xl font-semibold hover:bg-indigo-50 hover:border-indigo-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-200 shadow-sm"
                >
                  Volver al Dashboard
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Transaction Modal */}
      {isTransactionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
            onClick={() => setIsTransactionModalOpen(false)}
          ></div>
          <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Nueva transacción</h2>
                <p className="text-sm text-gray-500 mt-1">Registra un nuevo ingreso o gasto en tu cuenta.</p>
              </div>
              <button 
                onClick={() => setIsTransactionModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-5">
              {/* Type Toggle */}
              <div className="flex gap-3">
                <button
                  onClick={() => setTransactionType('Gasto')}
                  className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 ${
                    transactionType === 'Gasto'
                      ? 'bg-rose-500 text-white shadow-sm border border-blue-500'
                      : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  Gasto
                </button>
                <button
                  onClick={() => setTransactionType('Ingreso')}
                  className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1 ${
                    transactionType === 'Ingreso'
                      ? 'bg-emerald-500 text-white shadow-sm border border-emerald-500'
                      : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  Ingreso
                </button>
              </div>

              {/* Amount */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Monto</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-500 sm:text-sm">S/</span>
                  </div>
                  <input
                    type="number"
                    placeholder="0.00"
                    className="block w-full pl-8 pr-3 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-shadow outline-none"
                  />
                </div>
              </div>

              {/* Category */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Categoría</label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
                    className="flex items-center justify-between w-full pl-3 pr-3 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm bg-white transition-shadow outline-none text-gray-700"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-base">{selectedCategory.icon}</span>
                      <span>{selectedCategory.label}</span>
                    </div>
                    <svg className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${isCategoryDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isCategoryDropdownOpen && (
                    <>
                      <div 
                        className="fixed inset-0 z-40" 
                        onClick={() => setIsCategoryDropdownOpen(false)}
                      ></div>
                      <div className="absolute z-50 w-full mt-1 bg-white border border-gray-100 rounded-xl shadow-lg max-h-60 overflow-auto py-1 animate-in fade-in slide-in-from-top-2 duration-200">
                        {categories.map((category) => (
                          <button
                            key={category.id}
                            onClick={() => {
                              setSelectedCategory(category);
                              setIsCategoryDropdownOpen(false);
                            }}
                            className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                              selectedCategory.id === category.id 
                                ? 'text-gray-900 font-medium' 
                                : 'text-gray-700'
                            } hover:bg-amber-400/90 hover:text-gray-900`}
                          >
                            <div className="w-4 flex justify-center">
                              {selectedCategory.id === category.id && <Check size={16} className="text-gray-900" />}
                            </div>
                            <span className="text-base">{category.icon}</span>
                            <span>{category.label}</span>
                          </button>
                        ))}
                        <div className="h-px bg-gray-100 my-1"></div>
                        <button
                          onClick={() => {
                            setIsCategoryDropdownOpen(false);
                            setIsNewCategoryModalOpen(true);
                          }}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-500 hover:bg-gray-50 transition-colors"
                        >
                          <div className="w-4 flex justify-center">
                            <Plus size={16} className="text-gray-400" />
                          </div>
                          <span>Agregar categoría</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Fecha</label>
                <div className="relative">
                  <input
                    type="date"
                    defaultValue="2026-03-24"
                    className="block w-full pl-3 pr-10 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-shadow outline-none text-gray-700"
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <Calendar size={16} className="text-gray-400" />
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Descripción (opcional)</label>
                <textarea
                  rows={3}
                  placeholder="Ej: Pago de luz del mes..."
                  className="block w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-shadow outline-none resize-none"
                ></textarea>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
              <button
                onClick={() => setIsTransactionModalOpen(false)}
                className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 hover:shadow-sm transition-all duration-200"
              >
                Cancelar
              </button>
              <button
                onClick={() => setIsTransactionModalOpen(false)}
                className="px-4 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 hover:shadow-sm hover:shadow-blue-200 transition-all duration-200"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Category Modal */}
      {isNewCategoryModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-0">
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
            onClick={() => setIsNewCategoryModalOpen(false)}
          ></div>
          
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Nueva categoría personalizada</h3>
                <p className="text-sm text-gray-500 mt-1">Crea una categoría personalizada para organizar tus transacciones.</p>
              </div>
              <button 
                onClick={() => setIsNewCategoryModalOpen(false)}
                className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-colors shrink-0 ml-4"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-1.5">Nombre</label>
                <input
                  type="text"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="Ej: Freelance, Inversiones..."
                  className="block w-full px-3 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-shadow outline-none"
                />
              </div>

              {/* Icon */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-1.5">Icono</label>
                <div className="grid grid-cols-8 gap-2">
                  {availableIcons.map((icon, idx) => (
                    <button
                      key={idx}
                      onClick={() => setNewCategoryIcon(icon)}
                      className={`w-10 h-10 flex items-center justify-center text-xl rounded-xl transition-all ${
                        newCategoryIcon === icon 
                          ? 'bg-blue-50 border-2 border-blue-500 shadow-sm' 
                          : 'bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                      }`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              {/* Type */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-1.5">Tipo</label>
                <div className="relative">
                  <select 
                    value={newCategoryType}
                    onChange={(e) => setNewCategoryType(e.target.value)}
                    className="block w-full pl-3 pr-10 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm appearance-none bg-white transition-shadow outline-none text-gray-700"
                  >
                    <option>Solo Gastos</option>
                    <option>Solo Ingresos</option>
                    <option>Ambos</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-white flex justify-center gap-3">
              <button
                onClick={() => setIsNewCategoryModalOpen(false)}
                className="px-6 py-2.5 bg-white border border-gray-200 text-gray-900 rounded-xl font-semibold hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  // Handle save
                  setIsNewCategoryModalOpen(false);
                }}
                className="px-6 py-2.5 bg-[#3b82f6] text-white rounded-xl font-semibold hover:bg-blue-600 transition-all duration-200"
              >
                Crear categoría
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Export Modal */}
      {isExportModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-0">
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
            onClick={() => setIsExportModalOpen(false)}
          ></div>
          
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="px-6 py-5 flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Download size={22} className="text-blue-500" />
                  Exportar Reporte
                </h3>
                <p className="text-sm text-gray-500 mt-1.5">Descarga un reporte detallado con la marca de BudgetTrack.</p>
              </div>
              <button 
                onClick={() => setIsExportModalOpen(false)}
                className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-colors shrink-0 ml-4"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="px-6 pb-6 space-y-5">
              {/* Report Type */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">Tipo de reporte</label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsExportTypeDropdownOpen(!isExportTypeDropdownOpen)}
                    className="w-full flex items-center justify-between pl-3 pr-10 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm bg-white transition-shadow outline-none"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-base">{exportReportType.icon}</span>
                      <span className="text-gray-700">{exportReportType.label}</span>
                    </div>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <svg className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${isExportTypeDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </button>

                  {isExportTypeDropdownOpen && (
                    <>
                      <div 
                        className="fixed inset-0 z-40" 
                        onClick={() => setIsExportTypeDropdownOpen(false)}
                      ></div>
                      <div className="absolute z-50 w-full mt-1 bg-white border border-gray-100 rounded-xl shadow-lg max-h-60 overflow-auto py-1 animate-in fade-in slide-in-from-top-2 duration-200">
                        {reportTypes.map((type) => (
                          <button
                            key={type.id}
                            onClick={() => {
                              setExportReportType(type);
                              setIsExportTypeDropdownOpen(false);
                            }}
                            className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                              exportReportType.id === type.id 
                                ? 'bg-[#facc15] text-gray-900 font-medium' 
                                : 'text-gray-700 hover:bg-gray-50'
                            }`}
                          >
                            <div className="w-4 flex justify-center">
                              {exportReportType.id === type.id && <Check size={16} className="text-gray-900" />}
                            </div>
                            <span className="text-base">{type.icon}</span>
                            <span>{type.label}</span>
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Format */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">Formato</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setExportFormat('PDF')}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200 ${
                      exportFormat === 'PDF' 
                        ? 'border-blue-500 bg-blue-50/50' 
                        : 'border-gray-100 bg-white hover:border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <FileText size={28} className={`mb-2 ${exportFormat === 'PDF' ? 'text-blue-500' : 'text-blue-400'}`} />
                    <span className="font-bold text-gray-900 mb-1">PDF</span>
                    <span className="text-xs text-gray-500">Ideal para imprimir</span>
                  </button>
                  
                  <button
                    onClick={() => setExportFormat('Excel')}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200 ${
                      exportFormat === 'Excel' 
                        ? 'border-emerald-500 bg-emerald-50/50' 
                        : 'border-gray-100 bg-white hover:border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <FileSpreadsheet size={28} className={`mb-2 ${exportFormat === 'Excel' ? 'text-emerald-600' : 'text-emerald-500/80'}`} />
                    <span className="font-bold text-gray-900 mb-1">Excel</span>
                    <span className="text-xs text-gray-500">Ideal para análisis</span>
                  </button>
                </div>
              </div>

              {/* Summary */}
              <div className="bg-gray-50/80 rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-1">Resumen del reporte:</p>
                <p className="text-sm font-semibold text-gray-900">0 transacciones • marzo 2026</p>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 flex justify-between gap-3">
              <button
                onClick={() => setIsExportModalOpen(false)}
                className="flex-1 py-2.5 bg-white border border-gray-200 text-gray-900 rounded-xl font-semibold hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  // Handle export
                  setIsExportModalOpen(false);
                }}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#8fb0f7] text-white rounded-xl font-semibold hover:bg-blue-400 transition-all duration-200"
              >
                <Download size={18} />
                Descargar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

