function AdminNav({activeTab, setActiveTab}) {
    return(
        <nav>
            <button className= {activeTab === 'member' ? 'active' : ''}
            onClick={() => setActiveTab('member')}>전체회원관리</button>

            <button className= {activeTab === 'board' ? 'active' : ''}
            onClick={() => setActiveTab('board')}>게시판관리</button>

            <button className = {activeTab === 'payment' ? 'active' : ''}
            onClick={() => setActiveTab('payment')}>결제회원</button>

            <button className = {activeTab === 'lesson' ? 'active' : ''}
            onClick={() => setActiveTab('lesson')}>수강생관리</button>
        </nav>
            )
        }
export default AdminNav;