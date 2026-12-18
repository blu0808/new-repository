/* ─── i18n 사전 ─────────────────────────────────────────── */
const dict = {
  ko: {
    'nav.works':   'Works',
    'nav.media':   'Media',
    'nav.contact': 'Email',
    'hero.sub':    '시각예술가 · 포토그래퍼',
    'cat.albumCover': '앨범커버',
    'nav.projects': 'Projects',
    'ptag.book': '독립출판',
    'ptag.exhibition': '사진전',
    'ptag.workshop': '워크숍',
    'proj.book.quote': '"진짜 자유는 낯선 곳이 아니라, 나를 들여다보는 데서 온다."',
    'proj.book.title': '춤추는 독백',
    'proj.book.editions': '검정 — 한국어판 · 흰색 — 영문판',
    'proj.ex1.title': '여름을 준비하는 마음',
    'proj.ex1.meta': '2025.05 – 2025.06 · 원두서점 가산점',
    'proj.ex1.quote': '"떠올리기만 해도 미소가 지어지는 여름의 장면이 있나요?"',
    'proj.ex2.title': '일상의 여름',
    'proj.ex2.meta': '2025.07 – 2025.08 · 원두서점 신풍점',
    'proj.ex2.quote': '"특별한 여름은 멀리 있지 않다."',
    'proj.zine.title': '치기어린마음 #1~#8',
    'proj.zine.meta': '2025 · Childlike Heart Series #1~#8',
    'proj.zine.quote': '"숨기고 싶은 감정들을 꺼내 놓은 전시."',
    'proj.zine.desc': '고통과 흔들림을 숨기지 않고 손그림으로 그린 소책자 시리즈예요. 앞면은 한국어, 뒷면은 번체 중국어와 영어로 쓴 반반 구성의 수제 중철제본으로, 서로 다른 언어의 감정이 한 권 안에서 마주 보며 이어져요.',
    'proj.famzine.title': '손가락 두마디 진',
    'proj.famzine.quote': '"설명하지 않으면, 가족사진인 줄 모를 책."',
    'proj.famzine.desc': '부모님을 찍은 사진을 크게 출력해서 필요한 부분만 크롭하고, 중철 제본으로 묶었어요. 설명하지 않으면 가족사진인지 모를 만큼 사적인 장면만 남겼는데, 그래서 오히려 누구나 편하게 볼 수 있는 진이 됐어요.',
    'proj.playground.title': '그림책 놀이터',
    'proj.playground.quote': '"잘 그리지 않아도 괜찮은, 함께 만드는 나만의 작은 책."',
    'proj.playground.desc': '그림에 대한 부담 없이, 누구나 가볍게 자신의 이야기를 작은 책으로 만들어보는 워크숍이에요. \'가르치는 수업\'이 아니라 \'함께 노는 시간\'을 목표로, 매주 미니진·팝업진·인피니티진처럼 다른 제본과 접기 방법을 시도했어요. 그 안에서 각자의 감정과 일상을 그림과 글로 풀어냈고요. 두 달간의 정규 회차와 11월 앵콜 회차까지 무사히 마쳤고, 혼자가 아니라 함께 만들 때 더 좋은 것들이 나온다는 걸 다시 확인했어요.',
    'proj.doyoulikeadog.title': '개를 좋아하세요? 새를 좋아하세요?',
    'proj.doyoulikeadog.quote': '"지그재그로 접어 하나로 이은, 두 권의 이야기."',
    'proj.doyoulikeadog.desc': '개 이야기와 새 이야기, 두 권을 지그재그로 접어 하나로 이어 붙인 미니 진이에요. 키링에 매달 수 있을 만큼 작게 만들었고, 양쪽 표지를 각각 넘기면 가운데에서 두 이야기가 만나요. 창밖에 한 마리, 또 한 마리, 개(혹은 새)가 늘어나며 짖는(지저귀는) 소리도 함께 쌓여가다가, 마지막엔 포근한 잠으로 마무리돼요.',
    'proj.coloringzine.title': '개새진',
    'proj.coloringzine.quote': '"뜯어내고 색칠하면서 완성해가는 컬러링 진."',
    'proj.coloringzine.desc': '개와 새, 두 가지 동물만 선으로 그린 컬러링 진이에요. 산책 드로잉 진처럼 절취선을 따라 한 장씩 뜯어내고, 그 위에 원하는 색을 칠하면서 완성해 나가요. 이번에는 표지도 따로 만들어서 한 권의 책으로 묶었어요. 선 위에 당신만의 색을 더해 보세요.',
    'proj.walkzine.title': '산책 드로잉 진',
    'proj.walkzine.quote': '"접고, 뜯고, 넘기고, 칠하는 만큼 완성되는 진."',
    'proj.walkzine.desc': '집 앞 천변을 산책하며 그린 라인드로잉을 링 제본으로 묶고, 장마다 절취선을 냈어요. 가만히 보기만 하는 책이 아니라, 한 장씩 뜯어내고 그 위에 색을 칠하면서 완성해가는 드로잉 진이에요. 당신의 손끝으로 산책의 기록을 새로 그려보세요.',
    'proj.fukuoka.title': '후쿠오카 엽서북',
    'proj.fukuoka.quote': '"넘기고 펼치고 접는, 보는 방법이 정해지지 않은 사진 진."',
    'proj.fukuoka.desc': '후쿠오카에서 찍은 사진으로 엽서북을 만들었어요. 실로 엮고 표지를 겹쳐 덮었어요. 종이 뒷부분을 조금 더 길게 잘라서 책장을 넘기면 뒤쪽이 펼쳐지고 접혀요. 앞에서부터 넘겨도 되고, 펼쳐서 뒤에서부터 봐도 되고, 보는 방법이 하나로 정해져 있지 않아요.',
    'proj.book.desc': '어느 날, 제 삶에 정작 제가 없다는 걸 깨달았어요. \'나는 누구일까\' 라는 질문을 안고, 아무것도 기대지 않고 아무 요구에도 얽매이지 않는 곳에서 진짜 나를 찾아보기로 했어요. 대륙을 넘나드는 기차 안에서, 런던의 게이 클럽에서, 스위스의 자연 속에서, 베를린 퀴어 퍼레이드 속에서. 100일 동안 떠오른 생각들을 짧은 글로 엮었어요. 불안하고 공허한 순간도 있었지만, 그래도 계속 나아갔어요. 혼자였던 이야기들이 이제 춤을 추기 시작해요. 당신의 이야기도 함께 흘러가길 바라요.',
    'proj.ex1.desc': '한낮의 나른함, 멀리서 불어오는 산들바람, 호수 어디선가 들려오는 웃음소리. 2024년 베를린에서 만난 여름의 풍경과 마음을 사진으로 담았어요. 바다가 없어도 공원에서 선탠을 하고, 호수에 발을 담그며 여름을 즐기는 사람들처럼, 일상 속에서 여름을 누리는 평화로운 장면들이 오래 기억에 남았어요. 무르익는 초록과 함께 다가오는 여름, 당신에게도 그런 기억이 생기면 좋겠어요.',
    'proj.ex2.desc': '여름휴가는 언제부터 멀리 떠나는 일이 되었을까요. 저도 낯선 풍경 속에 들어서야 여름이 시작된다고 믿었어요. 그러다 어느 날 베를린의 한 동네 공원에서 멈춰 섰어요. 풀밭에 누워 평범하게 여름을 보내는 사람들을 보면서, 쉼이란 \'어디에 있는지\'보다 \'어떻게 바라보는지\'에 달려 있다는 걸 깨달았죠. 우리 동네 공원은 언제부터 그냥 스쳐 지나가는 배경이 되었을까요. 한강은 언제부터 여행지의 조연이 되었을까요. 《일상의 여름》은 멀리 다녀온 덕분에 오히려 가까운 것들의 소중함을 다시 알게 된 기록이에요. 여름은 거창한 모험이 아니라, 나무 그늘 아래 가만히 머무는 데서 피어나요.',
    'cat.poster': '포스터',
    'works.empty': '업로드 예정입니다.',
    'sb.bio': '그래픽 디자인부터 사진, 독립출판까지 — 형식에 얽매이지 않고 감각을 작업으로 옮깁니다. 침묵 속에서 건져올린 문장처럼, 오래 남는 것들을 만듭니다.',
    'hist.photo.jeonju26':       '전주책쾌 행사',
    'hist.photo.jeonju26.venue': '문화공판장 작당 & 로컬공판장 모이장',
    'hist.bf.jeju':    '제주북페어',
    'hist.bf.incheon': '인천아트북페어',
    'hist.bf.jeonju1': '전주책쾌',
    'hist.bf.jeonju2': '전주 서노송예술주간 만인의동네',
    'hist.bf.daegu':   '대구 아마도생산적활동',
    'hist.bf.busan':   '부산 마우스북페어',
    'hist.bf.taipei':  '타이베이 아트북페어',
    'hist.ex1.title':  '《여름을 준비하는 마음》 개인 사진전',
    'hist.ex1.venue':  '원두서점 가산점',
    'hist.ex2.title':  '《일상의 여름》 개인 사진전',
    'hist.ex2.venue':  '원두서점 신풍점',
    'hist.pub.title':      '독립출판 《춤추는 독백》 출판',
    'hist.pub.crowd':      '《춤추는 독백》 텀블벅 크라우드 펀딩',
    'hist.jiff.title':     '전주국제영화제 20회 자원활동가 지프지기(JIFF Zigi)',
    'hist.yeoginga.title': '김제 청년 창업지원 사업 《여긴가벼》 디자이너로 참여',
    'hist.palbok.title':   '전주 공공미술 프로젝트 팔복 A/S Project 상상공장 작가로 참여',
    'hist.photo.arirang':  '《아리랑우리랑놀자!!》 행사',
    'hist.photo.arirang.venue': '서울 성북구 아리랑도서관 광장',
    'hist.photo.beonseun':        '《BeonSeunSeum LAB》 정소라 개인전',
    'hist.photo.beonseun.venue':  '전주시새활용센터 다시봄',
    'hist.photo.rivertext':       '《River Text: 강의 언어》 기획전',
    'hist.photo.seoro':           '《서로의 날들에게》 기획전',
    'hist.photo.artbrut':         '《Art Brut: Pus [고름]》 기획전',
    'hist.photo.mnemosis':        '《므네모시스: 기억 서고》 기획전',
    'hist.photo.mulgyeolseosa.venue': '물결서사',
    'hist.photo.unlock':          '《서울청년주간 Unlock ∞》 행사',
    'hist.photo.unlock.venue':    '서울청년문화패스 부스',
    'hist.workshop.chorajin':       '《그림책놀이터》 zine 만들기 워크숍 진행 (2026.09–2026.11)',
    'hist.workshop.chorajin.venue': '초아진 (서울 성북구 고려대로 8길 39 1층)',
    'hist.bf.pulpmixer':          '《PULP MiXeR》 오픈파티 참여 — 독립출판물 판매 및 전시 (2026.12.24–2027.01.20)',
    'hist.bf.pulpmixer.venue':    '라즈베리헤븐 (서울 서대문구 연희로 116, 2층 201호)',
    'hist.photo.sieui':           '《정다연: 시의 방》 기획전',
    'hist.photo.sieui.venue':     '물결서사',
    'hist.photo.bunseunseum':     '《번슨슴》 정소라 개인전',
    'hist.photo.bunseunseum.venue': '교동미술관',
    'arc.back':            '← History',
    'arc.yeoginga.title':  '여긴가벼',
    'arc.yeoginga.desc':   '김제시 청년지원사업으로 진행한 로컬 브랜딩 프로젝트입니다. 김제의 상징 《벼》를 모티프로 로고, 캐릭터, 굿즈를 제작하며 지역 활성화를 위한 전반적인 디자인 작업을 맡았습니다.',
    'arc.palbok.title':    '팔복 A/S Project',
    'arc.palbok.desc':     '(재)전주문화재단에서 주관하는 팔복 A/S Project 상상공장 팀의 작가로 참여했습니다. 팔복예술공장을 무대로 시민들과 함께한 공공미술 프로젝트입니다.',
    'arc.palbok.video':    '▶ 소개 영상 보기',
  },
  en: {
    'nav.works':   'Works',
    'nav.media':   'Media',
    'nav.contact': 'Email',
    'hero.sub':    'Visual Artist · Photographer',
    'cat.albumCover': 'Album Cover',
    'nav.projects': 'Projects',
    'ptag.book': 'Self-Published',
    'ptag.exhibition': 'Exhibition',
    'ptag.workshop': 'Workshop',
    'proj.book.quote': '"Real freedom doesn\'t come from being a stranger somewhere else — it comes from looking inward."',
    'proj.book.title': 'Dancing Soliloquy',
    'proj.book.editions': 'Black — Korean edition · White — English edition',
    'proj.ex1.title': 'Fragment of a summer yet to come',
    'proj.ex1.meta': '2025.05 – 2025.06 · Wondu Bookstore, Gasan',
    'proj.ex1.quote': '"Is there a summer scene that makes you smile just thinking about it?"',
    'proj.ex2.title': 'Ordinary summer',
    'proj.ex2.meta': '2025.07 – 2025.08 · Wondu Bookstore, Sinpung',
    'proj.ex2.quote': '"A special summer is not far away."',
    'proj.zine.title': 'Childlike Heart Series #1~#8',
    'proj.zine.meta': '2025 · Childlike Heart Series #1~#8',
    'proj.zine.quote': '"An exhibition of the feelings we usually hide."',
    'proj.zine.desc': 'A series of small hand-drawn booklets that don\'t hide pain or uncertainty. Each one is saddle-stitched in a half-and-half format — Korean on one side, Traditional Chinese and English on the other — so feelings in different languages face each other within a single book.',
    'proj.famzine.title': 'Two-Knuckle Zine',
    'proj.famzine.quote': '"A book you wouldn\'t know was made of family photos, without an explanation."',
    'proj.famzine.desc': 'I printed photos of my parents large, cropped them down to just the parts I needed, and bound them with saddle-stitching. Without an explanation, you might not even know these are family photos — and that\'s exactly what makes this very private book easy for anyone to look at.',
    'proj.playground.title': 'Zine Making Workshop',
    'proj.playground.quote': '"A small book made together — no drawing skill required."',
    'proj.playground.desc': 'A workshop where anyone could set the pressure of drawing well aside and casually turn their own story into a small handmade book. Instead of a class that teaches, it was built around a time to play together — each week trying a different binding or folding method, like mini zines, pop-up zines, and infinity zines, and using them to turn everyday feelings into pictures and words. We made it through two months of regular sessions plus an encore round in November, and it confirmed something simple: things turn out better when you make them together, not alone.',
    'proj.doyoulikeadog.title': 'Do You Like a Dog? A Bird?',
    'proj.doyoulikeadog.quote': '"Two little books, folded zigzag into one."',
    'proj.doyoulikeadog.desc': 'A tiny zine that folds a dog story and a bird story zigzag-style into one book. It\'s small enough to clip onto a keyring — open either cover and the two stories meet in the middle. One dog (or bird) appears outside the window, then another, their barking (or chirping) building up page by page, until it all settles into a cozy, sleepy ending.',
    'proj.coloringzine.title': 'Dogs & Birds Coloring Zine',
    'proj.coloringzine.quote': '"A coloring zine finished by tearing and coloring, page by page."',
    'proj.coloringzine.desc': 'A coloring zine drawn in simple lines of just two animals — a dog and a bird. Like the earlier Walk Drawing Zine, you tear out each page along its perforation and color it in as you go. This time it also has its own dedicated cover, bound into a single book. Add your own color on top of the lines.',
    'proj.walkzine.title': 'Walk Drawing Zine',
    'proj.walkzine.quote': '"A zine completed only as much as you fold, tear, flip, and color it."',
    'proj.walkzine.desc': 'I ring-bound line drawings made while walking along the stream near my house, with a perforation on every page. It\'s not just a book to look at quietly — you tear out each page and color it in as you go. Redraw your own trace of the walk, page by page.',
    'proj.fukuoka.title': 'Fukuoka Postcard Book',
    'proj.fukuoka.quote': '"A photo zine with no fixed way to look at it — flip, unfold, fold."',
    'proj.fukuoka.desc': 'I made this postcard book from photos taken in Fukuoka, bound with thread and wrapped in a layered cover. The back edge of each page is cut a little longer, so as you turn the pages, the back unfolds and folds in. You can read it front to back, or unfold it and start from the back — there\'s no single right way to look at it.',
    'proj.book.desc': 'One day, I realized I\'d somehow disappeared from my own life. Carrying the question "who am I, really," I decided to go looking for myself — somewhere I leaned on no one and nothing was expected of me. On trains crossing continents, in a London gay club, in the nature of Switzerland, inside a Berlin queer parade. I gathered the thoughts that came up over 100 days into short pieces of writing. There were anxious moments, empty moments — but I kept going. Those lonely stories are finally starting to dance. I hope your story finds its rhythm here too.',
    'proj.ex1.desc': 'The afternoon languor, a breeze drifting in from somewhere far off, laughter carrying across a lake. I photographed the summer scenes and quiet feelings I met in Berlin in 2024. People sunbathing in a park with no sea in sight, dipping their feet into a lake — those peaceful, everyday ways of enjoying summer stayed with me. As summer arrives with the deepening green, I hope you find a memory like that too.',
    'proj.ex2.desc': 'When did a summer holiday come to mean going somewhere far away? I used to believe summer only began once I stepped into an unfamiliar landscape. Then one day I stopped in a neighborhood park in Berlin. Watching people lying on the grass, living an ordinary, complete summer, I realized rest depends less on where you are than on how you look at it. When did our own neighborhood parks become a gray backdrop we just pass through? When did the Han River become a side character in someone else\'s trip? Ordinary Summer is a quiet record of rediscovering what\'s close by, after going far away. Summer doesn\'t come from a big adventure — it blooms from simply staying still under a tree\'s shade.',
    'cat.poster': 'Poster',
    'works.empty': 'Coming soon.',
    'sb.bio': 'From graphic design to photography and independent publishing — translating sensibility into work, unbound by form. Like sentences drawn from silence, making things that linger.',
    'hist.photo.jeonju26':       'Jeonju Chaekoe Event',
    'hist.photo.jeonju26.venue': 'Munhwa Gongpanjang Jakdang & Local Gongpanjang Moijang',
    'hist.bf.jeju':    'Jeju Book Fair',
    'hist.bf.incheon': 'Incheon Art Book Fair',
    'hist.bf.jeonju1': 'Jeonju Chaekoe',
    'hist.bf.jeonju2': "Jeonju Seonossong Art Week — Everyone's Neighborhood",
    'hist.bf.daegu':   'Daegu Amado Productive Activities',
    'hist.bf.busan':   'Busan Mouse Book Fair',
    'hist.bf.taipei':  'Taipei Art Book Fair',
    'hist.ex1.title':  '"Fragment of a Summer Yet to Come" Solo Exhibition',
    'hist.ex1.venue':  'Wondu Bookstore, Gasan',
    'hist.ex2.title':  '"Ordinary Summer" Solo Exhibition',
    'hist.ex2.venue':  'Wondu Bookstore, Sinpung',
    'hist.pub.title':      'Independent Publication《Dancing Soliloquy》',
    'hist.pub.crowd':      '《Dancing Soliloquy》 Tumblbug Crowdfunding',
    'hist.jiff.title':     'JIFF Zigi Volunteer — 20th Jeonju International Film Festival',
    'hist.yeoginga.title': 'Gimje Youth Startup Program 《Yeogin Gabyeo》, participated as Designer',
    'hist.palbok.title':   'Jeonju Public Art Project 《Art in Our Neighborhood》 Palbok A/S Project, Sangsang Factory, participated as Artist',
    'hist.photo.arirang':  '《Arirang, Let\'s Play Together!!》 Event',
    'hist.photo.arirang.venue': 'Arirang Library Plaza, Seongbuk-gu, Seoul',
    'hist.photo.beonseun':        '《BeonSeunSeum LAB》 Jeong So-ra Solo Exhibition',
    'hist.photo.beonseun.venue':  'Jeonju City Upcycling Center Dasibom',
    'hist.photo.rivertext':       '《River Text: Language of the River》 Exhibition',
    'hist.photo.seoro':           '《To Each Other\'s Days》 Exhibition',
    'hist.photo.artbrut':         '《Art Brut: Pus》 Exhibition',
    'hist.photo.mulgyeolseosa.venue': 'Mulgyeolseosa',
    'hist.photo.mnemosis':        '《Mnemosis: Memory Stacks》 Exhibition',
    'hist.photo.unlock':          '《Seoul Youth Week Unlock ∞》 Event',
    'hist.photo.unlock.venue':    'Seoul Youth Culture Pass Booth',
    'hist.workshop.chorajin':       '《Picture Book Playground》 Zine-Making Workshop (Sep–Nov 2026)',
    'hist.workshop.chorajin.venue': 'Chorajin (1F, 39 Goryeodae-ro 8-gil, Seongbuk-gu, Seoul)',
    'hist.bf.pulpmixer':          '《PULP MiXeR》 Open Party — Zine Sale & Exhibition (Dec 24, 2026 – Jan 20, 2027)',
    'hist.bf.pulpmixer.venue':    'Raspberryheaven (2F Rm 201, 116 Yeonhui-ro, Seodaemun-gu, Seoul)',
    'hist.photo.sieui':           '《Jeong Da-yeon: Room of Poetry》 Exhibition',
    'hist.photo.sieui.venue':     'Mulgyeolseosa',
    'hist.photo.bunseunseum':     '《Bunseonseum》 Jeong So-ra Solo Exhibition',
    'hist.photo.bunseunseum.venue': 'Gyodong Museum of Art',
    'arc.back':            '← History',
    'arc.yeoginga.title':  'Yeogin Gabyeo',
    'arc.yeoginga.desc':   'A local branding project through Gimje\'s youth startup support program. Using the region\'s iconic rice as a motif, the project covered logo, character, and goods design to support local revitalization.',
    'arc.palbok.title':    'Palbok A/S Project',
    'arc.palbok.desc':     'Participated as an artist with the Sangsang Factory team in the Palbok A/S Project, organized by the Jeonju Culture Foundation. A public art project created together with citizens at Palbok Art Factory.',
    'arc.palbok.video':    '▶ Watch intro video',
  },
};

/* ─── 언어 전환 ─────────────────────────────────────────── */
let lang = 'ko';
try { lang = localStorage.getItem('lang') || 'ko'; } catch(e) {}

function applyLang() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[lang][key] !== undefined) el.textContent = dict[lang][key];
  });
  document.documentElement.lang = lang;
  const label = lang === 'ko' ? 'EN' : 'KO';
  document.querySelectorAll('.lang-btn').forEach(btn => btn.textContent = label);
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    lang = lang === 'ko' ? 'en' : 'ko';
    try { localStorage.setItem('lang', lang); } catch(e) {}
    applyLang();
  });
});

applyLang();

/* ─── 내비게이션 스크롤 효과 ─────────────────────────────── */
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

/* ─── 모바일 햄버거 메뉴 ─────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');

hamburger?.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  document.body.style.overflow = open ? 'hidden' : '';
});

navMenu?.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ─── 섹션 등장 애니메이션 ──────────────────────────────── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.section-title, .work-card, .about-text, .about-img-wrap, .proj-item, .proj-hero, .media-block, .contact-body')
  .forEach(el => {
    el.classList.add('fade-up');
    observer.observe(el);
  });

/* fade-up 스타일 (JS로 동적 삽입 — CSS 파일 불필요) */
const style = document.createElement('style');
style.textContent = `
  .fade-up {
    opacity: 0;
    transform: translateY(14px);
    transition: opacity .35s ease, transform .35s ease;
  }
  .fade-up.visible {
    opacity: 1;
    transform: none;
  }
  .work-card.fade-up {
    transform: none;
    transition: opacity .35s ease;
    transition-delay: min(calc(var(--i, 0) * 50ms), 150ms);
  }
`;
document.head.appendChild(style);

document.querySelectorAll('.work-card').forEach((el, i) => {
  el.style.setProperty('--i', i);
});

/* ─── Works 모달 데이터 ─────────────────────────────────────── */
/* 나중에 desc(설명)와 link(음악 링크)를 여기서 채워넣으세요 */
const worksData = [
  { title: 'Sunburn',                 artist: 'SumMerSH!Rts',    year: '2026', desc: '', link: '' },
  { title: '낮잠',                     artist: '이미블루',        year: '2024', desc: '', link: '' },
  { title: '그 여름',                  artist: '이미블루',        year: '2024', desc: '', link: '' },
  { title: 'Runner',                  artist: 'D’sc',            year: '2026', desc: '', link: '' },
  { title: '못났어',                   artist: '이미블루',        year: '2024', desc: '', link: '' },
  { title: 'Cinema',                  artist: '조주현',          year: '2023', desc: '', link: '' },
  { title: 'Hidden Things',           artist: '김소연',          year: '2025', desc: '', link: '' },
  { title: 'Dark of Fantasy',         artist: '윤혜문',          year: '2024', desc: '', link: '' },
  { title: 'JUMP',                    artist: '밴드기린',         year: '2023', desc: '', link: '' },
  { title: 'Constant',               artist: 'MoodShame',       year: '2026', desc: '', link: '' },
  { title: 'hikari.',                 artist: 'Gonhee',          year: '2025', desc: '', link: '' },
  { title: 'SICK',                    artist: '정재승',          year: '2023', desc: '', link: '' },
  { title: 'Wave',                    artist: 'Sayma',           year: '2022', desc: '', link: '' },
  { title: 'Joy of the Moment ver.1', artist: '한바탕 & KIMTAE', year: '2025', desc: '', link: '' },
  { title: 'Joy of the Moment ver.2', artist: '한바탕 & KIMTAE', year: '2025', desc: '', link: '' },
  { title: '야호',                     artist: '아루단테',         year: '2025', desc: '', link: '' },
  { title: '너를 기다리고 있어',        artist: '예례밴드',         year: '2026', desc: '', link: '' },
  { title: '말해줘',                   artist: '이미블루',        year: '2024', desc: '', link: '' },
  { title: '애국가',                   artist: '박미자, 정경',     year: '2024', desc: '', link: '' },
  { title: '시큰',                     artist: '조에',            year: '2025', desc: '', link: '' },
  { title: 'End(And)',                 artist: 'Grace',           year: '2025', desc: '', link: '' },
];

/* 스크롤 차단 — 터치기기(iOS): position:fixed, 데스크탑: overflow:hidden */
const _isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
let _scrollLocked = false;
let _savedScrollY = 0;
function lockScroll() {
  if (_scrollLocked) return;
  _scrollLocked = true;
  _savedScrollY = window.scrollY;
  if (_isTouchDevice) {
    document.body.style.position = 'fixed';
    document.body.style.top = `-${_savedScrollY}px`;
    document.body.style.width = '100%';
  } else {
    document.body.style.overflow = 'hidden';
  }
}
function unlockScroll() {
  if (!_scrollLocked) return;
  _scrollLocked = false;
  if (_isTouchDevice) {
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    window.scrollTo({ top: _savedScrollY, behavior: 'instant' });
  } else {
    document.body.style.overflow = '';
  }
}

const modal       = document.getElementById('workModal');
const modalImg    = document.getElementById('modalImg');
const modalTitle  = document.getElementById('modalTitle');
const modalArtist = document.getElementById('modalArtist');
const modalYear   = document.getElementById('modalYear');
const modalDesc   = document.getElementById('modalDesc');
const modalLink   = document.getElementById('modalLink');

let currentYtId = '';
let currentModalIndex = -1;
let modalAnimTimer = null;

const modalPlayBtn = document.getElementById('modalPlayBtn');
const modalPlayer  = document.getElementById('modalPlayer');

function openModal(card, dir = 0) {
  const index = [...document.querySelectorAll('.work-card')].indexOf(card);
  const data = worksData[index];
  if (!data) return;
  const alreadyOpen = modal.classList.contains('open');
  currentModalIndex = [...document.querySelectorAll('.work-card:not(.hidden)')].indexOf(card);

  const applyContent = () => {
    modalImg.src = card.querySelector('img').src;
    modalImg.alt = data.title;
    modalTitle.textContent  = data.title;
    modalArtist.textContent = data.artist;
    modalYear.textContent   = data.year;
    modalDesc.textContent   = data.desc;
    modalDesc.style.display = data.desc ? '' : 'none';
    currentYtId = card.dataset.yt || '';
    modalPlayer.classList.remove('active');
    modalPlayer.innerHTML = '';
    if (modalPlayBtn) modalPlayBtn.style.display = currentYtId ? 'flex' : 'none';
    modal.classList.add('open');
    lockScroll();
    requestAnimationFrame(positionModalNav);
  };

  const preloadAdjacent = () => {
    const vis = [...document.querySelectorAll('.work-card:not(.hidden)')];
    [vis[(currentModalIndex - 1 + vis.length) % vis.length], vis[(currentModalIndex + 1) % vis.length]]
      .forEach(c => { if (c) { const i = new Image(); i.src = c.querySelector('img')?.src; } });
  };

  if (alreadyOpen) {
    if (modalAnimTimer) clearTimeout(modalAnimTimer);
    const FADE = 180;
    const body = document.querySelector('#workModal .modal-body');
    const panel = document.querySelector('#workModal .modal-panel');
    panel.style.minHeight = panel.offsetHeight + 'px';
    body.style.transition = `opacity ${FADE}ms ease`;
    body.style.opacity = '0';
    const nextSrc = card.querySelector('img').src;
    const tmp = new Image();
    tmp.src = nextSrc;
    const go = () => {
      applyContent();
      preloadAdjacent();
      requestAnimationFrame(() => requestAnimationFrame(() => {
        body.style.opacity = '';
        modalAnimTimer = setTimeout(() => {
          body.style.transition = '';
          panel.style.minHeight = '';
        }, FADE + 20);
      }));
    };
    (tmp.decode ? tmp.decode() : Promise.reject()).then(go).catch(go);
  } else {
    applyContent();
    preloadAdjacent();
  }
}

function closeModal() {
  modal.classList.remove('open');
  unlockScroll();
  modalPlayer.classList.remove('active');
  modalPlayer.innerHTML = '';
}

if (modalPlayBtn) {
  modalPlayBtn.addEventListener('click', () => {
    if (!currentYtId) return;
    modalPlayer.innerHTML = `<iframe src="https://www.youtube.com/embed/${currentYtId}?autoplay=1&rel=0&playsinline=1&modestbranding=1" frameborder="0" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    modalPlayer.classList.add('active');
    modalPlayBtn.style.display = 'none';
  });
}

document.querySelectorAll('.work-card').forEach(card => {
  let touchStartY = 0;
  let lastTouchTime = 0;
  card.addEventListener('touchstart', e => { touchStartY = e.touches[0].clientY; }, { passive: true });
  card.addEventListener('touchend', e => {
    if (Math.abs(e.changedTouches[0].clientY - touchStartY) < 10) {
      lastTouchTime = Date.now();
      e.preventDefault();
      if (card.dataset.category === 'poster') {
        const pgIdx = [...document.querySelectorAll('.work-card[data-category="poster"]')].indexOf(card);
        openPg(pgIdx);
      } else {
        openModal(card);
      }
    }
  });
  card.addEventListener('click', () => {
    if (Date.now() - lastTouchTime < 500) return;
    if (card.dataset.category === 'poster') {
      const pgIdx = [...document.querySelectorAll('.work-card[data-category="poster"]')].indexOf(card);
      openPg(pgIdx);
      return;
    }
    openModal(card);
  });
});

document.getElementById('modalClose')?.addEventListener('click', closeModal);
document.getElementById('modalBackdrop')?.addEventListener('click', closeModal);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    closeEmailPanel();
    if (zoomOverlay) { zoomOverlay.classList.remove('open'); unlockScroll(); }
    if (typeof closeYtModal === 'function') closeYtModal();
    if (typeof closePg === 'function') closePg();
  }
  if (pgOverlay?.classList.contains('open')) {
    if (e.key === 'ArrowRight') pgGo(pgCur + 1);
    if (e.key === 'ArrowLeft')  pgGo(pgCur - 1);
  }

  if (modal?.classList.contains('open')) {
    const visibles = [...document.querySelectorAll('.work-card:not(.hidden)')];
    if (e.key === 'ArrowRight') openModal(visibles[(currentModalIndex + 1) % visibles.length], 1);
    if (e.key === 'ArrowLeft')  openModal(visibles[(currentModalIndex - 1 + visibles.length) % visibles.length], -1);
  }
});

/* ─── Works 모달 화살표 위치 (이미지 세로 중심 기준) ─────────── */
function positionModalNav() {
  const imgWrap = document.querySelector('#workModal .modal-img-wrap');
  const prev = document.getElementById('modalPrev');
  const next = document.getElementById('modalNext');
  if (!imgWrap || !prev || !next) return;
  const r = imgWrap.getBoundingClientRect();
  const cy = r.top + r.height / 2;
  prev.style.top = next.style.top = cy + 'px';
}

let _modalResizeTimer;
window.addEventListener('resize', () => {
  if (!modal?.classList.contains('open')) return;
  clearTimeout(_modalResizeTimer);
  _modalResizeTimer = setTimeout(positionModalNav, 100);
});

/* ─── Works 모달 화살표 + 모바일 스와이프 ──────────────────── */
document.getElementById('modalPrev')?.addEventListener('click', e => {
  e.stopPropagation();
  const visibles = [...document.querySelectorAll('.work-card:not(.hidden)')];
  openModal(visibles[(currentModalIndex - 1 + visibles.length) % visibles.length], -1);
});
document.getElementById('modalNext')?.addEventListener('click', e => {
  e.stopPropagation();
  const visibles = [...document.querySelectorAll('.work-card:not(.hidden)')];
  openModal(visibles[(currentModalIndex + 1) % visibles.length], 1);
});
let modalTx = 0, modalPreloaded = false;
const workModal = document.getElementById('workModal');
workModal?.addEventListener('touchstart', e => { modalTx = e.touches[0].clientX; modalPreloaded = false; }, { passive: true });
workModal?.addEventListener('touchmove', e => {
  if (modalPreloaded) return;
  const dx = e.touches[0].clientX - modalTx;
  if (Math.abs(dx) < 20) return;
  modalPreloaded = true;
  const vis = [...document.querySelectorAll('.work-card:not(.hidden)')];
  const target = dx < 0
    ? vis[(currentModalIndex + 1) % vis.length]
    : vis[(currentModalIndex - 1 + vis.length) % vis.length];
  if (target) { const img = new Image(); img.src = target.querySelector('img')?.src; }
}, { passive: true });
workModal?.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - modalTx;
  if (Math.abs(dx) < 50) return;
  const visibles = [...document.querySelectorAll('.work-card:not(.hidden)')];
  if (dx < 0) openModal(visibles[(currentModalIndex + 1) % visibles.length], 1);
  if (dx > 0) openModal(visibles[(currentModalIndex - 1 + visibles.length) % visibles.length], -1);
});

/* ─── Email Panel ───────────────────────────────────────── */
const emailPanel = document.getElementById('emailPanel');
const epFrom     = document.getElementById('epFrom');
const epMessage  = document.getElementById('epMessage');
const epStatus   = document.getElementById('epStatus');

function openEmailPanel() {
  if (!emailPanel) return;
  emailPanel.classList.add('open');
  emailPanel.setAttribute('aria-hidden', 'false');
  lockScroll();
  setTimeout(() => epFrom?.focus(), 420);
}

const epActions = document.getElementById('epSend')?.parentElement;
const epConfirm = document.getElementById('epConfirm');

function resetConfirm() {
  epConfirm?.classList.remove('show');
  if (epActions) epActions.style.display = '';
  if (epStatus) epStatus.textContent = '';
}

function closeEmailPanel() {
  if (!emailPanel) return;
  emailPanel.classList.remove('open');
  emailPanel.setAttribute('aria-hidden', 'true');
  unlockScroll();
  resetConfirm();
}

document.querySelectorAll('#emailTrigger, #emailTriggerNav').forEach(btn =>
  btn?.addEventListener('click', openEmailPanel)
);
document.getElementById('navContact')?.addEventListener('click', () => {
  navMenu?.classList.remove('open');
  hamburger?.classList.remove('open');
  document.body.style.overflow = '';
  openEmailPanel();
});
document.getElementById('epCancel')?.addEventListener('click', closeEmailPanel);
document.getElementById('epBackdrop')?.addEventListener('click', closeEmailPanel);
document.getElementById('epConfirmBack')?.addEventListener('click', resetConfirm);

document.getElementById('epSend')?.addEventListener('click', () => {
  const from = epFrom?.value.trim() || '';
  const msg  = epMessage?.value.trim() || '';
  if (!from || !msg) {
    if (epStatus) {
      epStatus.classList.add('error');
      epStatus.textContent = lang === 'ko' ? '이메일과 메시지를 입력해주세요.' : 'Please fill in all fields.';
    }
    return;
  }
  if (epActions) epActions.style.display = 'none';
  epConfirm?.classList.add('show');
  if (epStatus) { epStatus.textContent = ''; epStatus.classList.remove('error'); }
});

document.getElementById('epConfirmSend')?.addEventListener('click', async () => {
  const from = epFrom?.value.trim() || '';
  const msg  = epMessage?.value.trim() || '';
  epConfirm?.classList.remove('show');
  if (epActions) epActions.style.display = '';
  if (epStatus) { epStatus.classList.remove('error'); epStatus.textContent = lang === 'ko' ? '보내는 중...' : 'Sending...'; }
  try {
    const res = await fetch('https://formspree.io/f/xgodzyjr', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _replyto: from, message: msg }),
    });
    if (res.ok) {
      if (epStatus) epStatus.textContent = lang === 'ko' ? '보내졌어요! 감사합니다 :)' : 'Sent! Thank you :)';
      if (epFrom)    epFrom.value = '';
      if (epMessage) epMessage.value = '';
    } else { throw new Error(); }
  } catch {
    if (epStatus) {
      epStatus.classList.add('error');
      epStatus.textContent = lang === 'ko'
        ? '오류가 발생했어요. chigi225@gmail.com으로 직접 보내주세요.'
        : 'Something went wrong. Please email chigi225@gmail.com directly.';
    }
  }
});


/* ─── Works 카테고리 필터 ─────────────────────────────────── */
const worksGrid = document.querySelector('.works-grid');
let filterTimer = null;
let staggerTimers = [];

function staggerWorkCards(cards) {
  staggerTimers.forEach(t => clearTimeout(t));
  staggerTimers = [];
  cards.forEach((card, i) => {
    card.classList.add('w-anim');
    staggerTimers.push(setTimeout(() => card.classList.add('w-visible'), i * 35 + 10));
  });
}

function applyWorksFilter(filter, animate = true) {
  if (filterTimer) clearTimeout(filterTimer);
  staggerTimers.forEach(t => clearTimeout(t));
  staggerTimers = [];
  const allCards = [...document.querySelectorAll('.work-card')];

  document.getElementById('works').classList.toggle('poster-active', filter === 'poster');

  if (animate) {
    // 현재 보이는 카드를 즉시 opacity:0으로 (그리드 레벨 조작 없이 깜빡임 방지)
    allCards.forEach(c => {
      if (!c.classList.contains('hidden')) {
        c.classList.add('w-anim');
        c.classList.remove('w-visible');
      }
    });
  }

  filterTimer = setTimeout(() => {
    const visibleCards = [];
    allCards.forEach(card => {
      const hide = card.dataset.category !== filter;
      card.classList.toggle('hidden', hide);
      card.classList.remove('w-anim', 'w-visible');
      if (!hide) visibleCards.push(card);
    });
    worksGrid.classList.toggle('poster-view', filter === 'poster');
    const emptyEl = document.getElementById('worksEmpty');
    if (emptyEl) emptyEl.style.display = visibleCards.length === 0 ? 'block' : 'none';
    if (animate) {
      staggerWorkCards(visibleCards);
    }
  }, animate ? 150 : 0);
}

const worksTabEls = [...document.querySelectorAll('.works-tab')];
worksTabEls.forEach((tab, i) => {
  const activateTab = () => {
    worksTabEls.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    applyWorksFilter(tab.dataset.filter);
  };
  let tabTouchY = 0;
  tab.addEventListener('touchstart', e => { tabTouchY = e.touches[0].clientY; }, { passive: true });
  tab.addEventListener('touchend', e => {
    if (Math.abs(e.changedTouches[0].clientY - tabTouchY) < 10) {
      e.preventDefault();
      activateTab();
    }
  });
  tab.addEventListener('click', activateTab);
  tab.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = e.key === 'ArrowRight'
      ? (i + 1) % worksTabEls.length
      : (i - 1 + worksTabEls.length) % worksTabEls.length;
    worksTabEls[next].focus();
    worksTabEls[next].click();
  });
});

const activeTab = document.querySelector('.works-tab.active');
if (activeTab) applyWorksFilter(activeTab.dataset.filter, false);

/* ─── Carousel ──────────────────────────────────────────────── */
// resize 이벤트를 캐러셀별로 중복 등록하지 않고 단일 핸들러로 통합
const _carouselResizeCallbacks = [];
let _carouselResizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(_carouselResizeTimer);
  _carouselResizeTimer = setTimeout(() => {
    _carouselResizeCallbacks.forEach(fn => fn());
  }, 100);
});

document.querySelectorAll('.proj-carousel').forEach(carousel => {
  const track   = carousel.querySelector('.proj-carousel-track');
  const originals = [...track.querySelectorAll('img:not(.vimeo-thumb), video, .proj-carousel-vimeo')];
  const dotsEl  = carousel.querySelector('.proj-carousel-dots');
  const total   = originals.length;
  let cur = 1;
  let locked = false;
  let lockTimer = null;

  /* 첫/마지막 슬라이드 복제해서 양 끝에 붙임 */
  const firstClone = originals[0].cloneNode(true);
  const lastClone  = originals[total - 1].cloneNode(true);
  firstClone.dataset.clone = 'true';
  lastClone.dataset.clone  = 'true';
  /* 클론 안의 iframe은 src 제거 (Vimeo 중복 로드 방지) */
  [firstClone, lastClone].forEach(cl =>
    cl.querySelectorAll('iframe').forEach(f => f.removeAttribute('src'))
  );
  track.appendChild(firstClone);
  track.insertBefore(lastClone, originals[0]);

  function setPos(n, animate) {
    const w = carousel.offsetWidth;
    if (w === 0) return;
    [...track.children].forEach(c => { c.style.flex = `0 0 ${w}px`; c.style.width = w + 'px'; });
    if (!animate) track.style.transition = 'none';
    track.style.transform = `translate3d(-${n * w}px, 0, 0)`;
    if (!animate) setTimeout(() => { track.style.transition = ''; }, 20);
  }

  /* 초기 위치 — 폭이 확정된 뒤 한 번만 설정 */
  setPos(1, false);
  if (carousel.offsetWidth === 0) {
    const ro = new ResizeObserver(() => {
      if (carousel.offsetWidth > 0) { setPos(cur, false); ro.disconnect(); }
    });
    ro.observe(carousel);
  }

  /* dots */
  originals.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'proj-dot' + (i === 0 ? ' active' : '');
    d.setAttribute('aria-label', `${i + 1}번 슬라이드`);
    d.addEventListener('click', () => goTo(i + 1));
    dotsEl.appendChild(d);
  });

  function updateDots() {
    let real = cur === 0 ? total - 1 : cur === total + 1 ? 0 : cur - 1;
    carousel.querySelectorAll('.proj-dot').forEach((d, i) => d.classList.toggle('active', i === real));
  }

  function unlock() {
    locked = false;
    clearTimeout(lockTimer);
    lockTimer = null;
  }

  function goTo(pos) {
    if (locked) return;
    locked = true;
    cur = pos;
    setPos(cur, true);
    updateDots();
    /* transitionend가 발화 안 될 때를 대비한 안전 해제 (600ms) */
    clearTimeout(lockTimer);
    lockTimer = setTimeout(unlock, 600);
  }

  /* 클론에 도달하면 실제 슬라이드로 순간이동 */
  track.addEventListener('transitionend', () => {
    clearTimeout(lockTimer);
    lockTimer = null;
    if (cur === total + 1) {
      cur = 1;
      setPos(cur, false);
      setTimeout(unlock, 20);
      return;
    }
    if (cur === 0) {
      cur = total;
      setPos(cur, false);
      setTimeout(unlock, 20);
      return;
    }
    unlock();
  });

  _carouselResizeCallbacks.push(() => setPos(cur, false));

  carousel.querySelector('.proj-carousel-prev').addEventListener('click', () => goTo(cur - 1));
  carousel.querySelector('.proj-carousel-next').addEventListener('click', () => goTo(cur + 1));

  carousel.addEventListener('mouseenter', () => carousel.classList.add('is-hovered'));
  carousel.addEventListener('mouseleave', () => carousel.classList.remove('is-hovered'));

  let touchTimer;
  carousel.addEventListener('touchstart', () => {
    carousel.classList.add('touched');
    clearTimeout(touchTimer);
    touchTimer = setTimeout(() => carousel.classList.remove('touched'), 2000);
  }, { passive: true });

  let sx = 0, sy = 0, swipeDir = null;
  track.addEventListener('touchstart', e => {
    sx = e.touches[0].clientX; sy = e.touches[0].clientY; swipeDir = null;
  }, { passive: false });
  track.addEventListener('touchmove', e => {
    if (!swipeDir) {
      const dx = Math.abs(e.touches[0].clientX - sx);
      const dy = Math.abs(e.touches[0].clientY - sy);
      if (dx > 10 || dy > 10) {
        swipeDir = dx >= dy ? 'h' : 'v';
      } else {
        e.preventDefault(); // 방향 결정 전까지 화면 고정
      }
    }
    if (swipeDir === 'h') e.preventDefault();
  }, { passive: false });
  track.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx;
    if (swipeDir === 'h' && Math.abs(dx) > 48) goTo(dx < 0 ? cur + 1 : cur - 1);
  });

  track.querySelectorAll('.proj-carousel-vimeo').forEach(vimeoEl => {
    const guard = document.createElement('div');
    guard.style.cssText = 'position:absolute;inset:0;z-index:2;';
    vimeoEl.appendChild(guard);
    guard.addEventListener('touchstart', e => {
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; swipeDir = null;
    }, { passive: false });
    guard.addEventListener('touchmove', e => {
      if (!swipeDir) {
        const dx = Math.abs(e.touches[0].clientX - sx);
        const dy = Math.abs(e.touches[0].clientY - sy);
        if (dx > 10 || dy > 10) {
          swipeDir = dx >= dy ? 'h' : 'v';
        } else {
          e.preventDefault();
        }
      }
      if (swipeDir === 'h') e.preventDefault();
    }, { passive: false });
    guard.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - sx;
      if (swipeDir === 'h' && Math.abs(dx) > 48) goTo(dx < 0 ? cur + 1 : cur - 1);
    });
  });
});

/* ─── Image Zoom ────────────────────────────────────────────── */
const zoomOverlay = document.getElementById('zoomOverlay');
const zoomImg     = document.getElementById('zoomImg');

if (zoomOverlay) {
  document.querySelectorAll('.zoomable').forEach(img => {
    img.addEventListener('click', e => {
      e.stopPropagation();
      zoomImg.src = img.src;
      zoomImg.alt = img.alt;
      zoomOverlay.classList.add('open');
      lockScroll();
    });
  });

  zoomOverlay.addEventListener('click', () => {
    zoomOverlay.classList.remove('open');
    unlockScroll();
  });
}

/* ─── Project Lightbox ──────────────────────────────────── */
const projLightbox = document.getElementById('projLightbox');
const plImg        = document.getElementById('plImg');
const plCloseBtn   = document.getElementById('plClose');
const plPrevBtn    = document.getElementById('plPrev');
const plNextBtn    = document.getElementById('plNext');
const plCounter    = document.getElementById('plCounter');
const plSpinner    = document.getElementById('plSpinner');

if (projLightbox) {
  let plImages = [];
  let plCur = 0;
  let plBusy = false;
  let plGen = 0; // 열고/닫을 때마다 증가 — 이전 세션에서 남은 페이드 타이머가 새 세션의 이미지를 덮어쓰지 못하게 막는 용도

  function plUpdateCounter() {
    if (plCounter) plCounter.textContent = plImages.length > 1 ? `${plCur + 1} / ${plImages.length}` : '';
  }

  // 사진 로딩이 느릴 때 캄캄한 화면만 보이지 않도록 로딩 스피너 표시
  function plSpin(show) {
    if (plSpinner) plSpinner.classList.toggle('show', show);
  }

  function plShow(idx) {
    if (plBusy) return;
    const next = (idx + plImages.length) % plImages.length;
    if (next === plCur && plImages.length > 1) return;
    const dir = idx >= plCur ? 1 : -1;
    const myGen = plGen;
    plBusy = true;
    plCur = next;
    plUpdateCounter();

    // 모바일: 페이드 없이 즉시 교체 (깜빡임 방지)
    if (window.innerWidth <= 860) {
      plImg.src = plImages[next];
      plBusy = false;
      return;
    }

    plSpin(true);

    const FADE = 260;
    const EASE = 'cubic-bezier(0.25,0.46,0.45,0.94)';

    let done = false;
    const doTransition = () => {
      if (done || myGen !== plGen) return;
      done = true;
      plSpin(false);

      // 순차 페이드: 구 이미지 완전 소멸 후 신 이미지 등장 → 겹침 없어 흰선 완전 제거
      plImg.style.transition = `opacity ${FADE}ms ${EASE}`;
      plImg.style.opacity = '0';

      setTimeout(() => {
        if (myGen !== plGen) return;
        plImg.style.transition = 'none';
        plImg.src = plImages[next];
        void plImg.offsetWidth;
        requestAnimationFrame(() => requestAnimationFrame(() => {
          if (myGen !== plGen) return;
          plImg.style.transition = `opacity ${FADE}ms ${EASE}`;
          plImg.style.opacity = '1';
          setTimeout(() => {
            if (myGen === plGen) {
              plImg.style.transition = '';
              plImg.style.opacity = '';
            }
            plBusy = false;
          }, FADE + 30);
        }));
      }, FADE + 10);
    };

    const probe = new Image();
    probe.src = plImages[next];
    if (probe.complete) {
      doTransition();
    } else {
      probe.onload  = doTransition;
      probe.onerror = doTransition;
      setTimeout(doTransition, 2000);
    }
  }

  function plOpen(imgs, idx) {
    plGen++;
    const myGen = plGen;
    plBusy = false;
    plImg.style.transition = '';
    plImg.style.opacity = '';
    plImg.classList.remove('img-error'); // 혹시 과거에 잘못 붙었더라도 열 때마다 방어적으로 제거
    plImages = imgs;
    plCur = idx;

    plImg.onload = plImg.onerror = null;
    plImg.src = plImages[idx];
    if (plImg.complete) {
      plSpin(false);
    } else {
      plSpin(true);
      plImg.onload = plImg.onerror = () => { if (myGen === plGen) plSpin(false); };
    }

    plUpdateCounter();
    projLightbox.classList.add('open');
    document.body.classList.add('pl-open');

    // 캐러셀 2번째 사진부터는 loading="lazy"라 실제 다운로드가 안 된 상태일 수 있음.
    // 화살표로 넘기는 순간에야 요청이 시작되면 그동안 딤드 화면만 보이므로, 열자마자 전부 미리 받아둠.
    plImages.forEach(src => { const pre = new Image(); pre.src = src; });
  }

  function plClose() {
    projLightbox.classList.remove('open');
    document.body.classList.remove('pl-open');
    plSpin(false);
    document.querySelectorAll('.proj-carousel.touched').forEach(c => c.classList.remove('touched'));
    // 주의: 여기서 plImg.src를 ''로 비우면 안 됨 — 빈 src 할당은 브라우저가 로드 실패로
    // 처리해서 전역 onerror 핸들러가 img-error 클래스를 붙이고, alt=""인 plImg는
    // img.img-error[alt=""] { opacity:0 } 규칙에 걸려 이후 영구적으로 투명해짐
    // (실제로 겪었던 "재오픈 시 사진 안 보임" 버그의 원인).
  }

  document.querySelectorAll('.proj-carousel').forEach(carousel => {
    const imgs = [...carousel.querySelectorAll('.proj-carousel-track img:not([data-clone])')].filter(img => !img.closest('.proj-carousel-vimeo'));
    const track = carousel.querySelector('.proj-carousel-track');
    let tapX = 0, tapY = 0;
    track.addEventListener('touchstart', e => {
      tapX = e.touches[0].clientX; tapY = e.touches[0].clientY;
    }, { passive: true });
    imgs.forEach((img, i) => {
      img.style.cursor = '';
      img.addEventListener('click', e => {
        e.stopPropagation();
        plOpen(imgs.map(im => im.src), i);
      });
      img.addEventListener('touchend', e => {
        const dx = Math.abs(e.changedTouches[0].clientX - tapX);
        const dy = Math.abs(e.changedTouches[0].clientY - tapY);
        if (dx < 8 && dy < 8) { e.preventDefault(); plOpen(imgs.map(im => im.src), i); }
      });
    });
  });

  plCloseBtn.addEventListener('click', plClose);
  plPrevBtn.addEventListener('click', e => { e.stopPropagation(); plShow(plCur - 1); });
  plNextBtn.addEventListener('click', e => { e.stopPropagation(); plShow(plCur + 1); });

  // 모바일 탭존 (좌/우 32% 영역 터치로 이동)
  document.getElementById('plTapPrev')?.addEventListener('click', e => { e.stopPropagation(); plShow(plCur - 1); });
  document.getElementById('plTapNext')?.addEventListener('click', e => { e.stopPropagation(); plShow(plCur + 1); });
  projLightbox.addEventListener('click', e => { if (e.target === projLightbox) plClose(); });

  document.addEventListener('keydown', e => {
    if (!projLightbox.classList.contains('open')) return;
    if (e.key === 'Escape')      plClose();
    if (e.key === 'ArrowLeft')   plShow(plCur - 1);
    if (e.key === 'ArrowRight')  plShow(plCur + 1);
  });

  let plTx = 0;
  projLightbox.addEventListener('touchstart', e => { plTx = e.touches[0].clientX; }, { passive: true });
  projLightbox.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - plTx;
    if (Math.abs(dx) > 48) plShow(dx < 0 ? plCur + 1 : plCur - 1);
  });

  const journalAllImgs = [...document.querySelectorAll('.journal-img, .relay-strip img')];
  if (journalAllImgs.length) {
    journalAllImgs.forEach((img, i) => {
      img.style.cursor = '';
      img.addEventListener('click', e => {
        e.stopPropagation();
        plOpen(journalAllImgs.map(im => im.src), i);
      });
    });
  }

}

/* ─── Poster data-pg-idx 할당 ───────────────────────────── */
document.querySelectorAll('.work-card[data-category="poster"]').forEach((card, i) => {
  card.setAttribute('data-pg-idx', i + 1);
});

/* ─── Poster Gallery ─────────────────────────────────────── */
const pgOverlay = document.getElementById('pgOverlay');
const pgImg     = document.getElementById('pgImg');
const pgLabel   = document.getElementById('pgLabel');
const pgCount   = document.getElementById('pgCount');
const pgStrip   = document.getElementById('pgStrip');
const pgClosBtn = document.getElementById('pgClose');
const pgBg      = document.getElementById('pgBg');

let pgItems = [];
let pgCur   = 0;
let pgBusy  = false;

function pgBuild() {
  pgItems = [];
  document.querySelectorAll('.work-card[data-category="poster"]').forEach(card => {
    const img = card.querySelector('.work-thumb img');
    if (img) pgItems.push({ src: img.src, alt: img.alt, name: card.querySelector('.work-name')?.textContent || '' });
  });
}

function pgRenderStrip() {
  pgStrip.innerHTML = '';
  pgItems.forEach((item, i) => {
    const t = document.createElement('img');
    t.src = item.src; t.alt = item.alt;
    t.className = 'pg-thumb' + (i === pgCur ? ' active' : '');
    t.addEventListener('click', () => pgGo(i));
    pgStrip.appendChild(t);
  });
}

function pgSyncStrip() {
  pgStrip.querySelectorAll('.pg-thumb').forEach((t, i) => t.classList.toggle('active', i === pgCur));
  pgStrip.querySelector('.pg-thumb.active')?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}

function pgSet(index, animate) {
  pgCur = ((index % pgItems.length) + pgItems.length) % pgItems.length;
  pgImg.src = pgItems[pgCur].src;
  pgImg.alt = pgItems[pgCur].alt;
  pgLabel.textContent = pgItems[pgCur].name;
  pgCount.textContent = `${pgCur + 1} / ${pgItems.length}`;
  pgSyncStrip();
}

function pgGo(index) {
  if (pgBusy) return;
  const next = ((index % pgItems.length) + pgItems.length) % pgItems.length;
  if (next === pgCur) return;
  pgBusy = true;
  pgImg.classList.add('out');
  setTimeout(() => {
    pgCur = next;
    pgImg.src  = pgItems[next].src;
    pgImg.alt  = pgItems[next].alt;
    pgLabel.textContent = pgItems[next].name;
    pgCount.textContent = `${next + 1} / ${pgItems.length}`;
    pgImg.classList.remove('out');
    pgImg.classList.add('in');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      pgImg.classList.remove('in');
      pgBusy = false;
    }));
    pgSyncStrip();
  }, 380);
}

function openPg(index) {
  pgBuild();
  pgCur = index;
  pgRenderStrip();
  pgSet(index, false);
  pgOverlay.classList.add('open');
  pgOverlay.setAttribute('aria-hidden', 'false');
  lockScroll();
}

function closePg() {
  if (!pgOverlay?.classList.contains('open')) return;
  pgOverlay.classList.remove('open');
  pgOverlay.setAttribute('aria-hidden', 'true');
  unlockScroll();
  // pgGo 애니메이션 중 닫힐 때 transform 즉시 초기화
  pgImg.style.transition = 'none';
  pgImg.classList.remove('out', 'in');
  void pgImg.offsetWidth;
  pgImg.style.transition = '';
  pgBusy = false;
  const heroIframe = document.getElementById('heroVideoIframe');
  if (heroIframe) setTimeout(() => {
    heroIframe.contentWindow.postMessage('{"method":"play"}', 'https://player.vimeo.com');
  }, 400);
}


if (pgClosBtn) pgClosBtn.addEventListener('click', closePg);
if (pgBg)      pgBg.addEventListener('click', closePg);
document.getElementById('pgPrev')?.addEventListener('click', e => { e.stopPropagation(); pgGo(pgCur - 1); });
document.getElementById('pgNext')?.addEventListener('click', e => { e.stopPropagation(); pgGo(pgCur + 1); });
pgOverlay?.addEventListener('click', e => {
  if (e.target === pgOverlay || e.target.classList.contains('pg-stage')) closePg();
});


let pgWheelTime = 0;
pgOverlay?.addEventListener('wheel', e => {
  e.preventDefault();
  const now = Date.now();
  if (now - pgWheelTime < 1000) return;
  const delta = Math.abs(e.deltaX) >= Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
  if (Math.abs(delta) < 3) return;
  pgWheelTime = now;
  pgGo(delta > 0 ? pgCur + 1 : pgCur - 1);
}, { passive: false });

let pgTx = 0, pgTy = 0;
pgOverlay?.addEventListener('touchstart', e => { pgTx = e.touches[0].clientX; pgTy = e.touches[0].clientY; }, { passive: true });
pgOverlay?.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - pgTx;
  const dy = e.changedTouches[0].clientY - pgTy;
  if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
  pgGo(dx < 0 ? pgCur + 1 : pgCur - 1);
});

/* ─── YouTube Modal ─────────────────────────────────────── */
const ytModal = document.getElementById('ytModal');
const ytModalPlayer = document.getElementById('ytModalPlayer');
const ytModalTitle = document.getElementById('ytModalTitle');
const ytModalClose = document.getElementById('ytModalClose');
const ytModalBackdrop = document.getElementById('ytModalBackdrop');

function openYtModal(videoId, title) {
  ytModalPlayer.innerHTML = `<iframe src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
  ytModalTitle.textContent = title;
  ytModal.classList.add('open');
  ytModal.setAttribute('aria-hidden', 'false');
  lockScroll();
}

function closeYtModal() {
  if (!ytModal.classList.contains('open')) return;
  ytModal.classList.remove('open');
  ytModal.setAttribute('aria-hidden', 'true');
  ytModalPlayer.innerHTML = '';
  unlockScroll();
}

/* 앨범커버 클릭은 이미지 확대 모달로 처리 (ytModal 직접 실행 제거) */

if (ytModalClose) ytModalClose.addEventListener('click', closeYtModal);
if (ytModalBackdrop) ytModalBackdrop.addEventListener('click', closeYtModal);

/* 캐러셀 Vimeo 썸네일 — 실제 재생 확인 후 페이드아웃
   - Vimeo play 이벤트 수신 시 즉시 페이드 (가장 정확)
   - iframe load 후 Vimeo 신호 없으면 2초 뒤 페이드 (autoplay 환경)
   - iframe 로드 실패 / 네트워크 오류 → 썸네일 영구 유지 (페이드 안 함) */
document.querySelectorAll('.proj-carousel-vimeo').forEach(wrap => {
  const thumb = wrap.querySelector('.vimeo-thumb');
  const iframe = wrap.querySelector('iframe');
  if (!thumb || !iframe) return;
  let done = false;
  let iframeLoaded = false;

  const fadeThumb = () => {
    if (done) return;
    done = true;
    thumb.style.opacity = '0';
    setTimeout(() => { if (thumb.parentNode) thumb.remove(); }, 700);
  };

  // iframe 로드 성공 시
  iframe.addEventListener('load', () => {
    iframeLoaded = true;
    try { iframe.contentWindow.postMessage(JSON.stringify({method:'addEventListener',value:'play'}), 'https://player.vimeo.com'); } catch(e) {}
    // 로드됐지만 Vimeo play 신호 없으면 2초 뒤 페이드 (autoplay 정상 환경)
    setTimeout(() => { if (!done) fadeThumb(); }, 2000);
  });

  // iframe 로드 자체 실패 → 썸네일 유지 (done을 true로 잠금)
  iframe.addEventListener('error', () => {
    done = true; // fadeThumb 차단 — 썸네일 그대로 유지
    if (iframe.parentNode) iframe.remove();
  });

  // Vimeo play 이벤트 수신 → 실제 재생 확인 시 즉시 페이드
  const _onVimeoMsg = (e) => {
    if (e.origin !== 'https://player.vimeo.com') return;
    try {
      if (JSON.parse(e.data).event === 'play') {
        fadeThumb();
        window.removeEventListener('message', _onVimeoMsg);
      }
    } catch (err) {}
  };
  window.addEventListener('message', _onVimeoMsg);

  // 8초 내 iframe 로드 자체가 없으면 썸네일 유지
  setTimeout(() => {
    if (!iframeLoaded) {
      done = true; // 썸네일 영구 유지
      if (iframe.parentNode) iframe.remove();
    }
  }, 8000);
});

/* hero video cover — play/timeupdate 감지 후 페이드아웃
   - Vimeo 재생 확인 시 즉시 페이드
   - 로드 실패/autoplay 차단/느린 네트워크 → 5초 후 썸네일 그대로 유지하며 cover 페이드
   - iframe 자체 오류(ERR_NETWORK 등) → cover를 thumbnail 이미지로 교체 후 유지 */
const heroCover = document.getElementById('heroVideoCover');
if (heroCover) {
  let coverGone = false;
  const fadeHeroCover = () => {
    if (coverGone) return;
    coverGone = true;
    heroCover.style.opacity = '0';
  };

  // 로드 실패 시 썸네일 폴백: iframe을 제거하고 cover를 영구 유지
  const fallbackToThumbnail = () => {
    const iframe = document.getElementById('heroVideoIframe');
    if (iframe) iframe.remove();
    // cover는 그대로 표시 (opacity:1 유지, 썸네일 이미지가 보임)
    coverGone = true; // fadeHeroCover 재호출 방지
  };

  const _heroIframe = document.getElementById('heroVideoIframe');
  if (_heroIframe) {
    let iframeLoaded = false;

    _heroIframe.addEventListener('load', () => {
      iframeLoaded = true;
      try {
        _heroIframe.contentWindow.postMessage(JSON.stringify({method:'addEventListener',value:'play'}), 'https://player.vimeo.com');
        _heroIframe.contentWindow.postMessage(JSON.stringify({method:'addEventListener',value:'timeupdate'}), 'https://player.vimeo.com');
      } catch(e) {}
    });

    // iframe 자체 에러 (네트워크 차단 등)
    _heroIframe.addEventListener('error', fallbackToThumbnail);

    window.addEventListener('message', (e) => {
      if (e.origin !== 'https://player.vimeo.com') return;
      if (e.source !== _heroIframe.contentWindow) return;
      try {
        const ev = JSON.parse(e.data).event;
        if (ev === 'play' || ev === 'timeupdate') fadeHeroCover();
      } catch(e) {}
    });

    // 5초 안에 재생 신호 없으면 커버 제거 (autoplay 차단 환경에서도 UI 진행)
    setTimeout(() => {
      if (!coverGone) fadeHeroCover();
    }, 5000);

    // 10초 안에 iframe 로드 자체가 안 되면 썸네일 폴백
    setTimeout(() => {
      if (!iframeLoaded) fallbackToThumbnail();
    }, 10000);
  } else {
    // iframe이 없으면 즉시 썸네일 표시
    setTimeout(fadeHeroCover, 100);
  }
}

/* ─── 페이지 전환 로더 ──────────────────────────────────────── */
document.querySelectorAll('a[href]').forEach(link => {
  const url = link.getAttribute('href');
  if (!url || url.startsWith('#') || url.startsWith('http') || link.target === '_blank') return;
  link.addEventListener('click', e => {
    e.preventDefault();
    const loader = document.getElementById('page-loader');
    if (loader) {
      loader.style.transition = 'none';
      loader.style.opacity = '1';
      loader.style.pointerEvents = 'all';
    }
    setTimeout(() => { window.location.href = url; }, 150);
  });
});

/* ─── Journey 스크롤 등장 ───────────────────────────────────── */
const journalItems = document.querySelectorAll('.journal-item');
if (journalItems.length) {
  journalItems.forEach(el => el.classList.add('j-anim'));
  const jObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('j-visible'); jObs.unobserve(e.target); }
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });
  journalItems.forEach(el => jObs.observe(el));
}

/* ─── History 스크롤 등장 ───────────────────────────────────── */
const historyRows = document.querySelectorAll('.hs-year-row, .hs-row');
if (historyRows.length) {
  historyRows.forEach((el, i) => {
    el.classList.add('h-anim');
    el.style.transitionDelay = (i * 0.07) + 's';
  });
  const hObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('h-visible'); hObs.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  historyRows.forEach(el => hObs.observe(el));
}

/* ─── 이미지 로드 블러 ──────────────────────────────────────── */
document.querySelectorAll('.journal-img, .iv-img').forEach(img => {
  img.classList.add('img-blur');
  if (img.complete && img.naturalWidth) {
    img.classList.remove('img-blur');
  } else {
    img.addEventListener('load', () => img.classList.remove('img-blur'));
  }
});

/* ─── Works 첫 스크롤 스태거 ────────────────────────────────── */
const worksSection = document.getElementById('works');
if (worksSection) {
  const worksObs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      staggerWorkCards([...document.querySelectorAll('.work-card:not(.hidden)')]);
      worksObs.disconnect();
    }
  }, { threshold: 0.08 });
  worksObs.observe(worksSection);
}

/* ─── 페이지 로더 ────────────────────────────────────────────── */
(function() {
  const loader = document.getElementById('page-loader');
  if (!loader) return;

  // 인라인 style="opacity:0" 이 class보다 우선하므로 직접 style로 제어
  let loaded = false;
  const showLoader = () => { loader.style.opacity = '1'; loader.style.pointerEvents = 'all'; };
  const hideLoader = () => { loader.style.opacity = '0'; loader.style.pointerEvents = 'none'; loaded = true; };

  // 해시 앵커 스크롤: 브라우저 자동 스크롤 차단 후 로더 뒤에서 정확한 위치로 이동
  const hash = window.location.hash;
  if (hash) {
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
  }

  let afterLoadCalled = false;
  const afterLoad = () => {
    if (afterLoadCalled) return;
    afterLoadCalled = true;
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        const navOffset = window.innerWidth <= 860 ? 52 : 0;
        const extraPad = window.innerWidth <= 860 ? 80 : 60;
        const scrollTarget = target.querySelector('.arc-meta') || target;
        const y = scrollTarget.getBoundingClientRect().top + window.scrollY - navOffset - extraPad;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      }
    }
    hideLoader();
    requestAnimationFrame(() => { document.documentElement.style.scrollBehavior = ''; });
  };

  if (document.readyState === 'complete') { afterLoad(); }
  else {
    window.addEventListener('load', afterLoad);
    // 느린 네트워크에서도 로더가 영원히 남지 않도록 8초 강제 해제
    setTimeout(afterLoad, 8000);
  }

  // bfcache 복원 시 (뒤로가기) 로더 즉시 숨김
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      loader.style.transition = 'none';
      hideLoader();
    }
  });

})();

/* ─── 위로 가기 버튼 ─────────────────────────────────────────── */
const scrollTopBtn = document.getElementById('scrollTop');
if (scrollTopBtn) {
  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ─── 이메일 플로팅 버튼 (Journey/Interview) ─────────────────── */
const emailFloatBtn = document.getElementById('emailFloat');
if (emailFloatBtn) {
  emailFloatBtn.classList.add('visible');
  emailFloatBtn.addEventListener('click', openEmailPanel);
}

/* ─── 이메일 패널 포커스 트랩 ────────────────────────────────── */
emailPanel?.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  const confirmVisible = epConfirm?.classList.contains('show');
  const focusable = confirmVisible
    ? [document.getElementById('epConfirmSend'), document.getElementById('epConfirmBack')]
    : [epFrom, epMessage, document.getElementById('epSend'), document.getElementById('epCancel')];
  const first = focusable[0];
  const last  = focusable[focusable.length - 1];
  if (e.shiftKey) {
    if (document.activeElement === first) { e.preventDefault(); last.focus(); }
  } else {
    if (document.activeElement === last)  { e.preventDefault(); first.focus(); }
  }
});

/* ─── Projects 스크롤 등장 애니메이션 ───────────────────────── */
const projRows = document.querySelectorAll('.proj-row');
if (projRows.length) {
  projRows.forEach(el => el.classList.add('p-anim'));
  const projObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('p-visible');
        projObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  projRows.forEach(el => projObs.observe(el));
}

/* ─── 이미지 blur-up 로딩 ───────────────────────────────────── */
document.querySelectorAll('img[loading="lazy"]').forEach(img => {
  if (img.complete && img.naturalWidth > 0) return;
  img.classList.add('img-lazy');
  img.addEventListener('load', () => img.classList.add('loaded'));
});

/* ─── 이미지 onerror 폴백 ───────────────────────────────────── */
// 모든 img 태그에 로드 실패 시 img-error 클래스 부여
document.querySelectorAll('img').forEach(img => {
  // 이미 실패한 이미지(src 없거나 broken) 처리
  if (img.complete && img.naturalWidth === 0 && img.src && !img.src.endsWith('/')) {
    img.classList.add('img-error');
  }
  img.addEventListener('error', () => {
    img.classList.add('img-error');
    img.classList.remove('img-lazy');
  }, { once: true });
});

/* ─── 앨범커버 오버레이 아티스트명 주입 ─────────────────────── */
document.querySelectorAll('.work-card[data-category="album-cover"]').forEach((card, i) => {
  const overlay = card.querySelector('.work-overlay');
  if (overlay && worksData[i]?.artist) {
    const el = document.createElement('span');
    el.className = 'work-artist';
    el.textContent = worksData[i].artist;
    overlay.appendChild(el);
  }
});


/* ─── 스크롤 프로그레스 바 ───────────────────────────────────── */
if (!document.body.classList.contains('history-page') && !document.body.classList.contains('interview-page') && !document.body.classList.contains('archive-page')) {
  const scrollProgress = document.createElement('div');
  scrollProgress.className = 'scroll-progress';
  document.body.appendChild(scrollProgress);
  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight <= 0) return;
    scrollProgress.style.width = (window.scrollY / docHeight * 100) + '%';
  }, { passive: true });
}

/* ─── 커스텀 커서 ────────────────────────────────────────────── */
if (window.matchMedia('(hover: hover)').matches) {
  const dot = document.createElement('div');
  dot.className = 'cursor-dot cursor-hidden';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring cursor-hidden';
  document.body.append(dot, ring);

  let mouseX = 0, mouseY = 0, ringX = -100, ringY = -100, _ringRafId = null;

  function _tickRing() {
    const dx = mouseX - ringX, dy = mouseY - ringY;
    if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
      ringX += dx * 0.1; ringY += dy * 0.1;
      ring.style.left = ringX + 'px'; ring.style.top = ringY + 'px';
      _ringRafId = requestAnimationFrame(_tickRing);
    } else {
      _ringRafId = null;
    }
  }

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.left = mouseX + 'px'; dot.style.top = mouseY + 'px';
    dot.classList.remove('cursor-hidden'); ring.classList.remove('cursor-hidden');
    if (!_ringRafId) _ringRafId = requestAnimationFrame(_tickRing);
  });
  document.addEventListener('mouseleave', () => {
    dot.classList.add('cursor-hidden'); ring.classList.add('cursor-hidden');
  });

  const hoverTargets = 'a, button, .work-card, .proj-carousel-btn, .modal-close, .pg-close, .pl-close, .scroll-top, .email-float, .sb-link, .nav-link, .nav-link--sub, .lang-btn, .hamburger';
  document.querySelectorAll(hoverTargets).forEach(el => {
    el.addEventListener('mouseenter', () => { dot.classList.add('cursor-hover'); ring.classList.add('cursor-hover'); });
    el.addEventListener('mouseleave', () => { dot.classList.remove('cursor-hover'); ring.classList.remove('cursor-hover'); });
  });
}
