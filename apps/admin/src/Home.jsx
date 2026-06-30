import { useState } from "react"
import MemberPage from "./pages/MemberPage.jsx"
import BoardPage from "./pages/BoardPage.jsx"
import PaymentPage from "./pages/PaymentPage.jsx"
import LessonPage from "./pages/LessonPage.jsx"

import './Common.css'
import './Home.css'
import AdminHeader from "./components/AdminHeader.jsx"
import AdminNav from "./components/AdminNav.jsx"

function Home() {
    const [activeTab, setActiveTab] = useState('member')
    
    return (
    <>
        <AdminHeader />

        <AdminNav activeTab={activeTab} setActiveTab={setActiveTab}/>

        <main>
            {/* 액티브값이 멤버일때 멤버페이지로 넘어가라는 뜻 */}
            {activeTab === 'member' && <MemberPage />}
            {activeTab === 'board' && <BoardPage />}
            {activeTab === 'payment' && <PaymentPage />}
            {activeTab === 'lesson' && <LessonPage />}
        </main>
    </>
    
    )
}
export default Home