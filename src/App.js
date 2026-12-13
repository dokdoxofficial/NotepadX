import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [notedata, setnotedata] = useState("");
  const [titledata, settitledata] = useState("");


  //처음 로드시 메모와 타이틀 데이터 불러오기
  useEffect(() => {
    setnotedata(localStorage.getItem("data") || "");
    settitledata(localStorage.getItem("title") || "");
  }, []);

  return (
    <div className="App">
      <header>
      <h1>온라인 메모장</h1>
      <p className = "center">온라인 메모장 - 온라인에서 빠르게 메모하기</p>
      </header>

      <main>
      <button onClick={()=>localStorage.setItem("data", notedata)}>저장</button>
      <br></br>
      <br></br>
      <input type='text' onChange={(e) => settitledata(e.target.value)} value={titledata} placeholder='이곳에 제목을 입력해보세요.' onInput={()=>localStorage.setItem("title", titledata)}></input>
      <br></br>
      <br></br>
      <textarea id='textareadata' value={notedata} onChange={(e) => setnotedata(e.target.value)} placeholder='이곳에 메모 내용을 입력해보세요.'></textarea>
      <br></br>
      <br></br>
      <button onClick={()=>window.print()}>추출</button>
      </main>

      <br></br>

      <footer>
      <p>온라인 메모장은 생각을 기록하고 공유하며 작업을 효율적으로 처리하는데 도움이 되는 도구입니다.온라인 메모장은 계획을 세우고 수정하는데 도움을 줄 수 있습니다.지금 바로 이용해보세요. </p>
      <h2>저희의 온라인메모장의 특징</h2>
      <ul>
        <li>1.수익창출 X(광고없음, 개인정보 보호)</li>
        <li>2.바로 인쇄가능</li>
        <li>3.직관적인 디자인</li>
      </ul>
      <h2>도움이 필요하신가요?</h2>
      <h3>지원 연락처:dokdoxisgreat@gmail.com(연중무휴 24시간 지원)</h3>
      <h4>문의해주신 내용을 최대한 빨리 도와드리겠습니다.</h4>
      <a href='https://github.com/dokdoxofficial/notepadx_legacy'>기여자의 Github</a><br></br>
      <a href='mailto:dokdoxisgreat@gmail.com'>문의하기</a>
      </footer>
      </div>
  );
}


export default App;
