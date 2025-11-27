import { useEffect, useState } from 'react';
import { supabase } from '../../../lib/supabase';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [user, setUser] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      window.REACT_APP_NAVIGATE('/admin/login');
    } else {
      setUser(user);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.REACT_APP_NAVIGATE('/admin/login');
  };

  const menuItems = [
    { icon: 'ri-dashboard-line', label: 'Dashboard', path: '/admin/dashboard' },
    { icon: 'ri-shopping-bag-line', label: 'Products', path: '/admin/products' },
    { icon: 'ri-folder-line', label: 'Categories', path: '/admin/categories' },
    { icon: 'ri-file-list-line', label: 'Orders', path: '/admin/orders' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full bg-white border-r border-gray-200 transition-all duration-300 z-40 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0 w-64`}>
        <div className="flex items-center justify-between p-4 lg:p-6 border-b border-gray-200">
          <h1 className="text-lg lg:text-xl font-bold text-gray-900">Admin Panel</h1>
          <button
            onClick={() => setSidebarOpen(false)}
            className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-lg cursor-pointer lg:hidden"
          >
            <i className="ri-close-line text-xl text-gray-600"></i>
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <a
              key={item.path}
              href={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-colors cursor-pointer ${
                window.location.pathname === item.path ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700'
              }`}
            >
              <i className={`${item.icon} text-xl`}></i>
              <span className="font-medium whitespace-nowrap">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors w-full text-gray-700 cursor-pointer whitespace-nowrap"
          >
            <i className="ri-logout-box-line text-xl"></i>
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Mobile Header */}
        <header className="bg-white border-b border-gray-200 px-4 py-3 lg:px-8 lg:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-lg cursor-pointer lg:hidden"
              >
                <i className="ri-menu-line text-2xl text-gray-600"></i>
              </button>
              <div className="flex items-center gap-2 lg:gap-4">
                <i className="ri-store-line text-xl lg:text-2xl text-gray-600"></i>
                <div>
                  <h2 className="text-xs lg:text-sm font-medium text-gray-900">Khan El Khalili Shop</h2>
                  <p className="text-xs text-gray-500 hidden sm:block">Manage your online store</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 lg:gap-3">
              <div className="w-8 h-8 lg:w-10 lg:h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                <i className="ri-user-line text-indigo-600 text-sm lg:text-base"></i>
              </div>
              {user && (
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-900">{user.email}</p>
                  <p className="text-xs text-gray-500">Administrator</p>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="p-4 lg:p-8">
          {children}
        </main>


<div className="flex items-center gap-2">
                <span className="text-gray-500 text-xs" style={{ fontFamily: "'Secular One', sans-serif" }}>
                  Designed by
                </span>
                <div className="flex items-center gap-2 px-3 py-1 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors duration-300">
                  <div className="w-6 h-6 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xs" style={{ fontFamily: "'Playfair Display', serif" }}>
                      AM
                    </span>
                  </div>
                  <span className="text-gray-300 text-sm font-medium" style={{ fontFamily: "'Secular One', sans-serif" }}>
                    Abdelsatar Mohamed
                  </span>
                </div>
              </div>


      </div>
    </div>
  );
}
