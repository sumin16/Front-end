// TodoList 개별 항목에 대한 기능
// 완료 상태 변경, 삭제 기능
function TodoItem({todo, deleteTodo, toggleTodo}) {
  return (
    <li className="todo-item">
      <div className="left">
        <input type="checkbox" checked={todo.completed}
        onChange={() => toggleTodo(todo.id)} />
        <span>{todo.text}</span>
      </div>
      <button className="delete" onClick={() => deleteTodo(todo.id)}>❌</button>
    </li>
  )
}

export default TodoItem;

// 완료 상태 변경 추가 완료
  // 체크박스를 이용한 완료 상태 변경 → 체크박스는 value가 아닌 checked로 상태를 제어하기 때문에 checked와 onChange를 함께 사용함!

// text 추가 완료

// 삭제 버튼 추가 완료
  // !주의! <button onClick={deleteTodo(todo.id)} 하는 경우 렌더링 시점에서 바로 호출되기 때문에 클릭 시 실행이 되도록 화살표 함수를 사용해야 함! → 이런 형식! {() => deleteTodo(todo.id)}
