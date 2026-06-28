import { useState } from "react"
import MemberPage from "./pages/MemberPage.jsx"


function Home() {
    const [activeTab, setActiveTab] = useState('member')
    return (
    <>
        <header>
            <h1>Hello Korean Admin</h1>
            <p>react-vite</p>
        

            <div>
                <span>admin 관리자님</span>
                <span>사이트로 이동</span>
                <span>관리자 로그아웃</span>
            </div>
        </header>

        <nav>
            <button onClick={() => setActiveTab('member')}>전체회원관리</button>
            <button onClick={() => setActiveTab('board')}>문의글관리</button>
            <button onClick={() => setActiveTab('payment')}>결제회원</button>
            <button onClick={() => setActiveTab('lesson')}>수강생관리</button>
        </nav>

        <main>
            {/* 액티브값이 멤버일때 멤버페이지로 넘어가라는 뜻 */}
            {activeTab === 'member' && <MemberPage />}
        </main>





    </>
    
    )
}
export default Home