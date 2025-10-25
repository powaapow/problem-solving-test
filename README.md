# Problem Solving Test - Internship

## 1. A000124 OEIS Sequence

### Deskripsi

Program untuk menghasilkan sequence A000124 dari OEIS (Online Encyclopedia of Integer Sequences) - Central polygonal numbers.

### Formula

```
a(n) = (n² + n + 2) / 2
```

### Input & Output

- **Input**: Panjang sequence (integer)
- **Output**: Sequence dipisahkan dengan tanda `-`

### Contoh

```javascript
Input: 7;
Output: 1 - 2 - 4 - 7 - 11 - 16 - 22;
```

### Cara Penggunaan

```javascript
console.log(generateSequence(7));
// Output: "1-2-4-7-11-16-22"
```

---

## 2. Dense Ranking Game

### Deskripsi

Sistem ranking untuk game arcade menggunakan **Dense Ranking** dimana:

- Skor tertinggi mendapat rank 1
- Skor yang sama mendapat rank yang sama
- Tidak ada gap di ranking (contoh: 1, 2, 2, 3 bukan 1, 2, 2, 4)

### Input

1. Jumlah pemain (n)
2. Array leaderboard (sorted descending)
3. Jumlah permainan GITS (m)
4. Array skor GITS

### Output

Array ranking untuk setiap skor GITS

### Contoh

```javascript
Input: n = 7;
leaderboard = [100, 100, 50, 40, 40, 20, 10];
m = 4;
gitsScores = [5, 25, 50, 120];

Output: [6, 4, 2, 1];
```

### Penjelasan

- Unique leaderboard: `[100, 50, 40, 20, 10]` → Rank: 1, 2, 3, 4, 5
- Skor 5 < 10 → Rank 6
- Skor 25 antara 20-40 → Rank 4
- Skor 50 = 50 → Rank 2
- Skor 120 > 100 → Rank 1

### Cara Penggunaan

```javascript
const rankings = getDenseRanking(leaderboard, gitsScores);
console.log(rankings.join(' '));
// Output: "6 4 2 1"
```

---

## 3. Highest Palindrome

### Deskripsi

Mencari palindrome terbesar yang bisa dibentuk dengan mengubah maksimal `k` digit dalam string angka.

### Aturan Khusus

- ✅ Harus menggunakan **rekursif**
- ❌ Tidak boleh menggunakan looping
- ❌ Tidak boleh menggunakan fungsi bawaan untuk sort/filter
- ❌ Return `-1` jika tidak bisa membentuk palindrome

### Input

1. String angka
2. Jumlah maksimal perubahan (k)

### Output

String palindrome terbesar atau `-1`

### Contoh

**Sample 1:**

```javascript
Input: string = "3943", k = 1
Output: "3993"

Penjelasan:
- Palindrome: 3943 → 3993 (ubah 4→9)
- Atau: 3943 → 3443 (ubah 9→4)
- Highest: 3993 > 3443
```

**Sample 2:**

```javascript
Input: string = "932239", k = 2
Output: "992299"

Penjelasan:
- Sudah palindrome: 932239
- Maximize dengan k=2: ubah 3→9 di posisi 1 dan 4
- Result: 992299
```

### Strategi Algoritma

1. **Phase 1**: Buat string jadi palindrome (fungsi `makePalindrome`)
   - Bandingkan digit dari kiri-kanan
   - Ubah yang lebih kecil jadi yang lebih besar
2. **Phase 2**: Maximize jadi angka 9 (fungsi `maximizePalindrome`)
   - Coba ubah setiap pasangan jadi '9'
   - Pertimbangkan sisa k yang tersedia
