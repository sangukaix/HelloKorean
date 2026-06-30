import { useState } from "react"

function PaymentPage() {

    // 결제회원 목록 데이터
    const [payments, setPayments] = useState([
        {
            no: 24,
            userId: 'test8',
            name: 'test8',
            course: 'TOPIK Prep',
            startDate: '2026-08-25',
            lessonTime: '07:00 / 10:00',
            period: '1개월 / 주 2회',
            tuition: '250,000원',
            paymentMethod: '무통장입금',
            depositor: 'test8',
            depositDate: '2026-08-22',
            paymentStatus: '입금완료',
            paymentAmount: '200,000원',
            lessonStatus: '수강등록',
            saved: true,
        },
        {
            no: 23,
            userId: 'test8',
            name: 'test8',
            course: 'General Conversation',
            startDate: '2026-08-29',
            lessonTime: '09:00 / 13:00',
            period: '3개월 / 주 2회',
            tuition: '0원',
            paymentMethod: '무통장입금',
            depositor: 'test8',
            depositDate: '2026-08-22',
            paymentStatus: '입금완료',
            paymentAmount: '20,000원',
            lessonStatus: '수강중',
            saved: true,
        },
        {
            no: 22,
            userId: 'test7',
            name: '유재석',
            course: 'General Conversation',
            startDate: '2026-08-25',
            lessonTime: '07:00 / 08:00',
            period: '1개월 / 주 2회',
            tuition: '0원',
            paymentMethod: '무통장입금',
            depositor: 'test7',
            depositDate: '2026-08-22',
            paymentStatus: '입금대기',
            paymentAmount: '0',
            lessonStatus: '수강등록',
            saved: false,
        },
    ])

    return (
        <section className="admin-page">
            <div className="page-title-area">
                <h2>결제회원</h2>
                <p>결제내역 확인 후 수업등록</p>
            </div>

            <div className="table-box">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>번호</th>
                            <th>아이디</th>
                            <th>이름</th>
                            <th>Course</th>
                            <th>희망 시작일</th>
                            <th>수업시간</th>
                            <th>총 기간</th>
                            <th>수강료</th>
                            <th>결제수단</th>
                            <th>입금자명</th>
                            <th>입금예정일</th>
                            <th>결제상태</th>
                            <th>결제액</th>
                            <th>수강상태</th>
                            <th>관리</th>
                        </tr>
                    </thead>

                    <tbody>
                        {
                            payments.map((payment) => {
                                return (
                                    <tr key={payment.no}>
                                        <td>{payment.no}</td>
                                        <td>{payment.userId}</td>
                                        <td>{payment.name}</td>
                                        <td>{payment.course}</td>
                                        <td>{payment.startDate}</td>
                                        <td>{payment.lessonTime}</td>
                                        <td>{payment.period}</td>
                                        <td>{payment.tuition}</td>
                                        <td>{payment.paymentMethod}</td>
                                        <td>{payment.depositor}</td>
                                        <td>{payment.depositDate}</td>

                                        <td>
                                            <span className={payment.paymentStatus === '입금완료' ? 'status done' : 'status waiting'}>
                                                {payment.paymentStatus}
                                            </span>
                                        </td>

                                        <td>{payment.paymentAmount}</td>

                                        <td>
                                            <span className={payment.lessonStatus === '수강중' ? 'status done' : 'status danger'}>
                                                {payment.lessonStatus}
                                            </span>
                                        </td>

                                        <td>
                                            {
                                                payment.saved === true ? (
                                                    <button className="btn">
                                                        저장완료
                                                    </button>
                                                ) : (
                                                    <button className="btn">
                                                        저장
                                                    </button>
                                                )
                                            }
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

export default PaymentPage