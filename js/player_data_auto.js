// ==========================================
//  選手名鑑データ (Pythonで自動生成)
// ==========================================
const playerData = [
    {
        id: 1, name: '日向 翔陽', school: '烏野',
        position: 'MB', year: '1年',
        height: '164.2cm', weight: '51.9kg', quote: '俺が居ればお前は最強だ！',
        stats: { power: 1, jump: 5, stamina: 5, brain: 1, technique: 1, speed: 5 },
        img: 'https://placehold.co/400x500/f90/fff?text=%E6%97%A5%E5%90%91%20%E7%BF%94%E9%99%BD',
        color: '#f90'
    },
    {
        id: 2, name: '影山 飛雄', school: '烏野',
        position: 'S', year: '1年',
        height: '181.9cm', weight: '66.3kg', quote: 'ボゲェ!! 日向ボゲェ!!',
        stats: { power: 4, jump: 4, stamina: 5, brain: 5, technique: 5, speed: 4 },
        img: 'https://placehold.co/400x500/f90/fff?text=%E5%BD%B1%E5%B1%B1%20%E9%A3%9B%E9%9B%84',
        color: '#f90'
    },
    {
        id: 3, name: '澤村 大地', school: '烏野',
        position: 'WS', year: '3年',
        height: '176.7cm', weight: '70.1kg', quote: '”落ちた強豪” 飛べない烏とはもう呼ばせない',
        stats: { power: 4, jump: 3, stamina: 4, brain: 4, technique: 4, speed: 3 },
        img: 'https://placehold.co/400x500/f90/fff?text=%E6%BE%A4%E6%9D%91%20%E5%A4%A7%E5%9C%B0',
        color: '#f90'
    },
    {
        id: 4, name: '菅原 孝支', school: '烏野',
        position: 'S', year: '3年',
        height: '174.6cm', weight: '63.5kg', quote: '俺の武器は堅実さ',
        stats: { power: 2, jump: 2, stamina: 4, brain: 5, technique: 3, speed: 2 },
        img: 'https://placehold.co/400x500/f90/fff?text=%E8%8F%85%E5%8E%9F%20%E5%AD%9D%E6%94%AF',
        color: '#f90'
    },
    {
        id: 5, name: '田中 龍之介', school: '烏野',
        position: 'WS', year: '2年',
        height: '178.2cm', weight: '68.8kg', quote: 'ところで平凡な俺よ 下を向いている暇はあるのか',
        stats: { power: 5, jump: 3, stamina: 4, brain: 3, technique: 3, speed: 3 },
        img: 'https://placehold.co/400x500/f90/fff?text=%E7%94%B0%E4%B8%AD%20%E9%BE%8D%E4%B9%8B%E4%BB%8B',
        color: '#f90'
    },
    {
        id: 6, name: '東峰 旭', school: '烏野',
        position: 'WS', year: '3年',
        height: '186.4cm', weight: '75.2kg', quote: '俺はエースだ！',
        stats: { power: 5, jump: 3, stamina: 3, brain: 3, technique: 4, speed: 3 },
        img: 'https://placehold.co/400x500/f90/fff?text=%E6%9D%B1%E5%B3%B0%20%E6%97%AD',
        color: '#f90'
    },
    {
        id: 7, name: '西谷 夕', school: '烏野',
        position: 'L', year: '2年',
        height: '160.5cm', weight: '51.1kg', quote: '背中は俺が護ってやるぜ',
        stats: { power: 2, jump: 5, stamina: 5, brain: 3, technique: 5, speed: 4 },
        img: 'https://placehold.co/400x500/f90/fff?text=%E8%A5%BF%E8%B0%B7%20%E5%A4%95',
        color: '#f90'
    },
    {
        id: 8, name: '月島 蛍', school: '烏野',
        position: 'MB', year: '1年',
        height: '190.1cm', weight: '68.4kg', quote: 'たかがブロック一本 たかが25点中の1点 たかが部活',
        stats: { power: 2, jump: 3, stamina: 4, brain: 5, technique: 3, speed: 2 },
        img: 'https://placehold.co/400x500/f90/fff?text=%E6%9C%88%E5%B3%B6%20%E8%9B%8D',
        color: '#f90'
    },
    {
        id: 9, name: '山口 忠', school: '烏野',
        position: 'MB', year: '1年',
        height: '180.0cm', weight: '65.5kg', quote: 'プライド以外に何が要るんだ!!!',
        stats: { power: 2, jump: 2, stamina: 3, brain: 3, technique: 3, speed: 2 },
        img: 'https://placehold.co/400x500/f90/fff?text=%E5%B1%B1%E5%8F%A3%20%E5%BF%A0',
        color: '#f90'
    },
    {
        id: 10, name: '及川 徹', school: '青城',
        position: 'S', year: '3年',
        height: '184.3cm', weight: '72.2kg', quote: '才能は開花させるもの センスは磨くもの',
        stats: { power: 5, jump: 3, stamina: 5, brain: 4, technique: 5, speed: 3 },
        img: 'https://placehold.co/400x500/008080/fff?text=%E5%8F%8A%E5%B7%9D%20%E5%BE%B9',
        color: '#008080'
    },
    {
        id: 11, name: '岩泉 一', school: '青城',
        position: 'WS', year: '3年',
        height: '179.3cm', weight: '70.2kg', quote: '俺たちの誇りだ',
        stats: { power: 5, jump: 4, stamina: 4, brain: 3, technique: 4, speed: 4 },
        img: 'https://placehold.co/400x500/008080/fff?text=%E5%B2%A9%E6%B3%89%20%E4%B8%80',
        color: '#008080'
    },
    {
        id: 12, name: '黒尾 鉄朗', school: '音駒',
        position: 'MB', year: '3年',
        height: '187.7cm', weight: '75.3kg', quote: '俺達は血液だ 滞り無く流れろ',
        stats: { power: 3, jump: 3, stamina: 4, brain: 5, technique: 4, speed: 3 },
        img: 'https://placehold.co/400x500/b22222/fff?text=%E9%BB%92%E5%B0%BE%20%E9%89%84%E6%9C%97',
        color: '#b22222'
    },
    {
        id: 13, name: '孤爪 研磨', school: '音駒',
        position: 'S', year: '2年',
        height: '169.2cm', weight: '58.3kg', quote: '強いのは俺じゃなくて皆だから',
        stats: { power: 1, jump: 2, stamina: 5, brain: 6, technique: 5, speed: 2 },
        img: 'https://placehold.co/400x500/b22222/fff?text=%E5%AD%A4%E7%88%AA%20%E7%A0%94%E7%A3%A8',
        color: '#b22222'
    },
    {
        id: 14, name: '木兎 光太郎', school: '梟谷',
        position: 'WS', year: '3年',
        height: '185.3cm', weight: '78.3kg', quote: 'ヘイヘイヘーイ!!!!',
        stats: { power: 5, jump: 5, stamina: 5, brain: 1, technique: 3, speed: 4 },
        img: 'https://placehold.co/400x500/daa520/fff?text=%E6%9C%A8%E5%85%8E%20%E5%85%89%E5%A4%AA%E9%83%8E',
        color: '#daa520'
    },
    {
        id: 15, name: '赤葦 京治', school: '梟谷',
        position: 'S', year: '2年',
        height: '182.3cm', weight: '70.7kg', quote: '道は作りますので',
        stats: { power: 3, jump: 3, stamina: 4, brain: 5, technique: 4, speed: 3 },
        img: 'https://placehold.co/400x500/daa520/fff?text=%E8%B5%A4%E8%91%A6%20%E4%BA%AC%E6%B2%BB',
        color: '#daa520'
    },
    {
        id: 16, name: '牛島 若利', school: '白鳥沢',
        position: 'WS', year: '3年',
        height: '189.5cm', weight: '84.8kg', quote: 'ワカトシ君を倒したければ俺を倒してから行け',
        stats: { power: 6, jump: 4, stamina: 5, brain: 3, technique: 3, speed: 3 },
        img: 'https://placehold.co/400x500/800080/fff?text=%E7%89%9B%E5%B3%B6%20%E8%8B%A5%E5%88%A9',
        color: '#800080'
    },
];
