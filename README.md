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

## 開発環境

動作確認済みの環境（2026-12-22時点）。バージョンはチームで揃えること。

### 共通

- Git
- 文字コード UTF-8、改行コード LF

### フロントエンド（frontend/）

| 項目 | バージョン |
|---|---|
| Node.js | 24.22.3（miseで管理） |
| npm | 11.19.1 |
| Expo CLI / SDK | 58.1.26 / SDK 58 |
| React Native / React | 0.88.2 / 19.3.0 |
| TypeScript | 6.0 |
| react-native-maps | 1.29.11 |
| expo-location | 58.0.24 |
| Xcode | 27.3（iOSシミュレータで起動確認済み） |
| CocoaPods / Ruby | 1.17.0 / 4.0.10 |
| Android Studio | 2025.3（同梱JDK 21.0.10） |
| Android SDK | platforms android-36.1 / 37.0、build-tools 36.0〜37.0、NDK 27.1 |

- watchman は未導入でも動くが、入れるとMetroのファイル変更検知が速くなる（任意）：`brew install watchman`
- Android SDKのパスは各自のシェル設定に追加しておくと `adb` がそのまま使える：

```sh
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH="$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools:$PATH"
```

### バックエンド（backend/）

| 項目 | バージョン |
|---|---|
| Spring Boot | 4.2.0 |
| Java | 21（Gradle toolchainで指定。JDK 21が必要） |
| Gradle | 9.9.4（wrapper同梱） |
| Eclipse | 4.35.0 |
| DB | Supabase PostgreSQL（東京リージョン、Session pooler経由） |

- ターミナルの `JAVA_HOME` がJDK 25等でも、Gradle toolchainによりJava 21でビルドされる

## 環境変数

キーやパスワードはリポジトリに書かず、各自の `.env` やIDEの環境変数に設定する。値はチーム内で別途共有する。

### frontend/.env

```
GOOGLE_MAPS_IOS_API_KEY=
GOOGLE_MAPS_ANDROID_API_KEY=
```

### backend

- DB接続情報（Supabaseの接続先・パスワード）は環境変数で渡す。Eclipseの実行構成の環境変数に設定する運用

## 注意

- iOSシミュレータとAndroidエミュレータ、Eclipseを同時に動かすとメモリを圧迫する。確認は片方ずつがおすすめ
- Androidの初回ビルドは時間がかかる。ディスクの空き容量にも注意（シミュレータやキャッシュが数GB単位で溜まる）
