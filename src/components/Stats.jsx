// 총 항목, 완료 항목, 미완료 항목 카운팅

function Stats({completedCount, total}) {
  return (
    <div className="stats-box">
      <div>
        <strong>총 항목</strong>
        <p>{total}</p>
      </div>

      <div>
        <strong>완료 항목</strong>
        <p>{completedCount}</p>
      </div>

      <div>
        <strong>미완료 항목</strong>
        <p>{total - completedCount}</p>
      </div>
    </div>
  );
}

export default Stats;