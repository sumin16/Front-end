
// 입력 폼, 추가 버튼
// 입력 폼에는 placeholder로 '할 일을 입력하세요.' 내용 추가
// 입력 양식에 어긋나는 경우 에러 문구 출력

import { useState } from "react";
import { useRef } from "react";

function TodoForm({addTodo}){
  const [text, setText] = useState("");     // [현재값 text, 바꿀 값 setText] = 초기값 useState("")
  const [error, setError] = useState("");     // [현재값 error, 바꿀 값 setError] = 초기값 useState("")
  const inputRef = useRef(null);      // input 요소에 직접 접근하여 포커스를 주기 위함
  const handleChange = (e) => { setText(e.target.value); }      // 사용자가 입력한 값을 setText에 저장
  const handleSubmit = (e) => { e.preventDefault();     // form 제출 시 새로고침 방지 기능
    if(!text.trim()) {
    setError ("내용이 입력되지 않았습니다.");     // text가 비어있거나 공백만 있는 경우 error 표시 후 함수 종료
    inputRef.current?.focus();      // inputRef에 포커스 주기
    return;
  }
  addTodo(text);      // text 내용 추가
  setText("");      // text 입력 시 기본값 초기화
  setError("");     // error 발생 시 기본값 초기화
  inputRef.current?.focus();      // inputRef에 포커스 주기
  };

  return (
    <form onSubmit={handleSubmit}>      
      <input ref={inputRef} value={text} onChange={handleChange} placeholder="할 일을 입력하세요."/>
      {error && <p style={{color: 'red'}}>{error}</p>}
      <button type="submit">+ 추가</button>
    </form>
  );
}

export default TodoForm;


// e.preventDefault()에 대한 추가 설명
// form 태그는 브라우저의 기본 동작으로 submit 시 페이지를 새로고침 함
// submit 시 페이지가 새로고침 되면 state와 입력값이 초기화 되어 아무것도 표시되지 않음
// 이를 방지하기 위해 e.preventDefault()를 사용하여 기본 submit 동작을 막음 → submit 시 페이지 새로고침 되는 현상을 방지함