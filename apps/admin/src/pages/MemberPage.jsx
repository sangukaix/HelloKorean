function MemberPage() {

    const members = [
        {
            no: 1,
            userId: 'test1',
            userName: '현상욱',
            phone: '010-2323-2323',
            email: 'test@gamil.com',
            joinDate: '2026-06-28',
        },
        {
            no: 2,
            userId: 'test2',
            userName: '홍길동',
            phone: '010-2323-2323',
            email: 'test2@gamil.com',
            joinDate: '2026-06-29',
        },
        {
            no: 3,
            userId: 'test3',
            userName: '손흥민',
            phone: '010-2323-2323',
            email: 'test@gmei.com',
            joinDate: '2026-06-30',
        }
    ]

    const deleteMember = (member) => {
        alert(member.userName + '회원 삭제시 복구불가')
    }

    return (
    <section className="admin-page">
        <div className="page-title-area">
            <h2>전체회원관리</h2>
            <p>가입한 회원 목록을 확인하고 관리합니다.</p>
            </div>

        <div className="table-box">
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>번호</th>
                        <th>아이디</th>
                        <th>이름</th>
                        <th>연락처</th>
                        <th>이메일</th>
                        <th>가입일</th>
                        <th>관리</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        members.map((member) => {
                            return (
                                <tr key={member.no}>
                                    <td>{member.no}</td>
                                    <td>{member.userId}</td>
                                    <td>{member.userName}</td>
                                    <td>{member.phone}</td>
                                    <td>{member.email}</td>
                                    <td>{member.joinDate}</td>
                                    <td><button onClick={() => deleteMember(member)}>회원삭제</button></td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
            </div>
        </section>
    )
}

export default MemberPage