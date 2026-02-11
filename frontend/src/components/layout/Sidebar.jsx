import { useState } from 'react'
import { Home, Users, MessageCircle, Bell, User, Newspaper, UserPlus, Edit, ChevronDown, ChevronRight, FileText, CalendarCheck } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const Sidebar = () => {
  const location = useLocation()
  const { user } = useAuth()
  const [kelolaBeritaOpen, setKelolaBeritaOpen] = useState(true)

  const getProfilePath = () => {
    return user?.id ? `/profil/${user.id}` : '/profil'
  }

  const menuItems = [
    { icon: Home, label: 'Beranda', path: '/dashboard', disabled: false },
    { icon: Users, label: 'Direktori', path: '/direktori', disabled: false },
    { icon: Newspaper, label: 'Berita', path: '/berita', disabled: false },
    { icon: UserPlus, label: 'Koneksi', path: '/koneksi', disabled: true },
    { icon: MessageCircle, label: 'Pesan', path: '/pesan', disabled: true },
    { icon: Bell, label: 'Notifikasi', path: '/notifikasi', disabled: true },
    { icon: User, label: 'Profil', path: getProfilePath(), disabled: false }
  ]

  // Sub menu Kelola Berita untuk PENGURUS
  const kelolaBeritaSubmenu = [
    { icon: FileText, label: 'Pengumuman', path: '/pengurus/berita' },
    { icon: CalendarCheck, label: 'Event', path: '/pengurus/events' }
  ]

  return (
    <aside className="hidden lg:block w-64 bg-white border-r border-gray-200 h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto">
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = !item.disabled && (
              location.pathname === item.path || 
              (item.path === '/berita' && location.pathname.startsWith('/berita')) ||
              (item.path.startsWith('/profil') && location.pathname.startsWith('/profil'))
            )
            const isDisabled = item.disabled
            
            if (isDisabled) {
              return (
                <li key={item.path}>
                  <div
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 cursor-not-allowed opacity-60"
                    title="Fitur sedang dalam pengembangan"
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </div>
                </li>
              )
            }
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-600 font-medium'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              </li>
            )
          })}
          
          {/* Kelola Berita dengan Submenu untuk PENGURUS */}
          {user?.role === 'PENGURUS' && (
            <li>
              <button
                onClick={() => setKelolaBeritaOpen(!kelolaBeritaOpen)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
                  location.pathname === '/pengurus/berita' || location.pathname === '/pengurus/events' ||
                  location.pathname.startsWith('/pengurus/berita/') || location.pathname.startsWith('/pengurus/events/')
                    ? 'bg-blue-50 text-blue-600 font-medium'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Edit size={20} />
                  <span>Kelola Berita</span>
                </div>
                {kelolaBeritaOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </button>
              {kelolaBeritaOpen && (
                <ul className="mt-2 ml-4 space-y-1 border-l-2 border-gray-200 pl-2">
                  {kelolaBeritaSubmenu.map((subItem) => {
                    const SubIcon = subItem.icon
                    const isSubActive = location.pathname === subItem.path || 
                                      (subItem.path === '/pengurus/berita' && location.pathname.startsWith('/pengurus/berita/')) ||
                                      (subItem.path === '/pengurus/events' && location.pathname.startsWith('/pengurus/events/'))
                    return (
                      <li key={subItem.path}>
                        <Link
                          to={subItem.path}
                          className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                            isSubActive
                              ? 'bg-blue-50 text-blue-600 font-medium'
                              : 'text-gray-600 hover:bg-gray-100'
                          }`}
                        >
                          <SubIcon size={18} />
                          <span>{subItem.label}</span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </li>
          )}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar


