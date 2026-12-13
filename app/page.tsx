/* oxlint-disable nextjs/no-html-link-for-pages -- Native links keep static Pages navigation independent of a client router. */
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ScanFace,
  Layers,
} from 'lucide-react';
import { PortfolioFooter, PortfolioHeader } from './portfolio-shell';

export default function Home() {
  return (
    <main id="top">
      <PortfolioHeader />
      <section className="home-intro" id="main-content">
        <div className="intro-identity">
          <p className="eyebrow">AI · BACKEND / PRODUCT</p>
          <h1>
            왕채은<span>.</span>
          </h1>
          <p className="intro-tagline">문제를 이해하고, 기술로 풀어냅니다.</p>
        </div>
        <div className="home-intro-note">
          <p>
            물리학과 정보보호를 공부하고,
            <br />
            AI 모델을 실제 서비스로 연결해 왔습니다.
          </p>
          <a className="text-link" href="#work">
            대표 프로젝트 보기 <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
        {/* oxlint-disable-next-line nextjs/no-img-element */}
        <img
          className="intro-portrait"
          src="/portrait.jpg"
          alt="왕채은"
          width="350"
          height="450"
        />
      </section>

      <section className="selected-work" id="work" aria-labelledby="work-title">
        <div className="work-heading">
          <h2 id="work-title">
            Selected work<span> / 01—05</span>
          </h2>
          <p>문제, 선택, 그리고 구현의 기록</p>
        </div>

        <article className="featured-project">
          <div className="featured-copy">
            <p className="project-category">01 / AI SAFETY · 2024</p>
            <h3>
              <a href="/developer/#deepshield">DeepShield</a>
            </h3>
            <p className="project-description">
              사진을 공유하기 전 얼굴 영역에 적대적 노이즈를 적용하는 예방형
              필터입니다. 필터 구현과 시각 품질 조정을 맡았습니다.
            </p>
            <p className="contribution">
              <span>담당</span>핵심 필터 설계 · 노이즈 적용 · 시각 품질 개선
            </p>
            <div className="project-evidence">
              <div>
                <strong>앱 출시</strong>
                <span>App Store · 팀 결과</span>
              </div>
              <div>
                <strong>최우수상</strong>
                <span>제2회 고려대 체인지메이커스 포럼 · 팀 수상</span>
              </div>
            </div>
            <div className="project-links">
              <a className="text-link" href="/developer/#deepshield">
                개발 사례 보기 <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a className="text-link" href="/pm/#deepshield">
                기획 사례 보기 <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                className="source-link"
                href="https://www.news1.kr/society/incident-accident/5546773"
                target="_blank"
                rel="noreferrer"
              >
                개발팀 인터뷰 <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <figure
            className="project-diagram"
            aria-label="DeepShield 필터 구조: 얼굴 영역을 탐지하고 해당 영역에 노이즈를 적용한 뒤 경계를 조정합니다."
          >
            <div className="diagram-top">
              <span>DEEPSHIELD / FILTER OVERVIEW</span>
              <span>01</span>
            </div>
            <div className="quote-pair">
              <div>
                <span className="quote-mark" aria-hidden="true">
                  <ScanFace size={52} strokeWidth={1.3} />
                </span>
                <strong>얼굴 영역</strong>
                <span>랜드마크로 찾고</span>
              </div>
              <span className="compare-symbol" aria-hidden="true">
                →
              </span>
              <div>
                <span className="quote-mark" aria-hidden="true">
                  <Layers size={52} strokeWidth={1.3} />
                </span>
                <strong>예방 필터</strong>
                <span>노이즈를 적용합니다</span>
              </div>
            </div>
            <div className="diagram-flow" aria-hidden="true">
              <span>얼굴 탐지</span>
              <ArrowRight size={14} />
              <span>영역 한정</span>
              <ArrowRight size={14} />
              <span>노이즈 적용</span>
              <ArrowRight size={14} />
              <span>경계 조정</span>
            </div>
            <p className="diagram-caption">
              Face Landmarks + Adversarial Noise
            </p>
          </figure>
        </article>

        <div className="secondary-projects">
          <article>
            <p className="project-category">02 / AI PRODUCT · 2025</p>
            <h3>
              <a href="/developer/#qdd">Quote Distortion Detection</a>
            </h3>
            <p className="project-description">
              뉴스의 인용문은 원래 발언과 같은 의미일까요? 기사 안에서 인용
              왜곡을 확인하는 Chrome 확장 프로그램입니다.
            </p>
            <p className="contribution">
              <span>담당</span>서비스 기획 · 처리 흐름 설계 · React 화면
            </p>
            <div className="project-recognition">
              <span>F1 Macro 0.8667 · 팀 평가</span>
              <span>장려상 2회 · 팀 수상</span>
            </div>
            <div className="project-links">
              <a className="text-link" href="/developer/#qdd">
                개발 사례 보기 <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a className="text-link" href="/pm/#qdd">
                기획 사례 보기 <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                className="source-link"
                href="https://github.com/chaeeunwang/Quote-Distortion-Detection"
                target="_blank"
                rel="noreferrer"
              >
                GitHub <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </article>
          <article>
            <p className="project-category">03 / BACKEND · INTERNSHIP</p>
            <h3>
              <a href="/developer/#chatbot">sLLM 챗봇 백엔드</a>
            </h3>
            <p className="project-description">
              공공사업부 인턴으로 질문 분류와 모델 라우팅, 세션 문맥 관리,
              개인정보 마스킹 개발을 보조했습니다.
            </p>
            <p className="contribution">
              <span>담당</span>모델 라우팅 · Redis 세션 · 개인정보 마스킹
            </p>
            <div
              className="mini-flow"
              aria-label="챗봇 담당 기능: 개인정보 보호, 모델 라우팅, 대화 문맥 관리"
            >
              <span>Privacy</span>
              <span aria-hidden="true">·</span>
              <span>Routing</span>
              <span aria-hidden="true">·</span>
              <span>Context</span>
            </div>
            <a className="text-link" href="/developer/#chatbot">
              개발 사례 보기 <ArrowRight size={16} aria-hidden="true" />
            </a>
          </article>
          <article>
            <p className="project-category">04 / AI PRODUCT · 2026</p>
            <h3>
              <a href="/developer/#amap">A.Map</a>
            </h3>
            <p className="project-description">
              같은 업무를 돕는 AI Agent를 어떻게 찾고 비교할까요? 검색 조건과
              업무 기능, 해당 Agent를 세 열로 연결한 탐색 지도입니다.
            </p>
            <p className="contribution">
              <span>담당</span>검색 결과 지도 · 대시보드 필터 · 등록 검토 화면
            </p>
            <a className="text-link" href="/developer/#amap">
              개발 사례 보기 <ArrowRight size={16} aria-hidden="true" />
            </a>
          </article>
          <article>
            <p className="project-category">05 / PERSONAL TOOL · 2026</p>
            <h3>
              <a href="/developer/#pangyo-menu">판교캠 오늘의 메뉴 위젯</a>
            </h3>
            <p className="project-description">
              매일 확인하는 식단을 macOS 바탕화면으로 옮겼습니다. 앱을 열지
              않고도 이번 주 중식과 석식을 날짜별로 살펴볼 수 있습니다.
            </p>
            <p className="contribution">
              <span>개인 개발</span>Swift · WidgetKit · 식단 API 연동
            </p>
            <a className="text-link" href="/developer/#tools">
              개인 프로젝트 보기 <ArrowRight size={16} aria-hidden="true" />
            </a>
          </article>
        </div>
      </section>

      <section className="perspectives" aria-labelledby="perspectives-title">
        <div>
          <p className="eyebrow">TWO PERSPECTIVES</p>
          <h2 id="perspectives-title">
            구현의 디테일부터,
            <br />
            기획의 이유까지.
          </h2>
        </div>
        <div className="perspective-links">
          <a href="https://chaeeunwang.github.io/resume-nextjs/">
            <div>
              <h3>이력서</h3>
              <p>학력 · 경력 · 교육 · 수상 내역</p>
            </div>
            <ArrowUpRight size={24} aria-hidden="true" />
          </a>
          <a href="/developer/">
            <div>
              <h3>AI & Backend Developer</h3>
              <p>Vision · NLP · 백엔드 프로젝트의 구현과 검증</p>
            </div>
            <ArrowRight size={24} aria-hidden="true" />
          </a>
          <a href="/pm/">
            <div>
              <h3>Product Manager</h3>
              <p>제품 기획 · 팀 프로젝트 · 커뮤니티 운영</p>
            </div>
            <ArrowRight size={24} aria-hidden="true" />
          </a>
        </div>
      </section>
      <PortfolioFooter />
    </main>
  );
}
