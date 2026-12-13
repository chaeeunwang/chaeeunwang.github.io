/* oxlint-disable nextjs/no-html-link-for-pages -- Native links keep static Pages navigation independent of a client router. */
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PortfolioContact, PortfolioHeader } from './portfolio-shell';

const resume = 'https://chaeeunwang.github.io/resume-nextjs/';

const otherWork = [
  {
    href: '/developer/#particle-cnn',
    title: '입자 궤적 이미지 분류',
    detail:
      '안개상자에서 알파·베타 입자의 궤적을 직접 촬영했습니다. 궤적을 중심으로 사진을 잘라 학습 데이터를 만들고 CNN을 파인튜닝했습니다.',
  },
  {
    href: '/developer/#risk-detection',
    title: '익명 커뮤니티 위험 대화 탐지',
    detail:
      '기획 PM으로 데이터 구축과 모델 실험에 참여했습니다. 연락처를 가리면서 만남을 유도한 단서를 남기는 방법과 오분류 사례를 시연 영상으로 정리했습니다.',
  },
  {
    href: '/developer/#license-guard',
    title: 'License Guard · 구매 신청 검토',
    detail:
      '검토와 재제출이 동시에 들어오면 신청 행을 잠그고, 이전 화면에서 보낸 요청은 수정 시각을 비교해 거절하도록 구현했습니다.',
  },
] as const;

function CaseLinks({
  id,
}: {
  id: 'deepshield' | 'qdd' | 'chatbot' | 'amap' | 'aiops';
}) {
  return (
    <div className="project-links">
      <a className="text-link" href={`/developer/#${id}`}>
        {id === 'aiops' ? '평가 과정 보기' : '개발 사례 보기'}{' '}
        <ArrowRight size={16} aria-hidden="true" />
      </a>
      {(id === 'qdd' || id === 'deepshield') && (
        <>
          <a className="text-link" href={`/pm/#${id}`}>
            기획 사례 보기 <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a
            className="source-link"
            href={
              id === 'qdd'
                ? 'https://github.com/chaeeunwang/Quote-Distortion-Detection'
                : 'https://www.news1.kr/society/incident-accident/5546773'
            }
            target="_blank"
            rel="noreferrer"
          >
            {id === 'qdd' ? 'GitHub' : '개발팀 인터뷰'}{' '}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </>
      )}
    </div>
  );
}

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
          <p className="intro-tagline">AI 서비스 개발자</p>
        </div>
        <div className="home-intro-note">
          <p>
            고려대학교에서 물리학과 정보보호를 전공했습니다. 아프로시스에서 공공
            서비스 챗봇의 백엔드를 개발했고, 직접 제안하고 구현한 딥페이크 예방
            필터를 팀원들과 함께 앱으로 출시했습니다.
          </p>
          <p>
            기획과 개발을 함께 맡아 데이터를 분류할 기준부터 사용자가 결과를
            확인하는 화면까지 설계해 왔습니다. 최근에는 여러 AI 에이전트의 공통
            기능과 차이를 보여주는 검색 지도를 만들었습니다.
          </p>
          <nav className="project-links" aria-label="소개 바로가기">
            <a className="text-link" href="#work">
              대표 프로젝트 <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a className="text-link" href="#experience">
              경력과 활동 <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a className="text-link" href={resume}>
              이력서 <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </nav>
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
            대표 프로젝트<span>01 — 05</span>
          </h2>
          <nav aria-label="대표 프로젝트 바로가기">
            <a href="#deepshield">DeepShield</a>
            <a href="#qdd">인용 분석</a>
            <a href="#chatbot">챗봇</a>
            <a href="#amap">A.Map</a>
            <a href="#aiops">온도 예측</a>
          </nav>
        </div>

        <article className="featured-project" id="deepshield">
          <div className="featured-copy">
            <p className="project-category">
              01 / COMPUTER VISION · 2024 · 3인 팀
            </p>
            <h3>
              <a href="/developer/#deepshield">DeepShield</a>
            </h3>
            <p className="project-description">
              사진을 올리는 사람이 직접 딥페이크 피해를 예방할 수 있도록, 공유
              전에 얼굴 합성 모델의 인식을 방해하는 필터를 적용하는 방식을
              제안했습니다.
            </p>
            <dl className="decisions">
              <dt>얼굴 영역 추출</dt>
              <dd>
                사진 전체에 노이즈를 넣자 배경까지 달라졌습니다. 얼굴 특징점으로
                마스크를 만들고 그 안에만 적대적 노이즈를 적용했습니다.
              </dd>
              <dt>화질 조정</dt>
              <dd>
                필터 경계가 드러나지 않도록 얼굴 가장자리로 갈수록 강도를
                낮췄습니다. 노이즈가 만든 반복 무늬는 블러로 완화했습니다.
              </dd>
            </dl>
            <p className="work-tools">Python · TensorFlow · 얼굴 랜드마크</p>
            <div className="project-evidence">
              <div>
                <strong>10일 만에 출시</strong>
                <span>기획·개발 5일 + App Store 심사 5일</span>
              </div>
              <div>
                <strong>최우수상</strong>
                <span>제2회 고려대 체인지메이커스 포럼 · 팀 수상</span>
              </div>
            </div>
            <CaseLinks id="deepshield" />
          </div>
          <figure className="app-preview">
            <div>
              {[
                ['privacy', '개인정보 처리 안내와 동의 화면'],
                ['filter', '사진 속 얼굴에 적용할 노이즈 강도 설정 화면'],
                ['share', '필터를 적용한 사진의 공유 화면'],
              ].map(([file, alt]) => (
                <a
                  key={file}
                  href={`/deepshield/${file}.png`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${alt} 원본 보기 (새 탭)`}
                >
                  {/* oxlint-disable-next-line nextjs/no-img-element */}
                  <img
                    src={`/deepshield/${file}.png`}
                    alt={alt}
                    width="369"
                    height="800"
                  />
                </a>
              ))}
            </div>
            <figcaption>
              DeepShield 출시 당시 앱 소개 이미지 · 동의, 필터 강도 조절, 공유
            </figcaption>
          </figure>
        </article>

        <div className="secondary-projects">
          <article id="qdd">
            <p className="project-category">02 / NLP · 2025.08–12 · 3인 팀</p>
            <h3>
              <a href="/developer/#qdd">Quote Distortion Detection</a>
            </h3>
            <p className="project-description">
              뉴스의 인용문과 원래 발언을 나란히 읽고 의미가 달라졌는지 확인할
              수 있는 Chrome 확장 프로그램을 기획했습니다.
            </p>
            <dl className="decisions">
              <dt>데이터 검수</dt>
              <dd>
                라벨링 기준을 작성하고 팀이 수집한 기사를 검수했습니다. 같은
                연설문이 학습과 검증에 모두 쓰인 것을 발견해 원문별로 기사를
                묶은 뒤 데이터를 다시 나눴습니다.
              </dd>
              <dt>분석과 화면</dt>
              <dd>
                잘못 찾은 원문과 실제 왜곡을 구분하기 위해 검색과 의미 분류를
                분리했습니다. 의미 비교 로직을 구현하고 분석 API를 설계해 React
                화면과 연결했습니다.
              </dd>
            </dl>
            <p className="work-tools">
              Python · SBERT · MPNet · JavaScript · React
            </p>
            <div className="work-result">
              <strong>Macro F1 0.8667</strong>
              <p>팀 모델 평가 · 전체 4,646건 중 학습 3,717건, 검증 929건</p>
              <p>아이디어 경진대회와 프로젝트 경진대회에서 각각 장려상</p>
            </div>
            <CaseLinks id="qdd" />
          </article>
          <article id="chatbot">
            <p className="project-category">
              03 / BACKEND · 2025.02–05 · 아프로시스 인턴
            </p>
            <h3>
              <a href="/developer/#chatbot">공공 서비스 챗봇 백엔드</a>
            </h3>
            <p className="project-description">
              아프로시스 공공사업부에서 질문에 답할 모델을 선택하고 대화 기록과
              개인정보를 관리하는 백엔드 기능을 개발했습니다.
            </p>
            <dl className="decisions">
              <dt>질문 처리</dt>
              <dd>
                질문 주제를 알아도 답변에 필요한 정보가 부족할 수 있습니다. 분류
                점수와 입력 내용을 함께 확인해 답변 모델을 선택하거나 추가
                질문을 생성했습니다.
              </dd>
              <dt>개인정보 보호</dt>
              <dd>
                이름처럼 문맥이 필요한 정보는 KoELECTRA로, 전화번호처럼 형식이
                정해진 정보는 YAML에 정의한 정규식으로 찾아 마스킹했습니다.
              </dd>
            </dl>
            <p className="work-tools">
              Python · FastAPI · LangChain · Redis · KoELECTRA
            </p>
            <div className="work-result">
              <strong>같은 사용자의 여러 대화 구분</strong>
              <p>
                Redis 키에 사용자 ID와 세션 ID를 함께 넣어 대화별로 이력을
                조회하고, 기록의 만료와 초기화 조건을 정했습니다.
              </p>
            </div>
            <CaseLinks id="chatbot" />
          </article>
          <article id="amap">
            <p className="project-category">
              04 / SKALA 최종 팀 프로젝트 · 2026.11–12
            </p>
            <h3>
              <a href="/developer/#amap">A.Map · AI 에이전트 지도</a>
            </h3>
            <p className="project-description">
              여러 부서가 만든 에이전트의 업무 범위를 비교하는 서비스입니다. 한
              기능이 겹치는 경우와 업무 전체가 중복되는 경우를 구분했습니다.
            </p>
            <dl className="decisions">
              <dt>초기 API</dt>
              <dd>
                후보 선별과 원문 검토를 나눴습니다. 두 설명에서 중복 판단의
                근거를 찾지 못하면 판정을 보류하고 사유를 반환했습니다.
              </dd>
              <dt>검색 지도</dt>
              <dd>
                검색 조건, 업무 기능, 에이전트를 세 열로 배치하고 각 에이전트가
                제공하는 기능에만 선을 연결했습니다. 모바일에서는 목록을
                스크롤해도 지도의 초점이 유지되도록 했습니다.
              </dd>
            </dl>
            <p className="work-tools">
              FastAPI · pytest · React · TypeScript · SVG
            </p>
            <div className="work-result">
              <strong>테스트 통과 · 초기 API 72건, 검색 지도 22건</strong>
              <p>
                초기 API에서 근거가 부족할 때 판정을 보류하는지, 최종 지도에서
                기능과 에이전트가 올바르게 연결되는지 확인했습니다.
              </p>
            </div>
            <CaseLinks id="amap" />
          </article>
          <article id="aiops">
            <p className="project-category">05 / SKALA 모델링 실습 · 2026.10</p>
            <h3>
              <a href="/developer/#aiops">설비 베어링 온도 예측</a>
            </h3>
            <p className="project-description">
              설비의 남은 수명을 학습할 정답 데이터가 없었습니다. 정상 운전 시
              10분 뒤의 베어링 온도를 예측하고 실제 온도와의 차이를 살폈습니다.
            </p>
            <dl className="decisions">
              <dt>입력 구간</dt>
              <dd>
                직전 20개 시점의 운전 변수 31개를 사용했습니다. 설비가 바뀌거나
                관측 간격이 끊기면 새 구간을 시작해 서로 다른 기록이 섞이지
                않도록 했습니다.
              </dd>
              <dt>재학습</dt>
              <dd>
                경고가 잦은 구간은 점검 대상으로 분리했습니다. 정상으로 확인한
                운전 조건의 변화만 반영해 LSTM 세 가지를 비교했습니다.
              </dd>
            </dl>
            <p className="work-tools">Python · Keras · LSTM</p>
            <figure className="work-result temperature">
              <figcaption>
                온도 예측 오차(RMSE) · 동일한 정상 운전 데이터 15,034건
              </figcaption>
              {[
                { label: '재학습 전', value: 3.56 },
                { label: '재학습 후', value: 2.86 },
              ].map(({ label, value }) => (
                <div key={label}>
                  {label}
                  <span
                    aria-hidden="true"
                    style={{ width: `${(value / 4) * 100}%` }}
                  />
                  <strong>{value}°C</strong>
                </div>
              ))}
            </figure>
            <CaseLinks id="aiops" />
          </article>
        </div>
      </section>

      <section className="more-work" aria-labelledby="more-title">
        <div className="work-heading">
          <h2 id="more-title">다른 개발 사례</h2>
          <a className="text-link" href="/developer/">
            전체 개발 사례 보기 <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
        {otherWork.map((item) => (
          <a key={item.href} href={item.href}>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        ))}
      </section>

      <section className="history" id="experience" aria-label="경력과 활동">
        <div className="timeline">
          <h2>경력과 교육</h2>
          <article>
            <time>2026.07 — 12</time>
            <h3>SK AX SKALA · AI·백엔드 과정 수료</h3>
            <p>
              최종 프로젝트 A.Map에서 중복 검토 API 초기 버전과 검색 지도,
              대시보드 필터, CSV 등록 검토 화면을 개발했습니다.
            </p>
          </article>
          <article>
            <time>2025.08 — 12</time>
            <h3>고려대학교 지능정보 SW아카데미 7기</h3>
            <p>
              뉴스 인용 왜곡 탐지 서비스 기획과 데이터 검수, 의미 비교 로직과
              Chrome 확장 프로그램 개발을 맡았습니다.
            </p>
          </article>
          <article>
            <time>2025.02 — 05</time>
            <h3>아프로시스 공공사업부 · 백엔드 개발 인턴</h3>
            <p>
              공공 서비스용 sLLM 챗봇을 개발하고 모델 선택 기준과 데이터 흐름을
              문서로 정리해 주간 회의에서 공유했습니다.
            </p>
          </article>
          <article>
            <time>2024.07 — 11</time>
            <h3>KISIA AI보안 기술개발 교육과정 · 개인정보반</h3>
            <p>
              익명 커뮤니티의 위험 대화 탐지 프로젝트에서 기획 PM과 발표를
              맡았습니다.
            </p>
          </article>
          <article>
            <time>2019.03 — 2025.08</time>
            <h3>고려대학교 · 물리학과, 정보보호 융합전공 학사</h3>
          </article>
        </div>
        <div className="timeline">
          <h2>자격 · 어학 · 수상 · 활동</h2>
          <article id="credentials-title">
            <time dateTime="2026-10-31">2026.10.31</time>
            <h3>데이터분석 준전문가(ADsP) 취득</h3>
          </article>
          <article>
            <h3>영어 · OPIc IM2</h3>
          </article>
          <article>
            <time>2025.10 · 2025.12</time>
            <h3>고려대학교 지능정보 SW아카데미 7기</h3>
            <p>
              Quote Distortion Detection 팀으로 10월 아이디어
              경진대회(한국경제신문)와 12월 프로젝트 경진대회에서 각각 장려상을
              받았습니다.
            </p>
          </article>
          <article>
            <time dateTime="2024-11-21">2024.11.21</time>
            <h3>제2회 고려대 체인지메이커스 포럼 최우수상</h3>
            <p>고려대학교 지속가능원 주최 · DeepShield 팀 수상</p>
          </article>
          <article>
            <time>2020.03</time>
            <h3>고려대 × 연세대 코로나19 공동 모금운동</h3>
            <p>
              대표학생단을 꾸리고 두 병원과 기부금 사용 계획을 협의했습니다.
              학생들이 모은 약 931만 원을 경북대학교병원과
              대구가톨릭대학교병원에 절반씩 전달했습니다.
            </p>
          </article>
          <article>
            <time>2019.12 — 2020.08</time>
            <h3>물리학과 독서토론동아리 지성과 야성 회장</h3>
            <p>
              토론 주제를 선정하고 모임을 진행했습니다. 신입생을 모집하고 한
              해의 토론을 담은 책자를 기획·편집했습니다.
            </p>
          </article>
        </div>
      </section>

      <section className="perspectives" aria-labelledby="perspectives-title">
        <div>
          <p className="eyebrow">PORTFOLIO</p>
          <h2 id="perspectives-title">이력서와 직무별 사례</h2>
        </div>
        <div className="perspective-links">
          <a href={resume}>
            <div>
              <h3>이력서</h3>
              <p>학력 · 경력 · 교육 · 수상 내역</p>
            </div>
            <ArrowUpRight size={24} aria-hidden="true" />
          </a>
          <a href="/developer/">
            <div>
              <h3>AI & Backend Developer</h3>
              <p>모델 평가, API 설계와 화면 구현</p>
            </div>
            <ArrowRight size={24} aria-hidden="true" />
          </a>
          <a href="/pm/">
            <div>
              <h3>Product Manager</h3>
              <p>제품 기획, 팀 프로젝트와 커뮤니티 운영</p>
            </div>
            <ArrowRight size={24} aria-hidden="true" />
          </a>
        </div>
      </section>
      <PortfolioContact />
    </main>
  );
}
