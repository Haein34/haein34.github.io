/*
  이해인 교수 홈페이지 — 논문 목록
  최신 논문이 위로 오도록 적습니다. 번호(J32, C14 …)는 위에서부터 자동으로 매겨집니다.

    type     "journal" (학술지) 또는 "conference" (학술대회)
    topic    "crypto" (Crypto & finance), "esg" (ESG), "society" (AI & society)
    year     연도 (왼쪽 연도 목록에서 묶이는 기준)
    authors  저자 전체. "Lee, H."는 자동으로 굵게 표시
    title    논문 제목
    venue    학술지 또는 학술대회 이름
    details  권(호), 페이지 또는 논문 번호 (없으면 "")
    doi      DOI (없으면 ""). 있으면 DOI 버튼이 생깁니다
    note     색인·JCR 정보 (없으면 ""). 여기 적힌 Q1~Q4, "Top 3.1%"를 읽어 등급 배지를 자동으로 붙입니다
    map_text (선택) 한글 제목 논문의 영문 번역. 논문 지도 위치 계산에만 쓰입니다
*/
window.PUBLICATIONS = [
  /* ---------- 2026 ---------- */
  {
    type: "conference", topic: "society", year: 2026,
    authors: "Yeo, S. & Lee, H.",
    title: "데이터 파생 주기 토큰의 시계열 트랜스포머 융합 방식 비교",
    map_text: "Comparison of fusion methods for data-derived periodic tokens in time-series transformers",
    venue: "2026 한국소프트웨어종합학술대회 (KSC 2026)",
    details: "",
    doi: "",
    note: ""
  },
  {
    type: "conference", topic: "society", year: 2026,
    authors: "Jeon, S., Tae, H. & Lee, H.",
    title: "기준 감정 궤적 기반의 정서지원 대화형 AI 아키텍처",
    map_text: "Emotional support conversational AI architecture based on reference emotion trajectories",
    venue: "2026 한국소프트웨어종합학술대회 (KSC 2026)",
    details: "",
    doi: "",
    note: ""
  },
  {
    type: "conference", topic: "esg", year: 2026,
    authors: "No, A., Kim, B. & Lee, H.",
    title: "시계열 딥러닝 기반 하천 수위 예측 및 홍수 위험도 평가 프레임워크 개발",
    map_text: "Time-series deep learning framework for river water level prediction and flood risk assessment",
    venue: "2026 한국소프트웨어종합학술대회 (KSC 2026)",
    details: "",
    doi: "",
    note: ""
  },
  {
    type: "journal", topic: "crypto", year: 2026,
    authors: "Jung, H. S., & Lee, H.",
    title: "Discourse Frames and Their Temporal Associations with Media Attention under Technological Uncertainty: Evidence from Bitcoin–Quantum Discourse",
    venue: "Humanities & Social Sciences Communications",
    details: "Accepted",
    doi: "10.1057/s41599-026-09741-0",
    note: "SSCI, AHCI, JCR 2025 IF=4.8, Top 3.1% Q1 in Social Sciences, Interdisciplinary"
  },
  {
    type: "journal", topic: "esg", year: 2026,
    authors: "Lee, H. & Jung, H. S.",
    title: "Mapping Research at the Intersection of ESG and CSR: A Systematic Bibliometric Review and Thematic Synthesis",
    venue: "Journal of Sustainability",
    details: "2(2)",
    doi: "10.55845/yzgqd363",
    note: "Scopus"
  },
  {
    type: "journal", topic: "crypto", year: 2026,
    authors: "Jung, H. S., Che, S., & Lee, H.",
    title: "An Empirical Multi-Platform Analysis of Web 3.0 Discourse Using Comparative Topic Modeling and UTAUT2 Mapping",
    venue: "KSII Transactions on Internet & Information Systems",
    details: "20(10), 5345-5366",
    doi: "10.3837/tiis.2026.10.019",
    note: "SCIE, JCR 2025 IF=1.0 in Computer Science, Information Systems"
  },
  {
    type: "journal", topic: "crypto", year: 2026,
    authors: "Jung, H. S., & Lee, H.",
    title: "Tokenized Gold and Market Closures: Evidence on Information Transmission across Trading Infrastructures",
    venue: "Sage Open",
    details: "16(4)",
    doi: "10.1177/21582440261504102",
    note: "SSCI, JCR 2025 IF=2.4 in Q1 in Social Sciences, Interdisciplinary"
  },
  {
    type: "conference", topic: "crypto", year: 2026,
    authors: "Chang, H., Han, M., Lee, H. (Co-corresponding) & Jung, H. S.",
    title: "비트코인 거래전략에서 조건부 진입 적용에 따른 성과 변화 분석",
    map_text: "Performance changes from conditional entry in Bitcoin trading strategies",
    venue: "2026 KSII FALL Conference (2026년도 한국인터넷정보학회 추계학술발표대회)",
    details: "",
    doi: "",
    note: ""
  },
  {
    type: "journal", topic: "society", year: 2026,
    authors: "Jung, H. S., & Lee, H.",
    title: "The Governance-Experience Gap in Generative AI: A Cross-Level Analysis of Regulatory Frameworks and Interactional Frictions",
    venue: "International Journal of Human–Computer Interaction",
    details: "1-19",
    doi: "10.1080/10447318.2026.2719118",
    note: "SSCI, SCIE, JCR 2025 IF=6.1, Top 6.2% Q1 in Computer Science, Cybernetics; Ergonomics"
  },
  {
    type: "journal", topic: "crypto", year: 2026,
    authors: "Jung, H. S., & Lee, H.",
    title: "Evaluating Software Quality in Cryptocurrency Wallet Applications: A User-Centered Approach Using ISO/IEC 25010:2011 Quality Model",
    venue: "Systems",
    details: "14(9), 1078",
    doi: "10.3390/systems14091078",
    note: "SSCI, JCR 2025 IF=3.8, Q1 in Social Sciences, Interdisciplinary"
  },
  {
    type: "journal", topic: "society", year: 2026,
    authors: "Lee, H., Jung, H. S., & Park, K. C.",
    title: "Analyzing Korean Children's Speech Data for Early Childhood Educational Services: Age-Specific Insights from Text and Audio Analysis",
    venue: "Royal Society Open Science",
    details: "13(8), rsos252306",
    doi: "10.1098/rsos.252306",
    note: "SCIE, JCR 2025 IF=3.0, Q2 in Multidisciplinary Sciences"
  },
  {
    type: "journal", topic: "esg", year: 2026,
    authors: "Jung, H. S., Che, S., & Lee, H.",
    title: "LLM-Assisted and Rule-Based Assessment of ESG Disclosure Quality and Its Association with External ESG Ratings: Exploratory Evidence from S&P 500 Energy Firms",
    venue: "Sustainability",
    details: "18(13), 6882",
    doi: "10.3390/su18136882",
    note: "SSCI, SCIE, JCR 2025 IF=4.1 in Q2 in Environmental Studies"
  },
  {
    type: "conference", topic: "esg", year: 2026,
    authors: "Lee, H.",
    title: "Towards Unified ESG Reporting: A Multi-source Orchestration Framework",
    venue: "The 21st International Conference on Intelligent Computing (INTCOM 2026)",
    details: "",
    doi: "",
    note: ""
  },
  {
    type: "conference", topic: "esg", year: 2026,
    authors: "Lee, H.",
    title: "Compliance-Aware Prompting (CAP) Framework for Regulation-Grounded ESG Reporting",
    venue: "2026 Korean Association of Data Science Conference (2026 한국데이터사이언스학회 하계종합학술대회)",
    details: "",
    doi: "",
    note: ""
  },
  {
    type: "journal", topic: "society", year: 2026,
    authors: "Kang, C., Lee, H., & Kim, J. H.",
    title: "Semantic-Sentiment Fusion with Deep Learning: A Novel Framework for Hate Speech Detection",
    venue: "CMC-Computers Materials & Continua",
    details: "88(1), 56",
    doi: "",
    note: "SCIE, JCR 2024 IF=1.7 in Computer Science, Information Systems"
  },
  {
    type: "journal", topic: "society", year: 2026,
    authors: "Che, S., Zhu, M., Zhang, S., Jung, H. S., Lee, H., Wang, Z., & Miller, L.",
    title: "Simulating the people's voice: Leveraging algorithmic fidelity to assess ChatGPT's performance in modeling public opinion on Chinese government policies",
    venue: "Information Processing & Management",
    details: "63(3), 104567",
    doi: "10.1016/j.ipm.2025.104567",
    note: "SSCI, SCIE, JCR 2024 IF=6.9, Top 5.1% Q1 in Computer Science, Information Systems; Information Science & Library Science"
  },
  {
    type: "journal", topic: "crypto", year: 2026,
    authors: "Jung, H. S. & Lee, H.",
    title: "Explainable zero-shot trading using multi-agent LLM architecture: A backtested approach for Bitcoin price",
    venue: "Information Processing & Management",
    details: "63(2), 104466",
    doi: "10.1016/j.ipm.2025.104466",
    note: "SSCI, SCIE, JCR 2024 IF=6.9, Top 5.1% Q1 in Computer Science, Information Systems; Information Science & Library Science"
  },
  /* ---------- 2025 ---------- */
  {
    type: "journal", topic: "crypto", year: 2025,
    authors: "Jung, H. S., & Lee, H.",
    title: "Bitcoin Research in Business and Economics: A Bibliometric and Topic Modeling Review",
    venue: "FinTech",
    details: "4(4), 68",
    doi: "10.3390/fintech4040068",
    note: "Scopus"
  },
  {
    type: "journal", topic: "society", year: 2025,
    authors: "Jung, H. S., Lee, H., Ko, Y., Kim, Y., Choi, S. & Park, K. C.",
    title: "Latent Profiles and Regression-Based Analysis of Socio-Emotional Development: Evidence from Longitudinal Data and Interpretable Machine Learning",
    venue: "Journal of Korea Multimedia Society",
    details: "28(9), 1339-1357",
    doi: "10.9717/kmms.2025.28.9.1339",
    note: "KCI"
  },
  {
    type: "journal", topic: "society", year: 2025,
    authors: "Jung, H. S., Lee, H. (Co-First) & Park, K. C.",
    title: "Analysis of UX Elements in Educational Applications for Young Children and Implementation of ISO/IEC 25010 Framework",
    venue: "Sage Open",
    details: "15(3)",
    doi: "10.1177/21582440251377385",
    note: "SSCI, JCR 2024 IF=2.0, Q1 in Social Sciences, Interdisciplinary"
  },
  {
    type: "journal", topic: "crypto", year: 2025,
    authors: "Jung, H. S., Lee, H. (Co-First) & Kim, J. H.",
    title: "Detecting Bitcoin Sentiment: Leveraging Language Model Applications in Sentiment Analysis for Bitcoin Price Prediction",
    venue: "Neural Processing Letters",
    details: "57, 77",
    doi: "10.1007/s11063-025-11787-1",
    note: "SCIE, JCR 2024 IF=2.8, Q3 in Computer Science, Artificial Intelligence"
  },
  {
    type: "conference", topic: "society", year: 2025,
    authors: "Jung, H. S., Lee, H. & Park, K. C.",
    title: "Proposal for a Korean Harmful Language Dataset and Automatic Filtering Framework to Support Socio-Emotional Development in Young Children",
    venue: "2025 Korean Association of Data Science Conference (2025 한국데이터사이언스학회 춘계종합학술대회)",
    details: "",
    doi: "",
    note: ""
  },
  {
    type: "conference", topic: "society", year: 2025,
    authors: "Lee, H., Jung, H. S. & Park, K. C.",
    title: "Analyzing Learning Patterns and Socio-Emotional Interactions in AI-Based Early Childhood Education",
    venue: "2025 KSII SPRING Conference (2025년도 한국인터넷정보학회 춘계학술발표대회)",
    details: "",
    doi: "",
    note: ""
  },
  {
    type: "conference", topic: "crypto", year: 2025,
    authors: "Jung, H. S. & Lee, H.",
    title: "Analyzing the Price Synchronization Between Bitcoin and ESG-Friendly Cryptocurrencies",
    venue: "2025 KSII SPRING Conference (2025년도 한국인터넷정보학회 춘계학술발표대회)",
    details: "",
    doi: "",
    note: ""
  },
  {
    type: "journal", topic: "esg", year: 2025,
    authors: "Lee, H., Kim, J. H. & Jung, H. S.",
    title: "ESG-KIBERT: A New Paradigm in ESG Evaluation Using NLP and Industry-Specific Customization",
    venue: "Decision Support Systems",
    details: "193, 114440",
    doi: "10.1016/j.dss.2025.114440",
    note: "SCIE, JCR 2023 IF=6.7, Top 8% Q1 in Operations Research & Management Science; Computer Science, Artificial Intelligence"
  },
  {
    type: "journal", topic: "esg", year: 2025,
    authors: "Lee, H., Kim, J. H. & Jung, H. S.",
    title: "From corporate earnings calls to social impact: Exploring ESG signals in S&P 500 ESG index companies through transformer-based models",
    venue: "Journal of Cleaner Production",
    details: "501, 145320",
    doi: "10.1016/j.jclepro.2025.145320",
    note: "SCIE, JCR 2023 IF=9.8, Top 6% Q1 in Environmental Sciences"
  },
  {
    type: "journal", topic: "society", year: 2025,
    authors: "Jung, H. S., Kim, J. H. & Lee, H.",
    title: "Refining the Prediction of User Satisfaction on Chat-based AI Applications with Unsupervised Filtering of Rating-Text Inconsistencies",
    venue: "Royal Society Open Science",
    details: "12(2), 241687",
    doi: "10.1098/rsos.241687",
    note: "SCIE, JCR 2023 IF=2.9, Q1 in Multidisciplinary Sciences"
  },
  /* ---------- 2024 ---------- */
  {
    type: "journal", topic: "crypto", year: 2024,
    authors: "Jung, H. S., Kim, J. H. & Lee, H.",
    title: "Decoding Bitcoin: leveraging macro- and micro-factors in time series analysis for price prediction",
    venue: "PeerJ Computer Science",
    details: "10, e2314",
    doi: "10.7717/peerj-cs.2314",
    note: "SCIE, JCR 2023 IF=3.5, Q1 in Computer Science, Theory & Methods"
  },
  {
    type: "journal", topic: "society", year: 2024,
    authors: "Jung, H. S., Lee, H. (Co-First), Woo, Y. S., Baek, S. Y., & Kim, J. H.",
    title: "Expansive Data, Extensive Model: Investigating discussion topics around LLM through Unsupervised Machine Learning in Academic Papers and News",
    venue: "PLoS One",
    details: "19(5), e0304680",
    doi: "10.1371/journal.pone.0304680",
    note: "SCIE, JCR 2022 IF=3.7, Q2 in Multidisciplinary Sciences"
  },
  {
    type: "journal", topic: "esg", year: 2024,
    authors: "Lee, H., Kim, J. H., & Jung, H. S.",
    title: "Deep-Learning-Based Stock Market Prediction Incorporating ESG Sentiment and Technical Indicators",
    venue: "Scientific Reports",
    details: "14, 10262",
    doi: "10.1038/s41598-024-61106-2",
    note: "SCIE, JCR 2022 IF=4.6, Q2 in Multidisciplinary Sciences"
  },
  {
    type: "journal", topic: "esg", year: 2024,
    authors: "Lee, H., Jung, H. S., Park, H., & Kim, J. H.",
    title: "CORRECT? CORECT!: Classification of ESG Ratings with Earnings Call Transcript",
    venue: "KSII Transactions on Internet & Information Systems",
    details: "18(4), 1090-1100",
    doi: "10.3837/tiis.2024.04.015",
    note: "SCIE, JCR 2022 IF=1.5 in Computer Science, Information Systems"
  },
  {
    type: "journal", topic: "esg", year: 2024,
    authors: "Lee, H., Lee, S. H., Park, H., Kim, J. H., & Jung, H. S.",
    title: "ESG2PreEM: Automated ESG Grade Assessment Framework Using Pre-Trained Ensemble Models",
    venue: "Heliyon",
    details: "10(4), e26404",
    doi: "10.1016/j.heliyon.2024.e26404",
    note: "SCIE, JCR 2022 IF=4.0, FWCI=6.77, Q2 in Multidisciplinary Sciences"
  },
  /* ---------- 2023 ---------- */
  {
    type: "journal", topic: "esg", year: 2023,
    authors: "Lee, K. N., Lee, H., Kim, J. H., Kim, Y., & Lee, S. H.",
    title: "Comparing Social Media and News Articles on Climate Change: Different Viewpoints Revealed",
    venue: "KSII Transactions on Internet & Information Systems",
    details: "17(11), 2966-2986",
    doi: "10.3837/tiis.2023.11.004",
    note: "SCIE, JCR 2022 IF=1.5 in Computer Science, Information Systems"
  },
  {
    type: "journal", topic: "crypto", year: 2023,
    authors: "Jung, H. S., Lee, H., & Kim, J. H.",
    title: "Unveiling Cryptocurrency Conversations: Insights from Data Mining and Unsupervised Learning across Multiple Platforms",
    venue: "IEEE Access",
    details: "11, 130573-130583",
    doi: "10.1109/ACCESS.2023.3334617",
    note: "SCIE, JCR 2022 IF=3.9, Q2 in Computer Science, Information Systems"
  },
  {
    type: "journal", topic: "society", year: 2023,
    authors: "Lee, H., Jung, H. S., Lee, S. H., & Kim, J. H.",
    title: "Robust Sentiment Classification of Metaverse Services Using a Pre-trained Language Model with Soft Voting",
    venue: "KSII Transactions on Internet and Information Systems",
    details: "17(9), 2334-2347",
    doi: "10.3837/tiis.2023.09.002",
    note: "SCIE, JCR 2022 IF=1.5 in Computer Science, Information Systems"
  },
  {
    type: "conference", topic: "esg", year: 2023,
    authors: "Lee, H., Jung, H. S., Park, H., & Kim, J. H.",
    title: "Revolutionizing ESG Evaluation: A Study on the Potential of Earnings Call Transcript Data",
    venue: "The 18th Asia Pacific International Conference on Information Science and Technology (APIC-IST 2023)",
    details: "",
    doi: "",
    note: ""
  },
  {
    type: "conference", topic: "crypto", year: 2023,
    authors: "Jung, H. S., Lee, H., & Kim, J. H.",
    title: "LSTM-based Prediction of Bitcoin Prices Using Technical Indicators, Sentiment Analysis, and Google Trends",
    venue: "The 18th Asia Pacific International Conference on Information Science and Technology (APIC-IST 2023)",
    details: "",
    doi: "",
    note: ""
  },
  {
    type: "journal", topic: "esg", year: 2023,
    authors: "Lee, H., Lee, S. H., Lee, K. R., & Kim, J. H.",
    title: "ESG Discourse Analysis Through BERTopic: Comparing News Articles and Academic Papers",
    venue: "Computers, Materials & Continua",
    details: "75(3), 6023-6037",
    doi: "10.32604/cmc.2023.039104",
    note: "SCIE, JCR 2021 IF=3.860, FWCI=2.36, Q2 in Computer Science, Information Systems"
  },
  {
    type: "conference", topic: "esg", year: 2023,
    authors: "Lee, H., Jung, H. S., Lee, S. H., & Kim, J. H.",
    title: "Improvement and Discussion on ESG Evaluation Criteria through Automated Text Analysis Techniques",
    venue: "2023 KSII SPRING Conference (2023년도 한국인터넷정보학회 춘계학술발표대회)",
    details: "",
    doi: "",
    note: ""
  },
  {
    type: "conference", topic: "society", year: 2023,
    authors: "Kim, M., Lee, H., Lee, S. H., & Kim, J. H.",
    title: "What rather than how: A DMR topic modeling analysis of news coverage on the British Museum",
    venue: "2023 IEEE International Conference on Big Data and Smart Computing (BigComp)",
    details: "167-173",
    doi: "10.1109/BigComp57234.2023.00036",
    note: ""
  },
  {
    type: "journal", topic: "crypto", year: 2023,
    authors: "Jung, H. S., Lee, S. H., Lee, H., & Kim, J. H.",
    title: "Predicting Bitcoin Trends Through Machine Learning Using Sentiment Analysis with Technical Indicators",
    venue: "Computer Systems Science and Engineering",
    details: "46(2), 2231-2246",
    doi: "10.32604/csse.2023.034466",
    note: "SCIE, JCR 2021 IF=4.397, Q1 in Computer Science, Hardware & Architecture"
  },
  /* ---------- 2022 ---------- */
  {
    type: "conference", topic: "crypto", year: 2022,
    authors: "Lee, H., Yu, D., Kim, J. H., & Park, H.",
    title: "Prediction of Corporate Bankruptcy with Machine Learning",
    venue: "2022 Korea Finance Association Fall Conference (2022년도 한국재무학회 추계학술대회: 산학협동세션)",
    details: "",
    doi: "",
    note: ""
  },
  {
    type: "journal", topic: "society", year: 2022,
    authors: "Shim, H., Kim, Y., Minton, G., Nan, D., Kim, Y., Lee, H., ... & Kim, J. H.",
    title: "Network analysis of open innovation in the era of the Fourth Industrial Revolution",
    venue: "Asian Journal of Technology Innovation",
    details: "30(3), 538-558",
    doi: "10.1080/19761597.2021.1905013",
    note: "SSCI, JCR 2021 IF=1.769 in Business"
  },
  {
    type: "journal", topic: "society", year: 2022,
    authors: "Lee, H., Lee, S. H., Nan, D., & Kim, J. H.",
    title: "Predicting User Satisfaction of Mobile Healthcare Services Using Machine Learning: Confronting the COVID-19 Pandemic",
    venue: "Journal of Organizational and End User Computing (JOEUC)",
    details: "34(6), 1-17",
    doi: "10.4018/JOEUC.300766",
    note: "SSCI, JCR 2021 IF=7.4, Q1 in Computer Science & Information Systems"
  },
  {
    type: "conference", topic: "society", year: 2022,
    authors: "Kim, J. H., Jung, H. S., Park, M. H., Lee, S. H., Lee, H., Kim, Y., & Nan, D.",
    title: "Exploring Cultural Differences of Public Perception of Artificial Intelligence via Big Data Approach",
    venue: "International Conference on Human-Computer Interaction (Springer, Cham)",
    details: "427-432",
    doi: "10.1007/978-3-031-06417-3_57",
    note: ""
  },
  {
    type: "conference", topic: "society", year: 2022,
    authors: "Kim, J. H., Lee, S. H., & Lee, H.",
    title: "A Dirichlet-Multinomial Regression Topic Model Analysis on the News data in Metaverse",
    venue: "2022 KSII SPRING Conference (2022년도 한국인터넷정보학회 춘계학술발표대회)",
    details: "",
    doi: "",
    note: ""
  },
  {
    type: "journal", topic: "society", year: 2022,
    authors: "Lee, S. H., Lee, H., & Kim, J. H.",
    title: "Enhancing the Prediction of User Satisfaction with Metaverse Service Through Machine Learning",
    venue: "Computers, Materials and Continua",
    details: "72(3), 4983-4997",
    doi: "10.32604/cmc.2022.027943",
    note: "SCIE, JCR 2020 IF=3.772, Q2 in Computer Science, Information Systems"
  },
  {
    type: "journal", topic: "society", year: 2022,
    authors: "Nan, D., Lee, H., Kim, Y., & Kim, J. H.",
    title: "My video game console is so cool! A coolness theory-based model for intention to use video game consoles",
    venue: "Technological Forecasting and Social Change",
    details: "176, 121451",
    doi: "10.1016/j.techfore.2021.121451",
    note: "SSCI, JCR 2020 IF=8.593, Q1 in Regional & Urban Planning"
  },
  /* ---------- 2021 ---------- */
  {
    type: "conference", topic: "society", year: 2021,
    authors: "Lee, H., & Kim, J. H.",
    title: "Exploring user experience via Bi-LSTM analysis and semantic network analysis: A case of mobile games",
    venue: "The 16th Asia Pacific International Conference on Information Science and Technology (APIC-IST 2021)",
    details: "",
    doi: "",
    note: ""
  }
];
