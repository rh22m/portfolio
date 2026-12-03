const PROJECTS = {
  kaya: {
    index: 0,
    badge: '01 · Artist Full-length Album Visual Design',
    title: '한국적 모티프를 앨범 전반의 공통 시각 언어로',
    lead: 'KAYA는 아티스트 Pipuh의 정규 앨범을 위한 비주얼 프로젝트입니다.<br>한국적 분위기를 담은 심볼을 제작하고, 이를 커버와 CD 패키지, 홍보 영상에 적용했습니다.<br>매체마다 표현 방식은 달리하되 하나의 앨범으로 인식되는 시각적 연결을 만드는 데 집중했습니다.',
    heroBg: `url('assets/kaya/kaya overlay.png') right center / contain no-repeat, linear-gradient(135deg, #5b3b56 55%, #2b1d2e 100%)`,
    kpis: [
      { val: 'Symbol', lbl: '단청을 모티프로 한 심볼' },
      { val: 'Cover Art', lbl: '촬영 기반의 한국적 이미지를 담은 커버' },
      { val: 'CD Packaging', lbl: '피지컬 앨범 디자인 및 제작' },
      { val: 'Short-form Content', lbl: '하이라이트 메들리 & 파티 초대장' }
    ],
    sections: [
      {
        heading: '1. 전통의 형상을 반복해서 사용할 수 있는 기하학적 구조로',
        text: '아티스트가 전달하고자 한 한국적인 인상을 표현하는 방법으로 단청을 모티프로 한 심볼을 제작했습니다.<br>전통 이미지를 직접 배치하는 대신, 단청이 가진 대칭과 반복의 구조에 주목하여 재해석했습니다.',
        gridClass: 'gallery-grid col',
        items: [
          { src: 'assets/kaya/symbol_process.png', cap: '단청의 대칭 구조를 형태의 기준으로 삼고, 운무(雲霧)의 흐름을 세부 선형에 반영했습니다.' },
        ]
      },
      {
        heading: ' ',
        text: ' ',
        gridClass: 'gallery-grid cols-3',
        items: [
          { src: 'assets/kaya/PUWM.png', cap: '선공개 곡 [PUWM] 커버' },
          { src: 'assets/kaya/kaya_symbol.png', cap: '[KAYA] 최종 커버' },
          { src: 'assets/kaya/kaya_CD symbol.png', cap: 'CD 라벨 디자인' },
        ]
      },
      {
        heading: '2. 화면에서 보던 앨범을, 손에 남는 형태로',
        text: '디지털 커버에서 형성한 인상이 실물에서도 이어지도록, 심볼과 색상의 관계를 패키지 전반에 적용했습니다.<br>정사각형 커버와 원형 CD처럼 형태가 다른 구성품에서도 같은 앨범으로 읽히도록 제작했습니다.',
        gridClass: 'gallery-grid',
        items: [
          { src: 'assets/kaya/process_01.png', cap: 'Process 01 · 주얼케이스 디자인 목업' },
          { src: 'assets/kaya/process_02.png', cap: 'Process 02 · 주얼케이스 디자인 인쇄용 작업' },
          { src: 'assets/kaya/process_03.png', cap: 'Process 03 · 구성품 규격에 맞춰 심볼의 크기와 위치 조정' },
          { src: 'assets/kaya/process_04.png', cap: 'Process 04 · 커버의 하늘색과 공통 심볼을 내부 구성까지 연결' }
        ]
      },
      {
        heading: '3. 앨범을 움직임으로 전달하다',
        text: '실물과 커버에서 형성한 앨범의 인상을 영상에서도 이어가고자 했습니다.<br>하이라이트 메들리에서는 촬영 이미지와 음악의 흐름으로 분위기를 전달하고, 초대 영상에서는 3D 모션으로 앨범과 행사의 인상을 압축했습니다.',
        type: 'video',
        videos: [
          { src: 'assets/videos/kaya_highlight_medley.mp4', title: 'Highlight Medley', sub: '한국적 인상의 분위기를 전달하기 위해 도입부에 남산골한옥마을에서의 촬영 이미지를 사용했습니다.<br>이후 수록곡의 하이라이트가 이어지도록 전환되는 구간에서 메인 비주얼로 화면의 흐름을 바꿨습니다.' },
          { src: 'assets/videos/kaya_3d_invite.mp4', title: '3D Release Party Invitation', sub: '앨범의 시각 요소를 3D 장면으로 확장해 릴리즈 파티 초대 영상을 제작했습니다.<br>몰입감 있는 카메라 이동과 전환을 통해 시선을 모으고 행사 정보를 확인하도록 구성했습니다.' }
        ]
      }      
    ]
  },
  ggamegwi: {
    index: 1,
    badge: '02 · Crew Identity & Artwork',
    title: '서로 다른 음악을 하나의 크루로 연결하는 시각적 중심',
    lead: '까마귀공방은 여러 아티스트가 각자의 음악을 만들어가는 힙합 크루입니다.<br>크루의 멤버로 활동하며 로고와 앨범 아트워크, 홍보 콘텐츠를 제작했습니다.<br>크루의 이름과 상징이 활동 전반을 연결할 수 있도록 시각적 기반을 만들어왔습니다.',
    heroBg: `url('assets/ggamegwi/ravens overlay.png') right center / contain no-repeat, linear-gradient(135deg, #171717 0%, #2d2c2c 60%, #000000 100%)`,
    kpis: [
      { val: 'Crew Logo', lbl: '크루의 상징이 되는 로고' },
      { val: 'Merchandise', lbl: '로고를 활용한 머천다이즈' },
      { val: 'Cover Art', lbl: '음악이 가진 정서를 표현하는 커버 아트' },
      { val: 'Artist Visuals', lbl: '아티스트가 지향하는 인상의 이미지' }
    ],
    sections: [
      {
        heading: '1. 크루의 이름과 연결되는 하나의 상징',
        text: '까마귀공방이라는 크루를 표현하는 시각적 중심이 되는 로고를 제작하였습니다.',
        gridClass: 'gallery-grid cols-3',
        items: [
          { src: 'assets/ggamegwi/logo_v1.png', cap: '2020.12 - 2021.03<br>손과 별의 형상을 통해 잠재력과 시작의 이미지를 표현' },
          { src: 'assets/ggamegwi/logo_v2.png', cap: '2021.03 - 2023.12<br>까마귀의 형상으로 크루 이름을 직관적으로 전달' },
          { src: 'assets/ggamegwi/logo_v3.png', cap: '2023.12 - <br>더 넓은 활동 방향을 표현' }
        ]
      },
      {
        heading: '2. 피지컬 굿즈 프로덕션',
        text: '로고를 활용하여 모자, 스티커에 적용하여 언더그라운드 힙합의 소속감을 형성하였습니다.',
        gridClass: 'gallery-grid',
        items: [
          { src: 'assets/ggamegwi/merch_cap.png', cap: '커스텀 로고 자수 볼캡 프로덕션' },
          { src: 'assets/ggamegwi/merch_sticker.png', cap: '까마귀공방 로고 스티커 팩' }          
        ]
      },
      {
        heading: '3. 서로 다른 음악은, 서로 다른 시각 언어로',
        text: '크루와 소속 아티스트의 앨범·홍보비주얼을 지속적으로 제작했습니다.<br>음악이 가진 정서와 아티스트가 지향하는 인상을 중심으로 이미지의 방향을 도출했습니다.',
        gridClass: 'gallery-grid cols-3',
      },
      {
        heading: 'HYOI - [DAMN GIRL] 시리즈',
        text: '연속된 발매물로 인식될 수 있도록 시리즈명을 연결 고리로 두고, 작품마다 이미지의 표현 기법을 달리했습니다.<br>각 작품의 시각적 표현 기법을 2D 일러스트, 회화, 3D 렌더링으로 달리해 개별 곡의 인상을 구분했습니다.',
        gridClass: 'gallery-grid cols-3',
        items: [
          { src: 'assets/ggamegwi/hyoi_01.png', cap: '담당: 기획, 일러스트 제작, 이미지 편집' },
          { src: 'assets/ggamegwi/hyoi_02.png', cap: '담당: 기획, 이미지 재구성 및 편집' },
          { src: 'assets/ggamegwi/hyoi_03.png', cap: '담당: 기획, 3D 모델 텍스처 편집, 렌더링, 이미지 편집 및 보정' }
        ]
      },
      {
        heading: 'ANTISOCIAL BEN - [ANTISOCIALLIN] 시리즈',
        text: '음악의 어둡고 내밀한 정서를 전달하기 위해 모노톤을 시각적 기준으로 정했습니다.<br>>시리즈의 연결고리를 반복하고, 피사체와 질감을 조정하여 작품별 차이를 만들었습니다.',
        gridClass: 'gallery-grid cols-3',
        items: [
          { src: 'assets/ggamegwi/ben_01.png', cap: '담당: 기획, 촬영, 편집 및 보정' },
          { src: 'assets/ggamegwi/ben_02.png', cap: '담당: 기획, 이미지 편집 및 보정' }
        ]
      }
    ]
  },
  reco: {
    index: 2,
    badge: '03 · Mobile Platform Development & Deployment',
    title: '데이터 기반 올인원 배드민턴 플랫폼',
    lead: 'RECO는 매칭부터 경기 기록과 분석, 장비 추천까지 연결하는 배드민턴 플랫폼입니다.<br>다양한 기능을 하나의 서비스로 이해할 수 있도록 시각 표현을 정리하고,<br>UX/UI 설계와 개발, 홍보를 거쳐 플레이스토어에 배포했습니다.',
    heroBg: `url('assets/reco/reco overlay.png') right center / contain no-repeat, linear-gradient(135deg, #0b192c 0%, #10375c 55%, #28b6f6 100%)`,
    kpis: [
      { val: 'UI/UX', lbl: '앱 인터페이스 총괄' },
      { val: 'Development', lbl: '프론트엔드부터 백엔드까지, 풀스택 개발' },
      { val: 'Brand Graphics', lbl: '레코의 시각 표현을 정리' },
      { val: 'Promotion Visuals', lbl: '홍보 영상과 전시 준비' }
    ],
    sections: [
      {
        heading: '1. 서비스 브랜드 아이덴티티',
        text: '코트 위의 역동성과 데이터 신뢰감을 전달하는 시안 블루(#28B6F6)·에메랄드 그린(#10B981) 컬러 시스템을 설계했습니다.',
        gridClass: 'gallery-grid col',
        items: [
          { src: 'assets/reco/reco_hero.png', cap: 'RECO 메인 로고' }
        ]
      },
      {
        heading: ' ',
        text: ' ',
        gridClass: 'gallery-grid',
        items: [
          { src: 'assets/reco/mockup_1.png', cap: '로고 활용 목업 1' },
          { src: 'assets/reco/mockup_2.png', cap: '로고 활용 목업 2' }
        ]
      },
      {
        heading: '2. 매칭부터 경기 분석, 장비 추천까지',
        text: '배드민턴의 모든 순간을 하나의 플랫폼 안에서',
        gridClass: 'gallery-grid cols-3',
        items: [
          { src: 'assets/reco/reco_screen_01.png', cap: '매칭 목록에서 상대를 찾고, 경기 모드를 설정하도록 구성했습니다. 탐색에 필요한 정보와 시작 전 선택 항목을 구분해 구조화했습니다.' },
          { src: 'assets/reco/reco_screen_02.png', cap: '경기 기록과 AI 영상 분석 결과를 수치와 그래프로 시각화했습니다. 점수 확인과 결과 해석 등 사용 목적에 따라 정보의 위계를 달리했습니다.' },
          { src: 'assets/reco/reco_screen_03.png', cap: '플레이스타일과 추천 장비를 한눈에 파악하도록 정리했습니다. 공통된 색상과 UI 요소를 적용해 화면 간 일관성을 유지했습니다.' }
        ]
      },
      {
        heading: '연구 연계',
        text: '[RMR: 경기 내용 분석 기반 배드민턴 경기력 평가 모델] 제1저자 연구 내용을 서비스의 분석 화면으로 연결했습니다.',
        gridClass: 'gallery-grid col',
        items: [
          { src: 'assets/reco/RMR.png', cap: 'JCCT 12(4), 2026 | https://doi.org/10.17703/JCCT.2026.12.4.229'  }
        ]
      },
      {
        heading: '3. Python 데이터 분석: 프로 선수 기준 AI 자세 분석 검증',
        text: '실제 RECO AI 엔진에 탑재된 생체역학 기준 상수와 노이즈 필터링 수식을 검증했습니다.',
        type: 'datalab',
        customHtml: `
          <div class="data-lab-box" id="python-analysis">
            <div class="data-lab-header">
              <div>
                <span class="pill-mint">PYTHON DATA ANALYSIS · KINEMATIC &amp; SIGNAL LAB</span>
                <h3>프로 선수 운동학 기준 데이터 기반 AI 자세 분석 알고리즘 검증</h3>
                <p class="lab-sub">
                  실제 RECO AI 엔진 소스코드(<code>badmintonAiEvaluator.ts</code>, <code>badmintonKinematicAnalyzer.ts</code>, <code>realtimeFootworkEngine.ts</code>)에 탑재된<br>프로 선수 생체역학 기준 상수와 필터링·점수화 수식을 Python(<code>NumPy</code>, <code>Pandas</code>, <code>Matplotlib</code>)으로 재현·검증했습니다.
                </p>
              </div>
              <div style="font-size: 12px; color: #CBD5E1; text-align: left;">
                <strong>분석 코드 &amp; 데이터 파일</strong><br>
                <code>reco_kinematic_analysis.ipynb</code> / <code>.py</code><br>
                <code>reco_kinematic_simulation_data.csv</code> (N=120)
              </div>
            </div>

            <div class="kpi-strip">
              <div class="kpi-card">
                <small>REFERENCE · 준비/런지 무릎각</small>
                <strong>80°– 145°</strong>
                <span>준비 105–145° / 런지 80–125°<br>(가중치 38%)</span>
              </div>
              <div class="kpi-card">
                <small>REFERENCE · 상체 기울기 &amp; 스탠스</small>
                <strong>8°-26°/1.35x</strong>
                <span>상체 전경각 8–26°<br>발목/어깨 폭비 1.35</span>
              </div>
              <div class="kpi-card">
                <small>FOOTWORK ENGINE · 반응 &amp; 중앙 복귀</small>
                <strong>≤450 / 800ms</strong>
                <span>첫 반응 450ms 이내<br>홈 복귀 800ms 만점</span>
              </div>
              <div class="kpi-card">
                <small>SIGNAL FILTERING · RMSE 오차 감소율</small>
                <strong>-48.0%</strong>
                <span>visibility≥0.5<br>선형 보간 (0.054 → 0.028)</span>
              </div>
            </div>

            <div class="chart-card">
              <img src="assets/reco/chart_kinematic_benchmark.png" alt="RECO Kinematic Benchmark Comparison Chart" loading="lazy" />
              <p class="chart-caption">
                <strong>[시각화 1] 숙련도별(프로 벤치마크 vs 중급 동호인 vs 입문자, N=120) 핵심 운동학 지표 및 RECO AI 종합 점수 비교:</strong>
                프로 선수 기준 구간(<code>PRO_REFERENCE Band</code>) 대비, 입문자 그룹은 런지 시 무릎 각도가 평균 <code>135.7°</code>로 중심이 높고, 타구 후 코트 중앙 복귀 시간(<code>1495.1ms</code>)이 프로 기준(<code>814.8ms</code>) 대비 약 1.83배 지연됨을 확인했습니다. 이에 따라 RECO 종합 점수(<code>Posture 26% + Footwork 34% + Swing 25% + Court 15%</code>)가 명확한 변별력(91.8점 vs 79.7점 vs 64.0점)을 확보합니다.
              </p>
            </div>

            <div class="chart-card">
              <img src="assets/reco/chart_confidence_filter.png" alt="RECO Confidence Filter Trajectory Chart" loading="lazy" />
              <p class="chart-caption">
                <strong>[시각화 2] 고속 스윙 구간 모션 블러 노이즈 제거(<code>applyConfidenceFilter</code>) 검증:</strong>
                30fps 스매시 랠리 시 손목 랜드마크 신뢰도(<code>visibility</code>)가 <code>0.5</code> 미만으로 급락하는 구간(붉은 음영)에서 원시 MediaPipe 좌표는 <code>RMSE 0.054</code>의 급격한 튐 현상을 보이나, 타임스탬프 기반 선형 보간 적용 후 오차가 <code>RMSE 0.028(-48.0%)</code>로 안정화되어 오진단을 방지합니다.
              </p>
            </div>

            <div class="bridge-callout">
              <strong class="bridge-title">데이터 분석 → 그래픽·UI 디자인 시사점</strong>
              <p>
                1) <strong>복잡한 생체역학 수치를 4대 핵심 축으로 압축 시각화:</strong> 관절 각도(°), 반응속도(ms), 사다리꼴 원근 보정 좌표 등 10여 개의 원시 변수를<br>사용자가 코트 위에서 3초 내 직관적으로 인지할 수 있도록 <strong>종합 점수 배지 + 강점(Pros)/보완점(Cons) 카드 + 방사형 차트</strong>의 3단계 시각 위계로 번역했습니다.<br>
                <br>
                2) <strong>시그널 보정 신뢰도의 투명한 UX 표현:</strong> 촬영 구도·가시성 점수(<code>playerVisibilityScore</code>)를 별도 지표로 산출해<br>사용자가 스스로 촬영 각도를 교정하도록 유도하는 가이드 그래픽을 설계했습니다.
              </p>
            </div>

            <div class="sim-panel">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                <strong style="font-size: 15px; color: #F8FAFC;">Interactive Simulator · RECO 실제 가중치 알고리즘 실시간 체험</strong>
                <span style="font-size: 12px; color: #94A3B8;">슬라이더를 조절해 프로 선수 기준 대비 점수 변화를 확인하세요</span>
              </div>
              <div class="sim-controls">
                <div class="sim-control">
                  <label><span>런지 무릎 각도 (프로: 80–125°)</span><strong id="val-knee" style="color:var(--reco-mint);">96°</strong></label>
                  <input type="range" id="inp-knee" min="70" max="165" value="96" oninput="updateSim()">
                </div>
                <div class="sim-control">
                  <label><span>중앙 홈 복귀 시간 (프로: ≤800ms)</span><strong id="val-recov" style="color:var(--reco-mint);">820ms</strong></label>
                  <input type="range" id="inp-recov" min="500" max="2000" step="20" value="820" oninput="updateSim()">
                </div>
                <div class="sim-control">
                  <label><span>스플릿 스텝 수행률 (프로: ≥80%)</span><strong id="val-split" style="color:var(--reco-mint);">85%</strong></label>
                  <input type="range" id="inp-split" min="10" max="100" step="5" value="85" oninput="updateSim()">
                </div>
              </div>
              <div class="sim-result">
                <div>
                  <span style="font-size: 12px; color: #94A3B8;">예측 RECO 자세·풋워크 종합 점수</span>
                  <div style="font-size: 28px; font-weight: 700; font-family: 'JetBrains Mono', monospace; color: var(--reco-mint);" id="sim-total">91점</div>
                </div>
                <div style="font-size: 13px; color: #E2E8F0; max-width: 620px;" id="sim-feedback">
                  프로 선수에 부합하는 낮은 무게 중심과 빠른 홈 포지션 회귀 리듬을 유지하고 있습니다.
                </div>
              </div>
            </div>

            <details class="code-details">
              <summary>Python 분석 핵심 코드 보기 (reco_kinematic_analysis.py 발췌)</summary>
              <pre><code>import numpy as np
import pandas as pd

# RECO AI 엔진(badmintonAiEvaluator.ts / realtimeFootworkEngine.ts) 프로 선수 기준 상수
PRO_REFERENCE = {
    "readyKneeAngle": (105.0, 145.0),
    "lungeKneeAngle": (80.0, 125.0),
    "trunkLean": (8.0, 26.0),
    "stanceRatio": 1.35,
    "reactionMs_opt": 450.0,
    "recoveryMs_opt": 800.0,
}

def range_score(val: float, mn: float, mx: float) -&gt; float:
    if mn &lt;= val &lt;= mx:
        return 100.0
    center, width = (mn + mx) / 2.0, (mx - mn) / 2.0
    diff = abs(val - center) - width
    return float(np.clip(100.0 - diff * 2.2, 35.0, 100.0))

def score_recovery(ms: float) -&gt; float:
    if ms &lt;= 800.0: return 100.0
    if ms &gt;= 2000.0: return 30.0
    return float(np.clip(100.0 - ((ms - 800.0) / 1200.0) * 70.0, 0.0, 100.0))

# 종합 점수 가중치 (evaluateBadmintonAiSet): Posture 26% + Footwork 34% + Swing 25% + Court 15%</code></pre>
            </details>

            <div class="py-links">
              <a class="py-btn" href="python/reco_kinematic_analysis.py" download>reco_kinematic_analysis.py ↓</a>
              <a class="py-btn" href="python/reco_kinematic_analysis.ipynb" download>reco_kinematic_analysis.ipynb ↓</a>
              <a class="py-btn" href="python/reco_kinematic_simulation_data.csv" download>reco_kinematic_simulation_data.csv ↓</a>
              <a class="py-btn" href="python/rmr_rating_model.py" download>rmr_rating_model.py ↓</a>
              <a class="py-btn" href="python/mediapipe_pose_eval.py" download>mediapipe_pose_eval.py ↓</a>
            </div>
          </div>
        `
      },
      {
        heading: '4. 화면 속 서비스를, 실제 사용자와 만나는 자리로',
        text: '트레일러와 포스터로 서비스의 핵심 기능을 소개하고,<br>한국전자전(KES) 전시와 플레이스토어 배포로 공개했습니다.',
        gridClass: 'gallery-grid ratio-2-1',
        items: [
          { src: 'assets/reco/exhibition_prep.png', cap: '서비스 홍보와 앱 배포' },
          { src: 'assets/reco/reco_exhibition.png', cap: '한국전자전(KES) 전시' }
        ]
      },
      {
        heading: ' ',
        text: ' ',
        type: 'video',
        gridClass: 'video-grid landscape',
        videos: [
          { src: 'assets/videos/reco.mp4', title: '서비스 트레일러', sub: 'RECO의 주요 기능의 흐름을 담은 트레일러 영상을 제작했습니다.' }
        ]
      }   
    ]
  }
};

const ORDER = ['kaya', 'ggamegwi', 'reco'];
const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');
const modalTopTitle = document.getElementById('modalTopTitle');

function openProject(key) {
  const p = PROJECTS[key];
  if (!p) return;
  modalTopTitle.textContent = p.badge;

  const kpiHtml = p.kpis.map(k => `
    <div class="kpi-card">
      <div class="kpi-val">${k.val}</div>
      <div class="kpi-lbl">${k.lbl}</div>
    </div>
  `).join('');

  const secHtml = p.sections.map(sec => {
    let mediaHtml = '';
    if (sec.type === 'datalab') {
      mediaHtml = sec.customHtml;
    } else if (sec.type === 'video') {
      // gridClass가 지정되어 있으면 사용하고, 없으면 기본값 'video-grid' 사용
      const vGridClass = sec.gridClass || 'video-grid';
      mediaHtml = `<div class="${vGridClass}">` + sec.videos.map(v => `
        <div class="video-card">
          <video src="${v.src}" playsinline controls preload="metadata"></video>
          <div class="video-cap">${v.title}<span>${v.sub}</span></div>
        </div>
      `).join('') + `</div>`;
    } else if (sec.items) {
      mediaHtml = `<div class="${sec.gridClass}">` + sec.items.map(it => `
        <figure class="gallery-item">
          <img src="${it.src}" alt="${it.cap}" loading="lazy" />
          <figcaption class="gallery-cap">${it.cap}</figcaption>
        </figure>
      `).join('') + `</div>`;
    }
    const codeHtml = sec.code ? `<pre class="code-box">${sec.code}</pre>` : '';
    const pyHtml = sec.pyLinks ? `<div class="py-links">` + sec.pyLinks.map(l => `
      <a class="py-btn" href="${l.href}" download>${l.label} ↓</a>
    `).join('') + `</div>` : '';
    return `
      <section class="detail-sec">
        <h4>${sec.heading}</h4>
        <p>${sec.text}</p>
        ${mediaHtml}
        ${codeHtml}
        ${pyHtml}
      </section>
    `;
  }).join('');

  const prevKey = ORDER[(p.index - 1 + ORDER.length) % ORDER.length];
  const nextKey = ORDER[(p.index + 1) % ORDER.length];

  modalBody.innerHTML = `
    <div class="detail-hero" style="background:${p.heroBg}">
      <div class="detail-kicker">${p.badge}</div>
      <h3 class="detail-title">${p.title}</h3>
      <p class="detail-lead">${p.lead}</p>
    </div>
    <div class="kpi-row">${kpiHtml}</div>
    ${secHtml}
    <div class="modal-footer-nav">
      <button class="nav-btn" onclick="openProject('${prevKey}')">← 이전 프로젝트</button>
      <button class="nav-btn" onclick="openProject('${nextKey}')">다음 프로젝트 →</button>
    </div>
  `;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.querySelector('.modal-scroll').scrollTop = 0;
}

function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

function updateSim() {
  const kneeEl = document.getElementById('inp-knee');
  if (!kneeEl) return;

  const knee = Number(kneeEl.value);
  const recov = Number(document.getElementById('inp-recov').value);
  const split = Number(document.getElementById('inp-split').value);

  document.getElementById('val-knee').textContent = knee + '°';
  document.getElementById('val-recov').textContent = recov + 'ms';
  document.getElementById('val-split').textContent = split + '%';

  let kneeScore = 100;
  if (knee < 80 || knee > 125) {
    const diff = Math.abs(knee - 102.5) - 22.5;
    kneeScore = Math.max(35, Math.min(100, 100 - diff * 2.2));
  }
  let recovScore = 100;
  if (recov > 800) {
    recovScore = recov >= 2000 ? 30 : Math.max(30, 100 - ((recov - 800) / 1200) * 70);
  }
  const total = Math.round(kneeScore * 0.35 + recovScore * 0.40 + split * 0.25);
  document.getElementById('sim-total').textContent = total + '점';

  const fb = document.getElementById('sim-feedback');
  if (total >= 85) {
    fb.textContent = '프로 선수에 부합하는 낮은 무게 중심과 빠른 홈 포지션 회귀 리듬을 유지하고 있습니다.';
  } else if (total >= 70) {
    fb.textContent = '전반적인 경기 흐름은 양호하나, 타구 직후 중앙 복귀 속도와 스플릿 스텝 일관성을 높이면 점수가 크게 상승합니다.';
  } else {
    fb.textContent = '이동 시 무릎 각도가 높아지고 중앙 복귀가 지연됩니다. 낮은 준비 자세와 스플릿 스텝 드릴이 권장됩니다.';
  }
}