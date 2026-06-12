/**
 * 한글 나래 (Hangul Narae) - Application Logic with Multilingual Support
 */

// ==========================================================================
// 1. Data Sets (자음, 모음, 단어 데이터)
// ==========================================================================

const CONSONANTS = [
    { 
        char: 'ㄱ', 
        name: { ko: '기역', en: 'Giyok', ja: 'キヨク', zh: '基域', vi: 'Giyok' }, 
        exKo: '가지', 
        exEn: { ko: '가지', en: 'Eggplant', ja: 'ナス', zh: '茄子', vi: 'Cà tím' }, 
        emoji: '🍆' 
    },
    { 
        char: 'ㄴ', 
        name: { ko: '니은', en: 'Nieun', ja: 'ニウン', zh: '尼恩', vi: 'Nieun' }, 
        exKo: '나비', 
        exEn: { ko: '나비', en: 'Butterfly', ja: '蝶', zh: '蝴蝶', vi: 'Con bướm' }, 
        emoji: '🦋' 
    },
    { 
        char: 'ㄷ', 
        name: { ko: '디귿', en: 'Digeut', ja: 'ディグッ', zh: '提乙', vi: 'Digeut' }, 
        exKo: '당근', 
        exEn: { ko: '당근', en: 'Carrot', ja: '人参', zh: '胡萝卜', vi: 'Củ cà rốt' }, 
        emoji: '🥕' 
    },
    { 
        char: 'ㄹ', 
        name: { ko: '리을', en: 'Rieul', ja: 'リウル', zh: '里乙', vi: 'Rieul' }, 
        exKo: '라디오', 
        exEn: { ko: '라디오', en: 'Radio', ja: 'ラジオ', zh: '收音机', vi: 'Radio' }, 
        emoji: '📻' 
    },
    { 
        char: 'ㅁ', 
        name: { ko: '미음', en: 'Mieum', ja: 'ミウム', zh: '美音', vi: 'Mieum' }, 
        exKo: '모자', 
        exEn: { ko: '모자', en: 'Hat', ja: '帽子', zh: '帽子', vi: 'Cái mũ' }, 
        emoji: '🎩' 
    },
    { 
        char: 'ㅂ', 
        name: { ko: '비읍', en: 'Bieup', ja: 'ビウッ', zh: '飞邑', vi: 'Bieup' }, 
        exKo: '버스', 
        exEn: { ko: '버스', en: 'Bus', ja: 'バス', zh: '公交车', vi: 'Xe buýt' }, 
        emoji: '🚌' 
    },
    { 
        char: 'ㅅ', 
        name: { ko: '시옷', en: 'Siot', ja: 'シオッ', zh: '柴喔', vi: 'Siot' }, 
        exKo: '사과', 
        exEn: { ko: '사과', en: 'Apple', ja: 'りんご', zh: '苹果', vi: 'Quả táo' }, 
        emoji: '🍎' 
    },
    { 
        char: 'ㅇ', 
        name: { ko: '이응', en: 'Ieung', ja: 'イウン', zh: '移应', vi: 'Ieung' }, 
        exKo: '오리', 
        exEn: { ko: '오리', en: 'Duck', ja: 'アヒル', zh: '鸭子', vi: 'Con vịt' }, 
        emoji: '🦆' 
    },
    { 
        char: 'ㅈ', 
        name: { ko: '지읒', en: 'Jieut', ja: 'ジウッ', zh: '池乙', vi: 'Jieut' }, 
        exKo: '지도', 
        exEn: { ko: '지도', en: 'Map', ja: '地図', zh: '地图', vi: 'Bản đồ' }, 
        emoji: '🗺️' 
    },
    { 
        char: 'ㅊ', 
        name: { ko: '치읒', en: 'Chieut', ja: 'チウッ', zh: '齿乙', vi: 'Chieut' }, 
        exKo: '치즈', 
        exEn: { ko: '치즈', en: 'Cheese', ja: 'チーズ', zh: '芝士', vi: 'Phô mai' }, 
        emoji: '🧀' 
    },
    { 
        char: 'ㅋ', 
        name: { ko: '키읔', en: 'Kieuk', ja: 'キウッ', zh: '箕乙', vi: 'Kieuk' }, 
        exKo: '코끼리', 
        exEn: { ko: '코끼리', en: 'Elephant', ja: 'ゾウ', zh: '大象', vi: 'Con voi' }, 
        emoji: '🐘' 
    },
    { 
        char: 'ㅌ', 
        name: { ko: '티읕', en: 'Tieut', ja: 'ティウッ', zh: '提乙', vi: 'Tieut' }, 
        exKo: '토끼', 
        exEn: { ko: '토끼', en: 'Rabbit', ja: 'うさぎ', zh: '兔子', vi: 'Con thỏ' }, 
        emoji: '🐰' 
    },
    { 
        char: 'ㅍ', 
        name: { ko: '피읖', en: 'Pieup', ja: 'ピウッ', zh: '避乙', vi: 'Pieup' }, 
        exKo: '피아노', 
        exEn: { ko: '피아노', en: 'Piano', ja: 'ピアノ', zh: '钢琴', vi: 'Đàn piano' }, 
        emoji: '🎹' 
    },
    { 
        char: 'ㅎ', 
        name: { ko: '히읗', en: 'Hieut', ja: 'ヒウッ', zh: '希乙', vi: 'Hieut' }, 
        exKo: '호랑이', 
        exEn: { ko: '호랑이', en: 'Tiger', ja: '虎', zh: '老虎', vi: 'Con hổ' }, 
        emoji: '🐯' 
    },
    { 
        char: 'ㄲ', 
        name: { ko: '쌍기역', en: 'Ssang-giyok', ja: 'サンギヨク', zh: '双基域', vi: 'Ssang-giyok' }, 
        exKo: '까치', 
        exEn: { ko: '까치', en: 'Magpie', ja: 'カササギ', zh: '喜鹊', vi: 'Chim ác là' }, 
        emoji: '🐦' 
    },
    { 
        char: 'ㄸ', 
        name: { ko: '쌍디귿', en: 'Ssang-digeut', ja: 'サンディグッ', zh: '双提乙', vi: 'Ssang-digeut' }, 
        exKo: '딸기', 
        exEn: { ko: '딸기', en: 'Strawberry', ja: 'イチゴ', zh: '草莓', vi: 'Quả dâu tây' }, 
        emoji: '🍓' 
    },
    { 
        char: 'ㅃ', 
        name: { ko: '쌍비읍', en: 'Ssang-bieup', ja: 'サンビウッ', zh: '双飞邑', vi: 'Ssang-bieup' }, 
        exKo: '빵', 
        exEn: { ko: '빵', en: 'Bread', ja: 'パン', zh: '面包', vi: 'Bánh mì' }, 
        emoji: '🍞' 
    },
    { 
        char: 'ㅆ', 
        name: { ko: '쌍시옷', en: 'Ssang-siot', ja: 'サンシオッ', zh: '双柴喔', vi: 'Ssang-siot' }, 
        exKo: '쓰레기', 
        exEn: { ko: '쓰레기', en: 'Trash Can', ja: 'ゴミ箱', zh: '垃圾', vi: 'Rác' }, 
        emoji: '🗑️' 
    },
    { 
        char: 'ㅉ', 
        name: { ko: '쌍지읒', en: 'Ssang-jieut', ja: 'サンジウッ', zh: '双池乙', vi: 'Ssang-jieut' }, 
        exKo: '찌개', 
        exEn: { ko: '찌개', en: 'Stew', ja: 'チゲ', zh: '浓汤', vi: 'Món hầm' }, 
        emoji: '🍲' 
    }
];

const VOWELS = [
    { 
        char: 'ㅏ', 
        name: { ko: '아', en: 'Ah', ja: 'ア', zh: '阿', vi: 'Ah' }, 
        exKo: '아기', 
        exEn: { ko: '아기', en: 'Baby', ja: '赤ちゃん', zh: '婴儿', vi: 'Em bé' }, 
        emoji: '👶' 
    },
    { 
        char: '야', 
        char: 'ㅑ', 
        name: { ko: '야', en: 'Yah', ja: 'ヤ', zh: '呀', vi: 'Yah' }, 
        exKo: '야구', 
        exEn: { ko: '야구', en: 'Baseball', ja: '野球', zh: '棒球', vi: 'Bóng chày' }, 
        emoji: '⚾' 
    },
    { 
        char: 'ㅓ', 
        name: { ko: '어', en: 'Oh', ja: 'オ', zh: '喔', vi: 'Oh' }, 
        exKo: '어머니', 
        exEn: { ko: '어머니', en: 'Mother', ja: 'お母さん', zh: '母亲', vi: 'Mẹ' }, 
        emoji: '👩' 
    },
    { 
        char: 'ㅕ', 
        name: { ko: '여', en: 'Yoh', ja: 'ヨ', zh: '哟', vi: 'Yoh' }, 
        exKo: '여우', 
        exEn: { ko: '여우', en: 'Fox', ja: 'キツネ', zh: '狐狸', vi: 'Con cáo' }, 
        emoji: '🦊' 
    },
    { 
        char: 'ㅗ', 
        name: { ko: '오', en: 'Oh', ja: 'オ', zh: '奥', vi: 'Oh' }, 
        exKo: '오이', 
        exEn: { ko: '오이', en: 'Cucumber', ja: 'きゅうり', zh: '黄瓜', vi: 'Dưa chuột' }, 
        emoji: '🥒' 
    },
    { 
        char: 'ㅛ', 
        name: { ko: '요', en: 'Yoh', ja: 'ヨ', zh: '哟', vi: 'Yoh' }, 
        exKo: '요리사', 
        exEn: { ko: '요리사', en: 'Chef', ja: '料理人', zh: '厨师', vi: 'Đầu bếp' }, 
        emoji: '🧑‍🍳' 
    },
    { 
        char: 'ㅜ', 
        name: { ko: '우', en: 'Oo', ja: 'ウ', zh: '吾', vi: 'Oo' }, 
        exKo: '우산', 
        exEn: { ko: '우산', en: 'Umbrella', ja: '傘', zh: '雨伞', vi: 'Cái ô' }, 
        emoji: '☂️' 
    },
    { 
        char: 'ㅠ', 
        name: { ko: '유', en: 'Yoo', ja: 'ユ', zh: '攸', vi: 'Yoo' }, 
        exKo: '우유', 
        exEn: { ko: '우유', en: 'Milk', ja: '牛乳', zh: '牛奶', vi: 'Sữa' }, 
        emoji: '🥛' 
    },
    { 
        char: 'ㅡ', 
        name: { ko: '으', en: 'Eu', ja: 'ウ', zh: '唔', vi: 'Eu' }, 
        exKo: '은행', 
        exEn: { ko: '은행', en: 'Bank', ja: '銀行', zh: '银行', vi: 'Ngân hàng' }, 
        emoji: '🏦' 
    },
    { 
        char: 'ㅣ', 
        name: { ko: '이', en: 'Ee', ja: 'イ', zh: '伊', vi: 'Ee' }, 
        exKo: '이빨', 
        exEn: { ko: '이빨', en: 'Tooth', ja: '歯', zh: '牙齿', vi: 'Răng' }, 
        emoji: '🦷' 
    },
    { 
        char: 'ㅐ', 
        name: { ko: '애', en: 'Ae', ja: 'エ', zh: '哀', vi: 'Ae' }, 
        exKo: '애벌레', 
        exEn: { ko: '애벌레', en: 'Caterpillar', ja: '青虫', zh: '毛毛虫', vi: 'Sâu bướm' }, 
        emoji: '🐛' 
    },
    { 
        char: 'ㅔ', 
        name: { ko: '에', en: 'E', ja: 'エ', zh: '诶', vi: 'E' }, 
        exKo: '에어컨', 
        exEn: { ko: '에어컨', en: 'Air Conditioner', ja: 'エアコン', zh: '空调', vi: 'Điều hòa' }, 
        emoji: '❄️' 
    },
    { 
        char: 'ㅒ', 
        name: { ko: '얘', en: 'Yae', ja: 'イェ', zh: '耶', vi: 'Yae' }, 
        exKo: '얘기', 
        exEn: { ko: '얘기', en: 'Conversation', ja: '話', zh: '谈话', vi: 'Trò chuyện' }, 
        emoji: '💬' 
    },
    { 
        char: 'ㅖ', 
        name: { ko: '예', en: 'Ye', ja: 'イェ', zh: '叶', vi: 'Ye' }, 
        exKo: '예술', 
        exEn: { ko: '예술', en: 'Art', ja: '芸術', zh: '艺术', vi: 'Nghệ thuật' }, 
        emoji: '🎨' 
    },
    { 
        char: 'ㅘ', 
        name: { ko: '와', en: 'Wa', ja: 'ワ', zh: '洼', vi: 'Wa' }, 
        exKo: '와인', 
        exEn: { ko: '와인', en: 'Wine', ja: 'ワイン', zh: '葡萄酒', vi: 'Rượu vang' }, 
        emoji: '🍷' 
    },
    { 
        char: 'ㅙ', 
        name: { ko: '왜', en: 'Wae', ja: 'ウェ', zh: '歪', vi: 'Wae' }, 
        exKo: '왜가리', 
        exEn: { ko: '왜가리', en: 'Heron', ja: 'アオサギ', zh: '苍鹭', vi: 'Con diệc' }, 
        emoji: '🐦' 
    },
    { 
        char: 'ㅚ', 
        name: { ko: '외', en: 'Oe', ja: 'ウェ', zh: '外', vi: 'Oe' }, 
        exKo: '외계인', 
        exEn: { ko: '외계인', en: 'Alien', ja: '宇宙人', zh: '外星人', vi: 'Người ngoài hành tinh' }, 
        emoji: '👽' 
    },
    { 
        char: 'ㅝ', 
        name: { ko: '워', en: 'Wo', ja: 'ウォ', zh: '窝', vi: 'Wo' }, 
        exKo: '워터파크', 
        exEn: { ko: '워터파크', en: 'Waterpark', ja: 'ウォーターパーク', zh: '水上乐园', vi: 'Công viên nước' }, 
        emoji: '🏊' 
    },
    { 
        char: 'ㅞ', 
        name: { ko: '웨', en: 'We', ja: 'ウェ', zh: '威', vi: 'We' }, 
        exKo: '웨딩드레스', 
        exEn: { ko: '웨딩드레스', en: 'Wedding Dress', ja: 'ウェディングドレス', zh: '婚纱', vi: 'Váy cưới' }, 
        emoji: '👰' 
    },
    { 
        char: 'ㅟ', 
        name: { ko: '위', en: 'Wi', ja: 'ウィ', zh: '卫', vi: 'Wi' }, 
        exKo: '위장', 
        exEn: { ko: '위장', en: 'Stomach', ja: '胃', zh: '胃', vi: 'Dạ dày' }, 
        emoji: '🫁' 
    },
    { 
        char: 'ㅢ', 
        name: { ko: '의', en: 'Ui', ja: 'ウィ', zh: '依', vi: 'Ui' }, 
        exKo: '의자', 
        exEn: { ko: '의자', en: 'Chair', ja: '椅子', zh: '椅子', vi: 'Cái ghế' }, 
        emoji: '🪑' 
    }
];

const QUIZ_WORDS = [
    { word: '사과', emoji: '🍎' },
    { word: '나비', emoji: '🦋' },
    { word: '우유', emoji: '🥛' },
    { word: '버스', emoji: '🚌' },
    { word: '가지', emoji: '🍆' },
    { word: '당근', emoji: '🥕' },
    { word: '사자', emoji: '🦁' },
    { word: '바나나', emoji: '🍌' },
    { word: '토끼', emoji: '🐰' },
    { word: '수박', emoji: '🍉' },
    { word: '오리', emoji: '🦆' },
    { word: '포도', emoji: '🍇' },
    { word: '기차', emoji: '🚂' },
    { word: '호랑이', emoji: '🐯' },
    { word: '의자', emoji: '🪑' }
];

const BUILDER_INITIALS = ['ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
const BUILDER_MEDIALS = ['ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ', 'ㅙ', 'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ'];
const BUILDER_FINALS = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];

// ==========================================================================
// 2. Multilingual Dictionary
// ==========================================================================

const TRANSLATIONS = {
    ko: {
        'logo-sub': 'Hangul Narae',
        'nav-letters': '자모음 학습',
        'nav-builder': '글자 조합기',
        'nav-writing': '따라 쓰기',
        'nav-quiz': '단어 퀴즈',
        'letters-title': '자음과 모음 알아보기',
        'letters-subtitle': '글자를 클릭하여 소리를 듣고, 대표 단어를 확인해 보세요!',
        'letters-consonants': '자음 (Consonants)',
        'letters-vowels': '모음 (Vowels)',
        'letters-consonants-label': '자음',
        'letters-vowels-label': '모음',
        'letters-empty': '원하는 자음이나 모음을 클릭하여 학습을 시작하세요!',
        'letters-btn-listen': '발음 듣기',
        'letters-ex-label': '대표 단어',
        'builder-title': '글자 조합기',
        'builder-subtitle': '초성(첫소리), 중성(가운데소리), 종성(끝소리/받침)을 골라 글자를 만들어 보세요!',
        'builder-initial': '첫소리 (초성)',
        'builder-medial': '가운데소리 (중성)',
        'builder-final': '끝소리 (종성 / 받침)',
        'builder-result-label': '합성된 글자',
        'builder-btn-listen': '소리 듣기',
        'builder-btn-reset': '초기화',
        'builder-none': '없음',
        'writing-title': '획순 따라 쓰기',
        'writing-subtitle': '쓰고 싶은 글자를 선택하고 아래 그리기판에 획을 따라 써 보세요.',
        'writing-consonants': '자음',
        'writing-vowels': '모음',
        'writing-brush-color': '선 색상',
        'writing-brush-size': '선 두께',
        'quiz-title': '재미있는 한글 단어 퀴즈',
        'quiz-subtitle': '지금까지 배운 단어 실력을 뽐내보세요!',
        'quiz-start-title': '한글 퀴즈에 도전해 보실래요?',
        'quiz-start-desc': '알맞은 그림과 글자를 맞추는 다양한 문제가 나옵니다.',
        'quiz-btn-start': '퀴즈 시작하기',
        'quiz-score-label': '점수:',
        'quiz-q-word': '다음 중 아래 그림에 맞는 단어를 고르세요.',
        'quiz-q-sound': '소리를 들으시고 알맞은 단어 카드를 고르세요.',
        'quiz-q-label': '문제',
        'quiz-btn-replay': '다시 듣기',
        'quiz-score-desc': '최종 점수',
        'quiz-btn-restart': '다시 도전하기',
        'quiz-result-title-perfect': '완벽합니다!',
        'quiz-result-title-good': '참 잘했어요!',
        'quiz-result-title-try': '아쉽지만 괜찮아요!',
        'quiz-result-feedback-perfect': '최고예요! 한글 마스터가 되었네요. 단어의 발음과 글자를 완벽히 기억하고 있습니다!',
        'quiz-result-feedback-good': '좋은 성적입니다! 조금만 더 복습하면 100점을 받을 수 있을 거예요.',
        'quiz-result-feedback-try': '다시 한 번 차근차근 배워볼까요? 노력하면 언제든 잘할 수 있어요!',
        'modal-title': '🔊 한국어 음성(TTS) 설정 안내',
        'modal-desc': '본 프로그램은 원활한 한국어 발음 안내를 위해 브라우저의 한국어 음성 엔진을 사용합니다.',
        'modal-sub-desc': '소리가 들리지 않으면 스피커 볼륨을 확인하시거나 기기 설정의 한국어 TTS 기능이 활성화되어 있는지 확인해 주세요.',
        'modal-btn-confirm': '확인했습니다'
    },
    en: {
        'logo-sub': 'Hangul Narae',
        'nav-letters': 'Letters Study',
        'nav-builder': 'Syllable Builder',
        'nav-writing': 'Writing Practice',
        'nav-quiz': 'Word Quiz',
        'letters-title': 'Learn Consonants and Vowels',
        'letters-subtitle': 'Click a letter to hear its sound and check the representative word!',
        'letters-consonants': 'Consonants',
        'letters-vowels': 'Vowels',
        'letters-consonants-label': 'Consonant',
        'letters-vowels-label': 'Vowel',
        'letters-empty': 'Click a consonant or vowel to start learning!',
        'letters-btn-listen': 'Hear Sound',
        'letters-ex-label': 'Example Word',
        'builder-title': 'Syllable Block Builder',
        'builder-subtitle': 'Choose initial, medial, and final consonants to create a combined block!',
        'builder-initial': 'Initial (Choseong)',
        'builder-medial': 'Medial (Jungseong)',
        'builder-final': 'Final (Jongseong / Batchim)',
        'builder-result-label': 'Combined Syllable',
        'builder-btn-listen': 'Hear Sound',
        'builder-btn-reset': 'Reset',
        'builder-none': 'None',
        'writing-title': 'Stroke Order Writing',
        'writing-subtitle': 'Select a letter to write and trace it on the canvas board below.',
        'writing-consonants': 'Consonants',
        'writing-vowels': 'Vowels',
        'writing-brush-color': 'Pen Color',
        'writing-brush-size': 'Thickness',
        'quiz-title': 'Fun Hangul Word Quiz',
        'quiz-subtitle': 'Show off the vocabulary skills you have learned so far!',
        'quiz-start-title': 'Would you like to try the Hangul Quiz?',
        'quiz-start-desc': 'Various questions will appear to match pictures with Korean words.',
        'quiz-btn-start': 'Start Quiz',
        'quiz-score-label': 'Score:',
        'quiz-q-word': 'Select the correct word for the picture below.',
        'quiz-q-sound': 'Listen to the sound and choose the correct word card.',
        'quiz-q-label': 'Question',
        'quiz-btn-replay': 'Listen Again',
        'quiz-score-desc': 'Final Score',
        'quiz-btn-restart': 'Try Again',
        'quiz-result-title-perfect': 'Perfect Score!',
        'quiz-result-title-good': 'Excellent Job!',
        'quiz-result-title-try': 'Good Try, Don\'t Give Up!',
        'quiz-result-feedback-perfect': 'Fantastic! You have become a Hangul Master. You remember the words and pronunciations perfectly!',
        'quiz-result-feedback-good': 'Great job! Just a little more review and you can get a perfect score.',
        'quiz-result-feedback-try': 'Shall we study step by step again? With effort, you can do it anytime!',
        'modal-title': '🔊 Korean Voice (TTS) Setup Guide',
        'modal-desc': 'This program uses the browser\'s built-in Korean voice synthesis (TTS) to play correct Korean pronunciations.',
        'modal-sub-desc': 'If you can\'t hear sound, please check your speaker volume or make sure Korean TTS voice is activated in your system settings.',
        'modal-btn-confirm': 'I understand'
    },
    ja: {
        'logo-sub': 'Hangul Narae',
        'nav-letters': '文字学習',
        'nav-builder': '文字組合せ',
        'nav-writing': '書き取り練習',
        'nav-quiz': '単語クイズ',
        'letters-title': '子音と母音を学ぶ',
        'letters-subtitle': '文字をクリックして発音を聞き、代表的な単語を確認しましょう！',
        'letters-consonants': '子音 (Consonants)',
        'letters-vowels': '母音 (Vowels)',
        'letters-consonants-label': '子音',
        'letters-vowels-label': '母音',
        'letters-empty': '子音または母音をクリックして学習を始めましょう！',
        'letters-btn-listen': '発音を聞く',
        'letters-ex-label': '代表単語',
        'builder-title': '文字組合せ機',
        'builder-subtitle': '初声（子音）、中声（母音）、終声（パッチム）を選んでハングルを作りましょう！',
        'builder-initial': '初声 (頭音)',
        'builder-medial': '中声 (母音)',
        'builder-final': '終声 (パッチム)',
        'builder-result-label': '合成された文字',
        'builder-btn-listen': '音を聞く',
        'builder-btn-reset': 'リセット',
        'builder-none': 'なし',
        'writing-title': '書き順練習',
        'writing-subtitle': '書きたい文字を選択し、下の描画板でなぞってみましょう。',
        'writing-consonants': '子音',
        'writing-vowels': '母音',
        'writing-brush-color': 'ペンの色',
        'writing-brush-size': '太さ',
        'quiz-title': 'ハングル単語クイズ',
        'quiz-subtitle': 'これまでに学んだ単語の実力を発揮しましょう！',
        'quiz-start-title': 'ハングルクイズに挑戦してみますか？',
        'quiz-start-desc': '絵と単語を一致させる様々な問題が出題されます。',
        'quiz-btn-start': 'クイズを開始',
        'quiz-score-label': '得点:',
        'quiz-q-word': '下の絵に最も合う韓国語を選択してください。',
        'quiz-q-sound': '発音を聞いて、正しい単語カードを選んでください。',
        'quiz-q-label': '問題',
        'quiz-btn-replay': 'もう一度聞く',
        'quiz-score-desc': '最終得点',
        'quiz-btn-restart': 'もう一度挑戦',
        'quiz-result-title-perfect': '満点です！',
        'quiz-result-title-good': '素晴らしい！',
        'quiz-result-title-try': 'どんまい！頑張ろう！',
        'quiz-result-feedback-perfect': '最高です！ハングルマスターになりましたね。発音と単語を完璧に覚えています！',
        'quiz-result-feedback-good': '良い成績です！もう少し復習すれば満点が狙えますよ。',
        'quiz-result-feedback-try': 'もう一度ゆっくり勉強してみましょうか？努力すれば必ずできます！',
        'modal-title': '🔊 韓国語音声(TTS)設定のご案内',
        'modal-desc': '当プログラムは、円滑な韓国語発音案内のためにブラウザの内蔵音声合成（TTS）を使用しています。',
        'modal-sub-desc': '音声が聞こえない場合は、スピーカーの音量を確認するか、端末の設定で韓国語TTSが有効になっているか確認してください。',
        'modal-btn-confirm': '確認しました'
    },
    zh: {
        'logo-sub': 'Hangul Narae',
        'nav-letters': '字母学习',
        'nav-builder': '字形组合',
        'nav-writing': '书写练习',
        'nav-quiz': '单词测验',
        'letters-title': '学习辅音与元音',
        'letters-subtitle': '点击字母听取发音，并查看代表单词！',
        'letters-consonants': '辅音 (Consonants)',
        'letters-vowels': '元音 (Vowels)',
        'letters-consonants-label': '辅音',
        'letters-vowels-label': '元音',
        'letters-empty': '点击想要学习的辅音或元音开始吧！',
        'letters-btn-listen': '听发音',
        'letters-ex-label': '代表单词',
        'builder-title': '韩字结构组合器',
        'builder-subtitle': '选择声母（初声）、韵母（中声）、收音（终声）来组合韩字！',
        'builder-initial': '声母 (初声)',
        'builder-medial': '韵母 (中声)',
        'builder-final': '收音 (终声 / 支音)',
        'builder-result-label': '合成字',
        'builder-btn-listen': '听声音',
        'builder-btn-reset': '重置',
        'builder-none': '无',
        'writing-title': '依笔顺描红书写',
        'writing-subtitle': '选择想要书写的字母，在下方的画板上跟着虚线书写。',
        'writing-consonants': '辅音',
        'writing-vowels': '元音',
        'writing-brush-color': '画笔颜色',
        'writing-brush-size': '粗细',
        'quiz-title': '韩语单词趣味测验',
        'quiz-subtitle': '展示你目前所学的韩语单词实力！',
        'quiz-start-title': '想挑战一下韩语单词测验吗？',
        'quiz-start-desc': '将会出现匹配图片与单词的各种问题。',
        'quiz-btn-start': '开始测验',
        'quiz-score-label': '分数:',
        'quiz-q-word': '请选择与下图相对应的韩语单词。',
        'quiz-q-sound': '听读音，选择正确的韩语单词卡。',
        'quiz-q-label': '问题',
        'quiz-btn-replay': '重新播放',
        'quiz-score-desc': '最终得分',
        'quiz-btn-restart': '重新挑战',
        'quiz-result-title-perfect': '满分！太棒了！',
        'quiz-result-title-good': '非常优秀！',
        'quiz-result-title-try': '遗憾但不要气馁！',
        'quiz-result-feedback-perfect': '顶级表现！你已经成为韩语字母达人，能够熟练辨认所有的读音和词汇！',
        'quiz-result-feedback-good': '成绩相当不错！只需稍微复习一下，就能拿到满分。',
        'quiz-result-feedback-try': '我们再从头温习一下好吗？只要坚持练习，下次肯定可以做得更好！',
        'modal-title': '🔊 韩语发音 (TTS) 设置指南',
        'modal-desc': '本程序调用您浏览器的系统发音引擎（TTS）来播放标准的韩语发音。',
        'modal-sub-desc': '如果无法听到声音，请检查喇叭音量或前往您的设备设置中，开启并下载韩语 TTS 语音包。',
        'modal-btn-confirm': '我已了解'
    },
    vi: {
        'logo-sub': 'Hangul Narae',
        'nav-letters': 'Học chữ cái',
        'nav-builder': 'Ghép chữ',
        'nav-writing': 'Luyện viết',
        'nav-quiz': 'Trắc nghiệm từ',
        'letters-title': 'Tìm hiểu phụ âm và nguyên âm',
        'letters-subtitle': 'Nhấp vào chữ cái để nghe phát âm và xem từ vựng tiêu biểu tương ứng!',
        'letters-consonants': 'Phụ âm (Consonants)',
        'letters-vowels': 'Nguyên âm (Vowels)',
        'letters-consonants-label': 'Phụ âm',
        'letters-vowels-label': 'Nguyên âm',
        'letters-empty': 'Nhấp vào một phụ âm hoặc nguyên âm để bắt đầu học!',
        'letters-btn-listen': 'Nghe phát âm',
        'letters-ex-label': 'Từ tiêu biểu',
        'builder-title': 'Bảng ghép âm tiết',
        'builder-subtitle': 'Chọn âm đầu (초성), âm giữa (중성) và âm cuối/phụ âm cuối (종성) để ghép thành một chữ!',
        'builder-initial': 'Âm đầu (Choseong)',
        'builder-medial': 'Âm giữa (Jungseong)',
        'builder-final': 'Âm cuối (Jongseong / Batchim)',
        'builder-result-label': 'Chữ ghép được',
        'builder-btn-listen': 'Nghe âm thanh',
        'builder-btn-reset': 'Đặt lại',
        'builder-none': 'Không',
        'writing-title': 'Luyện viết theo nét',
        'writing-subtitle': 'Chọn chữ cái bạn muốn viết và dùng ngón tay/chuột tô theo nét chữ bên dưới.',
        'writing-consonants': 'Phụ âm',
        'writing-vowels': 'Nguyên âm',
        'writing-brush-color': 'Màu vẽ',
        'writing-brush-size': 'Độ dày cọ',
        'quiz-title': 'Trắc nghiệm từ vựng vui nhộn',
        'quiz-subtitle': 'Hãy kiểm tra xem bạn đã nhớ được bao nhiêu từ vựng rồi nhé!',
        'quiz-start-title': 'Bạn có muốn tham gia thử thách trắc nghiệm?',
        'quiz-start-desc': 'Sẽ có nhiều dạng câu hỏi nhìn hình đoán chữ và nghe âm thanh chọn từ.',
        'quiz-btn-start': 'Bắt đầu chơi',
        'quiz-score-label': 'Điểm:',
        'quiz-q-word': 'Chọn từ tiếng Hàn đúng với hình ảnh bên dưới.',
        'quiz-q-sound': 'Nghe phát âm và chọn thẻ từ tiếng Hàn chính xác.',
        'quiz-q-label': 'Câu hỏi',
        'quiz-btn-replay': 'Nghe lại',
        'quiz-score-desc': 'Điểm số cuối cùng',
        'quiz-btn-restart': 'Chơi lại',
        'quiz-result-title-perfect': 'Xuất sắc! (100 điểm)',
        'quiz-result-title-good': 'Rất tốt!',
        'quiz-result-title-try': 'Đừng nản lòng nhé!',
        'quiz-result-feedback-perfect': 'Tuyệt vời! Bạn đã trở thành Bậc thầy tiếng Hàn. Bạn nhớ rất chuẩn xác từ vựng và cách phát âm!',
        'quiz-result-feedback-good': 'Kết quả rất khả quan! Hãy ôn tập thêm một chút để đạt điểm số tuyệt đối nhé.',
        'quiz-result-feedback-try': 'Chúng ta cùng học lại một lần nữa nhé? Nỗ lực rèn luyện sẽ giúp bạn tiến bộ vượt bậc!',
        'modal-title': '🔊 Hướng dẫn thiết lập giọng đọc tiếng Hàn (TTS)',
        'modal-desc': 'Ứng dụng sử dụng công cụ tổng hợp giọng nói (TTS) tiếng Hàn có sẵn trong trình duyệt của bạn để phát âm.',
        'modal-sub-desc': 'Nếu không nghe thấy âm thanh, hãy kiểm tra âm lượng loa hoặc kiểm tra xem thiết bị của bạn đã bật chức năng đọc văn bản (TTS) tiếng Hàn chưa.',
        'modal-btn-confirm': 'Tôi đã hiểu'
    }
};

// ==========================================================================
// 3. Global State & DOM Element Cache
// ==========================================================================

const state = {
    currentTab: 'letters',
    letterType: 'consonant',
    selectedLetter: null,
    language: localStorage.getItem('hangul_lang') || 'ko', // Persistence key
    
    // Builder State
    builder: {
        initial: 0, // 'ㄱ'
        medial: 0,  // 'ㅏ'
        final: 0    // None
    },

    // Writing State
    writing: {
        target: 'ㄱ',
        type: 'consonant',
        brushColor: '#4F46E5',
        brushSize: 15,
        history: []
    },

    // Quiz State
    quiz: {
        isActive: false,
        questions: [],
        currentIndex: 0,
        score: 0,
        firstTry: true
    }
};

// Elements cache
const DOM = {
    // Navigation & Global
    navButtons: document.querySelectorAll('.nav-btn'),
    tabPanes: document.querySelectorAll('.tab-pane'),
    themeToggle: document.getElementById('theme-toggle'),
    langSelect: document.getElementById('lang-select'),
    
    // Letters Tab
    toggleBtns: document.querySelectorAll('.toggle-btn'),
    lettersGrid: document.getElementById('letters-grid'),
    detailEmpty: document.querySelector('.detail-empty-state'),
    detailContent: document.querySelector('.detail-content'),
    detailLetterType: document.getElementById('detail-letter-type'),
    detailLargeLetter: document.getElementById('detail-large-letter'),
    detailLetterName: document.getElementById('detail-letter-name'),
    detailAudioPlay: document.getElementById('detail-audio-play'),
    detailExampleIcon: document.getElementById('detail-example-icon'),
    detailExampleKo: document.getElementById('detail-example-ko'),
    detailExampleEn: document.getElementById('detail-example-en'),
    detailExampleAudioPlay: document.getElementById('detail-example-audio-play'),

    // Builder Tab
    initialGrid: document.getElementById('initial-grid'),
    medialGrid: document.getElementById('medial-grid'),
    finalGrid: document.getElementById('final-grid'),
    builderResultChar: document.getElementById('builder-result-char'),
    builderBreakdown: document.getElementById('builder-breakdown'),
    builderPlayAudio: document.getElementById('builder-play-audio'),
    builderReset: document.getElementById('builder-reset'),

    // Writing Tab
    writingSelectorTabs: document.querySelectorAll('.selector-tab'),
    writingLettersList: document.getElementById('writing-letters-list'),
    writingTargetDisplay: document.getElementById('writing-target-display'),
    canvasUndo: document.getElementById('canvas-undo'),
    canvasClear: document.getElementById('canvas-clear'),
    canvasPlayAudio: document.getElementById('canvas-play-audio'),
    writingCanvas: document.getElementById('writing-canvas'),
    canvasLetterTemplate: document.getElementById('canvas-letter-template'),
    colorDots: document.querySelectorAll('.color-dot'),
    brushSizeInput: document.getElementById('brush-size'),

    // Quiz Tab
    quizStartScreen: document.getElementById('quiz-start-screen'),
    quizGameScreen: document.getElementById('quiz-game-screen'),
    quizResultScreen: document.getElementById('quiz-result-screen'),
    quizStartBtn: document.getElementById('quiz-start-btn'),
    quizProgressText: document.getElementById('quiz-progress-text'),
    quizScore: document.getElementById('quiz-score'),
    quizProgressBar: document.getElementById('quiz-progress-bar'),
    quizQuestionTitle: document.getElementById('quiz-question-title'),
    quizQuestionEmoji: document.getElementById('quiz-question-emoji'),
    quizQuestionAudioBtn: document.getElementById('quiz-question-audio-btn'),
    quizOptions: document.getElementById('quiz-options'),
    quizResultIcon: document.getElementById('quiz-result-icon'),
    quizResultTitle: document.getElementById('quiz-result-title'),
    quizFinalScore: document.getElementById('quiz-final-score'),
    quizFeedbackText: document.getElementById('quiz-feedback-text'),
    quizRestartBtn: document.getElementById('quiz-restart-btn'),

    // Modal
    ttsModal: document.getElementById('tts-alert-modal'),
    ttsModalClose: document.getElementById('tts-modal-close'),
    confettiCanvas: document.getElementById('confetti-canvas')
};

// ==========================================================================
// 4. Audio & Voice TTS Engine
// ==========================================================================

let koVoice = null;

function initTTS() {
    const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        koVoice = voices.find(voice => voice.lang.startsWith('ko') || voice.lang.includes('KR'));
        const indicator = document.getElementById('tts-status-indicator');
        if (koVoice) {
            if (indicator) indicator.innerHTML = `🟢 한국어 음성 준비 완료 (${koVoice.name})`;
        } else {
            if (indicator) indicator.innerHTML = '🟡 한국어 음성을 찾을 수 없습니다. 브라우저 기본 음성으로 작동합니다.';
        }
    };

    if (window.speechSynthesis) {
        loadVoices();
        window.speechSynthesis.onvoiceschanged = loadVoices;
    } else {
        const indicator = document.getElementById('tts-status-indicator');
        if (indicator) indicator.innerHTML = '🔴 음성 합성(TTS) 기능을 지원하지 않는 브라우저입니다.';
    }
}

function speak(text) {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel(); // Cancel current audio
    
    const utterance = new SpeechSynthesisUtterance(text);
    if (koVoice) {
        utterance.voice = koVoice;
    }
    utterance.lang = 'ko-KR';
    utterance.rate = 0.8; // Learning speed
    utterance.pitch = 1.1; // Cute high pitch
    window.speechSynthesis.speak(utterance);
}

// Sound Effects via Web Audio API (so no external files needed)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTone(freq, type, duration) {
    try {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.type = type;
        osc.frequency.value = freq;
        
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
        
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
        console.error("Audio Context is blocked or not supported yet.", e);
    }
}

function playSuccessSound() {
    playTone(523.25, 'triangle', 0.15); // C5
    setTimeout(() => playTone(659.25, 'triangle', 0.15), 100); // E5
    setTimeout(() => playTone(783.99, 'triangle', 0.3), 200); // G5
}

function playFailSound() {
    playTone(220.00, 'sawtooth', 0.3); // A3
}

// ==========================================================================
// 5. Navigation & Multilingual Setup
// ==========================================================================

function setupNavigation() {
    DOM.navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            switchTab(tabId);
        });
    });

    DOM.themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        DOM.themeToggle.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
        
        // Retain template font colors on canvas
        if (state.currentTab === 'writing') {
            initCanvas();
        }
    });

    DOM.ttsModalClose.addEventListener('click', () => {
        DOM.ttsModal.classList.add('hidden');
        // Resume Audio Context on user interaction
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
    });

    // Language selector change listener
    DOM.langSelect.addEventListener('change', (e) => {
        state.language = e.target.value;
        localStorage.setItem('hangul_lang', state.language);
        updateLanguageUI();
    });

    // Check if modal should be shown (first load)
    setTimeout(() => {
        DOM.ttsModal.classList.remove('hidden');
    }, 800);
}

function switchTab(tabId) {
    state.currentTab = tabId;
    
    // Update Nav UI
    DOM.navButtons.forEach(b => {
        if (b.getAttribute('data-tab') === tabId) {
            b.classList.add('active');
        } else {
            b.classList.remove('active');
        }
    });

    // Update Panes UI
    DOM.tabPanes.forEach(pane => {
        if (pane.id === `${tabId}-tab`) {
            pane.classList.add('active');
        } else {
            pane.classList.remove('active');
        }
    });

    // Tab specific inits
    if (tabId === 'letters') {
        renderLettersGrid();
    } else if (tabId === 'builder') {
        initBuilder();
    } else if (tabId === 'writing') {
        renderWritingSelector();
        initCanvas();
    } else if (tabId === 'quiz') {
        resetQuiz();
    }
}

function updateLanguageUI() {
    const lang = state.language;
    DOM.langSelect.value = lang;
    
    // Update static translated texts
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            el.innerText = TRANSLATIONS[lang][key];
        }
    });

    // Refresh active components
    if (state.currentTab === 'letters') {
        renderLettersGrid();
        if (state.selectedLetter) {
            const item = state.selectedLetter;
            DOM.detailLetterType.innerText = state.letterType === 'consonant' 
                ? TRANSLATIONS[lang]['letters-consonants-label']
                : TRANSLATIONS[lang]['letters-vowels-label'];
            DOM.detailLetterName.innerText = item.name[lang] || item.name.ko;
            DOM.detailExampleEn.innerText = item.exEn[lang] || item.exEn.en;
        }
    } else if (state.currentTab === 'builder') {
        initBuilder();
    } else if (state.currentTab === 'writing') {
        renderWritingSelector();
    } else if (state.currentTab === 'quiz') {
        if (!state.quiz.isActive) {
            resetQuiz();
        } else {
            // Update current active question title
            const q = state.quiz.questions[state.quiz.currentIndex];
            const qType = state.quiz.currentIndex % 2;
            DOM.quizQuestionTitle.innerText = qType === 0 ? TRANSLATIONS[lang]['quiz-q-word'] : TRANSLATIONS[lang]['quiz-q-sound'];
            DOM.quizProgressText.innerText = `${TRANSLATIONS[lang]['quiz-q-label']} ${state.quiz.currentIndex + 1} / 5`;
        }
    }
}

// ==========================================================================
// 6. Letters Tab Logic
// ==========================================================================

function setupLettersTab() {
    DOM.toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            DOM.toggleBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.letterType = btn.getAttribute('data-type');
            renderLettersGrid();
        });
    });

    DOM.detailAudioPlay.addEventListener('click', () => {
        if (state.selectedLetter) {
            speak(state.selectedLetter.char);
        }
    });

    DOM.detailExampleAudioPlay.addEventListener('click', () => {
        if (state.selectedLetter) {
            speak(state.selectedLetter.exKo);
        }
    });
}

function renderLettersGrid() {
    const list = state.letterType === 'consonant' ? CONSONANTS : VOWELS;
    DOM.lettersGrid.innerHTML = '';
    const lang = state.language;
    
    list.forEach(item => {
        const card = document.createElement('div');
        card.className = 'letter-card';
        if (state.selectedLetter && state.selectedLetter.char === item.char) {
            card.classList.add('selected');
        }
        
        card.innerHTML = `
            <span class="char">${item.char}</span>
            <span class="name">${item.name[lang] || item.name.ko}</span>
        `;
        
        card.addEventListener('click', () => {
            selectLetter(item, card);
        });
        
        DOM.lettersGrid.appendChild(card);
    });
}

function selectLetter(item, cardEl) {
    state.selectedLetter = item;
    const lang = state.language;
    
    // Update Grid Selection
    document.querySelectorAll('.letter-card').forEach(c => c.classList.remove('selected'));
    cardEl.classList.add('selected');
    
    // Update details card
    DOM.detailEmpty.classList.add('hidden');
    DOM.detailContent.classList.remove('hidden');
    
    DOM.detailLetterType.innerText = state.letterType === 'consonant' 
        ? TRANSLATIONS[lang]['letters-consonants-label']
        : TRANSLATIONS[lang]['letters-vowels-label'];
        
    DOM.detailLargeLetter.innerText = item.char;
    DOM.detailLetterName.innerText = item.name[lang] || item.name.ko;
    DOM.detailExampleIcon.innerText = item.emoji;
    DOM.detailExampleKo.innerText = item.exKo;
    DOM.detailExampleEn.innerText = item.exEn[lang] || item.exEn.en;
    
    // Play pronunciation
    speak(item.char);
}

// ==========================================================================
// 7. Syllable Builder Logic
// ==========================================================================

function initBuilder() {
    renderBuilderColumn(DOM.initialGrid, BUILDER_INITIALS, 'initial');
    renderBuilderColumn(DOM.medialGrid, BUILDER_MEDIALS, 'medial');
    renderBuilderColumn(DOM.finalGrid, BUILDER_FINALS, 'final');
    
    updateBuilderResult();

    // Rebind listeners once
    DOM.builderPlayAudio.onclick = () => {
        const char = DOM.builderResultChar.innerText;
        speak(char);
    };

    DOM.builderReset.onclick = () => {
        state.builder.initial = 0;
        state.builder.medial = 0;
        state.builder.final = 0;
        
        document.querySelectorAll('#initial-grid .builder-cell').forEach((c, idx) => {
            if (idx === 0) c.classList.add('active'); else c.classList.remove('active');
        });
        document.querySelectorAll('#medial-grid .builder-cell').forEach((c, idx) => {
            if (idx === 0) c.classList.add('active'); else c.classList.remove('active');
        });
        document.querySelectorAll('#final-grid .builder-cell').forEach((c, idx) => {
            if (idx === 0) c.classList.add('active'); else c.classList.remove('active');
        });
        
        updateBuilderResult();
    };
}

function renderBuilderColumn(container, list, type) {
    container.innerHTML = '';
    const lang = state.language;
    
    list.forEach((char, idx) => {
        const cell = document.createElement('div');
        cell.className = 'builder-cell';
        if (state.builder[type] === idx) {
            cell.classList.add('active');
        }
        
        const labelText = char === '' ? (TRANSLATIONS[lang]['builder-none'] || '없음') : char;
        cell.innerText = labelText;
        if (char === '') cell.style.fontSize = '0.8rem';
        
        cell.addEventListener('click', () => {
            state.builder[type] = idx;
            container.querySelectorAll('.builder-cell').forEach(c => c.classList.remove('active'));
            cell.classList.add('active');
            updateBuilderResult();
            
            // Speak component sound
            if (char !== '') speak(char);
        });
        
        container.appendChild(cell);
    });
}

function updateBuilderResult() {
    const iIdx = state.builder.initial;
    const mIdx = state.builder.medial;
    const fIdx = state.builder.final;

    const initial = BUILDER_INITIALS[iIdx];
    const medial = BUILDER_MEDIALS[mIdx];
    const final = BUILDER_FINALS[fIdx];

    // Unicode Syllable Composition Formula
    // Unicode = (initial_index * 21 + medial_index) * 28 + final_index + 0xAC00
    const uniCode = (iIdx * 21 + mIdx) * 28 + fIdx + 44032;
    const resultChar = String.fromCharCode(uniCode);
    
    DOM.builderResultChar.innerText = resultChar;
    
    // Breakdown display
    let breakdownHtml = `<span>${initial}</span> + <span>${medial}</span>`;
    if (final !== '') {
        breakdownHtml += ` + <span>${final}</span>`;
    }
    DOM.builderBreakdown.innerHTML = breakdownHtml;
}

// ==========================================================================
// 8. Canvas follow-writing board Logic
// ==========================================================================

let ctx = null;
let isDrawing = false;
let lastX = 0;
let lastY = 0;

function setupWritingTab() {
    ctx = DOM.writingCanvas.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    DOM.writingSelectorTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            DOM.writingSelectorTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            state.writing.type = tab.getAttribute('data-write-type');
            renderWritingSelector();
        });
    });

    // Drawing Event Listeners
    DOM.writingCanvas.addEventListener('mousedown', startDrawing);
    DOM.writingCanvas.addEventListener('mousemove', draw);
    DOM.writingCanvas.addEventListener('mouseup', stopDrawing);
    DOM.writingCanvas.addEventListener('mouseout', stopDrawing);

    // Touch Support
    DOM.writingCanvas.addEventListener('touchstart', (e) => {
        const touch = e.touches[0];
        const rect = DOM.writingCanvas.getBoundingClientRect();
        const scaleX = DOM.writingCanvas.width / rect.width;
        const scaleY = DOM.writingCanvas.height / rect.height;

        isDrawing = true;
        lastX = (touch.clientX - rect.left) * scaleX;
        lastY = (touch.clientY - rect.top) * scaleY;
        
        saveCanvasState();
        e.preventDefault();
    }, { passive: false });

    DOM.writingCanvas.addEventListener('touchmove', (e) => {
        if (!isDrawing) return;
        const touch = e.touches[0];
        const rect = DOM.writingCanvas.getBoundingClientRect();
        const scaleX = DOM.writingCanvas.width / rect.width;
        const scaleY = DOM.writingCanvas.height / rect.height;

        const x = (touch.clientX - rect.left) * scaleX;
        const y = (touch.clientY - rect.top) * scaleY;

        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(x, y);
        ctx.strokeStyle = state.writing.brushColor;
        ctx.lineWidth = state.writing.brushSize;
        ctx.stroke();

        lastX = x;
        lastY = y;
        e.preventDefault();
    }, { passive: false });

    DOM.writingCanvas.addEventListener('touchend', stopDrawing);

    DOM.canvasUndo.addEventListener('click', undoCanvas);
    DOM.canvasClear.addEventListener('click', clearCanvas);
    DOM.canvasPlayAudio.addEventListener('click', () => {
        speak(state.writing.target);
    });

    DOM.colorDots.forEach(dot => {
        dot.addEventListener('click', () => {
            DOM.colorDots.forEach(d => d.classList.remove('active'));
            dot.classList.add('active');
            state.writing.brushColor = dot.getAttribute('data-color');
        });
    });

    DOM.brushSizeInput.addEventListener('input', (e) => {
        state.writing.brushSize = parseInt(e.target.value);
    });
}

function renderWritingSelector() {
    const list = state.writing.type === 'consonant' ? CONSONANTS : VOWELS;
    DOM.writingLettersList.innerHTML = '';

    list.forEach(item => {
        const btn = document.createElement('div');
        btn.className = 'writing-grid-item';
        if (state.writing.target === item.char) {
            btn.classList.add('active');
        }
        btn.innerText = item.char;
        
        btn.addEventListener('click', () => {
            state.writing.target = item.char;
            document.querySelectorAll('.writing-grid-item').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            DOM.writingTargetDisplay.innerText = item.char;
            DOM.canvasLetterTemplate.innerText = item.char;
            
            clearCanvas();
            speak(item.char);
        });

        DOM.writingLettersList.appendChild(btn);
    });
}

function initCanvas() {
    state.writing.history = [];
    clearCanvas();
}

function startDrawing(e) {
    isDrawing = true;
    const rect = DOM.writingCanvas.getBoundingClientRect();
    const scaleX = DOM.writingCanvas.width / rect.width;
    const scaleY = DOM.writingCanvas.height / rect.height;

    lastX = (e.clientX - rect.left) * scaleX;
    lastY = (e.clientY - rect.top) * scaleY;
    
    saveCanvasState();
}

function draw(e) {
    if (!isDrawing) return;
    const rect = DOM.writingCanvas.getBoundingClientRect();
    const scaleX = DOM.writingCanvas.width / rect.width;
    const scaleY = DOM.writingCanvas.height / rect.height;

    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(x, y);
    ctx.strokeStyle = state.writing.brushColor;
    ctx.lineWidth = state.writing.brushSize;
    ctx.stroke();

    lastX = x;
    lastY = y;
}

function stopDrawing() {
    isDrawing = false;
}

function saveCanvasState() {
    if (state.writing.history.length > 15) {
        state.writing.history.shift();
    }
    state.writing.history.push(ctx.getImageData(0, 0, DOM.writingCanvas.width, DOM.writingCanvas.height));
}

function undoCanvas() {
    if (state.writing.history.length > 0) {
        const prev = state.writing.history.pop();
        ctx.putImageData(prev, 0, 0);
    }
}

function clearCanvas() {
    ctx.clearRect(0, 0, DOM.writingCanvas.width, DOM.writingCanvas.height);
}

// ==========================================================================
// 9. Word Quiz Logic
// ==========================================================================

function setupQuizTab() {
    DOM.quizStartBtn.addEventListener('click', startQuiz);
    DOM.quizRestartBtn.addEventListener('click', resetQuiz);
    DOM.quizQuestionAudioBtn.addEventListener('click', () => {
        const q = state.quiz.questions[state.quiz.currentIndex];
        speak(q.word);
    });
}

function startQuiz() {
    state.quiz.isActive = true;
    state.quiz.score = 0;
    state.quiz.currentIndex = 0;
    
    const shuffled = [...QUIZ_WORDS].sort(() => 0.5 - Math.random());
    state.quiz.questions = shuffled.slice(0, 5);
    
    DOM.quizStartScreen.classList.add('hidden');
    DOM.quizResultScreen.classList.add('hidden');
    DOM.quizGameScreen.classList.remove('hidden');
    
    renderQuestion();
}

function renderQuestion() {
    state.quiz.firstTry = true;
    const q = state.quiz.questions[state.quiz.currentIndex];
    const lang = state.language;
    
    DOM.quizProgressText.innerText = `${TRANSLATIONS[lang]['quiz-q-label'] || '문제'} ${state.quiz.currentIndex + 1} / 5`;
    DOM.quizScore.innerText = state.quiz.score;
    DOM.quizProgressBar.style.width = `${((state.quiz.currentIndex + 1) / 5) * 100}%`;
    
    const qType = state.quiz.currentIndex % 2; 

    if (qType === 0) {
        DOM.quizQuestionTitle.innerText = TRANSLATIONS[lang]['quiz-q-word'];
        DOM.quizQuestionEmoji.style.display = 'block';
        DOM.quizQuestionEmoji.innerText = q.emoji;
        DOM.quizQuestionAudioBtn.style.display = 'none';
    } else {
        DOM.quizQuestionTitle.innerText = TRANSLATIONS[lang]['quiz-q-sound'] || '소리를 들으시고 알맞은 단어 카드를 고르세요.';
        DOM.quizQuestionEmoji.style.display = 'block';
        DOM.quizQuestionEmoji.innerText = '🔊';
        DOM.quizQuestionAudioBtn.style.display = 'inline-flex';
        
        setTimeout(() => speak(q.word), 400);
    }
    
    // Distractors list
    const options = [q.word];
    const distractors = QUIZ_WORDS.filter(w => w.word !== q.word);
    const shuffledDistractors = distractors.sort(() => 0.5 - Math.random()).slice(0, 3);
    shuffledDistractors.forEach(d => options.push(d.word));
    options.sort(() => 0.5 - Math.random());
    
    DOM.quizOptions.innerHTML = '';
    options.forEach(optText => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option-btn';
        btn.innerText = optText;
        
        btn.addEventListener('click', () => {
            checkQuizAnswer(optText, btn, q.word);
        });
        
        DOM.quizOptions.appendChild(btn);
    });
}

function checkQuizAnswer(selected, buttonEl, correctWord) {
    const buttons = DOM.quizOptions.querySelectorAll('.quiz-option-btn');
    
    if (selected === correctWord) {
        playSuccessSound();
        buttonEl.classList.add('correct');
        buttons.forEach(btn => btn.disabled = true);
        
        if (state.quiz.firstTry) {
            state.quiz.score += 20;
        }
        
        triggerConfetti();
        
        setTimeout(() => {
            state.quiz.currentIndex++;
            if (state.quiz.currentIndex < state.quiz.questions.length) {
                renderQuestion();
            } else {
                showQuizResults();
            }
        }, 1500);
    } else {
        playFailSound();
        buttonEl.classList.add('wrong');
        buttonEl.disabled = true;
        state.quiz.firstTry = false;
    }
}

function showQuizResults() {
    DOM.quizGameScreen.classList.add('hidden');
    DOM.quizResultScreen.classList.remove('hidden');
    
    const finalScore = state.quiz.score;
    const lang = state.language;
    DOM.quizFinalScore.innerText = `${finalScore} ${lang === 'ko' ? '점' : 'PTS'}`;
    
    let icon = '🎉';
    let titleKey = 'quiz-result-title-good';
    let feedbackKey = 'quiz-result-feedback-good';

    if (finalScore === 100) {
        icon = '🏆';
        titleKey = 'quiz-result-title-perfect';
        feedbackKey = 'quiz-result-feedback-perfect';
    } else if (finalScore >= 60) {
        icon = '🌟';
        titleKey = 'quiz-result-title-good';
        feedbackKey = 'quiz-result-feedback-good';
    } else {
        icon = '💪';
        titleKey = 'quiz-result-title-try';
        feedbackKey = 'quiz-result-feedback-try';
    }
    
    DOM.quizResultIcon.innerText = icon;
    DOM.quizResultTitle.innerText = TRANSLATIONS[lang][titleKey];
    DOM.quizFeedbackText.innerText = TRANSLATIONS[lang][feedbackKey];
    
    triggerConfetti(150);
}

function resetQuiz() {
    DOM.quizGameScreen.classList.add('hidden');
    DOM.quizResultScreen.classList.add('hidden');
    DOM.quizStartScreen.classList.remove('active');
    DOM.quizStartScreen.classList.remove('hidden');
}

// ==========================================================================
// 10. Lightweight Confetti Particle Engine (Canvas)
// ==========================================================================

let confettiParticles = [];
let confettiActive = false;
let confettiCtx = null;
let animationFrameId = null;

function setupConfetti() {
    confettiCtx = DOM.confettiCanvas.getContext('2d');
    window.addEventListener('resize', resizeConfettiCanvas);
}

function resizeConfettiCanvas() {
    DOM.confettiCanvas.width = window.innerWidth;
    DOM.confettiCanvas.height = window.innerHeight;
}

class ConfettiParticle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 8 + 4;
        this.color = `hsl(${Math.random() * 360}, 90%, 60%)`;
        this.speedX = Math.random() * 6 - 3;
        this.speedY = Math.random() * -10 - 5;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 10 - 5;
        this.gravity = 0.35;
    }

    update() {
        this.speedY += this.gravity;
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;
    }

    draw() {
        confettiCtx.save();
        confettiCtx.translate(this.x, this.y);
        confettiCtx.rotate((this.rotation * Math.PI) / 180);
        confettiCtx.fillStyle = this.color;
        confettiCtx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        confettiCtx.restore();
    }
}

function triggerConfetti(amount = 40) {
    if (!confettiCtx) return;
    
    resizeConfettiCanvas();
    DOM.confettiCanvas.style.display = 'block';
    
    const leftSourceX = 0;
    const rightSourceX = window.innerWidth;
    const sourceY = window.innerHeight;

    for (let i = 0; i < amount / 2; i++) {
        const leftP = new ConfettiParticle(leftSourceX + Math.random() * 100, sourceY);
        leftP.speedX = Math.random() * 8 + 4;
        confettiParticles.push(leftP);

        const rightP = new ConfettiParticle(rightSourceX - Math.random() * 100, sourceY);
        rightP.speedX = Math.random() * -8 - 4;
        confettiParticles.push(rightP);
    }

    if (!confettiActive) {
        confettiActive = true;
        animateConfetti();
    }
}

function animateConfetti() {
    confettiCtx.clearRect(0, 0, DOM.confettiCanvas.width, DOM.confettiCanvas.height);
    
    confettiParticles.forEach((p, idx) => {
        p.update();
        p.draw();
        
        if (p.y > window.innerHeight + 50 || p.x < -50 || p.x > window.innerWidth + 50) {
            confettiParticles.splice(idx, 1);
        }
    });

    if (confettiParticles.length > 0) {
        animationFrameId = requestAnimationFrame(animateConfetti);
    } else {
        DOM.confettiCanvas.style.display = 'none';
        confettiActive = false;
        cancelAnimationFrame(animationFrameId);
    }
}

// ==========================================================================
// 11. Initialization Entry Point
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
    initTTS();
    
    // Setup tabs
    setupLettersTab();
    setupWritingTab();
    setupQuizTab();
    setupConfetti();

    // Default start view & i18n binding
    switchTab('letters');
    updateLanguageUI();
});
