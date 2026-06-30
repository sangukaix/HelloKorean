import { useState } from "react"

function BoardPage() {

    // 게시글 목록 데이터
    const [boardList, setBoardList] = useState([
        {
            no: 1,
            writer: '김하늘',
            learnerId: 'test01',
            category: '수업문의',
            title: '수업 시간 변경 문의',
            content: '다음 주 수업 시간을 변경할 수 있을까요?',
            status: '답변대기',
            writeDate: '2026-06-28',
        },
        {
            no: 2,
            writer: '박민수',
            learnerId: 'test02',
            category: '결제문의',
            title: '입금 확인 부탁드립니다',
            content: '오늘 오전에 수강료를 입금했습니다.',
            status: '답변완료',
            writeDate: '2026-06-29',
        },
        {
            no: 3,
            writer: '이서연',
            learnerId: 'test03',
            category: '기타문의',
            title: '교재 관련 문의',
            content: '수업 교재는 따로 구매해야 하나요?',
            status: '답변대기',
            writeDate: '2026-06-30',
        }
    ])

    // 답변 버튼 클릭 함수
    const answerBoard = (board) => {
        let newBoardList = boardList.map((item)=>{
            if(item.no === board.no) {
                return{...item, status: '답변완료'
                }
            }
            return item
        })
        setBoardList(newBoardList)
    }

    // 삭제 버튼 클릭 함수
    const deleteBoard = (board) => {
        let result = confirm(board.title + '글을 삭제할까요?')
        if (result === true) {
            let newBoardList = boardList.filter((item) =>{
                return item.no !== board.no
            })
            setBoardList(newBoardList)
        }
    

    }

    return (
            <section className="admin-page">
                <div className="page-title-area">
                    <h2>게시판관리</h2>
                    <p>문의글 답변, 삭제, 수정</p>
                </div>
        <div className="table-box">
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>번호</th>
                        <th>작성자</th>
                        <th>학습자 ID</th>
                        <th>상담유형</th>
                        <th>제목</th>
                        <th>내용</th>
                        <th>상태</th>
                        <th>작성일</th>
                        <th>관리</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        boardList.map((board) => {
                            return (
                                <tr key={board.no}>
                                    <td>{board.no}</td>
                                    <td>{board.writer}</td>
                                    <td>{board.learnerId}</td>
                                    <td>{board.category}</td>
                                    <td>{board.title}</td>
                                    <td>{board.content}</td>

                                    <td>
                                        <span className={board.status === '답변완료' ? 'status done' : 'status waiting'}>
                                            {board.status}
                                        </span>
                                    </td>

                                    <td>{board.writeDate}</td>

                                    <td>
                                        {
                                            board.status === '답변대기' ? (
                                                <button className="btn answer" onClick={() => answerBoard(board)}>
                                                    답변
                                                </button>
                                            ) : (
                                                <button className="btn answer" onClick={() => answerBoard(board)}>
                                                    답변수정
                                                </button>
                                            )
                                        }

                                        <button className="btn delete" onClick={() => deleteBoard(board)}>
                                            삭제
                                        </button>
                                    </td>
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

export default BoardPage