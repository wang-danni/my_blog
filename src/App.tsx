import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from "@/components/Navbar"

// 1. 引入你在 pages 目录下创建的所有页面
// (注意：请确保你真的创建了这些文件，并且每个文件里都有 export default)
import Home from "@/pages/Home"
import Login from "@/pages/login/Login"
import Register from "@/pages/register/Register"
import Articles from "@/pages/Articles"
import Diary from "@/pages/Diary"
import Gallery from "@/pages/Gallery"
import Downloads from "@/pages/Downloads"
import About from "@/pages/about/About"
import Yike from "@/pages/Yike"

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300">
        
        {/* 导航栏常驻 */}
        <Navbar />

        {/* 主内容区 */}
        <Routes>
          {/* 首页 */}
          <Route path="/" element={<Home />} />
          
          {/* 核心功能页 */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* 内容页 */}
          <Route path="/articles" element={<Articles />} />
          <Route path="/diary" element={<Diary />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/downloads" element={<Downloads />} />
          <Route path="/about" element={<About />} />
          <Route path="/yike" element={<Yike />} />
          
          {/* 404 页 */}
          <Route path="*" element={<div className="text-center mt-20 text-red-500">404 - 页面未找到</div>} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App