# AVENTRA GROUP

**日本語** | [English](README.en.md)

AVENTRA GROUPが企画からデザイン、開発まで手がけ、いまも運営しているものを集めました。画像は、公開中のサービスの実際の画面です。入力した内容は例です。

ここは紹介用のページです。サービス本体のソースコードは公開していません。

[![公式サイト](images/site.webp)](https://aventra-groups.com/)

## AVENTRA AI

![最上位モードを選んだときの画面](images/aven-ultra.webp)

文章の相談から調べものまで、会話で進められるAIチャットです。モードごとに答えの組み立て方が違い、アイコンもひとつずつ描き分けました。最上位のAVEN Ultra+を選ぶと、文字が光を通り抜ける演出が流れます。

[AVENTRA AIを開く](https://ai.aventra-groups.com/)

[![AVENTRA AI](images/ai.webp)](https://ai.aventra-groups.com/)

## サービス

<table>
<tr>
<td width="50%" valign="top">
<a href="https://vlr.aventra-groups.com/"><img src="images/vlr.webp" alt="AVENTRA VL-Rの画面"></a>
<h3><a href="https://vlr.aventra-groups.com/">AVENTRA VL-R</a></h3>
<b>サイトの防御を管理する（提供準備中）</b>
<p>Cloudflareを使っているWebサイト向けのサービスです。不審なアクセスを止める前に、いつものお客様まで止めてしまわないかを確認できます。画面の数字は例です。</p>
</td>
<td width="50%" valign="top">
<a href="https://flow.aventra-groups.com/"><img src="images/flow.webp" alt="AVENTRA Flowの画面"></a>
<h3><a href="https://flow.aventra-groups.com/">AVENTRA Flow</a></h3>
<b>日程調整とフォーム</b>
<p>候補日や質問をAIが下書きします。あとはリンクを送れば、回答が集まります。回答は、答える人の端末で暗号化してから送られます。</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://canvas.aventra-groups.com/"><img src="images/canvas.webp" alt="AVENTRA Canvasの画面"></a>
<h3><a href="https://canvas.aventra-groups.com/">AVENTRA Canvas</a></h3>
<b>考えの整理</b>
<p>テーマを入れると、関係することがカードになって並びます。動かしながら整理して、最後は文章にまとめられます。</p>
</td>
<td width="50%" valign="top">
<a href="https://music.aventra-groups.com/"><img src="images/music.webp" alt="AVENTRA Musicの画面"></a>
<h3><a href="https://music.aventra-groups.com/">AVENTRA Music</a></h3>
<b>音楽プレイヤー</b>
<p>アーティストから曲を探して聴けます。お気に入りとプレイリストは、登録しなくても作れます。</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://meet.aventra-groups.com/"><img src="images/meet.webp" alt="AVENTRA Meetの画面"></a>
<h3><a href="https://meet.aventra-groups.com/">AVENTRA Meet</a></h3>
<b>オンライン会議</b>
<p>アプリを入れなくても、リンクを送るだけで最大6人まで話せます。</p>
</td>
<td width="50%" valign="top">
<a href="https://live.aventra-groups.com/"><img src="images/live.webp" alt="AVENTRA LIVEの画面"></a>
<h3><a href="https://live.aventra-groups.com/">AVENTRA LIVE</a></h3>
<b>配信者のためのデスク</b>
<p>YouTube、Twitch、KICKのチャットを並べて読めます。TikTokのコメントは横の小さな画面で開きます。進行表、告知文、OBSの操作も同じ画面です。</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://studio.aventra-groups.com/"><img src="images/studio.webp" alt="AVENTRA Studioの画面"></a>
<h3><a href="https://studio.aventra-groups.com/">AVENTRA Studio</a></h3>
<b>動画の編集</b>
<p>動画の無音の部分を見つけて切ります。かんたん編集は登録不要で、動画はアップロードされません。</p>
</td>
<td width="50%" valign="top">
<a href="https://status.aventra-groups.com/"><img src="images/status.webp" alt="稼働状況の画面"></a>
<h3><a href="https://status.aventra-groups.com/">稼働状況</a></h3>
<b>サービスの状態</b>
<p>いま使えるサービスと、直近の状態を公開しています。</p>
</td>
</tr>
</table>

## 作り方

- Cloudflareの上で動いています。画面の多くは、フレームワークを使わずにHTML、CSS、JavaScriptで書いています。VL-RはTypeScriptです。
- ChromeとWebKit（Safariと同じ種類のエンジン）で、スマートフォンからパソコンまでの幅を自動で操作して確かめています。
- 公式サイトのLighthouse（スマートフォン）は、パフォーマンス99、アクセシビリティ100でした（2026年12月23日に計測）。
- 動きを減らす設定にしている人には、画面の動きを抑えます。

## サンプルコード

サービスで使っている考え方を、単体で動く小さな形に書き直しました。

- [日本の祝日の計算](samples/japanese-holidays/holidays.mjs)：振替休日と国民の休日も、決まりから計算します。[テスト](samples/japanese-holidays/holidays.test.mjs)は `node --test` で動きます。
- [なめらかに開くメニュー](samples/opening-motion/index.html)：閉じるときも動きます。追加のライブラリは使いません。
- [進行表の残り時間](samples/rundown/rundown.mjs)：いまの項目と残り時間、次の項目を出します。
- [色の読みやすさ](samples/contrast/contrast.mjs)：文字色と背景色のコントラスト比を計算します。
- [線で描く輪](samples/line-ring/index.html)：細い線だけで立体の輪を描きます。

## お問い合わせ

制作や開発のご相談は、[お問い合わせ窓口](https://support.aventra-groups.com/estimate)へお送りください。

## 権利について

© 2026 AVENTRA GROUP. 文章、画像、ロゴ、コードを、許可なく転載したり再利用したりすることはご遠慮ください。ほかの会社のサービス名は、それぞれの会社の商標です。
