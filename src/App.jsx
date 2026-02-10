import { useState } from 'react'
import Header from './components/Header'
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList'
import Stats from './components/Stats';
import './App.css'

function App() {
  const [todos, setTodos] = useState([]); // [현재값 todos, 바꿀 값 setTodos] = 초기값 useState([빈 배열])

  // 새로운 할 일을 추가(addTodo)
  // 매개변수 text = 사용자가 입력한 새로운 내용(newTodo)
  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text, completed: false };     // 고유 아이디(id: Date.now()), 내용(text), 완료 여부 기본값(completed: false)
    setTodos(prev => [...prev, newTodo]);     // 바꿀 값(setTodos) 내용 추가 / 이전 todos 값(prev) = 기존 배열(...prev)에 새로운 내용(newTodo)을 추가해서 새로운 배열(setTodos)로 업데이트
  };

  // 할 일 삭제(deleteTodo)
  // id = 삭제할 할 일의 id
  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));      // filter(조건에 맞는 항목만 새 배열로 반환)를 사용하여, todo.id와 삭제할 id가 다른(!==) 항목만 새로운 배열(setTodos)로 업데이트
  };

  // 토글(toggleTodo)
  // id = 토글할 할 일의 id
  const toggleTodo = (id) => {
    setTodos(prev => prev.map(todo => todo.id === id ? { ...todo, completed: !todo.completed} : todo));     
    // map(함수 배열의 각 요소를 전환하여 새 배열로 반환)을 사용하여, 새로운 배열에서 id를 비교하고 id가 같으면 기존 todo의 완료 상태(기본값 false)를 반전(true)시키고, 다르면 유지
    // map을 사용했기 때문에 완료 상태를 유지하더라도 새로운 배열로 반환됨 → 원본이 바뀌는 것을 방지하기 위함(불변성)
  };

  // 파생값
  // Stats.jsx에서 사용
  // 총 항목, 완료 항목, 미완료 항목 수를 카운팅 하기 위함
  // 할 일이 완료 상태인 항목 수를 completedCount에 저장
  const completedCount = todos.filter(todo => todo.completed).length;


  // 화면에 표시되는 부분
  return (
    <div className='container'>
      <Header />      {/* Header 컴포넌트 */}
      <TodoForm addTodo={addTodo}/>       {/* TodoForm 컴포넌트에 addTodo 함수를 props로 전달 → 입력 후 새로운 할 일을 추가할 때 사용 */}
      <TodoList todos={todos} deleteTodo={deleteTodo} toggleTodo={toggleTodo} />
      {/* TodoList 컴포넌트에  todos, deleteTodo, toggleTodo를 props로 전달 / TodoList 컴포넌트에 TodoItem이 있고, 각 항목에서 삭제/완료 토글 기능을 사용해야 하기 때문 */}
      <Stats completedCount={completedCount} total={todos.length} />        {/* Stats 컴포넌트에 완료 항목 수(completedCount)와 전체 항목 수(total)를 props로 전달 / 항목 수를 화면에 표시할 때 사용 */}
    </div>
  )
}

export default App


// TodoItem을 따로 쓰지 않고 TodoList에 함께 쓰는 이유는 App이 TodoItem의 직접적인 부모가 아니기 때문임 → TodoItem의 부모는 TodoList임