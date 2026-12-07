export const experiences = [
  {
    date: '2021.04',
    sortKey: '2021-04',
    title: '大阪大学 学士課程 入学',
  },
  {
    date: '2025.03',
    sortKey: '2025-03',
    title: '大阪大学 学士課程 卒業',
  },

  {
    date: '2025.10',
    sortKey: '2025-10',
    title: '北陸先端科学技術大学院大学 修士課程 入学',
  },
  {
    date: '現在',
    sortKey: 'today',
    title: '北陸先端科学技術大学院大学 修士課程 在学中',
    description: 'ターン制RPGにおける戦闘展開誘導AIを研究。',
  },
  {
    date: '2025.03',
    sortKey: '2025-03-31',
    title: '2024年度関西学生会卒業研究発表講演会にて発表',
    description: '分子動力学と機械学習を用いた熱輸送に関する研究成果を発表',
  },
  {
    date: '2026.11',
    sortKey: '2026-11',
    title: 'スクウェア・エニックス AIハッカソン 参加',
    description: '生成AIを活用し、インコがお宝を盗むステルスゲームを制作',
  },
  {
    date: '2026.08-09',
    sortKey: '2026-09',
    title: 'コーエーテクモ インターンシップ 参加',
    description: '簡単な2Dの剛体物理演算の作成',
  },
  {
    date: '2026.08',
    sortKey: '2026-08',
    title: 'バンダイナムコスタジオ インターンシップ 参加',
    description: 'C++を使ったアーケードゲームのボーナスステージの再現',
  },
  {
    date: '2026.08',
    sortKey: '2026-08',
    title: 'ゲームダンジョン13 出展',
    description: 'チーム制作物の『TrapickJam』を出展',
  },
].sort((a, b) => {
  const toTimestamp = (sortKey: string) => {
    if (sortKey === 'today') {
      return new Date().setHours(0, 0, 0, 0);
    }

    const [year, month = '01', day = '01'] = sortKey.split('-');
    return new Date(Number(year), Number(month) - 1, Number(day)).getTime();
  };

  return toTimestamp(b.sortKey) - toTimestamp(a.sortKey);
});
