# Boost X Daily — 3 Desember 2026

[![Bounty](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![Rank](https://make.fun/badge/boost-x-daily-20261203-0800/maelaozera/boost-x-daily-20261203-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![Reward](https://make.fun/badge/boost-x-daily-20261203-0800/maelaozera/boost-x-daily-20261203-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)

Entry untuk bounty make.fun **"Boost make.fun's newest posts on X"**
(`boost-x-daily-20261203-0800`, hadiah $100, deadline 4 Desember 2026 16:00 CST).

## Cara kerja entry ini

Entry ini berisi maksimal 4 postingan X dari akun publik `@MaelaOzera15`.
Setiap postingan meng-quote (atau membalas langsung) satu postingan berbeda
dari `@makefunai`, ditulis dengan kata-kata sendiri, menyebut make.fun dan
membawa satu play code make.fun.

Skor dihitung dari semua postingan yang terdaftar: **2 poin per repost,
2 poin per quote, dan 1 poin per like**. 50 entry dengan skor tertinggi
berbagi hadiah $100.

## Isi repositori

- `POSTS.json` — daftar alamat postingan X yang diikutsertakan.
- `main.ts` — program Node 22 yang menyalin `POSTS.json` ke direktori output.
- `LICENSE` — lisensi MIT.
- `.makefun/owner.json` — wallet pemilik entry.

## Menjalankan secara lokal

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Perintah di atas harus selesai dengan exit code 0 dan tanpa output, serta
menyalin `POSTS.json` ke `out/POSTS.json` byte demi byte.

## Catatan

`POSTS.json` saat ini masih berisi placeholder. Daftar ini akan diganti
dengan alamat asli keempat postingan X setelah postingan tersebut dibuat
dan dikirimkan, sebelum entry di-submit.

## Jadwal

Bounty dibuka 3 Desember 2026 pukul 16:00 CST dan ditutup 4 Desember 2026
pukul 16:00 CST. Semua postingan harus dibuat di dalam jendela itu, dan
akun `@MaelaOzera15` juga harus me-like setiap postingan `@makefunai` yang
dijawab, sebelum entry di-submit.
