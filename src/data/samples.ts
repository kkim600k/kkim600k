import { UserInputs } from '../types';

export interface SampleCase {
  id: string;
  title: string;
  tag: string;
  description: string;
  inputs: UserInputs;
}

export const SAMPLE_CASES: SampleCase[] = [
  {
    id: 'sample-admin',
    title: '사무행정 지원 (5년 자녀 양육)',
    tag: '사무행정 / 5년 공백 / 컴활2급',
    description: '컴퓨터활용능력 2급 취득 및 새일센터 사무행정 실무 과정 수료 후 재취업 도전',
    inputs: {
      jobTitle: '경영지원 (사무행정)',
      careerBreakInfo: '5년 (자녀 양육). 이 기간 중 컴퓨터활용능력 2급 취득 및 새일센터 사무행정 실무 과정 수료',
      draftText: '저는 오랜 공백기가 있지만 다시 일하고 싶어서 지원했습니다. 예전에 회사 다닐 때 열심히 일했고 성실하게 맡은 바 책임을 다했습니다. 아이들을 키우면서 컴퓨터 자격증도 따고 공부도 열심히 했습니다. 뽑아주시면 최선을 다하겠습니다.',
      targetCompany: '중소기업 사무지원팀',
    },
  },
  {
    id: 'sample-social',
    title: '사회복지사 지원 (3년 가사·돌봄)',
    tag: '사회복지 / 3년 공백 / 봉사활동',
    description: '가족 돌봄 기간 동안 사회복지사 1급 취득 및 지역 복지관 주 1회 봉사 활동',
    inputs: {
      jobTitle: '노인복지관 사회복지사',
      careerBreakInfo: '3년 (가족 간병 및 돌봄). 이 기간 동안 사회복지사 1급 자격증 취득 및 지역 아동센터 정기 봉사활동',
      draftText: '가족을 돌보느라 잠시 일을 쉬었지만, 복지에 대한 열정으로 자격증을 공부했습니다. 사람들을 도우며 보람을 느끼는 성격입니다. 힘들어도 웃으며 일할 수 있고 새일센터에서 안내받아 복지관에 지원하게 되었습니다.',
      targetCompany: '구립 노인종합복지관',
    },
  },
  {
    id: 'sample-marketing',
    title: '마케팅/스토어 운영 (4년 육아)',
    tag: '마케팅·기획 / 4년 공백 / 블로그 운영',
    description: '육아 기간 중 네이버 블로그 일 방문자 1,000명 달성 및 소규모 스마트스토어 위탁판매 경험',
    inputs: {
      jobTitle: '온라인 마케터 (콘텐츠 기획)',
      careerBreakInfo: '4년 (육아). 이 기간 중 개인 육아/생활 블로그 운영 (일 방문자 1천명 이상) 및 네이버 스마트스토어 소규모 운영 경험',
      draftText: '아이를 키우며 블로그와 소셜미디어를 꾸준히 운영해왔습니다. 소비자의 마음을 잘 읽을 수 있고 글쓰기를 좋아합니다. 센스있게 트렌드를 캐치하여 매출 상승에 기여하고 싶습니다.',
      targetCompany: '패션 커머스 스타트업',
    },
  },
];

export const STEP_1_SUGGESTIONS = [
  '사무행정 / 경영지원',
  '사회복지사 / 요양보호사',
  'IT 기초사무 / 데이터 입력',
  '온라인 마케터 / SNS 기획',
  '회계 / 경리 / 세무',
  '고객상담 / CS 관리',
];

export const STEP_2_SUGGESTIONS = [
  '5년 (자녀 양육, 컴활 2급 취득, 새일센터 사무 과정 수료)',
  '3년 (가족 돌봄, 사회복지사 자격 취득, 봉사활동)',
  '4년 (육아, 개인 블로그 운영 및 소규모 경제활동)',
  '2년 (자기계발, 국민내일배움카드 IT 직업훈련 수료)',
  '특별한 활동 없음',
];
