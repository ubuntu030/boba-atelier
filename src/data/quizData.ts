import type { QuizQuestion } from '../types/menu';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'tea-intensity',
    stepLabel: '01 / 風味基底',
    question: '今天想品嚐什麼樣的茶韻與奶香比例？',
    options: [
      {
        id: 'roasted-tea',
        label: '深焙濃韻茶香',
        subtitle: '偏好炭焙茶湯、尾韻回甘且不甜膩',
        scores: { 'tieguanyin-cheese-boba': 3, 'ruby-no18-milk-tea': 2, 'uji-matcha-boba': 2 },
      },
      {
        id: 'rich-milk',
        label: '濃醇焦糖奶厚',
        subtitle: '想被焦香黑糖與溫潤厚鮮乳療癒',
        scores: { 'amber-brown-sugar-milk': 3, 'dajia-taro-boba': 3 },
      },
      {
        id: 'light-floral',
        label: '清雅高山回甘',
        subtitle: '喜歡輕盈茶感與淡雅花奶香',
        scores: { 'alishan-jinxuan-oolong': 3, 'ruby-no18-milk-tea': 2 },
      },
    ],
  },
  {
    id: 'texture-preference',
    stepLabel: '02 / 口感層次',
    question: '吸管入口時，你最期待哪一種嚼感體驗？',
    options: [
      {
        id: 'warm-chewy-boba',
        label: '溫熱 Q 彈黑糖波霸',
        subtitle: '外層蜜香化開、內芯軟彈帶嚼勁',
        scores: { 'amber-brown-sugar-milk': 3, 'uji-matcha-boba': 2, 'dajia-taro-boba': 2 },
      },
      {
        id: 'creamy-foam',
        label: '綿密鹹甜芝士奶蓋',
        subtitle: '先嚐濃郁奶霜再與茶湯融合',
        scores: { 'tieguanyin-cheese-boba': 4 },
      },
      {
        id: 'silky-taro-or-jade',
        label: '綿密芋泥或脆口白玉',
        subtitle: '豐富飽足感或清透彈脆口感',
        scores: { 'dajia-taro-boba': 3, 'alishan-jinxuan-oolong': 2, 'ruby-no18-milk-tea': 2 },
      },
    ],
  },
  {
    id: 'mood-moment',
    stepLabel: '03 / 此刻心境',
    question: '這杯珍奶將陪伴你度過什麼樣的時刻？',
    options: [
      {
        id: 'indulge',
        label: '犒賞自己的甜蜜儀式',
        subtitle: '卸下疲憊，來一場極致奢華風味之旅',
        scores: { 'amber-brown-sugar-milk': 2, 'dajia-taro-boba': 2, 'tieguanyin-cheese-boba': 2 },
      },
      {
        id: 'focus-craft',
        label: '午後靜心靈感時光',
        subtitle: '需要恰到好處的茶多酚提振思緒',
        scores: { 'uji-matcha-boba': 3, 'ruby-no18-milk-tea': 3 },
      },
      {
        id: 'gentle-breeze',
        label: '傍晚散步微風輕享',
        subtitle: '低負擔、零咖啡因或輕茶香無壓力',
        scores: { 'alishan-jinxuan-oolong': 3, 'amber-brown-sugar-milk': 1 },
      },
    ],
  },
];
