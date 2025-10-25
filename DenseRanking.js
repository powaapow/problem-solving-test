function getDenseRanking(leaderboard, gitsScores) {
  //cek duplikasi dan sort descending
  const uniqueScores = [...new Set(leaderboard)].sort((a, b) => b - a);

  const rankings = [];

  for (let score of gitsScores) {
    let rank = 1;

    //cari posisi rank
    for (let i = 0; i < uniqueScores.length; i++) {
      if (score >= uniqueScores[i]) {
        rank = i + 1;
        break;
      }
      if (i === uniqueScores.length - 1) {
        rank = uniqueScores.length + 1;
      }
    }

    //jika skor lebih tinggi dari yang tertinggi
    if (uniqueScores.length === 0 || score > uniqueScores[0]) {
      rank = 1;
    }

    rankings.push(rank);
  }

  return rankings;
}

const n = 7;
const leaderboard = [100, 100, 50, 40, 40, 20, 10];
const m = 4;
const gitsScores = [5, 25, 50, 120];

console.log('=== Dense Ranking Game ===\n');
console.log('Jumlah pemain:', n);
console.log('Leaderboard:', leaderboard.join(' '));
console.log('Jumlah permainan GITS:', m);
console.log('Skor GITS:', gitsScores.join(' '));
console.log('\nOutput:', getDenseRanking(leaderboard, gitsScores).join(' '));
