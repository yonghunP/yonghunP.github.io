/* 홈페이지 내용 데이터. 항목을 더하거나 고칠 때는 이 파일만 수정한다.
   - 한/영 문자열은 {en:'...', ko:'...'} 형태. 한쪽만 있으면 두 언어에 같은 값을 쓴다.
   - 저자는 국문 이름 배열로 적고, 영문 표기는 NAMES에서 바꾼다.
   - 날짜는 'YYYY.MM'. 목록은 화면에서 날짜 내림차순으로 정렬된다. */

const NAMES = {
  '박용훈': 'Yong Hun Park', '정준하': 'Joon Ha Jung', '오환인': 'Hwan In Oh',
  '이서원': 'Seo Won Lee', '박찬희': 'Chan Hee Park', '김정환': 'Jung Hwan Kim',
  '김창회': 'Chang Hwoi Kim', '박상철': 'Sang Chul Park', '김인태': 'In Tae Kim',
  '이소정': 'So Jung Lee', '문세희': 'Se Hee Moon', '박규진': 'Gyu Jin Park',
  '박정규': 'Jeong Kyu Park', '최민우': 'Min Woo Choi', '선경호': 'Kyung Ho Sun',
  '이제윤': 'Jaeyun Lee', '박인준': 'Injoon Park', 'Syed Yaseen Shah': 'Syed Yaseen Shah'
};
const ME = '박용훈';

const PROFILE = {
  name: 'Yong Hun Park', kname: '박용훈',
  role: {en: '<b>Ph.D. Student</b><br>Data Intelligent PHM Lab.<br>Department of Industrial Engineering<br>Ajou University',
         ko: '<b>박사과정</b><br>Data Intelligent PHM 연구실<br>아주대학교 산업공학과'},
  status: 'PHM · Zero-shot · Ontology & LLM',
  email: 'dydtm1225@ajou.ac.kr',
  address: {en: 'Paldal Hall 330, Ajou University<br>206 World cup-ro, Yeongtong-gu, Suwon-si,<br>Gyeonggi-do 16499, Republic of Korea',
            ko: '(16499) 경기도 수원시 영통구 월드컵로 206<br>팔달관 330호'},
  intro: {en: 'I study prognostics and health management (PHM) for diagnosing faults and predicting the lifetime of industrial equipment.<br>My work covers zero-shot domain-adaptive diagnosis, explainable diagnosis with ontologies and LLMs, and lifetime prediction of electronic components.',
          ko: '산업 설비의 고장을 진단하고 수명을 예측하는 PHM을 연구합니다.<br>제로샷 도메인 적응 진단, 온톨로지·LLM 기반의 설명 가능한 진단, 전자부품 수명 예측을 다룹니다.'},
  updated: 'Dec 2026'
};

const RESEARCH = [
  {t: 'AI-Based PHM for Rotating Machinery',
   en: ['Diagnosing the condition of rotating machinery such as bearings, motors and turbines from vibration signals, and predicting their remaining useful life (RUL).',
        'Combining signal processing (STFT, Hilbert transform) with data-driven models (CNN, Transformer, FNO), and compressing diagnosis models with physics-informed knowledge distillation so that they can run on edge devices in the field.'],
   ko: ['베어링·모터·터빈 같은 회전기계의 진동 신호로 상태를 진단하고 잔여수명(RUL)을 예측하는 연구를 함.',
        '신호처리(STFT, Hilbert 변환)와 데이터 기반 모델(CNN, Transformer, FNO)을 결합하고, 물리 지식 기반 지식 증류로 진단 모델을 경량화해 현장 엣지 장비에 탑재할 수 있는 PHM 기술을 목표로 함.']},
  {t: 'Zero-Shot Domain-Adaptive Fault Diagnosis',
   en: ['Diagnosis models degrade when operating conditions or machines change, and fault data from a new domain are rarely available in advance.',
        'Using canonical correlation analysis (CCA) on normal data, this work separates domain-shared features from fault-unique features so that faults in an unseen target domain can be diagnosed without any target fault data.'],
   ko: ['운전 조건이나 설비가 바뀌면 진단 성능이 떨어지지만, 새 도메인의 고장 데이터를 미리 확보하기는 어려움.',
        '정상 데이터에 정준상관분석(CCA)을 적용해 도메인 공유 특징과 고장 고유 특징을 분리함으로써, 타깃 도메인의 고장 데이터 없이도 진단하는 제로샷 도메인 적응 방법을 연구함.']},
  {t: 'Ontology-Guided Graph Learning and LLMs for Explainable Diagnosis',
   en: ['Data-driven diagnosis models rarely explain why a decision was made, and they generalize poorly to unseen machines and operating conditions.',
        'Domain knowledge such as fault mechanisms and characteristic fault frequencies is structured as an ontology and learned with a graph transformer, while a large language model (LLM) interprets and checks the diagnostic evidence.'],
   ko: ['데이터 기반 진단 모델은 판단 근거를 설명하기 어렵고, 학습하지 않은 설비와 운전 조건에서 일반화가 어려움.',
        '고장 메커니즘과 특성 주파수 같은 도메인 지식을 온톨로지로 구조화해 그래프 트랜스포머로 학습하고, 대규모 언어모델(LLM)이 진단 근거를 해석·검증하는 설명 가능한 진단 방법을 연구함.']},
  {t: 'Lifetime Prediction of Electronic Components',
   en: ['Predicting the lifetime of electronic components in nuclear reactor protection systems, such as photocouplers, capacitors, DC-DC converters and MOSFETs, from accelerated life test (ALT) data.',
        'Detecting shifts in degradation and failure mechanisms during testing, and quantifying prediction uncertainty with Monte Carlo dropout, to estimate reliable lifetimes under normal operating conditions.'],
   ko: ['원자로 보호계통에 쓰이는 포토커플러·커패시터·DC-DC 컨버터·MOSFET 같은 전자부품의 수명을 가속수명시험(ALT) 데이터로 예측하는 연구를 함.',
        '시험 중 열화·고장 메커니즘이 바뀌는 구간을 찾아내고 Monte Carlo dropout으로 예측 불확실성을 함께 추정해, 상용 조건에서 신뢰할 수 있는 수명을 산출하는 것을 목표로 함.']}
];

const EXPERIENCE = [
  {d: '2024.09 – Present', t: {en: 'Graduate Researcher', ko: '대학원 연구원'}, s: {en: 'Data Intelligent PHM Lab., Ajou University', ko: '아주대학교 Data Intelligent PHM 연구실'}},
  {d: '2022.10 – 2024.08', t: {en: 'Undergraduate Researcher', ko: '학부 연구생'}, s: {en: 'Data Intelligent PHM Lab., Ajou University', ko: '아주대학교 Data Intelligent PHM 연구실'}},
  {d: '2019.03 – 2024.08', t: {en: 'B.S. in Industrial Engineering', ko: '산업공학 학사'}, s: {en: 'Department of Industrial Engineering, Ajou University', ko: '아주대학교 산업공학과'}}
];

/* Publications. status: 'published' | 'review'. m: [색인, IF, 상위%] */
const PUBS = [
  {k: 'International', status: 'published', d: '2026.07',
   au: ['박용훈', '정준하', '박상철', '김정환', '김창회'],
   ti: 'A robust lifetime prediction method for photocouplers considering bias-deviation point for accelerated lifetime testing data',
   ve: 'Nuclear Engineering and Technology, 58, 104284',
   m: ['SCIE', '2.9', ''], doi: '10.1016/j.net.2026.104284', fig: 'images/paper_net.webp',
   ab: 'Photocouplers provide electrical isolation in critical systems, and accurate lifetime prediction is essential for maintaining operational safety. Conventional approaches rely on accelerated lifetime testing (ALT) and predefined degradation models to estimate lifespan under normal conditions. However, these methods often overlook key sources of error: (1) manufacturing uncertainties that cause variability in degradation bias and rate, and (2) shifts in failure mechanisms during testing that distort degradation patterns. This study proposes a novel lifetime prediction framework that systematically addresses both issues. By applying a differential analysis of degradation curves, the proposed method identifies the bias point—where degradation begins due to process or material variation—and the deviation point—where alternative failure mechanisms begin to dominate. Only data between these points are used for prediction, and a Monte Carlo dropout-based deep learning model estimates the lifetime with associated confidence intervals. The predicted lifespan under ALT conditions is subsequently translated into an expected lifetime under standard operating conditions. Experimental validation confirms that the proposed method improves prediction accuracy, facilitating reliable maintenance and risk mitigation for photocoupler-equipped systems. The proposed method estimates a 23 years lifetime, matching the 25 year technical datasheet, while the conventional method overestimates at 58 years, demonstrating superior accuracy and practical relevance.'},
  {k: 'International', status: 'review', d: '',
   au: ['박용훈', '오환인', '정준하'],
   ti: 'Zero-Shot Fault Diagnosis Using Domain-Shared and Fault-Unique Features from Canonical Correlation Analysis',
   ve: 'Measurement'}
];

/* Conferences. k: 'International' | 'Domestic'. ti, ve는 {en, ko} 또는 문자열. */
const CONFS = [
  {k: 'International', d: '2026.11', au: ['박용훈'],
   ti: 'Knowledge-Guided Heterogeneous Graph Transformer for Bearing Fault Diagnosis on Unseen Machines',
   ve: '2026 INFORMS Annual Meeting, San Francisco'},
  {k: 'International', d: '2026.11', au: ['오환인', '박용훈', '정준하'],
   ti: 'A Zero-Shot Learning-Based PHM for Unseen Faults',
   ve: 'Smart & Soft 2026 (SMN2026 & AMSM2026), Invited talk'},
  {k: 'International', d: '2026.09', au: ['박용훈', '오환인', '정준하'],
   ti: 'A Generalized Zero-Shot Learning Algorithm for Diagnosing Untrained Heterogeneous Compound Faults',
   ve: 'AI4Sci Korea 2026 Conference'},
  {k: 'International', d: '2026.07', au: ['박용훈', '이서원', '박찬희', '정준하'],
   ti: 'Ontology-Based Graph Transformer Network for Robust Bearing Fault Diagnosis under Unseen Operating Conditions',
   ve: 'European Conference of the Prognostics and Health Management Society 2026 (PHME 2026)'},
  {k: 'International', d: '2024.12', au: ['박용훈', '김인태', '박상철', '정준하', '김정환', '김창회'],
   ti: 'Lifetime Analysis for Photocouplers Using Accelerated Life Test',
   ve: '7th International Conference on Materials and Reliability (ICMR 2024)'},
  {k: 'International', d: '2024.11', au: ['박용훈', '오환인', '김인태', '이소정', '문세희', '박규진', '박정규', '정준하'],
   ti: 'Intelligent Helicopter Turbine Engine Fault Diagnosis Using Multi-Head Attention',
   ve: 'Annual Conference of the PHM Society 2024'},

  {k: 'Domestic', d: '2026.11', au: ['박용훈', '김정환', '김창회', '정준하'],
   ti: {ko: '알루미늄 커패시터 고장 메커니즘 기반 조기 수명 추정', en: 'Failure-Mechanism-Based Early Life Prediction of Aluminum Electrolytic Capacitors'},
   ve: {ko: '대한기계학회 2026년 학술대회', en: 'KSME 2026 Annual Meeting'}},
  {k: 'Domestic', d: '2026.11', au: ['오환인', '박용훈', '정준하'],
   ti: {ko: '예지보전을 위한 Agentic AI 연구', en: 'Agentic AI for Predictive Maintenance'},
   ve: {ko: '대한기계학회 2026년 학술대회', en: 'KSME 2026 Annual Meeting'}},
  {k: 'Domestic', d: '2026.06', au: ['박용훈', '이서원', '박찬희', '정준하'],
   ti: {ko: '온톨로지 기반 그래프 학습과 LLM 기반 해석을 통한 미학습 도메인에서의 설명가능한 베어링 고장 진단', en: 'Explainable Bearing Fault Diagnosis under Unseen Domain via Ontology-Based Graph Learning and LLM-Driven Interpretation'},
   ve: {ko: '한국PHM학회 2026년도 정기학술대회', en: 'PHM Korea 2026'}},
  {k: 'Domestic', d: '2026.06', au: ['최민우', '박용훈', '선경호', '이제윤', '박인준', '정준하'],
   ti: {ko: '특성 주파수 분해와 속도 보정 잔차를 이용한 고속열차 차축 베어링 이상감지', en: 'Anomaly Detection for High-Speed Train Axle Bearing Using Characteristic Frequency Decomposition and Velocity Correction Residuals'},
   ve: {ko: '한국PHM학회 2026년도 정기학술대회', en: 'PHM Korea 2026'}},
  {k: 'Domestic', d: '2026.05', au: ['박용훈', '정준하', '김정환', '김창회'],
   ti: {ko: '미분 기반 열화 구간 분할과 불확실성 인식 딥러닝을 활용한 포토커플러 잔여수명 예측', en: 'Remaining Useful Life Prediction of Photocouplers Using Derivative-Based Degradation Segmentation and Uncertainty-Aware Deep Learning'},
   ve: {ko: '창립 30주년 한국산업정보학회 춘계학술대회', en: 'Korea Industrial Information Systems Society 2026 Spring Conference'}},
  {k: 'Domestic', d: '2026.05', au: ['박용훈', '정준하', '김정환', '김창회'],
   ti: {ko: '물리 기반 누적 충격량 모델을 활용한 열화 조건에서의 MOSFET 수명 예지', en: 'MOSFET Lifetime Prognostics under Degradation Conditions Using a Physics-Based Cumulative Impulse Model'},
   ve: {ko: '창립 30주년 한국산업정보학회 춘계학술대회', en: 'Korea Industrial Information Systems Society 2026 Spring Conference'}},
  {k: 'Domestic', d: '2026.04', au: ['박용훈', '이서원', '박찬희', '정준하'],
   ti: {ko: '온톨로지 기반 GNN 진단 해석을 위한 LLM 프레임워크', en: 'An LLM Framework for Interpreting Ontology-based GNN Diagnostics'},
   ve: {ko: '대한기계학회 신뢰성부문 2026년 춘계학술대회', en: 'KSME Reliability Division 2026 Spring Conference'}},
  {k: 'Domestic', d: '2026.04', au: ['박용훈', '정준하', '박상철', '김정환', '김창회'],
   ti: {ko: '전자 부품의 비선형 열화 거동 분석: 이온 트랩 감지 모델을 활용한 수명 예측 프레임워크', en: 'A Lifetime Prediction Framework for Electronic Components: Analyzing Nonlinear Degradation Behavior via an Ion Trapping Detection Model'},
   ve: {ko: '대한기계학회 신뢰성부문 2026년 춘계학술대회', en: 'KSME Reliability Division 2026 Spring Conference'}},
  {k: 'Domestic', d: '2026.02', au: ['박용훈'],
   ti: {ko: '계면 트랩 기반 안전등급 제어기기 DI Card와 비안전제어계통 DC-DC converter의 수명 평가 및 MTTF 기반 분석', en: 'Interface-Trap-Based Lifetime Evaluation and MTTF Analysis of a Safety-Class DI Card and a Non-Safety DC-DC Converter'},
   ve: {ko: '2026년 원전 계측제어 동계 워크숍', en: '2026 Winter Workshop on Nuclear Instrumentation and Control'}},
  {k: 'Domestic', d: '2025.12', au: ['박용훈', '이서원', '정준하'],
   ti: {ko: '제한된 데이터 조건에서의 대규모 언어모델 기반 베어링 상태 진단', en: 'Bearing Fault Diagnosis Using Large Language Models under Limited Data Conditions'},
   ve: {ko: '대한기계학회 창립 80주년 기념 학술대회', en: 'KSME 80th Anniversary Conference'}},
  {k: 'Domestic', d: '2025.08', au: ['박용훈'],
   ti: {ko: '산업 현장을 위한 PHM 사례와 원자력제어계통 적용방안', en: 'Industrial PHM Cases and Their Application to Nuclear Control Systems'},
   ve: {ko: '2025년 원전 계측제어 하계 워크숍', en: '2025 Summer Workshop on Nuclear Instrumentation and Control'}},
  {k: 'Domestic', d: '2025.06', au: ['박용훈', '김정환', '김창회', '박상철', '정준하'],
   ti: {ko: '불확실성을 고려한 딥러닝 기반 이용한 포토커플러 수명 예측', en: 'Photocoupler Lifetime Prediction with Uncertainty-Aware Deep Learning'},
   ve: {ko: '한국PHM학회 2025년도 정기학술대회', en: 'PHM Korea 2025'}},
  {k: 'Domestic', d: '2025.06', au: ['박용훈', '오환인', '정준하'],
   ti: {ko: '도메인 변화에 강건한 정준상관 기반 제로샷 상태 진단 알고리즘', en: 'A Canonical Correlation Analysis-Based Zero-Shot Condition Monitoring Algorithm Robust to Domain Shifts'},
   ve: {ko: '한국PHM학회 2025년도 정기학술대회', en: 'PHM Korea 2025'}},
  {k: 'Domestic', d: '2025.06', au: ['오환인', '박용훈', '정준하'],
   ti: {ko: 'Zero-shot Learning 및 Fourier Neural Operator를 활용한 PHM 연구', en: 'Zero-shot Learning-based and Fourier Neural Operator-based PHM'},
   ve: {ko: '한국PHM학회 2025년도 정기학술대회', en: 'PHM Korea 2025'}},
  {k: 'Domestic', d: '2025.06', au: ['오환인', '박용훈', '정준하'],
   ti: {ko: '제로샷 학습 기반 산업설비 PHM 연구', en: 'Zero-Shot Learning-Based PHM for Industrial Equipment'},
   ve: {ko: '2025 대한산업공학회 춘계공동학술대회', en: 'KIIE 2025 Spring Conference'}},
  {k: 'Domestic', d: '2025.06', au: ['오환인', '박용훈', '정준하'],
   ti: {ko: '제로샷 기반 베어링 상태진단 기술', en: 'Zero-Shot Bearing Condition Diagnosis'},
   ve: {ko: '한국신뢰성학회 2025 춘계학술대회', en: 'Korean Reliability Society 2025 Spring Conference'}},
  {k: 'Domestic', d: '2025.04', au: ['박용훈', '오환인', '정준하'],
   ti: {ko: '정준 상관 기반 제로샷 도메인 적응 상태 진단 알고리즘', en: 'Zero-shot Domain Adaptive Fault Diagnosis Algorithm Based on Canonical Correlation'},
   ve: {ko: '대한기계학회 CAE 및 응용역학부문 2025년 춘계학술대회', en: 'KSME CAE & Applied Mechanics Division 2025 Spring Conference'}},
  {k: 'Domestic', d: '2024.11', au: ['박용훈', 'Syed Yaseen Shah', '정준하'],
   ti: {ko: '메트릭러닝 지식 증류 기반 회전체 이상탐지 알고리즘', en: 'Metric Learning Knowledge Distillation-Based Anomaly Detection Algorithm for Rotating Machinery'},
   ve: {ko: '대한기계학회 2024년 학술대회', en: 'KSME 2024 Annual Meeting'}},
  {k: 'Domestic', d: '2024.10', au: ['Syed Yaseen Shah', '박용훈', '정준하'],
   ti: {ko: '딥러닝 기반 도메인 적응형 진단 모델의 경량화 연구', en: 'Lightweight Deep Learning Model for Domain Adaptive Fault Diagnosis'},
   ve: {ko: '한국소음진동공학회 2024년 추계학술대회', en: 'KSNVE 2024 Autumn Conference'}},
  {k: 'Domestic', d: '2024.06', au: ['박용훈', 'Syed Yaseen Shah', '정준하'],
   ti: {ko: '물리기반 가중치 손실을 활용한 베어링 이상감지 경량화 모델', en: 'A Lightweight Model for Bearing Anomaly Detection Using a Physics-based Weight Loss'},
   ve: {ko: '한국PHM학회 2024년도 정기학술대회', en: 'PHM Korea 2024'}},
  {k: 'Domestic', d: '2024.05', au: ['박용훈', '김인태', '이소정', '오환인', '정준하'],
   ti: {ko: '물리기반 가중치 손실을 활용한 베어링 이상감지 경량화 모델', en: 'A Lightweight Model for Bearing Anomaly Detection Using a Physics-based Weight Loss'},
   ve: {ko: '대한기계학회 CAE 및 응용역학부문 2024년 춘계학술대회', en: 'KSME CAE & Applied Mechanics Division 2024 Spring Conference'}},
  {k: 'Domestic', d: '2023.11', au: ['오환인', '정준하', '김인태', '박용훈', '이소정'],
   ti: {ko: 'Mahalanobis Distance 기반 중요 산점도 자동 추출 및 특성 인자 선택 알고리즘 개발', en: 'Mahalanobis Distance-Based Automatic Extraction of Key Scatter Plots and Feature Selection Algorithm'},
   ve: {ko: '대한기계학회 2023년 추계학술대회', en: 'KSME 2023 Fall Conference'}},
  {k: 'Domestic', d: '2023.05', au: ['정준하', '김인태', '박용훈', '오환인'],
   ti: {ko: 'Mahalanobis Distance 기반 중요 산점도 자동 추출 알고리즘 개발', en: 'Mahalanobis Distance-Based Automatic Extraction of Key Scatter Plots'},
   ve: {ko: '대한기계학회 CAE 및 응용역학부문 2023년 춘계학술대회', en: 'KSME CAE & Applied Mechanics Division 2023 Spring Conference'}}
];

/* Projects. o: 진행 중이면 true */
const PROJECTS = [
  {o: true, d: '2025.09 – 2030.08', t: {ko: '산업설비 안전성 제고를 위한 AI 기반 상태진단 및 LLM 연계 유지보수 기술 개발', en: 'AI-Based Condition Diagnosis and LLM-Linked Maintenance Technology for Improving Industrial Equipment Safety'}, s: {ko: '한국연구재단', en: 'National Research Foundation of Korea (NRF)'}},
  {o: true, d: '2026.09 – 2028.08', t: {ko: '온톨로지 기반 센서·모달리티·도메인 의미 구조화를 통한 산업 설비 통합 상태진단 기술 연구개발', en: 'Integrated Condition Diagnosis of Industrial Equipment through Ontology-Based Semantic Structuring of Sensors, Modalities and Domains'}, s: {ko: '한국연구재단 (박사과정생 연구장려금)', en: 'NRF (Ph.D. Research Fellowship)'}},
  {o: true, d: '2025.06 – 2028.12', t: {ko: '중대형 선박의 상반회전 전기추진시스템화를 위한 저속, 대형의 이중 추진축계 설계 기술 개발', en: 'Design of Low-Speed, Large Dual Propulsion Shafting for Contra-Rotating Electric Propulsion of Medium and Large Ships'}, s: {ko: '산업통상자원부', en: 'Ministry of Trade, Industry and Energy (MOTIE)'}},
  {o: true, d: '2024.09 – 2027.12', t: {ko: '이차전지 양극재 소재 품질 연계 자율제어 시스템 및 공정 분석 장비 개발', en: 'Autonomous Control System and Process Analysis Equipment Linked to Cathode Material Quality for Secondary Batteries'}, s: {ko: '산업통상자원부', en: 'Ministry of Trade, Industry and Energy (MOTIE)'}},
  {o: false, d: '2023.06 – 2026.02', t: {ko: 'Edge Device에 Embedding 가능한 회전기기의 도메인 적응형 진단 기술 개발', en: 'Domain-Adaptive Diagnosis of Rotating Machinery Embeddable in Edge Devices'}, s: {ko: '아주대학교', en: 'Ajou University'}},
  {o: false, d: '2025.11 – 2025.12', t: {ko: '원자로보호계통 제어 모듈의 수명 예측 기술 개발', en: 'Lifetime Prediction of Control Modules in Reactor Protection Systems'}, s: {ko: '한국원자력연구원', en: 'Korea Atomic Energy Research Institute (KAERI)'}},
  {o: false, d: '2025.08 – 2025.11', t: {ko: '스마트랩용 PHM 알고리즘 개발', en: 'PHM Algorithms for a Smart Lab'}, s: {ko: '(주)HL만도', en: 'HL Mando'}},
  {o: false, d: '2022.09 – 2025.08', t: {ko: '인공지능 기반 산업설비 PHM 연구', en: 'AI-Based PHM for Industrial Equipment'}, s: {ko: '아주대학교', en: 'Ajou University'}},
  {o: false, d: '2025.07 – 2025.10', t: {ko: '온도 변화 조건을 반영한 전자부품 수명 예측 기법 설계 및 성능평가', en: 'Design and Evaluation of Lifetime Prediction Methods for Electronic Components under Varying Temperature'}, s: {ko: '한국원자력연구원', en: 'Korea Atomic Energy Research Institute (KAERI)'}},
  {o: false, d: '2025.06 – 2025.08', t: {ko: '베어링 상태 감지 알고리즘 개발', en: 'Bearing Condition Detection Algorithm'}, s: {ko: '(주)코아칩스', en: 'Coachips'}},
  {o: false, d: '2024.05 – 2025.04', t: {ko: '전기차 구동모터용 로터 밸런싱 장비 양산성능평가', en: 'Mass-Production Performance Evaluation of Rotor Balancing Equipment for EV Traction Motors'}, s: {ko: '산업통상자원부', en: 'Ministry of Trade, Industry and Energy (MOTIE)'}},
  {o: false, d: '2025.04 – 2025.07', t: {ko: 'KSPHM 2025 데이터챌린지를 위한 데이터 정제', en: 'Data Curation for the KSPHM 2025 Data Challenge'}, s: {ko: '한국기계연구원', en: 'Korea Institute of Machinery & Materials (KIMM)'}},
  {o: false, d: '2024.09 – 2025.09', t: {ko: '물리적 지식 증류 기반 기계시스템 고장 진단 모델 경량화 연구', en: 'Lightweight Fault Diagnosis Models for Mechanical Systems via Physical Knowledge Distillation'}, s: {ko: '한국연구재단 (석사과정생 연구장려금)', en: 'NRF (Master\'s Research Fellowship)'}},
  {o: false, d: '2024.09 – 2024.12', t: {ko: '초음파 데이터 기반 리튬이온 배터리 충전상태 예측 모델 개발', en: 'State-of-Charge Prediction of Lithium-Ion Batteries from Ultrasonic Data'}, s: {ko: '한국기계연구원', en: 'Korea Institute of Machinery & Materials (KIMM)'}},
  {o: false, d: '2024.09 – 2024.12', t: {ko: '인공지능 기반 원자로보호계통 전자부품의 수명 예측 기술 개발', en: 'AI-Based Lifetime Prediction of Electronic Components in Reactor Protection Systems'}, s: {ko: '한국원자력연구원', en: 'Korea Atomic Energy Research Institute (KAERI)'}},
  {o: false, d: '2024.09 – 2024.12', t: {ko: '기계데이터 변환처리', en: 'Machine Data Conversion and Processing'}, s: {ko: '한국기계연구원', en: 'Korea Institute of Machinery & Materials (KIMM)'}},
  {o: false, d: '2024.05 – 2024.07', t: {ko: '원자로보호계통 전자부품의 가속열화시험 방법 설계', en: 'Design of Accelerated Degradation Tests for Electronic Components in Reactor Protection Systems'}, s: {ko: '한국원자력연구원', en: 'Korea Atomic Energy Research Institute (KAERI)'}},
  {o: false, d: '2024.03 – 2024.04', t: {ko: '삭도설비 구동설비 이상감지 기술 개발', en: 'Anomaly Detection for Aerial Ropeway Drive Systems'}, s: {ko: '(주)강원랜드', en: 'Kangwon Land'}},
  {o: false, d: '2023.04 – 2024.03', t: {ko: '데이터 기반 지능형 밸런싱 시스템 실증', en: 'Demonstration of a Data-Driven Intelligent Balancing System'}, s: {ko: '산업통상자원부', en: 'Ministry of Trade, Industry and Energy (MOTIE)'}},
  {o: false, d: '2023.07 – 2023.11', t: {ko: '대용량 열화데이터 분석모델 구축', en: 'Analysis Models for Large-Scale Degradation Data'}, s: {ko: '한국기계연구원', en: 'Korea Institute of Machinery & Materials (KIMM)'}}
];

const ACTIVITIES = [
  {d: '2026', t: {ko: 'KSPHM-KIMM 기계 데이터 챌린지 2026 운영위원', en: 'Organizing Committee, KSPHM-KIMM Machine Data Challenge 2026'}},
  {d: '2025', t: {ko: 'KSPHM-KIMM 기계 데이터 챌린지 2025 운영위원', en: 'Organizing Committee, KSPHM-KIMM Machine Data Challenge 2025'}}
];

/* Honors. img는 images/awards/ 아래 파일 */
const AWARDS = [
  {d: '2026', img: 'a08.webp', t: {ko: '대한기계학회 신뢰성부문 2026 20주년 기념 학술대회 우수논문상', en: 'Best Paper Award, KSME Reliability Division 20th Anniversary Conference 2026'}},
  {d: '2026', img: 'a01.webp', t: {ko: '한국PHM학회 PHM Korea 2026 우수논문상(포스터) (공저)', en: 'Best Paper Award (Poster), PHM Korea 2026 (co-author)'}},
  {d: '2026', img: 'a02.webp', t: {ko: '제3회 풍력발전량 예측 AI 경진대회 BARAM 2026 특별상', en: 'Special Prize, 3rd Wind Power Forecasting AI Competition (BARAM 2026)'}},
  {d: '2026', img: 'a03.webp', t: {ko: '한국연구재단 2026년도 이공분야 학문후속세대지원사업 박사과정생 연구장려금', en: 'NRF Ph.D. Research Fellowship, National Research Foundation of Korea (2026)'}},
  {d: '2026', img: 'a04.webp', t: {ko: 'PHM Europe 2026 Data Challenge 2위', en: '2nd Place, PHM Europe 2026 Data Challenge'}},
  {d: '2025', img: 'a05.webp', t: {ko: '한국신뢰성학회 2025년 춘계학술대회 우수발표 논문상', en: 'Best Presentation Paper Award, Korean Reliability Society 2025 Spring Conference'}},
  {d: '2024', img: 'a06.webp', t: {ko: 'PHM Society 2024 Data Challenge 3위', en: '3rd Place, PHM Society 2024 Data Challenge'}},
  {d: '2024', img: 'a07.webp', t: {ko: '한국연구재단 2024년도 석사과정생 연구장려금', en: 'NRF Master\'s Research Fellowship, National Research Foundation of Korea (2024)'}}
];

const NEWS = [
  {d: '2026.01', t: {ko: '현대로템, 2세대 EMU-320 초도분 조기 출고 (현대로템 보도자료) · 관련 과제: 고속열차 베어링 이상감지, (주)코아칩스', en: 'Hyundai Rotem rolls out the first second-generation EMU-320 high-speed trains ahead of schedule (Hyundai Rotem press release, in Korean) · Related project: bearing anomaly detection for high-speed trains, with Coachips'},
   url: 'https://www.hyundai-rotem.co.kr/ko/company/press/details.do?seq=2566'},
  {d: '2024.11', t: {ko: '아주대학교 정준하 교수·학생팀, 글로벌 대회 ‘PHM 데이터 챌린지’ 입상 (한국강사신문)', en: 'Ajou University team led by Prof. Joon Ha Jung places 3rd in the PHM Society Data Challenge (Lecturer News, in Korean)'},
   url: 'https://www.lecturernews.com/news/articleView.html?idxno=167154'}
];
