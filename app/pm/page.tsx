import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PortfolioHeader, PortfolioFooter } from '../portfolio-shell';

const cases = [
  {
    id: 'deepshield',
    number: '01',
    title: 'DeepShield',
    subtitle: '사진을 올리는 사람이 직접 적용하는 딥페이크 예방 필터',
    period: '2024 · 3인 팀',
    role: '문제 정의 · 핵심 필터 설계·구현 · 시각 품질 조정',
    problem:
      '사진이 공유된 뒤 피해에 대응하기 어렵다는 문제에 주목했습니다. 업로드 전에 얼굴 영역에 적대적 노이즈를 적용하는 예방형 필터를 만들었습니다.',
    decisions: [
      '사용자 사진의 얼굴 영역에만 Adversarial 노이즈를 적용하는 방식 선택',
      '랜드마크 기반 영역 탐지로 불필요한 이미지 훼손 최소화',
      'Feathering·Blur로 얼굴 영역 경계와 노이즈의 시각적 이질감 조정',
      '팀으로 필터를 앱에 연결하고 사용자가 사진을 공유하기 전 적용하는 흐름 제시',
    ],
    outcomes: [
      ['10일', '기획·개발 5일과 심사 5일을 거쳐 App Store 출시'],
      ['최우수상', '제2회 고려대 체인지메이커스 포럼 · 팀 수상'],
      ['언론 보도', '뉴스1 개발팀 인터뷰'],
    ],
    evidence:
      '저는 예방 필터를 제안하고 구현했습니다. 팀원들은 앱 개발과 배포를 맡았습니다.',
    tags: ['Problem Framing', 'MVP', 'Risk & Trade-off', 'AI Safety'],
    href: 'https://www.news1.kr/society/incident-accident/5546773',
    sourceLabel: '개발팀 인터뷰',
  },
  {
    id: 'qdd',
    number: '02',
    title: 'Quote Distortion Detection',
    subtitle: '뉴스 인용 왜곡을 사용자가 즉시 검증하는 Chrome Extension',
    period: '2025.08 — 2025.12 · 3인 팀',
    role: '문제 정의 · 서비스 기획 · 처리 흐름 설계 · React 화면 구현',
    problem:
      '기존 팩트체크는 사실 여부에 집중해, 실제 발언의 의미가 기사에서 축소·확장·변형되는 문제를 사용자가 바로 확인하기 어려웠습니다.',
    decisions: [
      '기사 소비 흐름을 방해하지 않는 Chrome Extension을 핵심 접점으로 선택',
      '인용문 추출 → 원문 탐색 → 문장 정렬 → 왜곡 판단의 흐름을 설계하고 React 화면 구현',
      '원문을 잘못 찾으면 분류 결과도 의미가 없어지므로 원문 검색과 왜곡 분류를 분리해 처리 흐름 설계',
      '왜곡 데이터 부족에 대응하는 증강·라벨링 기준과 팀의 MPNet 모델 선정에 참여',
    ],
    outcomes: [
      ['0.8667', 'F1 Macro · 팀 평가'],
      ['4,646', '전체 데이터 · 팀 구축'],
      ['2회', '아이디어 경진대회 · 프로젝트 경진대회 장려상'],
    ],
    evidence:
      '팀은 학습 3,717건과 검증 929건을 사용했습니다. 고려대학교 지능정보 SW아카데미 7기 아이디어 경진대회와 프로젝트 경진대회에서 각각 장려상을 받았습니다.',
    tags: ['Product Strategy', 'User Flow', 'Data Strategy', 'Figma', 'React'],
    href: 'https://github.com/chaeeunwang/Quote-Distortion-Detection',
    sourceLabel: 'GitHub',
  },
] as const;

export default function PmPortfolio() {
  return (
    <main className="detail-main" id="top">
      <PortfolioHeader active="pm" />

      <section className="detail-hero" id="main-content">
        <p className="eyebrow">PRODUCT MANAGER</p>
        <h1>사진을 올리기 전에 보호할 수 있을까?</h1>
        <p className="lead">
          DeepShield에서 제가 처음 던진 질문입니다. 사진을 공유하기 전에
          얼굴에만 필터를 적용하는 방식을 제안하고, 필터 경계가 눈에 띄지 않도록
          직접 조정했습니다.
        </p>
        <nav className="case-navigation" aria-label="제품 사례 바로가기">
          {cases.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.title} <ArrowDown size={15} aria-hidden="true" />
            </a>
          ))}
          <a href="#planning">
            서비스 기획과 조직 운영 <ArrowDown size={15} aria-hidden="true" />
          </a>
        </nav>
      </section>

      <section className="case-section" id="cases">
        <div className="section-heading">
          <h2>기획 사례</h2>
        </div>

        {cases.map((item) => (
          <article className="case-study" id={item.id} key={item.id}>
            <div className="case-index">{item.number}</div>
            <div className="case-body">
              <div className="case-header">
                <div>
                  <p className="case-meta">{item.period}</p>
                  <h3>{item.title}</h3>
                  <p className="case-subtitle">{item.subtitle}</p>
                </div>
              </div>
              <div className="project-links">
                <a
                  className="source-link"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.sourceLabel}{' '}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>

              <div className="role-note">
                <strong>담당 역할</strong>
                <span>{item.role}</span>
              </div>
              <div className="outcome-grid">
                {item.outcomes.map(([value, label]) => (
                  <div key={label}>
                    <strong>{value}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
              <p className="evidence-note">{item.evidence}</p>
              <div className="case-columns">
                <div>
                  <h4>해결할 문제</h4>
                  <p>{item.problem}</p>
                </div>
                <div>
                  <h4>핵심 선택</h4>
                  <ol>
                    {item.decisions.map((decision) => (
                      <li key={decision}>{decision}</li>
                    ))}
                  </ol>
                </div>
              </div>
              <ul className="tag-list" aria-label={`${item.title} 역량`}>
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <section className="experience-band" id="planning">
        <div>
          <p className="eyebrow">PRODUCT & COMMUNITY</p>
          <h2>서비스 기획과 조직 운영</h2>
        </div>
        <div className="timeline">
          <article>
            <time>2025 · CAMPUS CEO 2.0 · 4인 팀</time>
            <h3>작은 발자국 · 가상 반려견과 걷는 산책 서비스</h3>
            <p>
              첫 산책을 마친 사람이 다음 날에도 걷고 싶어질 이유를 고민했습니다.
              산책을 기다리는 가상 반려견이 함께 걸은 날에 반응하고 추억을
              일기로 남기는 방식을 제안했습니다. 팀 발표에서 문제 정의와 지속
              동기에 관한 가설을 맡았습니다.
            </p>
          </article>
          <article>
            <time>2024년 2학기 · 산학캡스톤디자인 · 3인 팀</time>
            <h3>CLASSync · 수업 기록을 복습 자료로</h3>
            <p>
              필기와 녹음이 따로 남아 복습할 때마다 자료를 다시 찾는 문제에
              주목했습니다. 팀은 수업별로 필기와 녹음을 모으고, 녹음을 전사한 뒤
              요약과 예상 문제를 만드는 흐름을 구현해 발표했습니다.
            </p>
          </article>
          <article>
            <time>2020.03 · 대표학생단 조직·운영</time>
            <h3>고려대 × 연세대 COVID-19 모금운동</h3>
            <p>
              기부자가 사용처를 확인할 수 있도록 병원과 협의해 사용계획서를
              받았습니다. 운영 원칙을 정하고 회의와 인터뷰를 맡았습니다.
              학생들이 모은 약 931만 원은 경북대학교병원과
              대구가톨릭대학교병원에 절반씩 전달했습니다.
            </p>
          </article>
          <article>
            <time>2019.12 — 2020.08 · 회장</time>
            <h3>물리학과 독서토론동아리 지성과 야성</h3>
            <p>
              토론 주제를 선정하고 모임을 진행했습니다. 신입생을 모집하고 한
              해의 토론을 담은 책자를 기획·편집했습니다.
            </p>
          </article>
        </div>
      </section>

      <section className="principles" aria-label="제품 기획 원칙">
        <article>
          <span>01</span>
          <h2>문제를 관찰합니다</h2>
          <p>사용자가 겪는 불편과 기존 해결 방식의 빈틈을 먼저 정의합니다.</p>
        </article>
        <article>
          <span>02</span>
          <h2>판단 기준을 만듭니다</h2>
          <p>
            사용자 가치, 데이터 품질, 구현 비용과 리스크를 비교해 우선순위를
            명확히 합니다.
          </p>
        </article>
        <article>
          <span>03</span>
          <h2>구현 범위를 구체화합니다</h2>
          <p>
            사용자 흐름을 화면과 API·데이터 계약으로 옮기고, 구현한 범위와 다음
            검증을 구분합니다.
          </p>
        </article>
      </section>

      <section className="experience-band">
        <div>
          <p className="eyebrow">EXPERIENCE</p>
          <h2>경력과 교육</h2>
        </div>
        <div className="timeline">
          <article>
            <time>2026.07 — 12</time>
            <h3>SK AX SKALA</h3>
            <p>AI·백엔드 과정 수료 · A.Map 검색 결과 지도와 등록 화면 구현</p>
          </article>
          <article>
            <time>2025.08 — 12</time>
            <h3>고려대학교 지능정보 SW아카데미</h3>
            <p>
              QDD 서비스 기획·흐름 설계·React 화면 구현 담당 · 팀으로 장려상 2회
              수상
            </p>
          </article>
          <article>
            <time>2025.02 — 05</time>
            <h3>아프로시스 공공사업부 인턴</h3>
            <p>sLLM 모델 라우팅, Redis 세션 문맥, 개인정보 마스킹 개발 보조</p>
          </article>
          <article>
            <time>2024.07 — 11</time>
            <h3>한국정보보호산업협회 AI보안 기술개발 교육과정</h3>
            <p>개인정보반 · 익명 커뮤니티 위험 대화 탐지 모델 개발</p>
          </article>
          <article>
            <time>2019.03 — 2025.08</time>
            <h3>고려대학교</h3>
            <p>물리학과 · 정보보호 융합전공 학사</p>
          </article>
        </div>
      </section>

      <PortfolioFooter showEducation={false} />
    </main>
  );
}
