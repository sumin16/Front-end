# To do List

오늘 할 일 관리 앱을 간단하게 구현하였습니다.
할 일을 추가 및 삭제, 완료 상태 확인 등 관리가 가능합니다.

※ 실행 방법
1. 프로젝트 폴더 생성
````bash
npm create vite@latest
# 프로젝트명, 프레임워크 등 질문에 답변 후

2. 패키지 설치 및 개발 서버 실행
cd "폴더 위치"
npm install # 패키지 설치
npm run dev # 개발 서버 실행

3. Local: 'http://localgost:5173' 접속



※ 컴포넌트 구조
App
├── Header
├── TodoForm
├── TodoList
│   ├── TodoItem
│   └── EmptyState
└── Stats

1. App.jsx
    - 전체 상태를 관리하는 최상위 컴포넌트

2. Header.jsx
    - 앱 제목이 포함된 컴포넌트

3. TodoForm.jsx
    - 새로운 할 일을 입력 및 추가하는 컴포넌트
    - 내용을 입력하지 않은 채 추가를 누를 경우 에러 문구 발생

4. TodoList.jsx
    - 할 일 목록을 화면에 출력하는 컴포넌트

5. TodoItem.jsx
    - 개별 할 일을 표시하고, 완료 상태로 변경 및 삭제 기능을 담당하는 컴포넌트

6. EmptyState.jsx
    - 할 일 목록에 작성된 게 없는 경우 화면에 표시되는 것에 대한 컴포넌트
    - '아직 작성된 목록이 없습니다.' 등

7. Stats.jsx
    - 할 일의 항목 수를 표시하는 컴포넌트



※ 상태(state) 설명
1. todos
    - App.jsx 관리
    - 할 일 목록 전체를 저장하는 state로, 할 일을 추가/삭제/완료 상태 변경 시 업데이트 됨

2. text
    - TodoForm.jsx 관리
    - 입력창에 작성된 할 일의 내용을 저장하는 state

3. error
    - TodoForm.jsx 관리
    - 입력값이 비어 있을 때 사용자에게 오류 메시지를 표시하는 state(유효하지 않은 값을 입력하면 에러 메시지가 표시되고, 유효한 값을 입력하면 초기화 됨)




※ 불변성 업데이트 예시
```jsx
const changeTodo = (id, newText) => {
  setTodos(prev => prev.map(todo =>
  todo.id === id ? {...todo, text: newText} : todo));
};

- map()과 spread를 사용하여 기존 배열을 직접 수정하지 않고, 수정된 항목만 새로운 값으로 바꾸는 새 배열을 만들어 state를 업데이트 하는 방식
````
