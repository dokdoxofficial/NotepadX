import "./App.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { useState, useEffect } from "react";

export default function App() {
  const [textsize, settextsize] = useState(25);
  const [data, setData] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("textareadata");
    if (saved !== null) {
      setData(saved);
    }
  }, []);

  useEffect(() => {
    // 현재 메모
    localStorage.setItem("textareadata", data);
  }, [data]);

  const genAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_API_KEY);

  const askGemini = async () => {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const result = await model.generateContent(
      "당신은 세상에 모든 지식을 알고 있는 작문가입니다.주어진값:" +
      data +
      "(주어진 값이 질문이면 질문에 대한 답을 적어주세요.) 그렇지 않은 경우 주어진 값 에 대한 글을 작성해주세요.약 6문장정도 되어야 합니다.내용을 자세하고 디테일 있게 적어주세요.",
    );
    const text = result.response.text();
    setData(data + "\n\n" + text);
  };

  function summarize() {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });
    model
      .generateContent(
        "당신은 유능한 요약전문가입니다.!important" +
        data +
        "를 요약해주세요.요약할때는 세밀한 내용을 잘 살리되 너무 감성적으로는 적지말고 일부 이성적인 내용은 이성적으로 살려주세요!출력물은 4문장 정도 이외로 작성해주세요.",
      )
      .then((result) => {
        const text = result.response.text();
        setData(text + "\n" + data);
      });
  }

  return (
    <>
      <h1>무료 온라인 메모장</h1>
      <h2>회원가입 없이 간단하게 사용하는 메모장</h2>
      <main>
        <div className="bar">
          <button
            aria-label="글자크기 크게하기"
            onClick={() => settextsize(textsize + 10)}
          >
            <i class="fa-solid fa-plus"></i>
          </button>
          <button
            aria-label="글자크기 작게하기"
            onClick={() => settextsize(textsize - 10)}
          >
            <i class="fa-solid fa-minus"></i>
          </button>
          <button aria-label="ai 글쓰기" onClick={askGemini}>
            <span>AI글쓰기</span>
          </button>
          <button aria-label="ai 요약하기" onClick={summarize}>
            <span>AI요약</span>
          </button>
          <button aria-label="인쇄하기" onClick={window.print}>
            <i class="fa-solid fa-print"></i>
          </button>
        </div>
        <textarea
          id="textarea"
          value={data}
          onChange={(e) => setData(e.target.value)}
          style={{ fontSize: textsize + "px" }}
          placeholder="여기에 아무거나 입력해보세요."
          spellCheck="true"
        ></textarea>
      </main>
      <br></br>
      <footer className="box">
        <p>
          NotepadX는 회원가입 없이 바로 사용할 수 있는 무료 온라인 메모장입니다.
          작성한 메모를 공유하거나 인쇄 또는 PDF 파일로 저장할 수 있습니다.
        </p>


        <p>
          AI 기능은 Google Gemini API 서비스를 사용합니다. AI 기능을 사용할때ㅈ
          개인정보나 민감한 정보를 입력하지 마세요.
        </p>
        
        <p>
          Open source project licensed under the MIT License, except for the
          Google Gemini API.
        </p>

        <a
          className="greenlink"
          href="https://www.flaticon.com/free-icons/notepad"
          title="notepad icons"
        >
          Notepad icons created by Freepik - Flaticon
        </a>
      </footer>
    </>
  );
}
