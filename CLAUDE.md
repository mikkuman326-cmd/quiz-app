# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

**quiz-app** — 一般常識クイズアプリ。バックエンドなし、ブラウザ単体で動作する静的Webアプリ。

技術スタック: HTML / CSS / JavaScript（フレームワーク・ビルドツールなし）

## 開発・実行方法

ビルドステップ不要。ブラウザで `index.html` を直接開くか、ローカルサーバーを使用する。

```bash
# Python でローカルサーバーを起動（推奨）
python3 -m http.server 8080
# → http://localhost:8080 でアクセス
```

## アーキテクチャ方針

- **単一責任の分離**: HTML（構造）・CSS（見た目）・JS（ロジック）をファイルで分ける
- **クイズデータ**: 問題・選択肢・正解は `questions.js`（または `data/` フォルダ）にまとめる
- **状態管理**: グローバル変数を最小限に抑え、クイズの進行状態は1つのオブジェクトで管理する
- **DOM操作**: ライブラリなしのバニラJSで行う。`querySelector` / `addEventListener` を使用

## コーディング規約

- インデントはスペース2つ
- 変数・関数名はキャメルケース（`currentQuestion`, `checkAnswer`）
- 定数はアッパースネークケース（`TOTAL_QUESTIONS`）
- `var` は使わず `const` / `let` を使用
