@'
# LeetCode Progress Manager

FastAPI + SQLite + React を使った、LeetCode学習管理アプリです。

## 概要

解いたLeetCode問題、難易度、白紙再現状況を記録・管理するCRUDアプリです。

React画面からFastAPIのAPIを呼び出し、SQLiteに保存されたデータを追加・更新・削除できます。

## 画面

![アプリ画面](./screenshot.png)

## 機能

- 問題一覧の表示
- 問題の追加
- 白紙再現済みへの更新
- 問題の削除
- 再読み込み
- loading / error 表示

## 使用技術

- React
- Vite
- JavaScript
- CSS
- FastAPI
- SQLite
- pytest

## 起動方法

### FastAPI

```bash
cd C:\Users\fumi8\csv-fastapi
.venv\Scripts\python.exe -m uvicorn main:app --reload

FastAPI Docs:

http://127.0.0.1:8000/docs
React
cd C:\Users\fumi8\react_practice
npm.cmd run dev

React画面:

http://localhost:5173
API
Method	Endpoint	内容
GET	/problems	問題一覧を取得
POST	/problems	問題を追加
PATCH	/problems/{number}	白紙再現状況を更新
DELETE	/problems/{number}	問題を削除
学習目的

このアプリは、ReactからFastAPI APIを呼び出し、SQLiteに保存されたデータをCRUD操作する流れを理解するために作成しました。

特に、以下を学習しました。

ReactのuseState
ReactのuseEffect
fetchによるAPI通信
GET / POST / PATCH / DELETE の使い分け
loading / error の状態管理
FastAPIとReactの接続
SQLiteを使ったデータ永続化
フロントエンドとバックエンドを分けた開発の流れ
今後の改善
難易度ごとのフィルター
白紙再現済み / 未再現 の絞り込み
日付管理
問題URLの保存
デプロイ
英単語カバレッジ分析アプリへの発展
'@ | Set-Content README.md -Encoding UTF8