// 내용 입력 후 목록에 표시되는 부분
// 개별 항목의 완료 상태 변경, 삭제 기능 → TodoItem
// 목록에 아무것도 없는 경우 → EmptyState

import TodoItem from "./TodoItem";
import EmptyState from "./EmptyState";

function TodoList({todos, deleteTodo, toggleTodo}) { 
  return (
    <ul>
      {todos.length === 0 && <EmptyState />}      {/* 목록에 할 일(todos)이 하나도 없다면 EmptyState */}
      {todos.length > 0 &&      // 목록에 할 일(todos)이 하나라도 있으면 TodoItem
        todos.map((todo) => <TodoItem key={todo.id} todo={todo}     // 개별 항목에 표시되는 사항: 내용(todo), 삭제(deleteTodo), 완료상태(toggleTodo)
        deleteTodo={deleteTodo} toggleTodo={toggleTodo}/>)}
    </ul>
  )
  }

export default TodoList;