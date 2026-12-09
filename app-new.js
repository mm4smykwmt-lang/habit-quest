const SOURCE_URL = 'https://raw.githubusercontent.com/mm4smykwmt-lang/habit-quest/refs/heads/main/app.js';

(async () => {
  try {
    const response = await fetch(SOURCE_URL, { cache: 'no-store' });
    if (!response.ok) throw new Error('元のアプリを取得できなかった');

    let source = await response.text();

    const replacements = [
      ["name:'22:45までに就寝する',category:'生活',xp:100",
       "name:'22:45までに就寝する',category:'生活',xp:15"],
      ["name:'6:45に起床する',category:'生活',xp:100",
       "name:'6:45に起床する',category:'生活',xp:15"],
      ["name:'21:00にPCを終了する',category:'デジタル',xp:100",
       "name:'21:00にPCを終了する',category:'デジタル',xp:10"],
      ["name:'朝食に果物を食べる',category:'健康',xp:50",
       "name:'朝食に果物を食べる',category:'健康',xp:5"],
      ["name:'YouTube Shortsを見ない',category:'デジタル',xp:100",
       "name:'YouTube Shortsを見ない',category:'デジタル',xp:10"],
      ["name:'今日の学習計画を実行する',category:'勉強',xp:200",
       "name:'今日の学習計画を実行する',category:'勉強',xp:30"],
      ["function xpForLevel(level){return 100+(level-1)*50}",
       "function xpForLevel(level){return 250+(level-1)*75}"]
    ];

    for (const [before, after] of replacements) {
      if (!source.includes(before)) {
        throw new Error('元コードとの不一致を検出。更新を中止した');
      }
      source = source.replace(before, after);
    }

    const migration = `
function migrateExp(s) {
  if (s.xpBalanceVersion === 2) return s;
  const rewards = {
    '22:45までに就寝する': [100, 15],
    '6:45に起床する': [100, 15],
    '21:00にPCを終了する': [100, 10],
    '朝食に果物を食べる': [50, 5],
    'YouTube Shortsを見ない': [100, 10],
    '今日の学習計画を実行する': [200, 30]
  };
  for (const q of (s.quests || [])) {
    const r = rewards[q.name];
    if (r && q.xp === r[0]) q.xp = r[1];
  }
  s.xpBalanceVersion = 2;
  return s;
}
`;

    const stateMarker = 'let state = loadLocal();';
    if (!source.includes(stateMarker)) {
      throw new Error('初期化部分が見つからなかった');
    }
    source = source.replace(
      stateMarker,
      migration + '\nlet state = migrateExp(loadLocal());'
    );

    const cloudMarker = 'state={...defaultState(),...data.data};saveLocal()';
    if (!source.includes(cloudMarker)) {
      throw new Error('クラウド読み込み部分が見つからなかった');
    }
    source = source.replace(
      cloudMarker,
      'state=migrateExp({...defaultState(),...data.data});saveLocal();await pushCloud()'
    );

    await import(URL.createObjectURL(
      new Blob([source], { type: 'text/javascript' })
    ));

  } catch (error) {
    console.error(error);
    alert('更新失敗：' + error.message);
  }
})();
