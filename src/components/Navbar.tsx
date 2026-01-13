import { Search, Sun, Moon } from "lucide-react";
import logoImg from "@/assets/dog.svg";
import { useState, useEffect } from "react";
// 1. 引入 NavLink和useNavigate
import { useNavigate, NavLink } from "react-router-dom";

const Navbar = () => {

  // 定义主题状态 (保持不变)
  const [isDarkMode, setIsDarkMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const menuItems = [
    { title: "首页", href: "/" },
    { title: "文章", href: "/articles" },
    { title: "随记", href: "/diary" },
    { title: "图库", href: "/gallery" },
    { title: "下载", href: "/downloads" },
    { title: "关于", href: "/about" },
    { title: "逸刻", href: "/yike", hasBadge: true },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 transition-colors duration-300">
      <div className="w-full px-6 h-16 flex items-center justify-between relative">
        
        {/* 左侧：Logo */}
        <div className="flex-shrink-0">
          {/* 这里也可以换成 Link 或 NavLink 防止页面刷新 */}
          <NavLink to="/" className="flex items-center gap-2">
            <img src={logoImg} alt="Logo" className="h-8 w-auto transition-all" />
          </NavLink>
        </div>

        {/* 中间：导航菜单 (自动路由版) */}
        <nav className="hidden lg:flex flex-1 items-center justify-center gap-10 text-[20px] font-medium text-slate-600 dark:text-slate-300">
          {menuItems.map((item) => (
            <NavLink
              key={item.title}
              to={item.href} // href 变成了 to
              className={({ isActive }) =>
                `relative py-2 transition-colors hover:text-blue-500 dark:hover:text-blue-400 cursor-pointer ${
                  isActive
                    ? "text-slate-900 dark:text-white font-bold" // 激活时的样式
                    : "text-slate-600 dark:text-slate-300 font-medium" // 未激活时的样式
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.title}

                  {/* 自动根据 isActive 显示下划线 */}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-blue-500 rounded-full transition-all duration-300"></span>
                  )}

                  {item.hasBadge && (
                    <span className="absolute top-1 -right-2 w-2.5 h-2.5 bg-red-500 rounded-full border border-white dark:border-slate-900"></span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* 右侧：搜索框 + 主题按钮 */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center bg-slate-50 dark:bg-slate-800 rounded-full px-4 py-1.5 w-48 text-sm border border-transparent focus-within:bg-white dark:focus-within:bg-slate-700 focus-within:border-blue-300 transition-all">
            <input
              type="text"
              placeholder="文章/图库/日记/资源"
              className="bg-transparent border-none outline-none w-full placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-600 dark:text-slate-200"
            />
            <Search className="w-4 h-4 text-slate-400" />
          </div>

          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="hidden md:flex items-center gap-0.5 bg-slate-100 dark:bg-slate-800 rounded-full p-1 border border-slate-200 dark:border-slate-700 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <div className={`rounded-full p-1 transition-all duration-300 ${isDarkMode ? "bg-slate-950 shadow-sm" : "bg-transparent text-slate-400"}`}>
              <Moon className={`w-3 h-3 ${isDarkMode ? "text-white" : "text-slate-400"}`} />
            </div>
            <div className={`rounded-full p-1 transition-all duration-300 ${!isDarkMode ? "bg-white shadow-sm" : "bg-transparent"}`}>
              <Sun className={`w-3.5 h-3.5 ${!isDarkMode ? "text-orange-400" : "text-slate-500"}`} />
            </div>
          </button>
        </div>

        {/* 登录/注册按钮组 */}
        <div className="flex items-center gap-2 ml-2">
          <button 
            onClick={() => navigate('/login')}
            className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600 transition-colors"
          >
            登录
          </button>
          <button 
            onClick={() => navigate('/register')}
            className="px-4 py-2 text-sm font-medium text-white bg-black dark:bg-white dark:text-black rounded-full hover:opacity-80 transition-opacity"
          >
            注册
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;