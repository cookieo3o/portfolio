/* 첫 번째 웨이브 */
const path = document.getElementById('wavePath01');

let t = 0;

//복합 파형 (핵심)
function wave(v, amp, offset = 0) {
  return Math.sin(v + offset) * amp +
         Math.sin((v + offset) * 0.5) * (amp * 0.6);
}

function animateWave() {
  t += 0.012; //살짝 빠르게

  //위쪽 커브 (더 크게 출렁)
  const x1 = 133.846;
  const y1 = 13.814 + wave(t, 14);
  const x2 = 195.604;
  const y2 = wave(t, 16, 1);
  const x = 225;
  const y = 0;

  //아래쪽 커브 (잔잔하게)
  const bx1 = 0;
  const by1 = 167.442 + wave(t, 9, 2);
  const bx2 = 18.956;
  const by2 = 150.698 + wave(t, 8, 3);
  const bx = 52.7473;
  const by = 140.233 + wave(t, 7, 4);

  const cx1 = 93.1319;
  const cy1 = 127.725 + wave(t, 6, 5);
  const cx2 = 110.11;
  const cy2 = 124.326 + wave(t, 6, 6);
  const cx = 121.978;
  const cy = 69.0698;

  const newPath = `
    M121.978 69.0698
    C${x1} ${y1} ${x2} ${y2} ${x} ${y}
    V240
    H0
    C${bx1} ${by1} ${bx2} ${by2} ${bx} ${by}
    C${cx1} ${cy1} ${cx2} ${cy2} ${cx} ${cy}
    Z
  `;

  path.setAttribute('d', newPath);
  requestAnimationFrame(animateWave);
}

animateWave();


/* 두 번째 웨이브 */
const path2 = document.getElementById('wavePath02');

let t2 = 0;

function wave(v, amp, offset = 0) {
  //복합 파형 (넘실거림 핵심)
  return Math.sin(v + offset) * amp + Math.sin((v + offset) * 0.5) * (amp * 0.6);
}

function animateWave2() {
  t2 += 0.012; //살짝 빠르게

  //상단 물결 (크게 출렁)
  const x1 = 123.969;
  const y1 = 16.6919 + wave(t2, 14);
  const x2 = 39.978;
  const y2 = wave(t2, 16, 1);
  const x = 0;
  const y = 0;

  //하단 오른쪽 물결
  const bx1 = 306;
  const by1 = 202.326 + wave(t2, 10, 2);
  const bx2 = 280.22;
  const by2 = 182.093 + wave(t2, 9, 3);
  const bx = 234.264;
  const by = 169.448 + wave(t2, 8, 4);

  const cx1 = 179.341;
  const cy1 = 154.335 + wave(t2, 7, 5);
  const cx2 = 156.251;
  const cy2 = 150.227 + wave(t2, 6, 6);
  const cx = 140.11;
  const cy = 83.4593;

  const newPath = `
    M140.11 83.4593
    C${x1} ${y1} ${x2} ${y2} ${x} ${y}
    V290
    H306
    C${bx1} ${by1} ${bx2} ${by2} ${bx} ${by}
    C${cx1} ${cy1} ${cx2} ${cy2} ${cx} ${cy}
    Z
  `;

  path2.setAttribute('d', newPath);
  requestAnimationFrame(animateWave2);
}

animateWave2();


/* 탭 버튼 */
const tabs = document.querySelectorAll('.tab');
const contents = document.querySelectorAll('.project-card-wrap');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {

    //탭 active 제거
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    //모든 콘텐츠 숨기기
    contents.forEach(content => {
      content.classList.remove('active');
   });

    //클릭한 탭에 맞는 콘텐츠 보여주기
    const target = tab.getAttribute('data-target');
    document.getElementById(target).classList.add('active');
 });
});


/* 팝업 배열 */
const projects = [
  {
    title: "국립공원단 리뉴얼",
    team: "1명",
    period: "20일",
    workType: "웹 - 반응형 구현",
    development: "전체 페이지 퍼블리싱 \n JavaScript 인터랙션 구현 \n 반응형 웹 구현",
    design: "전체 UI 디자인 \n 레이아웃 및 컬러 기획",
    workPoint: "브랜드의 정체성을 유지하면서 직관적인 UI와 편리한 사용자 경험 구현에 중점",
    image: "./image/popup-project01.png",
    buttons: [
      { text: "기획서", url: "https://www.figma.com/design/Ui8qBzNovI6ykrwsKE71ma/%EB%A6%AC%EB%89%B4%EC%96%BC?node-id=0-1&t=pplHimV6iWnsMijq-1" },
      { text: "사이트 바로가기", url: "https://cookieo3o.github.io/national-park/", class: "site-shortcut" },
      { text: "GitHub", url: "https://github.com/cookieo3o/national-park" },
      { text: "Figma", url: "https://www.figma.com/design/Ui8qBzNovI6ykrwsKE71ma/%EB%A6%AC%EB%89%B4%EC%96%BC?node-id=0-1&t=pplHimV6iWnsMijq-1" }
    ]
  },
  {
    title: "닌텐도 리뉴얼",
    team: "4명",
    period: "30일",
    workType: "웹 - 반응형 구현",
    development: "메인 페이지 SOFTWARE·VIDEO·STORE 구현 \n 서브 페이지 SOFTWARE(커비)·PLAY VIDEO·고객지원(스위치 1) 구현",
    design: "메인 페이지 NEWS·SOFTWARE 디자인 \n 서브 페이지 SOFTWARE(커비)·PLAY VIDEO·고객지원(스위치 1) 디자인 \n 전체 프로젝트 기획서 디자인",
    workPoint: "팀원들과 다양한 아이디어를 공유하고 조율하며 사용자 경험을 고려한 직관적인 페이지 구조 개선에 중점",
    image: "./image/popup-project02.png",
    buttons: [
      { text: "기획서", url: "https://www.figma.com/deck/2hkRy8kETUx1tDq8r8znSL/%EB%8B%8C%ED%85%90%EB%8F%84-%EA%B8%B0%ED%9A%8D%EC%84%9C?node-id=1-186" },
      { text: "사이트 바로가기", url: "https://github.com/cookieo3o/nintendo-renwal/", class: "site-shortcut" },
      { text: "GitHub", url: "https://cookieo3o.github.io/nintendo-renewal/" },
      { text: "Figma", url: "https://www.figma.com/design/SsP6DWrFjImVIl5autmaDN/%EC%97%90%EC%8A%A4%ED%8C%8C-%EB%8B%8C%ED%85%90%EB%8F%84%EB%A6%AC%EB%89%B4%EC%96%BC?node-id=0-1&t=68126yaI9kY6Y6bp-1" }
    ]
  },
  {
    title: "그라운드 시소 리뉴얼",
    team: "1명",
    period: "20일",
    workType: "웹 - 반응형 미구현",
    development: "메인 페이지 퍼블리싱 \n JavaScript 인터랙션 구현",
    design: "전체 UI 디자인 및 레이아웃 구성 \n 브랜드 아이덴티티를 반영한 로고 리디자인 \n 브랜드 컬러 기획 및 메인 비주얼 설계",
    workPoint: "브랜드의 정체성과 전시 콘텐츠의 특성을 시각적으로 표현하고 시선이 집중되는 메인 비주얼과 일관된 디자인 구성에 중점",
    image: "./image/popup-project03.png",
    buttons: [
      { text: "웹 스타일 가이드", url: "https://cookieo3o.github.io/siso/style%20guide.pdf" },
      { text: "사이트 바로가기", url: "https://cookieo3o.github.io/siso/", class: "site-shortcut" }
    ]
  },
  {
    title: "세븐틴 리뉴얼",
    team: "1명",
    period: "20일",
    workType: "웹 - 반응형 미구현",
    development: "앨범 콘셉트를 반영한 웹 페이지 퍼블리싱 \n JavaScript 인터랙션 구현",
    design: "8th MINI ALBUM 콘셉트 기반 전체 UI 디자인 \n 앨범 커버에 어울리는 컬러 톤 기획 \n 음악 콘셉트를 반영한 비주얼 무드 구성",
    workPoint: "수록곡 Ready to Love의 음악적 분위기를 시각 요소로 해석하고 앨범 콘셉트와 조화를 이루는 컬러 및 비주얼 구성에 중점",
    image: "./image/popup-project04.png",
    buttons: [
      { text: "사이트 바로가기", url: "https://cookieo3o.github.io/seventeen/", class: "site-shortcut" }
    ]
  },
  {
    title: "쇼핑몰 상세 페이지 디자인",
    team: "1명",
    period: "5일",
    workType: "제품 상세 페이지 디자인",
    design: "브랜드 특성을 반영한 상세페이지 리디자인 \n 정보 전달을 위한 레이아웃 및 콘텐츠 구조 재구성 \n 벡터 요소 직접 제작",
    workPoint: "기존 공장형 디자인에서 벗어나 브랜드의 특성을 살리고 핵심 정보가 직관적으로 전달될 수 있는 구성과 시각적 완성도에 중점",
    image: "./image/popup-project05.png"
  },
  {
    title: "우무 리브랜딩",
    team: "1명",
    period: "5일",
    workType: "리브랜딩",
    design: "UMU 이니셜을 활용한 로고 디자인 \n 브랜드의 귀엽고 친근한 이미지 반영 \n 다양한 매체 활용을 고려한 로고 응용 및 확장성 설계",
    workPoint: "UMU 이니셜에 브랜드의 의미를 담아 차별화된 아이덴티티를 구축하고 다양한 매체에서도 일관되게 활용할 수 있는 로고 디자인에 중점",
    image: "./image/popup-project06.png",
    buttons: [
      { text: "기획서", url: "https://cookieo3o.github.io/siso/umu%20style%20guide.pdf" }
    ]
  },
  {
    title: "인트로 디자인",
    team: "1명",
    period: "인트로 당 5시간",
    workType: "교육 콘텐츠 인트로",
    design: "교육 콘텐츠 특성을 반영한 인트로 화면 디자인 \n 각 과목에 분위기를 고려한 컬러 및 레이아웃 구성 \n 가독성과 포인트를 높인 타이포그래피 및 제목 디자인",
    workPoint: "각 학습 콘텐츠에 적합한 분위기를 유지하고 정보의 명확한 전달을 위해 가독성과 타이포그래피의 시각적 균형을 고려하여 디자인에 중점",
    image: "./image/popup-project07.png"
  },
  {
    title: "인트로 비디오 제작",
    team: "1명",
    period: "5시간",
    workType: "교육 콘텐츠 인트로 영상",
    development: "After Effects를 활용한 인트로 영상 제작 \n 화면 전환 및 모션 효과 구현",
    design: "교육 콘텐츠 특성을 반영한 영상 비주얼 구성 \n 차분한 분위기를 고려한 모션 스타일 및 화면 연출",
    workPoint: "과하지 않으면서도 정적이지 않은 움직임을 구현하고 자연스러운 화면 흐름과 모션 타이밍 조절에 중점",
    image: "./image/한글 인트로.mp4"
  },
  {
    title: "레고 스토어",
    team: "1명",
    period: "10일",
    workType: "전자상거래 플랫폼 코딩",
    development: "전자상거래 플랫폼 페이지 퍼블리싱 \n JavaScript를 활용한 기능 구현 \n 반응형 웹 구현",
    design: "전체 페이지 UI 디자인 \n 레이아웃 및 컬러 기획 \n 상품 이미지 및 시각 요소 구성",
    workPoint: "시맨틱 태그를 활용한 구조 설계와 JavaScript의 기본 동작 원리를 이해하고 반응형 전자상거래 플랫폼 구현에 중점",
    image: "./image/popup-project09.png",
    buttons: [
      { text: "사이트 바로가기", url: "https://cookieo3o.github.io/lego-shop/", class: "site-shortcut" },
      { text: "GitHub", url: "https://github.com/cookieo3o/lego-shop" }
    ]
  },
  {
    title: "BOOK STORE",
    team: "1명",
    period: "25일",
    workType: "리엑트 구현 및 학습",
    development: "React 기반 페이지 구현 \n 컴포넌트를 활용한 UI 구성 \n JavaScript를 활용한 기능 구현",
    design: "전체 페이지 UI 디자인 \n 레이아웃 및 컬러 구성 \n 시각 요소 디자인성",
    workPoint: "React의 기본 구조와 컴포넌트 개념을 이해하고 디자인과 기능 구현을 병행하며 이해하고 학습하는데 중점",
    image: "./image/popup-project10.png",
    buttons: [
      { text: "사이트 바로가기", url: "https://69b8e0cf2f6e526d0106d4fa--bookstore-renewal.netlify.app/", class: "site-shortcut" }
    ]
  }
];


/* 팝업 요소 */
const popup = document.getElementById('popup');
const closeBtn = document.querySelector('.popup-close');
const cards = document.querySelectorAll('.project-card');

const popupMediaWrap = document.querySelector('.popup-left');
const popupTitle = document.querySelector('.popup-title');
const popupDescTxt = document.querySelectorAll('.popup-desc-txt');
const popupDevelopment = document.querySelectorAll('.popup-explain-text')[0];
const popupDesign = document.querySelectorAll('.popup-explain-text')[1];
const popupWorkPoint = document.querySelectorAll('.popup-explain-text')[2];
const buttonBox = document.querySelector('.button-box');


/* 팝업 열기 함수 (공통) */
function openPopupById(id) {
  const data = projects[id];
  if (!data) return;

/* 왼쪽 미디어 */
  popupMediaWrap.innerHTML = '';

  if (data.image.endsWith('.mp4')) {
    const video = document.createElement('video');
    video.src = data.image;
    video.autoplay = true;
    video.loop = false;
    video.muted = true;
    video.playsInline = true;
    video.controls = true;
    popupMediaWrap.appendChild(video);
 } else {
    const img = document.createElement('img');
    img.src = data.image;
    popupMediaWrap.appendChild(img);
 }

 /* 기본 정보 */
  popupTitle.textContent = data.title;
  popupDescTxt[0].textContent = data.team;
  popupDescTxt[1].textContent = data.period;
  popupDescTxt[2].textContent = data.workType;

/* 설명 */
//개발
const developmentLines = (data.development || '').split('\n');

popupDevelopment.innerHTML = developmentLines
  .filter(line => line.trim() !== '')
  .map(line => `<p>${line}</p>`)
  .join('');

//디자인
const designLines = (data.design || '').split('\n');

popupDesign.innerHTML = designLines
  .filter(line => line.trim() !== '')
  .map(line => `<p>${line}</p>`)
  .join('');

//작업 포인트
const workPointLines = (data.workPoint || '').split('\n');
  
popupWorkPoint.innerHTML = workPointLines
  .filter(line => line.trim() !== '')
  .map(line => `<p>${line}</p>`)
  .join('');
  
//내용이 없는 영역 숨기기
document.querySelectorAll('.popup-explain').forEach(section => {
  const text = section.querySelector('.popup-explain-text');

  section.style.display = text.textContent.trim() ? '' : 'none';
});

/* 버튼 */
buttonBox.innerHTML = '';

const buttonWrap = document.querySelector('.popup-button-wrap');
const explainWrap = document.querySelector('.popup-explain-wrap');
const popupRight = document.querySelector('.popup-right');

if (data.buttons && data.buttons.length > 0) {
  buttonWrap.style.display = '';

  //기존 설명 영역 스타일 복원
  explainWrap.style.flex = '';
  explainWrap.style.minHeight = '';
  explainWrap.style.maxHeight = '';
  explainWrap.style.height = '';

  data.buttons.forEach(btn => {
    const button = document.createElement('button');
    button.className = `popup-btn ${btn.class ? btn.class : ''}`;
    button.textContent = btn.text;

    button.addEventListener('click', (e) => {
      e.stopPropagation();
      if (btn.url) window.open(btn.url);
    });

    buttonBox.appendChild(button);
  });
} else {
  buttonWrap.style.display = 'none';

  //설명 영역이 남은 공간을 채우도록 설정
  popupRight.style.display = 'flex';
  popupRight.style.flexDirection = 'column';

  explainWrap.style.flex = '1 1 auto';
  explainWrap.style.minHeight = '0';
  explainWrap.style.maxHeight = 'none';
  explainWrap.style.height = 'auto';
}

  /* 팝업 열기 */
  popup.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  document.documentElement.style.overflow = 'hidden';
}

/* 팝업 열렸을 때 배경 스크롤 차단 */
function preventBackgroundScroll(e) {
  if (popup.style.display === 'flex' && !popup.contains(e.target)) {
    e.preventDefault();
  }
}

//마우스 휠 차단
window.addEventListener('wheel', preventBackgroundScroll, {
  passive: false
});

//터치 스크롤 차단
window.addEventListener('touchmove', preventBackgroundScroll, {
  passive: false
});

/* 카드 클릭 → 팝업 */
cards.forEach(card => {
  card.addEventListener('click', () => {
    openPopupById(card.dataset.id);
 });
});


/* 팝업 닫기 */
function closePopup() {
  popup.style.display = 'none';

  document.body.style.overflow = '';
  document.documentElement.style.overflow = '';
}

closeBtn.addEventListener('click', closePopup);

popup.addEventListener('click', (e) => {
  if (e.target === popup) closePopup();
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closePopup();
});


/* 모바일 메뉴 */
const toggleBtn = document.querySelector('.toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-menu a');

let menuOpen = false;

toggleBtn.addEventListener('click', () => {
  menuOpen = !menuOpen;

  toggleBtn.classList.toggle('active');
  mobileMenu.classList.toggle('active');
  document.body.classList.toggle('menu-open', menuOpen);
});


/* 모바일 메뉴 → 팝업 열기 */
mobileLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();

    const id = link.dataset.id;
    openPopupById(id);

    //메뉴 닫기
    mobileMenu.classList.remove('active');
    toggleBtn.classList.remove('active');
    document.body.classList.remove('menu-open');
 });
});