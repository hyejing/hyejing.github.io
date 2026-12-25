let calendar;
let currentFilter = null;

// ===== 다크모드 기능 =====
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else if (prefersDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

    document.documentElement.setAttribute('data-theme', newTheme);
    // 시스템 설정과 같은 테마를 선택하면 저장값을 지워서 다시 시스템 설정을 따라감
    if (newTheme === systemTheme) {
        localStorage.removeItem('theme');
    } else {
        localStorage.setItem('theme', newTheme);
    }
}

// 페이지가 열려 있는 동안 시스템 다크모드가 바뀌면 실시간 반영 (수동 설정이 없을 때만)
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
        document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    }
});

initTheme();

// ===== 스케줄 데이터 =====
const events = [
    // ===== 5월 스케줄 =====
    // 박세미 - 정희
    { title: '연극 정희', actor: '박세미', start: '2026-05-02', time: '15:00', color: '#9B7BB8', memo: '' },
    { title: '연극 정희', actor: '박세미', start: '2026-05-10', time: '14:00', color: '#9B7BB8', memo: '' },

    // 박세미 - 나의 별
    { title: '연극 나의 별', actor: '박세미', start: '2026-05-03', time: '14:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-05-03', time: '18:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-05-10', time: '18:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-05-13', time: '20:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-05-16', time: '15:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-05-16', time: '19:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-05-17', time: '14:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-05-17', time: '18:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-05-21', time: '20:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-05-23', time: '19:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-05-24', time: '14:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-05-25', time: '18:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-05-26', time: '20:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-05-28', time: '20:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-05-29', time: '20:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-05-30', time: '19:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-05-31', time: '18:00', color: '#9B7BB8', memo: '' },

    // 밀양강오딧세이 (박세미 & 전하영)
    { title: '밀양강오딧세이', actor: '박세미', start: '2026-05-07', time: '20:00', color: '#9B7BB8', memo: '' },
    { title: '밀양강오딧세이', actor: '박세미', start: '2026-05-08', time: '20:00', color: '#9B7BB8', memo: '' },
    { title: '밀양강오딧세이', actor: '박세미', start: '2026-05-09', time: '20:00', color: '#9B7BB8', memo: '' },
    { title: '밀양강오딧세이', actor: '전하영', start: '2026-05-07', time: '20:00', color: '#79A84E', memo: '' },
    { title: '밀양강오딧세이', actor: '전하영', start: '2026-05-08', time: '20:00', color: '#79A84E', memo: '' },
    { title: '밀양강오딧세이', actor: '전하영', start: '2026-05-09', time: '20:00', color: '#79A84E', memo: '' },

    // 전하영 - 나의 별
    { title: '연극 나의 별', actor: '전하영', start: '2026-05-02', time: '15:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-05-02', time: '17:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-05-10', time: '14:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-05-10', time: '18:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-05-12', time: '20:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-05-13', time: '20:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-05-15', time: '20:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-05-16', time: '15:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-05-16', time: '19:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-05-20', time: '20:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-05-21', time: '20:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-05-23', time: '15:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-05-23', time: '19:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-05-25', time: '12:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-05-25', time: '18:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-05-27', time: '20:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-05-28', time: '20:00', color: '#79A84E', memo: '' },

    // 전하영 - 접변 (낭독공연)
    { title: '접변', actor: '전하영', start: '2026-05-29', time: '19:00', color: '#79A84E', memo: '낭독공연' },
    { title: '접변', actor: '전하영', start: '2026-05-30', time: '14:00', color: '#79A84E', memo: '낭독공연' },

    // 박규리 - 5월
    { title: 'HAPPY G-DAY', actor: '박규리', start: '2026-05-16', time: '14:00', color: '#D4896A', memo: '생일팬미팅' },
    { title: 'HAPPY G-DAY', actor: '박규리', start: '2026-05-16', time: '19:00', color: '#D4896A', memo: '생일팬미팅' },
    { title: '연세여 사랑한다', actor: '박규리', start: '2026-05-17', time: '', color: '#D4896A', memo: '2026 연세여 사랑한다' },
    { title: '박규리 생일', actor: '박규리', start: '2026-05-21', time: '', color: '#D4896A', memo: '', type: 'birthday' },

    // ===== 6월 스케줄 - 나의 별 =====
    // 박세미
    { title: '연극 나의 별', actor: '박세미', start: '2026-06-02', time: '20:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-06-04', time: '20:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-06-07', time: '14:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-06-07', time: '18:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-06-09', time: '20:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-06-11', time: '20:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-06-12', time: '20:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-06-14', time: '14:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-06-14', time: '18:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-06-17', time: '20:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-06-18', time: '20:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-06-20', time: '15:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-06-20', time: '19:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-06-21', time: '18:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-06-23', time: '20:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-06-24', time: '20:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-06-26', time: '20:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-06-27', time: '15:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-06-27', time: '19:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-06-30', time: '20:00', color: '#9B7BB8', memo: '' },

    // 전하영
    { title: '연극 나의 별', actor: '전하영', start: '2026-06-02', time: '20:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-06-03', time: '14:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-06-04', time: '20:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-06-05', time: '20:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-06-06', time: '19:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-06-10', time: '20:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-06-13', time: '15:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-06-14', time: '14:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-06-14', time: '18:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-06-16', time: '20:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-06-18', time: '20:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-06-19', time: '20:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-06-21', time: '18:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-06-22', time: '20:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-06-24', time: '20:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-06-26', time: '20:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-06-28', time: '14:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-06-28', time: '18:00', color: '#79A84E', memo: '' },

    // 박규리 - 라디오
    { title: '웬디의 영스트리트', actor: '박규리', start: '2026-06-04', time: '', color: '#D4896A', memo: '라디오' },

    // 박규리 - 던터치
    { title: '뮤지컬 던터치', actor: '박규리', start: '2026-06-19', time: '19:30', color: '#D4896A', memo: '' },
    { title: '뮤지컬 던터치', actor: '박규리', start: '2026-06-21', time: '18:00', color: '#D4896A', memo: '' },
    { title: '뮤지컬 던터치', actor: '박규리', start: '2026-06-22', time: '19:30', color: '#D4896A', memo: '' },
    { title: '뮤지컬 던터치', actor: '박규리', start: '2026-06-24', time: '19:30', color: '#D4896A', memo: '' },

    // ===== 7월 스케줄 =====
    // 박규리 - 던터치
    { title: '뮤지컬 던터치', actor: '박규리', start: '2026-07-03', time: '19:30', color: '#D4896A', memo: '' },
    { title: '뮤지컬 던터치', actor: '박규리', start: '2026-07-05', time: '14:00', color: '#D4896A', memo: '' },

    // 박세미 - 나의 별
    { title: '연극 나의 별', actor: '박세미', start: '2026-07-02', time: '20:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-07-04', time: '15:00', color: '#9B7BB8', memo: '' },
    { title: '연극 나의 별', actor: '박세미', start: '2026-07-04', time: '19:00', color: '#9B7BB8', memo: '막공' },

    // 전하영 - 나의 별
    { title: '연극 나의 별', actor: '전하영', start: '2026-07-01', time: '20:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-07-03', time: '20:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-07-04', time: '15:00', color: '#79A84E', memo: '' },
    { title: '연극 나의 별', actor: '전하영', start: '2026-07-04', time: '19:00', color: '#79A84E', memo: '막공' },

    // 전하영 - 우리가 사랑을 쓰던 날 (리딩공연)
    { title: '우리가 사랑을 쓰던 날', actor: '전하영', start: '2026-07-25', time: '17:40', color: '#79A84E', memo: '광명시민회관 공연장' },

    // ===== 8월 스케줄 =====
    // 박규리 - 카라
    { title: '카라 대만 시구', actor: '박규리', start: '2026-08-02', time: '', color: '#D4896A', memo: '신광아시아음악제' },
    { title: '카라 홍콩팬미팅', actor: '박규리', start: '2026-08-08', time: '17:00', color: '#D4896A', memo: '' },
    { title: '카라 대만팬미팅', actor: '박규리', start: '2026-08-22', time: '18:00', color: '#D4896A', memo: '' },

    // 박규리 - 막규리(막걸리 브랜드) 팝업스토어. end는 FullCalendar 규칙대로 종료 다음날(exclusive)
    { title: '막규리 팝업스토어', actor: '박규리', start: '2026-08-21', end: '2026-09-11', time: '', color: '#D4896A', memo: '현대백화점 판교점 (8/21~9/10)' },

    // ===== 9월 스케줄 =====
    // 박세미 - 광화문연가
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-09-06', time: '14:00', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-09-06', time: '18:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-09-09', time: '14:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-09-09', time: '19:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-09-12', time: '14:00', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-09-12', time: '18:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-09-15', time: '19:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-09-18', time: '19:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-09-20', time: '14:00', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-09-24', time: '14:00', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-09-24', time: '18:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-09-25', time: '18:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-09-27', time: '14:00', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-09-29', time: '19:30', color: '#9B7BB8', memo: '' },

    // 박규리 - 카라 서강대축제
    { title: '카라 서강대축제', actor: '박규리', start: '2026-09-18', time: '', color: '#D4896A', memo: 'CARDINAL' },

    // 박규리 - 가요톱텐
    { title: '뮤지컬 가요톱텐', actor: '박규리', start: '2026-09-11', time: '', color: '#D4896A', memo: '' },

    // 박규리 - 서울패션위크 (ULKIN 2027 S/S)
    { title: '서울패션위크', actor: '박규리', start: '2026-09-02', time: '15:00', color: '#D4896A', memo: 'ULKIN 2027 S/S · DDP 아트홀 1관' },

    // 전하영 - 엠. 버터플라이
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-09-23', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-09-25', time: '15:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-09-26', time: '14:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-09-26', time: '18:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-09-29', time: '20:00', color: '#79A84E', memo: '' },

    // ===== 10월 스케줄 =====
    { title: '박세미 생일', actor: '박세미', start: '2026-10-08', time: '', color: '#9B7BB8', memo: '', type: 'birthday' },

    // 전하영 - 엠. 버터플라이 (10월)
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-01', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-02', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-04', time: '14:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-04', time: '18:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-08', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-09', time: '14:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-09', time: '18:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-11', time: '14:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-11', time: '18:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-13', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-15', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-17', time: '15:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-17', time: '19:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-21', time: '16:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-21', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-22', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-24', time: '15:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-24', time: '19:00', color: '#79A84E', memo: '' },

    // 박세미 - 광화문연가 (10월)
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-10-03', time: '14:00', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-10-03', time: '18:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-10-05', time: '14:00', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-10-07', time: '19:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-10-09', time: '14:00', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-10-09', time: '18:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-10-11', time: '14:00', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-10-14', time: '14:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-10-14', time: '19:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-10-17', time: '14:00', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-10-17', time: '18:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-10-21', time: '14:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-10-21', time: '19:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 리딩공연 [월영루]', actor: '박세미', start: '2026-10-23', time: '16:00', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-10-24', time: '14:00', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-10-24', time: '18:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-10-27', time: '19:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-10-29', time: '19:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-10-31', time: '14:00', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-10-31', time: '18:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-11-03', time: '19:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-11-05', time: '19:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-11-06', time: '14:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-11-06', time: '19:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-11-08', time: '14:00', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-11-11', time: '14:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-11-11', time: '19:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-11-12', time: '19:30', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-11-14', time: '14:00', color: '#9B7BB8', memo: '' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-11-14', time: '18:30', color: '#9B7BB8', memo: '' },

    // 전하영 - 엠. 버터플라이
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-27', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-29', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-31', time: '15:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-10-31', time: '19:00', color: '#79A84E', memo: '' },

    // 박규리 - 카라 일본 팬콘 (GRAND FINALE in JAPAN)
    { title: '카라 일본팬콘', actor: '박규리', start: '2026-10-23', time: '13:00', color: '#D4896A', memo: '요코하마 BUNTAI' },
    { title: '카라 일본팬콘', actor: '박규리', start: '2026-10-23', time: '18:00', color: '#D4896A', memo: '요코하마 BUNTAI' },
    { title: '카라 일본팬콘', actor: '박규리', start: '2026-10-24', time: '12:00', color: '#D4896A', memo: '요코하마 BUNTAI' },
    { title: '카라 일본팬콘', actor: '박규리', start: '2026-10-24', time: '17:00', color: '#D4896A', memo: '요코하마 BUNTAI' },

    // ===== 11월 스케줄 =====
    // 박규리 - 막규리 팝업스토어 (롯데백화점 순회). end는 종료 다음날(exclusive)
    { title: '막규리 팝업스토어', actor: '박규리', start: '2026-11-06', end: '2026-11-13', time: '', color: '#D4896A', memo: '롯데백화점 동탄점 (11/6~11/12)' },
    { title: '막규리 팝업스토어', actor: '박규리', start: '2026-11-13', end: '2026-11-20', time: '', color: '#D4896A', memo: '롯데백화점 잠실점 (11/13~11/19)' },
    { title: '막규리 팝업스토어', actor: '박규리', start: '2026-11-20', end: '2026-11-27', time: '', color: '#D4896A', memo: '롯데백화점 인천점 (11/20~11/26)' },
    { title: '막규리 팝업스토어', actor: '박규리', start: '2026-11-27', end: '2026-12-04', time: '', color: '#D4896A', memo: '롯데백화점 노원점 (11/27~12/3)' },
    { title: '막규리 팝업스토어', actor: '박규리', start: '2026-12-04', end: '2026-12-11', time: '', color: '#D4896A', memo: '롯데백화점 부산광복점 (12/4~12/10)' },
    { title: '막규리 팝업스토어', actor: '박규리', start: '2026-12-18', end: '2026-12-25', time: '', color: '#D4896A', memo: '롯데백화점 강남점 (12/18~12/24)' },

    // 전하영 - 사춘기
    { title: '사춘기', actor: '전하영', start: '2026-11-11', time: '20:00', color: '#79A84E', memo: '' },
    { title: '사춘기', actor: '전하영', start: '2026-11-14', time: '15:00', color: '#79A84E', memo: '' },
    { title: '사춘기', actor: '전하영', start: '2026-11-18', time: '16:00', color: '#79A84E', memo: '' },
    { title: '사춘기', actor: '전하영', start: '2026-11-22', time: '14:00', color: '#79A84E', memo: '' },
    { title: '사춘기', actor: '전하영', start: '2026-11-25', time: '16:00', color: '#79A84E', memo: '' },
    { title: '사춘기', actor: '전하영', start: '2026-11-26', time: '20:00', color: '#79A84E', memo: '' },

    // 박규리 - KGMA 시상자
    { title: 'KGMA', actor: '박규리', start: '2026-11-07', time: '', color: '#D4896A', memo: '고척스카이돔 · 시상자' },

    // 전하영 - 엠. 버터플라이
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-11-04', time: '16:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-11-04', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-11-05', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-11-07', time: '15:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-11-07', time: '19:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-11-10', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-11-13', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-11-15', time: '14:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-11-15', time: '18:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-11-19', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-11-20', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-11-21', time: '15:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-11-21', time: '19:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-11-24', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-11-27', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-11-28', time: '15:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-11-28', time: '19:00', color: '#79A84E', memo: '' },

    // 전하영 - 금희악기점
    { title: '뮤지컬 금희악기점', actor: '전하영', start: '2026-11-23', time: '20:00', color: '#79A84E', memo: '일지아트홀' },

    // 전하영 - 정찬콘 Vol.1 쓰다
    { title: '정찬콘 Vol.1 쓰다', actor: '전하영', start: '2026-11-12', time: '', color: '#79A84E', memo: '브릭스씨어터' },

    // 전하영 - 소금빌레 (리딩 쇼케이스)
    { title: '뮤지컬 소금빌레', actor: '전하영', start: '2026-11-27', time: '16:00', color: '#79A84E', memo: '서울숲씨어터 2관' },
    { title: '뮤지컬 소금빌레', actor: '전하영', start: '2026-11-29', time: '19:00', color: '#79A84E', memo: '서울숲씨어터 2관' },

    // 박세미 - 광화문연가 (지방 투어)
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-11-21', time: '14:00', color: '#9B7BB8', memo: '부산' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-11-21', time: '18:30', color: '#9B7BB8', memo: '부산' },

    // ===== 12월 스케줄 =====
    { title: '전하영 생일', actor: '전하영', start: '2026-12-12', time: '', color: '#79A84E', memo: '', type: 'birthday' },

    // 전하영 - 사춘기
    { title: '사춘기', actor: '전하영', start: '2026-12-01', time: '20:00', color: '#79A84E', memo: '' },
    { title: '사춘기', actor: '전하영', start: '2026-12-06', time: '14:00', color: '#79A84E', memo: '' },
    { title: '사춘기', actor: '전하영', start: '2026-12-10', time: '20:00', color: '#79A84E', memo: '' },
    { title: '사춘기', actor: '전하영', start: '2026-12-11', time: '20:00', color: '#79A84E', memo: '' },
    { title: '사춘기', actor: '전하영', start: '2026-12-16', time: '16:00', color: '#79A84E', memo: '' },
    { title: '사춘기', actor: '전하영', start: '2026-12-20', time: '18:00', color: '#79A84E', memo: '' },
    { title: '사춘기', actor: '전하영', start: '2026-12-23', time: '20:00', color: '#79A84E', memo: '사인회' },
    { title: '사춘기', actor: '전하영', start: '2026-12-26', time: '19:00', color: '#79A84E', memo: '사인회' },

    // 전하영 - 엠. 버터플라이
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-12-02', time: '16:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-12-02', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-12-04', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-12-05', time: '15:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-12-05', time: '19:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-12-08', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-12-09', time: '16:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-12-09', time: '20:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-12-13', time: '14:00', color: '#79A84E', memo: '' },
    { title: '뮤지컬 엠. 버터플라이', actor: '전하영', start: '2026-12-13', time: '18:00', color: '#79A84E', memo: '막공' },

    // 전하영 - 소현, 새벽을 연 자 (리딩공연)
    { title: '뮤지컬 소현, 새벽을 연 자', actor: '전하영', start: '2026-12-30', time: '19:30', color: '#79A84E', memo: '리딩공연 · 백암아트홀' },

    // 박세미 - 광화문연가 (지방 투어)
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-12-05', time: '14:00', color: '#9B7BB8', memo: '대구' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-12-05', time: '18:30', color: '#9B7BB8', memo: '대구' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-12-06', time: '14:00', color: '#9B7BB8', memo: '대구' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-12-06', time: '18:30', color: '#9B7BB8', memo: '대구' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-12-26', time: '14:00', color: '#9B7BB8', memo: '세종예술의전당' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-12-26', time: '18:30', color: '#9B7BB8', memo: '세종예술의전당' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-12-27', time: '14:00', color: '#9B7BB8', memo: '세종예술의전당' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2026-12-27', time: '18:30', color: '#9B7BB8', memo: '세종예술의전당' },

    // 박규리 - 속초국제음식영화제
    { title: '2026 속초국제음식영화제 개막식', actor: '박규리', start: '2026-12-10', time: '', color: '#D4896A', memo: '' },

    // ===== 2027년 1월 스케줄 =====
    // 전하영 - 사춘기
    { title: '사춘기', actor: '전하영', start: '2027-01-02', time: '15:00', color: '#79A84E', memo: '페어폴라데이' },
    { title: '사춘기', actor: '전하영', start: '2027-01-03', time: '14:00', color: '#79A84E', memo: '페어폴라데이' },
    { title: '사춘기', actor: '전하영', start: '2027-01-06', time: '16:00', color: '#79A84E', memo: '멜로디카드 증정' },
    { title: '사춘기', actor: '전하영', start: '2027-01-08', time: '16:00', color: '#79A84E', memo: '' },
    { title: '사춘기', actor: '전하영', start: '2027-01-10', time: '14:00', color: '#79A84E', memo: '멜로디카드 증정' },
    { title: '사춘기', actor: '전하영', start: '2027-01-15', time: '16:00', color: '#79A84E', memo: '' },
    { title: '사춘기', actor: '전하영', start: '2027-01-16', time: '19:00', color: '#79A84E', memo: '' },
    { title: '사춘기', actor: '전하영', start: '2027-01-22', time: '16:00', color: '#79A84E', memo: '' },
    { title: '사춘기', actor: '전하영', start: '2027-01-24', time: '14:00', color: '#79A84E', memo: '' },
    { title: '사춘기', actor: '전하영', start: '2027-01-27', time: '20:00', color: '#79A84E', memo: '' },
    { title: '사춘기', actor: '전하영', start: '2027-01-31', time: '18:00', color: '#79A84E', memo: '' },

    // 박세미 - 광화문연가 (지방 투어)
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2027-01-03', time: '14:00', color: '#9B7BB8', memo: '수원 경기아트센터' },
    { title: '뮤지컬 광화문연가', actor: '박세미', start: '2027-01-03', time: '18:30', color: '#9B7BB8', memo: '수원 경기아트센터' },

    // 박세미 - 이상한 변호사 우영우
    { title: '뮤지컬 이상한 변호사 우영우', actor: '박세미', start: '2027-01-17', time: '18:00', color: '#9B7BB8', memo: '티켓링크 1975 씨어터' },
    { title: '뮤지컬 이상한 변호사 우영우', actor: '박세미', start: '2027-01-21', time: '19:30', color: '#9B7BB8', memo: '티켓링크 1975 씨어터' },
    { title: '뮤지컬 이상한 변호사 우영우', actor: '박세미', start: '2027-01-23', time: '13:00', color: '#9B7BB8', memo: '티켓링크 1975 씨어터' },
    { title: '뮤지컬 이상한 변호사 우영우', actor: '박세미', start: '2027-01-23', time: '18:00', color: '#9B7BB8', memo: '티켓링크 1975 씨어터' },
    { title: '뮤지컬 이상한 변호사 우영우', actor: '박세미', start: '2027-01-27', time: '19:30', color: '#9B7BB8', memo: '티켓링크 1975 씨어터' },
    { title: '뮤지컬 이상한 변호사 우영우', actor: '박세미', start: '2027-01-29', time: '19:30', color: '#9B7BB8', memo: '티켓링크 1975 씨어터' },
    { title: '뮤지컬 이상한 변호사 우영우', actor: '박세미', start: '2027-01-31', time: '13:00', color: '#9B7BB8', memo: '티켓링크 1975 씨어터' },
    { title: '뮤지컬 이상한 변호사 우영우', actor: '박세미', start: '2027-01-31', time: '18:00', color: '#9B7BB8', memo: '티켓링크 1975 씨어터' },
    { title: '뮤지컬 이상한 변호사 우영우', actor: '박세미', start: '2027-02-04', time: '19:30', color: '#9B7BB8', memo: '티켓링크 1975 씨어터' },
    { title: '뮤지컬 이상한 변호사 우영우', actor: '박세미', start: '2027-02-06', time: '18:00', color: '#9B7BB8', memo: '티켓링크 1975 씨어터' },

    // 전하영 - 화이트클로버
    { title: '화이트클로버', actor: '전하영', start: '2027-02-02', time: '20:00', color: '#79A84E', memo: '' },
    { title: '화이트클로버', actor: '전하영', start: '2027-02-05', time: '20:00', color: '#79A84E', memo: '' },
    { title: '화이트클로버', actor: '전하영', start: '2027-02-09', time: '14:00', color: '#79A84E', memo: '' },
    { title: '화이트클로버', actor: '전하영', start: '2027-02-10', time: '20:00', color: '#79A84E', memo: '' },
    { title: '화이트클로버', actor: '전하영', start: '2027-02-12', time: '20:00', color: '#79A84E', memo: '' },
    { title: '화이트클로버', actor: '전하영', start: '2027-02-14', time: '14:00', color: '#79A84E', memo: '' },

    // ===== 오유민 =====
    // 까라마조프의 자매들
    { title: '까라마조프의 자매들', actor: '오유민', start: '2026-09-09', time: '20:00', color: '#3B6FB6', memo: '' },
    { title: '까라마조프의 자매들', actor: '오유민', start: '2026-09-10', time: '20:00', color: '#3B6FB6', memo: '' },
    { title: '까라마조프의 자매들', actor: '오유민', start: '2026-09-12', time: '17:00', color: '#3B6FB6', memo: '' },
    { title: '까라마조프의 자매들', actor: '오유민', start: '2026-09-13', time: '17:00', color: '#3B6FB6', memo: '' },
    { title: '까라마조프의 자매들', actor: '오유민', start: '2026-09-15', time: '20:00', color: '#3B6FB6', memo: '' },
    { title: '까라마조프의 자매들', actor: '오유민', start: '2026-09-18', time: '20:00', color: '#3B6FB6', memo: '' },
    { title: '까라마조프의 자매들', actor: '오유민', start: '2026-09-19', time: '20:00', color: '#3B6FB6', memo: '' },
    { title: '까라마조프의 자매들', actor: '오유민', start: '2026-09-22', time: '20:00', color: '#3B6FB6', memo: '' },
    { title: '까라마조프의 자매들', actor: '오유민', start: '2026-09-25', time: '20:00', color: '#3B6FB6', memo: '' },
    { title: '까라마조프의 자매들', actor: '오유민', start: '2026-09-27', time: '17:00', color: '#3B6FB6', memo: '' },
    { title: '까라마조프의 자매들', actor: '오유민', start: '2026-09-27', time: '20:00', color: '#3B6FB6', memo: '' },
    { title: '까라마조프의 자매들', actor: '오유민', start: '2026-09-30', time: '17:00', color: '#3B6FB6', memo: '' },
    { title: '까라마조프의 자매들', actor: '오유민', start: '2026-09-30', time: '20:00', color: '#3B6FB6', memo: '' },
    { title: '까라마조프의 자매들', actor: '오유민', start: '2026-10-02', time: '20:00', color: '#3B6FB6', memo: '' },
    { title: '까라마조프의 자매들', actor: '오유민', start: '2026-10-04', time: '19:00', color: '#3B6FB6', memo: '' },

    // 오유민 - 이끼숲
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-10-03', time: '15:00', color: '#3B6FB6', memo: '' },
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-10-05', time: '15:00', color: '#3B6FB6', memo: '' },
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-10-07', time: '20:00', color: '#3B6FB6', memo: '' },
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-10-08', time: '20:00', color: '#3B6FB6', memo: '' },
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-10-11', time: '14:00', color: '#3B6FB6', memo: '' },
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-10-13', time: '20:00', color: '#3B6FB6', memo: '' },
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-10-16', time: '20:00', color: '#3B6FB6', memo: '' },
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-10-18', time: '14:00', color: '#3B6FB6', memo: '' },
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-10-18', time: '18:00', color: '#3B6FB6', memo: '' },
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-10-28', time: '20:00', color: '#3B6FB6', memo: '' },
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-10-29', time: '20:00', color: '#3B6FB6', memo: '' },
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-10-31', time: '15:00', color: '#3B6FB6', memo: '' },
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-11-01', time: '14:00', color: '#3B6FB6', memo: '' },
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-11-06', time: '20:00', color: '#3B6FB6', memo: '' },
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-11-07', time: '19:00', color: '#3B6FB6', memo: '' },
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-11-12', time: '20:00', color: '#3B6FB6', memo: '' },
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-11-14', time: '15:00', color: '#3B6FB6', memo: '' },
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-11-14', time: '19:00', color: '#3B6FB6', memo: '' },
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-11-18', time: '20:00', color: '#3B6FB6', memo: '' },
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-11-19', time: '20:00', color: '#3B6FB6', memo: '' },
    { title: '뮤지컬 이끼숲', actor: '오유민', start: '2026-11-22', time: '18:00', color: '#3B6FB6', memo: '' },
];

// 데뷔 기념일 (매년 자동 생성, 2040년까지)
[
    { actor: '박세미', group: '쥬얼리', md: '01-27', year: 2011, color: '#9B7BB8' },
    { actor: '박규리', group: '카라', md: '03-29', year: 2007, color: '#D4896A' }
].forEach(d => {
    for (let y = 2026; y <= 2040; y++) {
        events.push({ title: `${d.group} 데뷔 ${y - d.year}주년`, actor: d.actor, start: `${y}-${d.md}`, time: '', color: d.color, memo: '' });
    }
});

// ===== 페이지별 표시 배우 =====
// index.html은 전체(규리·세미·하영), umin/은 window로 지정(세미·하영·유민)
const VISIBLE_ACTORS = window.VISIBLE_ACTORS || null;
const FEATURED_ACTOR = window.FEATURED_ACTOR || '박규리';
const shownEvents = VISIBLE_ACTORS ? events.filter(e => VISIBLE_ACTORS.includes(e.actor)) : events;

// ===== 캘린더 초기화 =====
document.addEventListener('DOMContentLoaded', function() {
    const calendarEl = document.getElementById('calendar');

    // 한국 공휴일 (대체공휴일 포함) — 음력 명절은 해마다 달라서 하드코딩, 해 바뀌면 여기에 추가
    const HOLIDAYS = {
        '2025-06-03': '선거일', '2025-06-06': '현충일', '2025-08-15': '광복절',
        '2025-10-03': '개천절', '2025-10-05': '추석', '2025-10-06': '추석',
        '2025-10-07': '추석', '2025-10-08': '대체휴일', '2025-10-09': '한글날',
        '2025-12-25': '성탄절',
        '2026-01-01': '신정', '2026-02-16': '설날', '2026-02-17': '설날', '2026-02-18': '설날',
        '2026-03-01': '삼일절', '2026-03-02': '대체휴일',
        '2026-05-05': '어린이날', '2026-05-24': '부처님오신날', '2026-05-25': '대체휴일',
        '2026-06-03': '선거일', '2026-06-06': '현충일', '2026-07-17': '제헌절',
        '2026-08-15': '광복절', '2026-08-17': '대체휴일',
        '2026-09-24': '추석', '2026-09-25': '추석', '2026-09-26': '추석',
        '2026-10-03': '개천절', '2026-10-05': '대체휴일', '2026-10-09': '한글날',
        '2026-12-25': '성탄절',
        '2027-01-01': '신정', '2027-02-06': '설날', '2027-02-07': '설날',
        '2027-02-08': '설날', '2027-02-09': '대체휴일',
        '2027-03-01': '삼일절', '2027-05-05': '어린이날', '2027-05-13': '부처님오신날',
        '2027-06-06': '현충일', '2027-07-17': '제헌절', '2027-07-19': '대체휴일',
        '2027-08-15': '광복절', '2027-08-16': '대체휴일',
        '2027-09-14': '추석', '2027-09-15': '추석', '2027-09-16': '추석',
        '2027-10-03': '개천절', '2027-10-04': '대체휴일', '2027-10-09': '한글날', '2027-10-11': '대체휴일',
        '2027-12-25': '성탄절', '2027-12-27': '대체휴일'
    };

    calendar = new FullCalendar.Calendar(calendarEl, {
        headerToolbar: false,
        initialView: 'dayGridMonth',
        initialDate: new Date(),
        locale: 'ko',
        events: getCalendarEvents(),
        height: 'auto',
        dayMaxEvents: false,
        eventDisplay: 'block',
        fixedWeekCount: false,
        showNonCurrentDates: false,

        // 공휴일: 날짜 숫자 빨강 + 이름 표시
        dayCellDidMount: function(info) {
            const y = info.date.getFullYear();
            const m = String(info.date.getMonth() + 1).padStart(2, '0');
            const d = String(info.date.getDate()).padStart(2, '0');
            const name = HOLIDAYS[`${y}-${m}-${d}`];
            if (!name) return;
            info.el.classList.add('holiday');
            const top = info.el.querySelector('.fc-daygrid-day-top');
            if (top) {
                const label = document.createElement('span');
                label.className = 'holiday-name';
                label.textContent = name;
                top.appendChild(label);
            }
        },

        // 시간순 정렬
        eventOrder: function(a, b) {
            const timeA = a.extendedProps.time || '';
            const timeB = b.extendedProps.time || '';
            return timeA.localeCompare(timeB);
        },

        eventContent: function(arg) {
            const time = arg.event.extendedProps.time || '';
            const title = arg.event.title;
            const colors = arg.event.extendedProps.colors || [arg.event.backgroundColor];
            const isBirthday = arg.event.extendedProps.isBirthday;
            const isMobile = window.innerWidth <= 600;

            let eventEl = document.createElement('div');

            // 생일 이벤트
            if (isBirthday) {
                eventEl.style.background = '#E8B4B8';
                eventEl.style.padding = isMobile ? '2px 4px' : '3px 6px';
                eventEl.style.borderRadius = '4px';
                eventEl.style.color = 'white';
                eventEl.style.fontSize = isMobile ? '8px' : '11px';
                eventEl.style.fontWeight = '500';
                eventEl.style.textAlign = 'center';
                eventEl.innerText = isMobile ? '🎂' : '🎂 Birthday';
                return { domNodes: [eventEl] };
            }

            // 2명 이상이면 그라데이션
            if (colors.length >= 2) {
                eventEl.style.background = `linear-gradient(90deg, ${colors[0]} 50%, ${colors[1]} 50%)`;
            } else {
                eventEl.style.background = colors[0];
            }

            eventEl.style.padding = isMobile ? '2px 3px' : '3px 6px';
            eventEl.style.borderRadius = '4px';
            eventEl.style.color = 'white';
            eventEl.style.fontSize = isMobile ? '8px' : '11px';
            eventEl.style.fontWeight = '500';
            eventEl.style.overflow = 'hidden';
            eventEl.style.textOverflow = 'ellipsis';
            eventEl.style.whiteSpace = 'nowrap';

            // 제목 축약 (연극/뮤지컬 접두어 제거)
            const shortTitle = title.replace('연극 ', '').replace('뮤지컬 ', '');

            if (isMobile) {
                eventEl.innerText = shortTitle;
            } else {
                eventEl.innerText = time ? `${time} ${shortTitle}` : shortTitle;
            }

            return { domNodes: [eventEl] };
        },

        dateClick: function(info) {
            const clickedDate = info.dateStr;
            const dayEvents = shownEvents.filter(event => eventOnDate(event, clickedDate));

            if (dayEvents.length > 0) {
                showEventModal(clickedDate, dayEvents);
            }
        },

        eventClick: function(info) {
            const clickedDate = info.event.startStr;
            const dayEvents = shownEvents.filter(event => eventOnDate(event, clickedDate));

            if (dayEvents.length > 0) {
                showEventModal(clickedDate, dayEvents);
            }
        },

        datesSet: function(info) {
            updateMonthTitle(info.view.currentStart);
        }
    });

    calendar.render();
    updateMonthTitle(calendar.view.currentStart);
    updateFilterList();

    // 네비게이션 버튼
    document.getElementById('prevBtn').addEventListener('click', function() {
        animateCalendarTransition(() => calendar.prev());
    });

    document.getElementById('nextBtn').addEventListener('click', function() {
        animateCalendarTransition(() => calendar.next());
    });

    document.getElementById('todayBtn').addEventListener('click', function() {
        animateCalendarTransition(() => calendar.gotoDate(new Date()));
    });
});

// 기간 일정(end 있음, exclusive)은 기간 내 모든 날짜에 매칭
const eventOnDate = (event, date) => event.start === date || (event.end && date >= event.start && date < event.end);

function getCalendarEvents() {
    let filtered = shownEvents;
    if (currentFilter) {
        filtered = shownEvents.filter(e => e.actor === currentFilter);
    }

    // 같은 날짜+시간+공연을 그룹화
    const grouped = {};
    filtered.forEach(event => {
        const key = `${event.start}_${event.time}_${event.title}`;
        if (!grouped[key]) {
            grouped[key] = {
                title: event.title,
                start: event.start,
                end: event.end,
                time: event.time,
                actors: [],
                colors: [],
                memos: [],
                isBirthday: false
            };
        }
        if (!grouped[key].actors.includes(event.actor)) {
            grouped[key].actors.push(event.actor);
            grouped[key].colors.push(event.color);
        }
        if (event.memo) grouped[key].memos.push(event.memo);
        if (event.type === 'birthday') grouped[key].isBirthday = true;
    });

    // 시간순 정렬
    const sortedGroups = Object.values(grouped).sort((a, b) => {
        if (a.start !== b.start) return a.start.localeCompare(b.start);
        return (a.time || '').localeCompare(b.time || '');
    });

    return sortedGroups.map(group => ({
        title: group.title,
        start: group.start,
        end: group.end,
        backgroundColor: group.colors[0] || '#D4896A',
        borderColor: group.colors[0] || '#D4896A',
        extendedProps: {
            time: group.time,
            actors: group.actors,
            colors: group.colors,
            memos: group.memos,
            isBirthday: group.isBirthday
        }
    }));
}

function refreshCalendar() {
    calendar.removeAllEvents();
    calendar.addEventSource(getCalendarEvents());
    updateFilterList();
}

// ===== 월 이동 애니메이션 =====
function animateCalendarTransition(callback) {
    const container = document.querySelector('.calendar-container');
    container.classList.add('calendar-transitioning');

    setTimeout(() => {
        callback();
        container.classList.remove('calendar-transitioning');
    }, 150);
}

function updateMonthTitle(date) {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    document.getElementById('monthTitle').textContent = year + '년 ' + month + '월';
}

// ===== 필터 기능 (배우 기준) =====
const ACTOR_HEARTS = {
    '박규리': '🧡',
    '박세미': '💜',
    '전하영': '💚',
    '오유민': '🦕'
};

// 배우의 다가오는 공연 D-day (공연별 첫공 기준, 첫공이 지난 공연은 제외)
function getNextDday(actor) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // 공연(제목)별 첫 공연 날짜
    const firstDates = {};
    shownEvents.forEach(event => {
        if (event.actor !== actor || event.type === 'birthday') return;
        if (!firstDates[event.title] || event.start < firstDates[event.title]) {
            firstDates[event.title] = event.start;
        }
    });

    // 첫공이 아직 안 지난 공연 중 가장 가까운 것
    let next = null;
    Object.entries(firstDates).forEach(([title, start]) => {
        const date = new Date(start + 'T00:00:00');
        if (date < today) return;
        if (!next || start < next.start) next = { title, start, date };
    });

    if (!next) return null;
    const days = Math.round((next.date - today) / (1000 * 60 * 60 * 24));
    return { title: next.title, days };
}

function updateFilterList() {
    const filterList = document.getElementById('filterList');
    const actorCounts = {};

    shownEvents.forEach(event => {
        if (event.actor) {
            if (!actorCounts[event.actor]) {
                actorCounts[event.actor] = 0;
            }
            actorCounts[event.actor]++;
        }
    });

    filterList.innerHTML = '';

    // 페이지 주인공(FEATURED_ACTOR)을 제일 위로 정렬
    const sortedActors = Object.keys(actorCounts).sort((a, b) => {
        if (a === FEATURED_ACTOR) return -1;
        if (b === FEATURED_ACTOR) return 1;
        return a.localeCompare(b);
    });

    sortedActors.forEach(actor => {
        const item = document.createElement('div');
        item.className = 'filter-item' + (currentFilter === actor ? ' active' : '');
        const heart = ACTOR_HEARTS[actor] || '❤️';

        // 다가오는 공연 D-day 배지 (없으면 숨김)
        let ddayHtml = '';
        const dday = getNextDday(actor);
        if (dday) {
            const shortTitle = dday.title.replace('연극 ', '').replace('뮤지컬 ', '');
            const label = dday.days === 0 ? 'D-DAY' : `D-${dday.days}`;
            const color = (shownEvents.find(e => e.actor === actor) || {}).color || '#999';
            ddayHtml = `<span class="filter-dday" style="background:${color}"><span class="dday-title">${shortTitle}</span> ${label}</span>`;
        }

        item.innerHTML = `
            <span class="filter-heart">${heart}</span>
            ${ddayHtml}
            <span class="filter-count">${actorCounts[actor]}</span>
        `;
        item.addEventListener('click', () => {
            if (currentFilter === actor) {
                resetFilter();
            } else {
                currentFilter = actor;
                refreshCalendar();
            }
        });
        filterList.appendChild(item);
    });
}

function resetFilter() {
    currentFilter = null;
    refreshCalendar();
}

// ===== 이벤트 상세 모달 (읽기 전용) =====
function showEventModal(date, dayEvents) {
    const modal = document.getElementById('eventModal');
    const modalDate = document.getElementById('modalDate');
    const eventList = document.getElementById('eventList');

    const dateObj = new Date(date);
    const year = dateObj.getFullYear();
    const month = dateObj.getMonth() + 1;
    const day = dateObj.getDate();
    const dayNames = ['일', '월', '화', '수', '목', '금', '토'];
    const dayName = dayNames[dateObj.getDay()];

    modalDate.textContent = `${year}.${month}.${day}(${dayName})`;

    // 같은 공연+시간 그룹화
    const grouped = {};
    dayEvents.forEach(event => {
        const key = `${event.time}_${event.title}`;
        if (!grouped[key]) {
            grouped[key] = {
                title: event.title,
                time: event.time,
                actors: [],
                colors: [],
                memos: []
            };
        }
        if (event.actor && !grouped[key].actors.includes(event.actor)) {
            grouped[key].actors.push(event.actor);
            grouped[key].colors.push(event.color);
        }
        if (event.memo && !grouped[key].memos.includes(event.memo)) {
            grouped[key].memos.push(event.memo);
        }
    });

    // 시간순 정렬
    const sortedGroups = Object.values(grouped).sort((a, b) => {
        return (a.time || '').localeCompare(b.time || '');
    });

    eventList.innerHTML = '';
    sortedGroups.forEach(group => {
        const listItem = document.createElement('li');
        listItem.className = 'event-item';

        // 색상 점들
        let colorDots = group.colors.map(color =>
            `<span class="event-color-dot" style="background: ${color};"></span>`
        ).join('');

        // 제목 축약
        const shortTitle = group.title.replace('연극 ', '').replace('뮤지컬 ', '');

        let html = `
            <div class="event-header">
                ${colorDots}
                <span class="event-time">${group.time || '시간 미정'}</span>
            </div>
            <div class="event-title">${shortTitle}</div>
        `;

        if (group.actors.length > 0) {
            html += `<div class="event-actor">${group.actors.join(', ')}</div>`;
        }

        if (group.memos.length > 0) {
            html += `<div class="event-memo">${group.memos.join(' / ')}</div>`;
        }

        listItem.innerHTML = html;
        eventList.appendChild(listItem);
    });

    modal.style.display = 'block';
    requestAnimationFrame(() => {
        modal.classList.add('show');
    });
}

function closeEventModal() {
    const modal = document.getElementById('eventModal');
    modal.classList.remove('show');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
}

// ===== 모달 외부 클릭시 닫기 =====
window.onclick = function(event) {
    const eventModal = document.getElementById('eventModal');
    if (event.target === eventModal) {
        closeEventModal();
    }
};

// ESC 키로 모달 닫기
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeEventModal();
    }
});
