# NAGORY

世界地図上に季節の風景写真を投稿・閲覧できる卒業制作アプリ。
「今この場所がどんな景色か」をリアルタイムに共有することを重視し、地図を直感的に操作して投稿に出会える体験を目指す。

主な機能（予定含む）：投稿ピンと経過時間による色変化、国単位のホットゾーン、写真投稿（位置情報必須）、プライベートモード（公開を最大12時間遅延）、いいね（数は本人だけに表示）、定型文スタンプ、上下スワイプでの連続閲覧、現地限定掲示板（書き込みは半径80m以内）、多言語自動翻訳（日・英・韓・繁体字・簡体字）、通報・ブロック。

## リポジトリ構成

```
frontend/   Expo / React Native（VS Codeで開発）
backend/    Spring Boot / Java（Eclipseで開発）
docs/       要件定義・API設計（追加予定）
```

## 環境変数

キーやパスワードはリポジトリ（コード・Issue・PR）に書かず、各自の `.env` やIDEの環境変数に設定する。

| 変数名 | 設定する場所 | 内容 |
|---|---|---|
| `GOOGLE_MAPS_IOS_API_KEY` | `frontend/.env` | Google Maps（iOS用）のAPIキー |
| `GOOGLE_MAPS_ANDROID_API_KEY` | `frontend/.env` | Google Maps（Android用）のAPIキー |
| `SUPABASE_DB_PASSWORD` | Eclipseの実行構成の環境変数 | SupabaseのDBパスワード |

`frontend/.env` は、見本の `frontend/.env.example` をコピーして作る。

### 値の受け渡し

- 値は長野からDiscordに送られた値を使用する。GitHub上には絶対に貼らない
- AndroidのGoogle Mapsキーは、許可した端末（デバッグ用署名のSHA-1）でしか動かない。Androidで動かす人は、次のコマンドで表示される `SHA1:` の値を 長野 に送り、キーの許可リストに追加してもらう(やり方わからないから少し時間かかると思う^^)

```sh
keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android -keypass android | grep SHA1
```

## 起動方法

### フロントエンド

```sh
cd frontend
npm install
cp .env.example .env        # 受け取った値を書き込む
npx expo prebuild --clean   # ios/ と android/ を生成する（手で編集しない）
npx expo run:ios            # Androidなら npx expo run:android
```

2回目以降は `npx expo start` でMetroを起動し、`i`（iOS）または `a`（Android）で開く。

### バックエンド

1. Eclipseで `backend/` をGradleプロジェクトとしてインポートする
2. 実行構成の「環境」タブに `SUPABASE_DB_PASSWORD` を追加する
3. `BackendApplication` を実行する
4. ブラウザで http://localhost:8080/api/db-check を開き、PostgreSQLのバージョンが表示されれば成功


## 注意

- iOSシミュレータとAndroidエミュレータ、Eclipseを同時に動かすとメモリを圧迫する。確認は片方ずつがおすすめ
- Androidの初回ビルドは時間がかかる。ディスクの空き容量にも注意（シミュレータやキャッシュが数GB単位で溜まる）
