// TodoList 목록에 아무것도 없는 경우 표시되는 부분

function EmptyState() {
  return (
    <div className="EmptyState">
      <p>아직 할 일이 없습니다.</p>
      <p>새로운 할 일을 추가해보세요😊</p>
    </div>
  );
}

export default EmptyState;