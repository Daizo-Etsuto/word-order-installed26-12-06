const ORDER_DATA = [
  {
    "no": 1,
    "sourceNo": 1,
    "level": 1,
    "japanese": "私の父は誕生日に新しい自転車を買ってくれました。",
    "english": "My father bought me a new bicycle for my birthday.",
    "explanation": "第4文型（SVOO：buy＋人＋物）「人に物を買ってあげる」。第3文型に書き換えると buy a new bicycle for me となる。",
    "repeated": false
  },
  {
    "no": 2,
    "sourceNo": 2,
    "level": 1,
    "japanese": "あなたの新しい写真を私たちに見せてくれませんか。",
    "english": "Will you show us your new picture?",
    "explanation": "第4文型（SVOO：show＋人＋物）「人に物を見せる」。丁寧な依頼の Will you ...?。",
    "repeated": false
  },
  {
    "no": 3,
    "sourceNo": 3,
    "level": 1,
    "japanese": "毎日英語を勉強することは大切です。",
    "english": "It is important to study English every day.",
    "explanation": "形式主語構文（It is＋形容詞＋to不定詞）「～することは…だ」。",
    "repeated": false
  },
  {
    "no": 4,
    "sourceNo": 4,
    "level": 1,
    "japanese": "私は将来、世界中で働きたいと思っています。",
    "english": "I hope to work around the world in the future.",
    "explanation": "hope＋to不定詞「～することを望む」。in the future「将来」。",
    "repeated": false
  },
  {
    "no": 5,
    "sourceNo": 5,
    "level": 1,
    "japanese": "彼女は音楽を聴くことを楽しんでいます。",
    "english": "She enjoys listening to music.",
    "explanation": "enjoy＋動名詞（～ing）「～することを楽しむ」。enjoy の後ろは不定詞ではなく動名詞をとる。",
    "repeated": false
  },
  {
    "no": 6,
    "sourceNo": 6,
    "level": 1,
    "japanese": "私はサッカーをすることが得意です。",
    "english": "I am good at playing soccer.",
    "explanation": "be good at＋動名詞「～することが得意だ」。前置詞 at の後ろなので動詞は動名詞にする。",
    "repeated": false
  },
  {
    "no": 7,
    "sourceNo": 7,
    "level": 1,
    "japanese": "彼はさようならも言わずに部屋を出て行った。",
    "english": "He left the room without saying goodbye.",
    "explanation": "without＋動名詞「～することなしに」。",
    "repeated": false
  },
  {
    "no": 8,
    "sourceNo": 8,
    "level": 1,
    "japanese": "次に何をすべきか私には分かりません。",
    "english": "I do not know what to do next.",
    "explanation": "疑問詞＋to不定詞（what to do）「何をすべきか」。",
    "repeated": false
  },
  {
    "no": 9,
    "sourceNo": 9,
    "level": 1,
    "japanese": "いつ出発するか決めるのは難しい。",
    "english": "It is difficult to decide when to leave.",
    "explanation": "形式主語（It ... to不定詞）と 疑問詞＋to不定詞（when to leave「いつ出発すべきか」）の組み合わせ。",
    "repeated": false
  },
  {
    "no": 10,
    "sourceNo": 10,
    "level": 1,
    "japanese": "あなたは授業に遅れてはいけません。",
    "english": "You must not be late for class.",
    "explanation": "must not＋動詞の原形「～してはいけない」（禁止）。be late for ...「～に遅れる」。",
    "repeated": false
  },
  {
    "no": 11,
    "sourceNo": 11,
    "level": 1,
    "japanese": "今すぐこの部屋を掃除しなければなりませんか。",
    "english": "Do I have to clean this room right now?",
    "explanation": "have to の疑問文（Do＋S＋have to＋動詞の原形?）「～しなければなりませんか」。",
    "repeated": false
  },
  {
    "no": 12,
    "sourceNo": 12,
    "level": 1,
    "japanese": "ここはとても静かなので、よく眠れます。",
    "english": "It is so quiet here that I can sleep well.",
    "explanation": "so＋形容詞＋that ...「とても～なので…」。",
    "repeated": false
  },
  {
    "no": 13,
    "sourceNo": 13,
    "level": 1,
    "japanese": "なんて背の高い建物なんだろう。",
    "english": "What a tall building that is!",
    "explanation": "感嘆文（What＋a＋形容詞＋単数名詞＋S＋V!）。",
    "repeated": false
  },
  {
    "no": 14,
    "sourceNo": 14,
    "level": 1,
    "japanese": "彼はなんて速く走るのだろう。",
    "english": "How fast he runs!",
    "explanation": "感嘆文（How＋副詞＋S＋V!）。",
    "repeated": false
  },
  {
    "no": 15,
    "sourceNo": 15,
    "level": 1,
    "japanese": "東京は大阪よりもずっと大きい。",
    "english": "Tokyo is much bigger than Osaka.",
    "explanation": "比較級の強調（much＋比較級）「ずっと～」。big は語尾を重ねて bigger。",
    "repeated": false
  },
  {
    "no": 16,
    "sourceNo": 16,
    "level": 1,
    "japanese": "この本はあの本と同じくらい面白い。",
    "english": "This book is as interesting as that one.",
    "explanation": "原級比較（as＋原級＋as）「～と同じくらい…」。前の単数名詞 book の言い換えに one を用いる。",
    "repeated": false
  },
  {
    "no": 17,
    "sourceNo": 17,
    "level": 1,
    "japanese": "すべての季節の中で、私は秋が一番好きです。",
    "english": "Of all the seasons, I like autumn the best.",
    "explanation": "最上級（like ... the best）「一番好きだ」。3つ以上の比較対象には of all ... を用いる。",
    "repeated": false
  },
  {
    "no": 18,
    "sourceNo": 18,
    "level": 1,
    "japanese": "英語と数学ではどちらが好きですか。",
    "english": "Which do you like better, English or math?",
    "explanation": "2つのものを比べる疑問文（Which do you like better, A or B?）。",
    "repeated": false
  },
  {
    "no": 19,
    "sourceNo": 19,
    "level": 1,
    "japanese": "この歌は世界中の人々に愛されています。",
    "english": "This song is loved by people all over the world.",
    "explanation": "受動態の基本形（be動詞＋過去分詞＋by ...）。",
    "repeated": false
  },
  {
    "no": 20,
    "sourceNo": 20,
    "level": 1,
    "japanese": "その窓は昨日、ケンによって割られました。",
    "english": "The window was broken by Ken yesterday.",
    "explanation": "過去形の受動態（was＋過去分詞）。break の過去分詞は broken。",
    "repeated": false
  },
  {
    "no": 21,
    "sourceNo": 21,
    "level": 1,
    "japanese": "私はもう昼食を食べ終えました。",
    "english": "I have already finished eating lunch.",
    "explanation": "現在完了形（完了：have＋already＋過去分詞）と finish＋動名詞「～し終える」。",
    "repeated": false
  },
  {
    "no": 22,
    "sourceNo": 22,
    "level": 1,
    "japanese": "彼女は3年間ずっとここに住んでいます。",
    "english": "She has lived here for three years.",
    "explanation": "現在完了形（継続：have/has＋過去分詞＋for＋期間）。",
    "repeated": false
  },
  {
    "no": 23,
    "sourceNo": 23,
    "level": 1,
    "japanese": "あなたは今までに富士山に登ったことがありますか。",
    "english": "Have you ever climbed Mt. Fuji?",
    "explanation": "現在完了形（経験：Have you ever＋過去分詞?）「今までに～したことがありますか」。",
    "repeated": false
  },
  {
    "no": 24,
    "sourceNo": 24,
    "level": 1,
    "japanese": "これは私が先週買った時計です。",
    "english": "This is the watch which I bought last week.",
    "explanation": "目的格の関係代名詞（which / that）の文。先行詞が物（the watch）。",
    "repeated": false
  },
  {
    "no": 25,
    "sourceNo": 25,
    "level": 1,
    "japanese": "昨日私を訪ねてきた少年は私のいとこです。",
    "english": "The boy who visited me yesterday is my cousin.",
    "explanation": "主格の関係代名詞（who）の文。先行詞が人（The boy）。",
    "repeated": false
  },
  {
    "no": 26,
    "sourceNo": 26,
    "level": 1,
    "japanese": "公園で眠っている猫はとてもかわいいです。",
    "english": "The cat sleeping in the park is very cute.",
    "explanation": "現在分詞の後置修飾（sleeping in the park が The cat を後ろから修飾）。",
    "repeated": false
  },
  {
    "no": 27,
    "sourceNo": 27,
    "level": 1,
    "japanese": "雨が降っていたので、私たちは家にいました。",
    "english": "Because it was raining, we stayed at home.",
    "explanation": "理由を表す接続詞 because「～なので」。stay at home「家にいる」。",
    "repeated": false
  },
  {
    "no": 28,
    "sourceNo": 28,
    "level": 1,
    "japanese": "彼らがいつ到着するか知っていますか。",
    "english": "Do you know when they will arrive?",
    "explanation": "間接疑問文（疑問詞＋主語＋動詞の語順）。when they will arrive。",
    "repeated": false
  },
  {
    "no": 29,
    "sourceNo": 29,
    "level": 1,
    "japanese": "電車に乗る前に切符を買わなければなりません。",
    "english": "You have to buy a ticket before you get on the train.",
    "explanation": "時を表す接続詞 before「～する前に」と熟語 get on「～に乗る」。",
    "repeated": false
  },
  {
    "no": 30,
    "sourceNo": 30,
    "level": 1,
    "japanese": "このパソコンの使い方を教えていただけませんか。",
    "english": "Could you tell me how to use this computer?",
    "explanation": "丁寧な依頼 Could you tell me ...? と 疑問詞＋to不定詞（how to use）「～の使い方」。",
    "repeated": false
  },
  {
    "no": 31,
    "sourceNo": 31,
    "level": 1,
    "japanese": "私の兄は日本の歴史に興味があります。",
    "english": "My brother is interested in Japanese history.",
    "explanation": "重要熟語 be interested in ...「～に興味がある」。",
    "repeated": false
  },
  {
    "no": 32,
    "sourceNo": 32,
    "level": 1,
    "japanese": "彼はあまりにもびっくりしたので，一言もいえなかった。",
    "english": "He was so surprised that he couldn't say a word.",
    "explanation": "so＋形容詞＋that＋S＋can't [couldn't] ...「あまりに～なので…できない」。",
    "repeated": false
  },
  {
    "no": 33,
    "sourceNo": 33,
    "level": 1,
    "japanese": "彼は医者であるばかりでなく音楽家でもある。",
    "english": "He is not only a doctor but also a musician.",
    "explanation": "not only A but also B「AだけでなくBも」。",
    "repeated": false
  },
  {
    "no": 34,
    "sourceNo": 34,
    "level": 1,
    "japanese": "先週の水曜日，わたしはたいへん忙しかったので彼に会えませんでした。",
    "english": "Last Wednesday I was so busy that I couldn't meet him.",
    "explanation": "so＋形容詞＋that＋S＋couldn't ...「大変～だったので…できなかった」。",
    "repeated": false
  },
  {
    "no": 35,
    "sourceNo": 35,
    "level": 1,
    "japanese": "もし今出発すればわたしたちはその列車に間に合うでしょう。",
    "english": "If we start now, we will be in time for the train.",
    "explanation": "条件の副詞節（if節）では未来も現在形（start）。be in time for ...「～に間に合う」。",
    "repeated": false
  },
  {
    "no": 36,
    "sourceNo": 36,
    "level": 1,
    "japanese": "駅に着いたらすぐにわたしに電話をください。",
    "english": "Please call me as soon as you arrive at the station.",
    "explanation": "as soon as＋S＋V「～するとすぐに」。時を表す副詞節なので未来でも現在形（arrive）。",
    "repeated": false
  },
  {
    "no": 37,
    "sourceNo": 37,
    "level": 1,
    "japanese": "母が亡くなってから１０年になります。",
    "english": "It is ten years since my mother died.",
    "explanation": "It is＋時間＋since＋S＋過去形「～してから…年になる」。",
    "repeated": false
  },
  {
    "no": 38,
    "sourceNo": 38,
    "level": 1,
    "japanese": "彼だけでなく彼の両親もテニスがうまい。",
    "english": "Not only he but also his parents are good at tennis.",
    "explanation": "not only A but also B が主語のとき、動詞は B（his parents）に一致して複数扱い（are）。",
    "repeated": false
  },
  {
    "no": 39,
    "sourceNo": 39,
    "level": 1,
    "japanese": "彼女は少し熱があったが学校へ行った。",
    "english": "Though she had a little fever, she went to school.",
    "explanation": "接続詞 though「～だけれども（譲歩）」。have a little fever「少し熱がある」。",
    "repeated": false
  },
  {
    "no": 40,
    "sourceNo": 40,
    "level": 1,
    "japanese": "わたしの知る限りでは彼は正直だ。",
    "english": "As far as I know, he is honest.",
    "explanation": "as far as I know「私の知る限りでは」。",
    "repeated": false
  },
  {
    "no": 41,
    "sourceNo": 41,
    "level": 1,
    "japanese": "彼はわたしを見るやいなや逃げ出した。",
    "english": "As soon as he saw me, he ran away.",
    "explanation": "as soon as＋S＋V「～するやいなや」。run away「逃げ出す」。",
    "repeated": false
  },
  {
    "no": 42,
    "sourceNo": 42,
    "level": 1,
    "japanese": "彼はフランス語と同様にドイツ語も話す。",
    "english": "He speaks German as well as French.",
    "explanation": "B as well as A「Aと同様にBも」。",
    "repeated": false
  },
  {
    "no": 43,
    "sourceNo": 43,
    "level": 1,
    "japanese": "わたしたちは雨のために外出しなかった。",
    "english": "We didn't go out because of the rain.",
    "explanation": "because of＋名詞（句）「～のために」（接続詞 because との使い分けに注意）。",
    "repeated": false
  },
  {
    "no": 44,
    "sourceNo": 44,
    "level": 1,
    "japanese": "彼はフランス語もドイツ語も話す。",
    "english": "He speaks both French and German.",
    "explanation": "both A and B「AもBも両方」。",
    "repeated": false
  },
  {
    "no": 45,
    "sourceNo": 45,
    "level": 1,
    "japanese": "君か彼のどちらかが行かなければならない。",
    "english": "Either you or he has to go.",
    "explanation": "either A or B「AかBのどちらか」。動詞は B（he）に一致して has to go。",
    "repeated": false
  },
  {
    "no": 46,
    "sourceNo": 46,
    "level": 1,
    "japanese": "とても暑かったので眠れなかった。",
    "english": "It was so hot that I could not sleep.",
    "explanation": "so＋形容詞＋that＋S＋could not ...「とても～だったので…できなかった」。",
    "repeated": false
  },
  {
    "no": 47,
    "sourceNo": 47,
    "level": 1,
    "japanese": "できるだけたくさん本を読みなさい。",
    "english": "Read as many books as you can.",
    "explanation": "as＋many＋複数名詞＋as＋S＋can「できるだけ多くの～」。",
    "repeated": false
  },
  {
    "no": 48,
    "sourceNo": 48,
    "level": 1,
    "japanese": "彼女はいつものように遅れてきた。",
    "english": "She came late as usual.",
    "explanation": "as usual「いつものように」。",
    "repeated": false
  },
  {
    "no": 49,
    "sourceNo": 49,
    "level": 1,
    "japanese": "３０人以上の人々がそのパーティーに来た。",
    "english": "More than 30 people came to the party.",
    "explanation": "more than＋数詞「～より多くの、～以上の」。",
    "repeated": false
  },
  {
    "no": 50,
    "sourceNo": 50,
    "level": 1,
    "japanese": "彼女はもうそこには住んでいない。",
    "english": "She doesn't live there any more.",
    "explanation": "not ... any more「もはや～ない」（＝ no more）。",
    "repeated": false
  },
  {
    "no": 51,
    "sourceNo": 51,
    "level": 1,
    "japanese": "わたしはいつもより早く起きた。",
    "english": "I got up earlier than usual.",
    "explanation": "比較級＋than usual「いつもより～」。",
    "repeated": false
  },
  {
    "no": 52,
    "sourceNo": 52,
    "level": 1,
    "japanese": "彼女のお母さんはアメリカ人にちがいない。",
    "english": "Her mother must be an American.",
    "explanation": "助動詞 must「～に違いない（強い推量）」。",
    "repeated": false
  },
  {
    "no": 53,
    "sourceNo": 53,
    "level": 1,
    "japanese": "あした雨ならばそこに行かなくてもいいよ。",
    "english": "You need not go there if it rains tomorrow.",
    "explanation": "助動詞 need not＋動詞の原形「～する必要はない（＝ don't have to）」。",
    "repeated": false
  },
  {
    "no": 54,
    "sourceNo": 54,
    "level": 1,
    "japanese": "わたしはその川を泳いで渡ることができた。",
    "english": "I was able to swim across the river.",
    "explanation": "was able to＋動詞の原形「（実際に）～することができた」（1回の実現には could ではなく was able to を使う）。",
    "repeated": false
  },
  {
    "no": 55,
    "sourceNo": 55,
    "level": 1,
    "japanese": "早く家に帰ったほうがよい。",
    "english": "You had better go home early.",
    "explanation": "had better＋動詞の原形「～したほうがよい」。",
    "repeated": false
  },
  {
    "no": 56,
    "sourceNo": 56,
    "level": 1,
    "japanese": "これはわたしが今までに見た最も大きな飛行機です。",
    "english": "This is the biggest plane I have ever seen.",
    "explanation": "最上級＋(that) S have ever＋過去分詞「Sが今までに～した中で最も…」。",
    "repeated": false
  },
  {
    "no": 57,
    "sourceNo": 57,
    "level": 1,
    "japanese": "彼女は音楽を学びにオーストリアへ行く決心をした。",
    "english": "She decided to go to Austria to study music.",
    "explanation": "decide to＋動詞の原形「～する決心をする」。to study music は不定詞の副詞的用法（目的）。",
    "repeated": false
  },
  {
    "no": 58,
    "sourceNo": 58,
    "level": 1,
    "japanese": "わたしの夢は貧しい人々を助けるためにボランティアとして働くことです。",
    "english": "My dream is to work as a volunteer to help poor people.",
    "explanation": "不定詞の名詞的用法（be動詞の補語：is to work ...）＋目的（to help ...）。",
    "repeated": false
  },
  {
    "no": 59,
    "sourceNo": 59,
    "level": 1,
    "japanese": "あなたがたにとって，本をたくさん読むことはとても重要です。",
    "english": "It is very important for you to read a lot of books.",
    "explanation": "形式主語構文（It is＋形容詞＋for＋人＋to不定詞）「人にとって～することは…だ」。",
    "repeated": false
  },
  {
    "no": 60,
    "sourceNo": 60,
    "level": 1,
    "japanese": "このコーヒーはとても熱くてわたしには飲めません。",
    "english": "This coffee is too hot for me to drink.",
    "explanation": "too＋形容詞＋for＋人＋to不定詞「～すぎて人にとって…できない」。",
    "repeated": false
  },
  {
    "no": 61,
    "sourceNo": 61,
    "level": 1,
    "japanese": "彼女は母親の手伝いができる年齢です。",
    "english": "She is old enough to help her mother.",
    "explanation": "形容詞＋enough＋to不定詞「～できるほど十分…だ」。",
    "repeated": false
  },
  {
    "no": 62,
    "sourceNo": 62,
    "level": 1,
    "japanese": "ぼくはこの本が買えるだけのお金をもっている。",
    "english": "I have enough money to buy this book.",
    "explanation": "enough＋名詞＋to不定詞「～できるだけ十分な…」。",
    "repeated": false
  },
  {
    "no": 63,
    "sourceNo": 63,
    "level": 1,
    "japanese": "多くの母親が息子にもっと勉強して欲しいと思っています。",
    "english": "A lot of mothers want their sons to study more.",
    "explanation": "want＋O＋to不定詞「Oに～してほしい」。",
    "repeated": false
  },
  {
    "no": 64,
    "sourceNo": 64,
    "level": 1,
    "japanese": "昨夜は暑すぎて眠れなかった。",
    "english": "It was too hot to sleep last night.",
    "explanation": "too＋形容詞＋to不定詞「～すぎて…できない」。",
    "repeated": false
  },
  {
    "no": 65,
    "sourceNo": 65,
    "level": 1,
    "japanese": "きょうの午後，釣りに行かないか。",
    "english": "How about going fishing this afternoon?",
    "explanation": "How about＋動名詞?「～してはどうですか（提案）」。go＋-ing。",
    "repeated": false
  },
  {
    "no": 66,
    "sourceNo": 66,
    "level": 1,
    "japanese": "わたしを夕食に招待してくれてありがとう。",
    "english": "Thank you for inviting me to the dinner.",
    "explanation": "thank＋人＋for＋動名詞「～してくれてありがとう」。",
    "repeated": false
  },
  {
    "no": 67,
    "sourceNo": 67,
    "level": 1,
    "japanese": "この動物は英語で何と呼びますか。",
    "english": "What do you call this animal in English?",
    "explanation": "call＋A＋B の疑問文（What do you call A in English?）「英語でAを何と呼びますか」。",
    "repeated": false
  },
  {
    "no": 68,
    "sourceNo": 68,
    "level": 1,
    "japanese": "彼女は８月１０日に生まれた。",
    "english": "She was born on August 10th.",
    "explanation": "be born on＋日付「（月日）に生まれる」。",
    "repeated": false
  },
  {
    "no": 69,
    "sourceNo": 69,
    "level": 1,
    "japanese": "その部屋は子供たちでいっぱいだった。",
    "english": "The room was filled with children.",
    "explanation": "be filled with ...「～でいっぱいである」。",
    "repeated": false
  },
  {
    "no": 70,
    "sourceNo": 70,
    "level": 1,
    "japanese": "彼はそのプレゼントに喜んだ。",
    "english": "He was pleased with the present.",
    "explanation": "be pleased with ...「～に喜ぶ」。",
    "repeated": false
  },
  {
    "no": 71,
    "sourceNo": 71,
    "level": 1,
    "japanese": "あなたは以前，私の母に京都駅で会ったことがありますか。",
    "english": "Have you seen my mother at Kyoto Station before?",
    "explanation": "現在完了形（経験：Have you seen ... before?）「以前に～に会ったことがありますか」。",
    "repeated": false
  },
  {
    "no": 72,
    "sourceNo": 72,
    "level": 1,
    "japanese": "そのランナーはできるだけ速く走った。",
    "english": "The runner ran as fast as he could.",
    "explanation": "as＋原級＋as＋S＋can/could「できるだけ～」。過去時制に合わせて could を用いる。",
    "repeated": false
  },
  {
    "no": 73,
    "sourceNo": 73,
    "level": 1,
    "japanese": "来週の日曜日，晴れたらピクニックへ行こう。",
    "english": "Let's go on a picnic if it is fine next Sunday.",
    "explanation": "時・条件を表す副詞節（if節）の中では、未来のことでも現在形（is）を用いる。",
    "repeated": false
  },
  {
    "no": 74,
    "sourceNo": 74,
    "level": 1,
    "japanese": "大阪は日本で最も大きい都市の１つです。",
    "english": "Osaka is one of the biggest cities in Japan.",
    "explanation": "one of the＋最上級＋複数名詞「最も～な…の1つ」。複数名詞 cities に注意。",
    "repeated": false
  },
  {
    "no": 75,
    "sourceNo": 75,
    "level": 1,
    "japanese": "あなたは彼女がいつ帰ってくるか知ってますか。",
    "english": "Do you know when she will come back?",
    "explanation": "間接疑問文（疑問詞＋S＋V）。「いつ帰ってくるか」は未来の内容なので will come back とする。",
    "repeated": false
  },
  {
    "no": 76,
    "sourceNo": 76,
    "level": 1,
    "japanese": "あなたはあそこで遊んでいる女の子を知っていますか。",
    "english": "Do you know the girl playing over there?",
    "explanation": "現在分詞の形容詞的用法（playing over there が the girl を後置修飾）。",
    "repeated": false
  },
  {
    "no": 77,
    "sourceNo": 77,
    "level": 1,
    "japanese": "タケシはこのクラスの他のどの生徒よりも速く走りました。",
    "english": "Takeshi ran faster than any other student in this class.",
    "explanation": "比較級＋than any other＋単数名詞「他のどの～よりも…」（最上級相当表現）。",
    "repeated": false
  },
  {
    "no": 78,
    "sourceNo": 78,
    "level": 1,
    "japanese": "宏美は正直なだけでなく親切でもある。",
    "english": "Hiromi is not only honest but also kind.",
    "explanation": "not only A but also B「AだけでなくBも」。",
    "repeated": false
  },
  {
    "no": 79,
    "sourceNo": 79,
    "level": 1,
    "japanese": "一緒に川に泳ぎに行きませんか。",
    "english": "Why don't we go swimming in the river?",
    "explanation": "Why don't we＋動詞の原形?「一緒に～しませんか」。go＋-ing「～しに行く」。",
    "repeated": false
  },
  {
    "no": 80,
    "sourceNo": 80,
    "level": 2,
    "japanese": "試合はまさに始まろうとしている。",
    "english": "The game is about to start.",
    "explanation": "be about to＋動詞の原形「まさに～しようとしている」。",
    "repeated": false
  },
  {
    "no": 81,
    "sourceNo": 81,
    "level": 2,
    "japanese": "日曜日ごとにキャンプへ行ったものだ。",
    "english": "I used to go camping every Sunday.",
    "explanation": "used to＋動詞の原形「（以前はよく）～したものだ（過去の習慣）」。go＋-ing。",
    "repeated": false
  },
  {
    "no": 82,
    "sourceNo": 82,
    "level": 2,
    "japanese": "わたしの父が亡くなってから５年になります。",
    "english": "My father has been dead for five years.",
    "explanation": "has been dead for＋期間「亡くなってから～年になる」（状態を表す形容詞 dead を使う）。",
    "repeated": false
  },
  {
    "no": 83,
    "sourceNo": 83,
    "level": 2,
    "japanese": "わたしの祖父が亡くなって３年になります。",
    "english": "Three years have passed since my grandfather died.",
    "explanation": "期間＋have passed since＋S＋過去形「～してから…年になる」。",
    "repeated": false
  },
  {
    "no": 84,
    "sourceNo": 84,
    "level": 2,
    "japanese": "ここには見るべきおもしろいものは何もありません。",
    "english": "There is nothing interesting to see here.",
    "explanation": "nothing＋形容詞＋to不定詞「～すべき…なものは何もない」（-thing は形容詞を後ろに置く）。",
    "repeated": false
  },
  {
    "no": 85,
    "sourceNo": 85,
    "level": 2,
    "japanese": "その貧しい家族には住む家がありません。",
    "english": "The poor family has no house to live in.",
    "explanation": "不定詞の形容詞的用法（house to live in）。live in a house の関係なので末尾に in が必要。",
    "repeated": false
  },
  {
    "no": 86,
    "sourceNo": 86,
    "level": 2,
    "japanese": "外国に住むのが外国語を習う最善の方法だ。",
    "english": "To live abroad is the best way to learn a foreign language.",
    "explanation": "不定詞の名詞的用法が主語（To live abroad ...）。the best way to ... は形容詞的用法。",
    "repeated": false
  },
  {
    "no": 87,
    "sourceNo": 87,
    "level": 2,
    "japanese": "彼は親切にもわたしたちを助けてくれた。",
    "english": "He was kind enough to help us.",
    "explanation": "be＋形容詞＋enough to不定詞「親切にも～してくれる」。",
    "repeated": false
  },
  {
    "no": 88,
    "sourceNo": 88,
    "level": 2,
    "japanese": "わたしは医者になる決心をした。",
    "english": "I made up my mind to be a doctor.",
    "explanation": "make up one's mind to＋動詞の原形「～する決心をする」。",
    "repeated": false
  },
  {
    "no": 89,
    "sourceNo": 89,
    "level": 2,
    "japanese": "あなたにパーティーに来ていただきたい。",
    "english": "I would like you to come to the party.",
    "explanation": "would like＋O＋to不定詞「Oに～していただきたい」。",
    "repeated": false
  },
  {
    "no": 90,
    "sourceNo": 90,
    "level": 2,
    "japanese": "その本を２日で読み終えたそうですね。",
    "english": "I hear you finished reading the book in two days.",
    "explanation": "finish＋動名詞（finished reading）「～し終える」。I hear (that) ...「～だそうだ」。",
    "repeated": false
  },
  {
    "no": 91,
    "sourceNo": 91,
    "level": 2,
    "japanese": "彼は２時間話し続けた。",
    "english": "He went on speaking for two hours.",
    "explanation": "go on＋動名詞「～し続ける」。",
    "repeated": false
  },
  {
    "no": 92,
    "sourceNo": 92,
    "level": 2,
    "japanese": "わたしたちは嵐と遭遇した。",
    "english": "We were caught in a storm.",
    "explanation": "be caught in ...「（嵐・雨などに）遭う」。",
    "repeated": false
  },
  {
    "no": 93,
    "sourceNo": 93,
    "level": 2,
    "japanese": "向こうを走っているあの少年と彼の犬たちを見なさい。",
    "english": "Look at the boy and his dogs that are running over there.",
    "explanation": "先行詞が「人＋動物（the boy and his dogs）」のとき、関係代名詞は that を用いる。",
    "repeated": false
  },
  {
    "no": 94,
    "sourceNo": 94,
    "level": 2,
    "japanese": "毎朝誰が朝食を作るのか私に教えてください。",
    "english": "Please tell me who cooks breakfast every morning.",
    "explanation": "間接疑問文（疑問詞＋V...）。who が主語を兼ねるため who cooks の語順になる。",
    "repeated": false
  },
  {
    "no": 95,
    "sourceNo": 95,
    "level": 2,
    "japanese": "その花は英語で何というのですか。",
    "english": "What is the flower called in English?",
    "explanation": "受動態の疑問文（What is ... called in English?）「～は英語で何と呼ばれますか」。",
    "repeated": false
  },
  {
    "no": 96,
    "sourceNo": 96,
    "level": 2,
    "japanese": "このウェブサイトを見れば，どこでその靴が買えるかわかりますよ。",
    "english": "This website will tell you where to buy the shoes.",
    "explanation": "無生物主語（This website will tell you ...）。疑問詞＋to不定詞（where to buy ...）「どこで買うべきか」。",
    "repeated": false
  },
  {
    "no": 97,
    "sourceNo": 97,
    "level": 2,
    "japanese": "郵便局へ行く道を教えていただけませんか。",
    "english": "Would you tell me the way to the post office?",
    "explanation": "Would you tell me ...?「～を教えていただけませんか」。the way to ...「～への道」。",
    "repeated": false
  },
  {
    "no": 98,
    "sourceNo": 98,
    "level": 2,
    "japanese": "おばさんからの手紙を読んで彼女はうれしかった。",
    "english": "The letter from her aunt made her happy.",
    "explanation": "make＋O＋形容詞（made her happy）「Oを幸せな気分にする」。",
    "repeated": false
  },
  {
    "no": 99,
    "sourceNo": 99,
    "level": 2,
    "japanese": "母は私に犬の世話をするように頼んだ。",
    "english": "My mother asked me to look after the dog.",
    "explanation": "ask＋O＋to不定詞「Oに～するよう頼む」。look after ...「～の世話をする」。",
    "repeated": false
  },
  {
    "no": 100,
    "sourceNo": 100,
    "level": 2,
    "japanese": "メアリーは持っていたお金をみんな使ってしまった。",
    "english": "Mary spent all the money that she had.",
    "explanation": "all the money (that) she had（先行詞に all があるため関係代名詞は that を用いる）。",
    "repeated": false
  },
  {
    "no": 101,
    "sourceNo": 101,
    "level": 2,
    "japanese": "できるだけ早く私に手紙を書いてくださいね。",
    "english": "Please write to me as soon as possible.",
    "explanation": "write to＋人「（人）に手紙を書く」。as soon as possible「できるだけ早く」。",
    "repeated": false
  },
  {
    "no": 102,
    "sourceNo": 102,
    "level": 2,
    "japanese": "彼はどの店を選ぶのがよいか分かっている。",
    "english": "He knows which store to choose.",
    "explanation": "疑問詞＋名詞＋to不定詞（which store to choose）「どの店を選ぶべきか」。",
    "repeated": false
  },
  {
    "no": 103,
    "sourceNo": 103,
    "level": 2,
    "japanese": "なぜそんなに急いでいるのですか。",
    "english": "What makes you hurry so much?",
    "explanation": "無生物主語＋make＋O＋動詞の原形「何があなたを～させるのか（＝なぜ～するのか）」。",
    "repeated": false
  },
  {
    "no": 104,
    "sourceNo": 104,
    "level": 2,
    "japanese": "駅に着いてから家まで歩いてどれくらいかかりますか。",
    "english": "How long does it take to walk home from the station?",
    "explanation": "It takes＋時間＋to不定詞 の疑問文（How long does it take to ...?）。",
    "repeated": false
  },
  {
    "no": 105,
    "sourceNo": 105,
    "level": 2,
    "japanese": "私は夏休みに北海道を訪れるのを楽しみにしている。",
    "english": "I am looking forward to visiting Hokkaido during the summer vacation.",
    "explanation": "look forward to＋動名詞（～ing）「～するのを楽しみに待つ」。to は前置詞なので動詞の原形は不可。",
    "repeated": false
  },
  {
    "no": 106,
    "sourceNo": 106,
    "level": 3,
    "japanese": "たとえ雨が降っても彼はここへ来るだろう。",
    "english": "He will come here even if it rains.",
    "explanation": "even if＋S＋V「たとえ～しても」。条件節内なので未来でも現在形（rains）。",
    "repeated": false
  },
  {
    "no": 107,
    "sourceNo": 107,
    "level": 3,
    "japanese": "まもなく彼女はよくなるでしょう。",
    "english": "It will not be long before she gets well.",
    "explanation": "It will not be long before ...「まもなく～するだろう」。get well「よくなる」。",
    "repeated": false
  },
  {
    "no": 108,
    "sourceNo": 108,
    "level": 3,
    "japanese": "彼はフランス語もドイツ語も話さない。",
    "english": "He speaks neither French nor German.",
    "explanation": "neither A nor B「AもBもどちらも～ない」。",
    "repeated": false
  },
  {
    "no": 109,
    "sourceNo": 109,
    "level": 3,
    "japanese": "彼は医者ではなくて教師だ。",
    "english": "He is not a doctor but a teacher.",
    "explanation": "not A but B「AではなくてB」。",
    "repeated": false
  },
  {
    "no": 110,
    "sourceNo": 110,
    "level": 3,
    "japanese": "君だけでなく彼も間違っている。",
    "english": "Not only you but also he is wrong.",
    "explanation": "not only A but also B「AだけでなくBも」。動詞は B（he）に一致して is。",
    "repeated": false
  },
  {
    "no": 111,
    "sourceNo": 111,
    "level": 3,
    "japanese": "彼に聞こえるように大きな声で話しなさい。",
    "english": "Talk louder so that he can hear you.",
    "explanation": "so that＋S＋can ...「～できるように（目的）」。",
    "repeated": false
  },
  {
    "no": 112,
    "sourceNo": 112,
    "level": 3,
    "japanese": "今，夏の真っ盛りだ。",
    "english": "Summer is at its best now.",
    "explanation": "at one's best「最高潮で、真っ盛りで」。",
    "repeated": false
  },
  {
    "no": 113,
    "sourceNo": 113,
    "level": 3,
    "japanese": "わたしは少なくとも５０枚のＣＤをもっている。",
    "english": "I have at least fifty CDs.",
    "explanation": "at least「少なくとも」。",
    "repeated": false
  },
  {
    "no": 114,
    "sourceNo": 114,
    "level": 3,
    "japanese": "あなたはもう子供ではない。",
    "english": "You are no longer a child.",
    "explanation": "no longer「もはや～ない」（＝ not ... any longer）。",
    "repeated": false
  },
  {
    "no": 115,
    "sourceNo": 115,
    "level": 3,
    "japanese": "わたしはフットボールより野球を好む。",
    "english": "I prefer baseball to football.",
    "explanation": "prefer A to B「BよりAを好む」（前置詞 to を用いる点に注意）。",
    "repeated": false
  },
  {
    "no": 116,
    "sourceNo": 116,
    "level": 3,
    "japanese": "メアリーは姉ほど本を持っていない。",
    "english": "Mary does not have so many books as her sister.",
    "explanation": "not so [as]＋many＋複数名詞＋as ...「…ほど多くの～を持っていない」。",
    "repeated": false
  },
  {
    "no": 117,
    "sourceNo": 117,
    "level": 3,
    "japanese": "あしたは君といっしょに買い物に行けないでしょう。",
    "english": "I won't be able to go shopping with you tomorrow.",
    "explanation": "won't be able to＋動詞の原形「～できないだろう」（未来の不可能）。",
    "repeated": false
  },
  {
    "no": 118,
    "sourceNo": 118,
    "level": 3,
    "japanese": "わたしはとても車を買う余裕はない。",
    "english": "I cannot afford to buy a car.",
    "explanation": "cannot afford to＋動詞の原形「～する余裕がない」。",
    "repeated": false
  },
  {
    "no": 119,
    "sourceNo": 119,
    "level": 3,
    "japanese": "わたしたちは彼を笑わずにはいられなかった。",
    "english": "We could not help laughing at him.",
    "explanation": "cannot help＋動名詞「～せずにはいられない」。laugh at ...「～を笑う」。",
    "repeated": false
  },
  {
    "no": 120,
    "sourceNo": 120,
    "level": 3,
    "japanese": "君はそこに行くだけでよい。",
    "english": "You have only to go there.",
    "explanation": "have only to＋動詞の原形「～するだけでよい」。",
    "repeated": false
  },
  {
    "no": 121,
    "sourceNo": 121,
    "level": 3,
    "japanese": "昔そこには本屋があった。",
    "english": "There used to be a bookstore there.",
    "explanation": "There used to be ...「昔（かつて）そこに～があった（過去の状態）」。",
    "repeated": false
  },
  {
    "no": 122,
    "sourceNo": 122,
    "level": 3,
    "japanese": "ドアを閉めていただけませんか。",
    "english": "Would you mind shutting the door?",
    "explanation": "Would you mind＋動名詞?「～していただけませんか（丁寧な依頼）」。",
    "repeated": false
  },
  {
    "no": 123,
    "sourceNo": 123,
    "level": 3,
    "japanese": "わたしはおじを見送りに京都駅へ行ってきたところです。",
    "english": "I have been to Kyoto Station to see my uncle off.",
    "explanation": "have been to ...「～へ行ってきたところだ（完了）」。see＋人＋off「人を見送る」。",
    "repeated": false
  },
  {
    "no": 124,
    "sourceNo": 124,
    "level": 3,
    "japanese": "わたしはこんなにおもしろい物語を読んだことがありません。",
    "english": "I have never read such an interesting story as this.",
    "explanation": "現在完了（経験：never）＋such a＋形容詞＋名詞＋as ...「これほど～な…」。",
    "repeated": false
  },
  {
    "no": 125,
    "sourceNo": 125,
    "level": 3,
    "japanese": "わたしは始発列車に間に合うように早く起きた。",
    "english": "I got up early so that I could be in time for the first train.",
    "explanation": "so that＋S＋can [could] ...「～できるように（目的）」。be in time for ...「～に間に合う」。",
    "repeated": false
  },
  {
    "no": 126,
    "sourceNo": 126,
    "level": 3,
    "japanese": "その少年たちは成長して立派な青年になりました。",
    "english": "The boys grew up to be fine young men.",
    "explanation": "不定詞の副詞的用法（結果：grew up to be ...）「成長して～になった」。",
    "repeated": false
  },
  {
    "no": 127,
    "sourceNo": 127,
    "level": 3,
    "japanese": "きょうはすることが多くて，きみと魚釣りに行けません。",
    "english": "I have too many things to do to go fishing with you today.",
    "explanation": "too＋many＋名詞＋to不定詞「～が多すぎて…できない」。",
    "repeated": false
  },
  {
    "no": 128,
    "sourceNo": 128,
    "level": 3,
    "japanese": "とうとうわたしたちは数学の先生に答えを教えてくださるように頼みました。",
    "english": "At last we asked our math teacher to tell the answer.",
    "explanation": "ask＋O＋to不定詞「Oに～するよう頼む」。",
    "repeated": false
  },
  {
    "no": 129,
    "sourceNo": 129,
    "level": 3,
    "japanese": "わたしが出かけようとしたとき，電話が鳴った。",
    "english": "I was about to go out when the phone rang.",
    "explanation": "be about to＋動詞の原形＋when ...「まさに～しようとしたとき…した」。",
    "repeated": false
  },
  {
    "no": 130,
    "sourceNo": 130,
    "level": 3,
    "japanese": "彼は成功しそうだ。",
    "english": "He is likely to succeed.",
    "explanation": "be likely to＋動詞の原形「～しそうだ」。",
    "repeated": false
  },
  {
    "no": 131,
    "sourceNo": 131,
    "level": 3,
    "japanese": "わたしは学校へ行く準備ができています。",
    "english": "I am ready to go to school.",
    "explanation": "be ready to＋動詞の原形「～する準備ができている」。",
    "repeated": false
  },
  {
    "no": 132,
    "sourceNo": 132,
    "level": 3,
    "japanese": "わたしは喜んであなたをお手伝いします。",
    "english": "I am willing to help you.",
    "explanation": "be willing to＋動詞の原形「喜んで～する」。",
    "repeated": false
  },
  {
    "no": 133,
    "sourceNo": 133,
    "level": 3,
    "japanese": "彼は宿題をしなかった。",
    "english": "He failed to do his homework.",
    "explanation": "fail to＋動詞の原形「～し損なう、～しない」。",
    "repeated": false
  },
  {
    "no": 134,
    "sourceNo": 134,
    "level": 3,
    "japanese": "わたしはたまたまおもしろい本を見つけた。",
    "english": "I happened to find an interesting book.",
    "explanation": "happen to＋動詞の原形「たまたま～する」。",
    "repeated": false
  },
  {
    "no": 135,
    "sourceNo": 135,
    "level": 3,
    "japanese": "彼は貧しい人々を助けるために一生懸命働いた。",
    "english": "He worked hard in order to help poor people.",
    "explanation": "in order to＋動詞の原形「～するために（目的を明確に示す）」。",
    "repeated": false
  },
  {
    "no": 136,
    "sourceNo": 136,
    "level": 3,
    "japanese": "わたしたちはなんとかこの仕事をやり終えた。",
    "english": "We managed to finish this work.",
    "explanation": "manage to＋動詞の原形「なんとか～する」。",
    "repeated": false
  },
  {
    "no": 137,
    "sourceNo": 137,
    "level": 3,
    "japanese": "あなたは具合が悪そうです。",
    "english": "You seem to be sick.",
    "explanation": "seem to＋動詞の原形「～のように見える（～そうだ）」。",
    "repeated": false
  },
  {
    "no": 138,
    "sourceNo": 138,
    "level": 3,
    "japanese": "わたしは早起きに慣れていない。",
    "english": "I am not used to getting up early.",
    "explanation": "be used to＋動名詞「～することに慣れている」（この to は前置詞なので動名詞が続く）。",
    "repeated": false
  },
  {
    "no": 139,
    "sourceNo": 139,
    "level": 3,
    "japanese": "わたしは彼を笑わずにはいられなかった。",
    "english": "I could not help laughing at him.",
    "explanation": "cannot help＋動名詞「～せずにはいられない」。",
    "repeated": false
  },
  {
    "no": 140,
    "sourceNo": 140,
    "level": 3,
    "japanese": "わたしは英語を話すのに苦労している。",
    "english": "I have difficulty in speaking English.",
    "explanation": "have difficulty (in)＋動名詞「～するのに苦労する」。",
    "repeated": false
  },
  {
    "no": 141,
    "sourceNo": 141,
    "level": 3,
    "japanese": "彼はそれをやると言ってきかなかった。",
    "english": "He insisted on doing it.",
    "explanation": "insist on＋動名詞「～すると主張する（言ってきかない）」。",
    "repeated": false
  },
  {
    "no": 142,
    "sourceNo": 142,
    "level": 3,
    "japanese": "彼女はしゃべれば必ずうそをつく。",
    "english": "She never speaks without telling a lie.",
    "explanation": "never ... without＋動名詞「～すれば必ず…する」。",
    "repeated": false
  },
  {
    "no": 143,
    "sourceNo": 143,
    "level": 3,
    "japanese": "赤ん坊を泣かさずにしておくのは難しい。",
    "english": "It is difficult to keep the baby from crying.",
    "explanation": "keep＋O＋from＋動名詞「Oが～しないようにする」。",
    "repeated": false
  },
  {
    "no": 144,
    "sourceNo": 144,
    "level": 3,
    "japanese": "彼女はお金を得ることに成功した。",
    "english": "She succeeded in getting the money.",
    "explanation": "succeed in＋動名詞「～することに成功する」。",
    "repeated": false
  },
  {
    "no": 145,
    "sourceNo": 145,
    "level": 3,
    "japanese": "未来を知ることはできない。",
    "english": "There is no knowing the future.",
    "explanation": "There is no＋動名詞「～することはできない（＝ It is impossible to ...）」。",
    "repeated": false
  },
  {
    "no": 146,
    "sourceNo": 146,
    "level": 3,
    "japanese": "ためしてみる価値がある。",
    "english": "It is worth trying.",
    "explanation": "be worth＋動名詞「～する価値がある」。",
    "repeated": false
  },
  {
    "no": 147,
    "sourceNo": 147,
    "level": 3,
    "japanese": "彼の両親は試験の結果に満足しませんでした。",
    "english": "His parents were not satisfied with the result of the exam.",
    "explanation": "be satisfied with ...「～に満足している」。",
    "repeated": false
  },
  {
    "no": 148,
    "sourceNo": 148,
    "level": 3,
    "japanese": "母はその新しい家が気に入りました。",
    "english": "My mother was pleased with the new house.",
    "explanation": "be pleased with ...「～が気に入る、～に喜ぶ」。",
    "repeated": false
  },
  {
    "no": 149,
    "sourceNo": 149,
    "level": 3,
    "japanese": "あなたはなぜ笑われたのですか。",
    "english": "Why were you laughed at?",
    "explanation": "群動詞（laugh at）の受動態疑問文（Why were you laughed at?）。",
    "repeated": false
  },
  {
    "no": 150,
    "sourceNo": 150,
    "level": 3,
    "japanese": "ナンシーはトニーと結婚している。",
    "english": "Nancy is married to Tony.",
    "explanation": "be married to ...「～と結婚している」（前置詞は with ではなく to）。",
    "repeated": false
  },
  {
    "no": 151,
    "sourceNo": 151,
    "level": 3,
    "japanese": "彼はあなたの仕事に満足している。",
    "english": "He is satisfied with your work.",
    "explanation": "be satisfied with ...「～に満足している」。",
    "repeated": false
  },
  {
    "no": 152,
    "sourceNo": 152,
    "level": 3,
    "japanese": "アメリカから送って来るプレゼントはあしたこちらに着くでしょう。",
    "english": "The present sent from America will reach here tomorrow.",
    "explanation": "過去分詞の形容詞的用法（sent from America が The present を後置修飾）。reach は他動詞なので前置詞不要。",
    "repeated": false
  },
  {
    "no": 153,
    "sourceNo": 153,
    "level": 3,
    "japanese": "父は楽しそうには見えませんでしたね。",
    "english": "Father didn't look happy, did he?",
    "explanation": "付加疑問文。前の文が過去の否定（didn't look）なので、後ろは肯定の did he? で受ける。look＋形容詞「～に見える」。",
    "repeated": false
  },
  {
    "no": 154,
    "sourceNo": 154,
    "level": 3,
    "japanese": "そのようなことをするとは，あなたは不注意だった。",
    "english": "It was careless of you to do such a thing.",
    "explanation": "It is [was]＋人の性質を表す形容詞＋of＋人＋to不定詞「（人）が～するとは…だ」。",
    "repeated": false
  },
  {
    "no": 155,
    "sourceNo": 155,
    "level": 3,
    "japanese": "彼はその問題を解くことができた唯一の生徒だ。",
    "english": "He is the only student that could solve the problem.",
    "explanation": "先行詞に the only がつくため、関係代名詞は that を用いるのが原則。",
    "repeated": false
  },
  {
    "no": 156,
    "sourceNo": 156,
    "level": 3,
    "japanese": "その男は図書館に入り込むのを目撃された。",
    "english": "The man was seen to come into the library.",
    "explanation": "知覚動詞の受動態（be seen to不定詞）「～するのを目撃される」。能動態の原形不定詞が受動態では to不定詞に変わる。",
    "repeated": false
  },
  {
    "no": 157,
    "sourceNo": 157,
    "level": 3,
    "japanese": "彼女はその正直さで有名である。",
    "english": "She is well known to everyone because of her honesty.",
    "explanation": "be well known to＋人「（人）によく知られている」。because of＋名詞「～のために」。",
    "repeated": false
  },
  {
    "no": 158,
    "sourceNo": 158,
    "level": 3,
    "japanese": "彼女には毎日世話をしなければならない弟が大勢いました。",
    "english": "She had a lot of brothers to take care of every day.",
    "explanation": "不定詞の形容詞的用法（brothers to take care of）。他動詞句 take care of の目的語が brothers なので of を落とさない。",
    "repeated": false
  },
  {
    "no": 159,
    "sourceNo": 159,
    "level": 3,
    "japanese": "当時私には子供は１人もいませんでした。",
    "english": "I didn't have any children in those days.",
    "explanation": "in those days「当時、その頃は」。否定文なので any＋単数名詞（または複数名詞）を用いる。",
    "repeated": false
  },
  {
    "no": 160,
    "sourceNo": 160,
    "level": 3,
    "japanese": "そのかわいそうな赤ん坊は彼女に世話をされた。",
    "english": "The poor baby was taken care of by her.",
    "explanation": "群動詞（take care of）の受動態（was taken care of by ...）。前置詞 of まで1つのまとまりとして扱う。",
    "repeated": false
  },
  {
    "no": 161,
    "sourceNo": 161,
    "level": 3,
    "japanese": "ルーシーは自分の母親が元気になったという手紙を受け取った。",
    "english": "Lucy has received a letter saying that her mother got well.",
    "explanation": "現在分詞の後置修飾（saying that ... が a letter を修飾）。get well「元気になる」。",
    "repeated": false
  },
  {
    "no": 162,
    "sourceNo": 162,
    "level": 3,
    "japanese": "英語を話すときに間違えることを恐れるな。",
    "english": "Don't be afraid of making mistakes in speaking English.",
    "explanation": "Don't＋動詞の原形（否定命令文）。be afraid of＋動名詞「～することを恐れる」。make mistakes「間違える」。",
    "repeated": false
  },
  {
    "no": 163,
    "sourceNo": 163,
    "level": 3,
    "japanese": "父は１日２回，亡くなったお母さんの写真の前でお祈りをします。",
    "english": "My father prays in front of the photo of his dead mother twice a day.",
    "explanation": "in front of ...「～の前に」。twice a day「1日2回」。",
    "repeated": false
  },
  {
    "no": 164,
    "sourceNo": 164,
    "level": 3,
    "japanese": "私達は彼に１か月に何冊本を読むか尋ねた。",
    "english": "We asked him how many books he read in a month.",
    "explanation": "間接疑問文（how many＋複数名詞＋S＋V）。主節が過去（asked）なので時制の一致で read は過去形。",
    "repeated": false
  },
  {
    "no": 165,
    "sourceNo": 165,
    "level": 3,
    "japanese": "彼は，最高のピアニストのひとりであったと言われている。",
    "english": "It is said that he was one of the best pianists.",
    "explanation": "It is said that ...「～と言われている」。one of the＋最上級＋複数名詞「最も～な…の1人」。",
    "repeated": false
  },
  {
    "no": 166,
    "sourceNo": 166,
    "level": 3,
    "japanese": "勝とうが負けようが，公正に競技することが大切です。",
    "english": "It is important to play fair whether you win or lose.",
    "explanation": "形式主語 It ... to不定詞。接続詞 whether A or B「AであろうとBであろうと」。",
    "repeated": false
  },
  {
    "no": 167,
    "sourceNo": 167,
    "level": 3,
    "japanese": "旅行する時間もなければお金もありません。",
    "english": "I have neither time nor money to take a trip.",
    "explanation": "neither A nor B「AもBもない」。不定詞の形容詞的用法（to take a trip）。",
    "repeated": false
  },
  {
    "no": 168,
    "sourceNo": 168,
    "level": 3,
    "japanese": "今朝，君が朝食に何を食べたか教えて。",
    "english": "Tell me what you had for breakfast this morning.",
    "explanation": "間接疑問文（what＋S＋V）が tell me の直接目的語になる第4文型（SVOO）。",
    "repeated": false
  },
  {
    "no": 169,
    "sourceNo": 169,
    "level": 3,
    "japanese": "この部屋に入らないように彼女に言ってみてはどうですか。",
    "english": "Why don't you tell her not to enter this room?",
    "explanation": "Why don't you＋動詞の原形?「～してはどうですか」。tell＋O＋not to不定詞「Oに～しないよう言う」。",
    "repeated": false
  },
  {
    "no": 170,
    "sourceNo": 170,
    "level": 3,
    "japanese": "彼女は先週からずっと風邪をひいているらしい。",
    "english": "I hear she has had a cold since last week.",
    "explanation": "I hear (that) ...「～らしい、～だと聞いている」。現在完了の継続（has had a cold since last week）。",
    "repeated": false
  },
  {
    "no": 171,
    "sourceNo": 171,
    "level": 3,
    "japanese": "長距離歩いた後なので，君は疲れているに違いない。",
    "english": "You must be tired after your long walk.",
    "explanation": "助動詞 must「～に違いない」。after＋名詞句（your long walk）。",
    "repeated": false
  },
  {
    "no": 172,
    "sourceNo": 172,
    "level": 3,
    "japanese": "この古い家の前に，かつて高い木がありました。",
    "english": "There used to be a tall tree in front of this old house.",
    "explanation": "There used to be ...「かつて～があった」。in front of ...「～の前に」。",
    "repeated": false
  },
  {
    "no": 173,
    "sourceNo": 173,
    "level": 3,
    "japanese": "私はここ２年間，ずっと妹に会っていない。",
    "english": "I haven't seen my sister for the last two years.",
    "explanation": "現在完了形（継続：haven't seen ... for the last two years）「ここ2年間ずっと会っていない」。",
    "repeated": false
  },
  {
    "no": 174,
    "sourceNo": 174,
    "level": 3,
    "japanese": "彼は友達に笑われますよ。",
    "english": "He will be laughed at by his friends.",
    "explanation": "群動詞（laugh at）の未来受動態（will be laughed at by ...）。",
    "repeated": false
  },
  {
    "no": 175,
    "sourceNo": 175,
    "level": 3,
    "japanese": "次の電車はいつ駅に着くかしら。",
    "english": "I wonder when the next train will get to the station.",
    "explanation": "I wonder＋間接疑問文（when＋S＋V）「いつ～だろうか」。get to ...「～に着く」。",
    "repeated": false
  },
  {
    "no": 176,
    "sourceNo": 176,
    "level": 3,
    "japanese": "まもなく父は帰ってくるでしょう。",
    "english": "It will not be long before my father comes back.",
    "explanation": "It will not be long before ...「まもなく～するだろう」。before節内は未来でも現在形（comes）。",
    "repeated": false
  },
  {
    "no": 177,
    "sourceNo": 177,
    "level": 3,
    "japanese": "かつて私の家の近くに郵便局がありました。",
    "english": "There used to be a post office near my house.",
    "explanation": "There used to be ...「かつて～があった」（過去の存在）。",
    "repeated": false
  },
  {
    "no": 178,
    "sourceNo": 178,
    "level": 3,
    "japanese": "駅への行き方を教えてくれてありがとうございます。",
    "english": "You were kind enough to show me the way to the station.",
    "explanation": "形容詞＋enough＋to不定詞「～するほど十分…だ」。show＋人＋the way to ...「人に～への道を教える」。",
    "repeated": false
  },
  {
    "no": 179,
    "sourceNo": 179,
    "level": 3,
    "japanese": "ジョンは外国に住んだことのある唯一の生徒だ。",
    "english": "John is the only student that has lived abroad.",
    "explanation": "先行詞に the only がつくため関係代名詞は that を用いる。現在完了形（経験）。",
    "repeated": false
  },
  {
    "no": 180,
    "sourceNo": 180,
    "level": 3,
    "japanese": "私はあなたほどピアノが得意ではないです。",
    "english": "I am not so good at playing the piano as you are.",
    "explanation": "not so [as]＋原級＋as ...「…ほど～ない」。be good at＋動名詞「～が得意だ」。",
    "repeated": false
  },
  {
    "no": 181,
    "sourceNo": 181,
    "level": 3,
    "japanese": "有名な作家が書いたこの本はよく売れている。",
    "english": "This book written by a famous writer sells well.",
    "explanation": "過去分詞の後置修飾（written by a famous writer が This book を修飾）。sells well「よく売れる」（自動詞）。",
    "repeated": false
  },
  {
    "no": 182,
    "sourceNo": 182,
    "level": 3,
    "japanese": "あなたの笑顔から，その助言がよかったと分かります。",
    "english": "Your smile shows that the advice was good.",
    "explanation": "無生物主語（Your smile shows that ...）「あなたの笑顔から～とわかる」。",
    "repeated": false
  },
  {
    "no": 183,
    "sourceNo": 183,
    "level": 3,
    "japanese": "トムが外国に行ってから10年の年月が過ぎた。",
    "english": "Ten years have passed since Tom went abroad.",
    "explanation": "期間＋have passed since＋S＋過去形「～してから…年が過ぎた」。",
    "repeated": false
  },
  {
    "no": 184,
    "sourceNo": 184,
    "level": 3,
    "japanese": "ベンチに座っている男性に話しかけられた。",
    "english": "I was spoken to by the man who was sitting on the bench.",
    "explanation": "群動詞（speak to）の受動態（was spoken to by ...）＋主格の関係代名詞 who＋過去進行形。",
    "repeated": false
  },
  {
    "no": 185,
    "sourceNo": 185,
    "level": 3,
    "japanese": "あなたのお母さんは野球には興味がないのですね。",
    "english": "Your mother isn't interested in baseball, is she?",
    "explanation": "付加疑問文（前が否定文 isn't interested なので、後ろは肯定の is she?）。be interested in ...。",
    "repeated": false
  },
  {
    "no": 186,
    "sourceNo": 186,
    "level": 3,
    "japanese": "きのう彼はあなたの家へ来なかったのですか。－はい，来ませんでした。",
    "english": "Didn't he come to your house yesterday? - No, he didn't.",
    "explanation": "否定疑問文の答え方。日本語の「はい、来ませんでした」でも、英語は事実が否定なので No, he didn't. と答える。",
    "repeated": false
  },
  {
    "no": 187,
    "sourceNo": 187,
    "level": 3,
    "japanese": "私には屋根が赤い家に住んでいる友達がいる。",
    "english": "I have a friend whose house has a red roof.",
    "explanation": "所有格の関係代名詞 whose（whose＋名詞＝その人の～）。先行詞は a friend。",
    "repeated": false
  },
  {
    "no": 188,
    "sourceNo": 188,
    "level": 3,
    "japanese": "これは私が子どものころに住んでいた家です。",
    "english": "This is the house in which I used to live when I was a child.",
    "explanation": "前置詞＋関係代名詞（in which＝where）。関係代名詞 that の直前には前置詞を置けない点に注意。",
    "repeated": false
  },
  {
    "no": 189,
    "sourceNo": 189,
    "level": 3,
    "japanese": "山に高く登れば登るほど、空気はますます冷たくなる。",
    "english": "The higher you climb a mountain, the colder the air becomes.",
    "explanation": "The＋比較級＋S＋V, the＋比較級＋S＋V「～すればするほど、ますます…」。",
    "repeated": false
  },
  {
    "no": 190,
    "sourceNo": 190,
    "level": 3,
    "japanese": "健康ほど大切なものはない。",
    "english": "Nothing is more important than health.",
    "explanation": "否定語＋比較級＋than ～「～ほど…なものはない」（最上級の意味を表す比較構文）。",
    "repeated": false
  },
  {
    "no": 191,
    "sourceNo": 191,
    "level": 3,
    "japanese": "この川はあの川の3倍の長さがある。",
    "english": "This river is three times as long as that one.",
    "explanation": "倍数表現（倍数＋as＋原級＋as）。「～の3倍の…だ」。that one＝that river。",
    "repeated": false
  },
  {
    "no": 192,
    "sourceNo": 192,
    "level": 3,
    "japanese": "空はだんだん暗くなってきた。",
    "english": "The sky is getting darker and darker.",
    "explanation": "比較級＋and＋比較級「だんだん～になる」。",
    "repeated": false
  },
  {
    "no": 193,
    "sourceNo": 193,
    "level": 3,
    "japanese": "私はこれまでにこれほど美しい景色を見たことがない。",
    "english": "Never have I seen such a beautiful sight before.",
    "explanation": "否定語（Never）の文頭倒置（否定語＋助動詞＋S＋動詞）。疑問文と同じ語順になる。",
    "repeated": false
  },
  {
    "no": 194,
    "sourceNo": 194,
    "level": 3,
    "japanese": "その知らせを聞いて彼は言葉を失った。",
    "english": "The news made him speechless.",
    "explanation": "無生物主語＋make＋O＋C（形容詞）。「その知らせが彼を無口にさせた」。",
    "repeated": false
  },
  {
    "no": 195,
    "sourceNo": 195,
    "level": 3,
    "japanese": "誰かがドアをノックしているのが聞こえた。",
    "english": "I heard someone knocking at the door.",
    "explanation": "知覚動詞 hear＋O＋現在分詞「Oが～しているのが聞こえる」。",
    "repeated": false
  },
  {
    "no": 196,
    "sourceNo": 196,
    "level": 3,
    "japanese": "この箱を部屋まで運ぶのを手伝っていただけませんか。",
    "english": "Could you help me carry this box to my room?",
    "explanation": "help＋O＋(to)＋動詞の原形「Oが～するのを手伝う」。",
    "repeated": false
  },
  {
    "no": 197,
    "sourceNo": 197,
    "level": 3,
    "japanese": "その時計はすぐに修理してもらう必要がある。",
    "english": "The watch needs repairing right away.",
    "explanation": "need＋動名詞（＝need to be＋過去分詞）「～される必要がある」。want / require も同様。",
    "repeated": false
  },
  {
    "no": 198,
    "sourceNo": 198,
    "level": 3,
    "japanese": "私はあなたの成功を心からお祝い申し上げます。",
    "english": "Let me congratulate you on your success.",
    "explanation": "congratulate＋人＋on＋事柄「人の～を祝う」。前置詞 on に注意。",
    "repeated": false
  },
  {
    "no": 199,
    "sourceNo": 199,
    "level": 4,
    "japanese": "その質問は多少難しいかもしれない。",
    "english": "The question may be more or less difficult.",
    "explanation": "more or less「多少、いくぶん」。",
    "repeated": false
  },
  {
    "no": 200,
    "sourceNo": 200,
    "level": 4,
    "japanese": "遅かれ早かれ，彼はそれに気づくだろう。",
    "english": "Sooner or later, he will realize that.",
    "explanation": "sooner or later「遅かれ早かれ」。",
    "repeated": false
  },
  {
    "no": 201,
    "sourceNo": 201,
    "level": 4,
    "japanese": "毎日英語を話すようにすれば，数年で上手に話せるようになるでしょう。",
    "english": "If you speak English every day, you will be able to speak it well in few years.",
    "explanation": "if節内は現在形（speak）。will be able to ...「～できるようになるだろう」。",
    "repeated": false
  },
  {
    "no": 202,
    "sourceNo": 202,
    "level": 4,
    "japanese": "あなたは空腹であるかもしれないが，できるだけゆっくり食べるほうがよい。",
    "english": "You may be hungry, but you had better eat as slowly as possible.",
    "explanation": "may「～かもしれない（譲歩）」。had better＋原形。as＋副詞＋as possible「できるだけ～」。",
    "repeated": false
  },
  {
    "no": 203,
    "sourceNo": 203,
    "level": 4,
    "japanese": "健康にはいくら注意してもし過ぎることはない。",
    "english": "We cannot be too careful of our health.",
    "explanation": "cannot be too＋形容詞「いくら～してもし過ぎることはない」。be careful of ...「～に気をつける」。",
    "repeated": false
  },
  {
    "no": 204,
    "sourceNo": 204,
    "level": 4,
    "japanese": "君は健康に気をつけるべきだ。",
    "english": "You ought to be careful of your health.",
    "explanation": "ought to＋動詞の原形「～すべきだ」（＝ should）。",
    "repeated": false
  },
  {
    "no": 205,
    "sourceNo": 205,
    "level": 4,
    "japanese": "わたしは外出するより家にいたい。",
    "english": "I'd rather stay home than go out.",
    "explanation": "would rather A than B「BするよりむしろAしたい」（原形不定詞を用いる）。",
    "repeated": false
  },
  {
    "no": 206,
    "sourceNo": 206,
    "level": 4,
    "japanese": "彼女は親切だとわかった。",
    "english": "She proved to be kind.",
    "explanation": "prove to＋動詞の原形「～だとわかる（判明する）」。",
    "repeated": false
  },
  {
    "no": 207,
    "sourceNo": 207,
    "level": 4,
    "japanese": "彼はとても金持ちなので何でも買える。",
    "english": "He is so rich as to buy anything.",
    "explanation": "so＋形容詞＋as to＋動詞の原形「とても～なので…するほどだ」。",
    "repeated": false
  },
  {
    "no": 208,
    "sourceNo": 208,
    "level": 4,
    "japanese": "君は辞書を使わないでその文の意味がわかりますか。",
    "english": "Do you understand the meaning of the sentence without using a dictionary?",
    "explanation": "without＋動名詞「～しないで」。",
    "repeated": false
  },
  {
    "no": 209,
    "sourceNo": 209,
    "level": 4,
    "japanese": "ぼくは手紙を書くのが苦手なので，今晩電話で彼にお礼を言うつもりだ。",
    "english": "As I am poor at writing a letter, I will thank him on the phone tonight.",
    "explanation": "接続詞 as「～なので（理由）」。be poor at＋動名詞「～が苦手だ」。",
    "repeated": false
  },
  {
    "no": 210,
    "sourceNo": 210,
    "level": 4,
    "japanese": "私は彼の退屈な講義を聴くといつも眠くなる。",
    "english": "I never listen to his boring lecture without getting sleepy.",
    "explanation": "never ... without＋動名詞「～すると必ず…する」。get sleepy「眠くなる」。",
    "repeated": false
  },
  {
    "no": 211,
    "sourceNo": 211,
    "level": 4,
    "japanese": "彼は川を渡るのに失敗した。",
    "english": "He failed in crossing the river.",
    "explanation": "fail in＋動名詞「～するのに失敗する」。",
    "repeated": false
  },
  {
    "no": 212,
    "sourceNo": 212,
    "level": 4,
    "japanese": "散歩をしたい気がする。",
    "english": "I feel like taking a walk.",
    "explanation": "feel like＋動名詞「～したい気がする」。",
    "repeated": false
  },
  {
    "no": 213,
    "sourceNo": 213,
    "level": 4,
    "japanese": "こぼれた牛乳を嘆いても無駄だ〔覆水盆に返らず〕。",
    "english": "It is no use crying over spilt milk.",
    "explanation": "It is no use＋動名詞「～しても無駄だ」。",
    "repeated": false
  },
  {
    "no": 214,
    "sourceNo": 214,
    "level": 4,
    "japanese": "大雪でわたしたちは外出できなかった。",
    "english": "The heavy snow prevented us from going out.",
    "explanation": "prevent＋O＋from＋動名詞「Oが～するのを妨げる（Oのせいで～できない）」。",
    "repeated": false
  },
  {
    "no": 215,
    "sourceNo": 215,
    "level": 4,
    "japanese": "わたしは彼女の失敗にがっかりした。",
    "english": "I was disappointed at her failure.",
    "explanation": "be disappointed at ...「～にがっかりする」。",
    "repeated": false
  },
  {
    "no": 216,
    "sourceNo": 216,
    "level": 4,
    "japanese": "ステージの上で踊っているあの少女が誰なのか，あなたは知っていますか。",
    "english": "Do you know who that girl dancing on the stage is?",
    "explanation": "間接疑問文（who＋S＋V）＋現在分詞の後置修飾（that girl dancing on the stage が主語）。",
    "repeated": false
  },
  {
    "no": 217,
    "sourceNo": 217,
    "level": 4,
    "japanese": "その部屋があまりにも汚いので彼は腹を立てた。",
    "english": "He got angry when he saw how dirty the room was.",
    "explanation": "間接疑問文（how＋形容詞＋S＋V：how dirty the room was）。when節（時を表す副詞節）で過去時制。",
    "repeated": false
  },
  {
    "no": 218,
    "sourceNo": 218,
    "level": 4,
    "japanese": "私たちのクラスのその２人の女子はお互いに仲が良い。",
    "english": "The two girls in our class are friendly to each other.",
    "explanation": "be friendly to ...「～と仲が良い／親切である」。each other「お互いに」。",
    "repeated": false
  },
  {
    "no": 219,
    "sourceNo": 219,
    "level": 4,
    "japanese": "彼が来るかどうかは別の問題だ。",
    "english": "Whether he will come or not is another question.",
    "explanation": "名詞節を導く接続詞 whether ... or not「～かどうか」が主語になっている。",
    "repeated": false
  },
  {
    "no": 220,
    "sourceNo": 220,
    "level": 4,
    "japanese": "彼は演説を頼まれるのが好きではない。",
    "english": "He doesn't like being asked to make a speech.",
    "explanation": "like＋動名詞の受動態（being asked）「頼まれるのが好き」。ask＋O＋to不定詞「Oに～するよう頼む」。",
    "repeated": false
  },
  {
    "no": 221,
    "sourceNo": 221,
    "level": 4,
    "japanese": "スポーツ選手のほとんどは実際の年齢より若く見える。",
    "english": "Most of the athletes look younger than they really are.",
    "explanation": "most of the＋複数名詞「～のほとんど」。比較級＋than＋S＋V「…より～」。",
    "repeated": false
  },
  {
    "no": 222,
    "sourceNo": 222,
    "level": 4,
    "japanese": "目を閉じて横になっていたら気分が良くなった。",
    "english": "Lying with my eyes closed made me feel better.",
    "explanation": "動名詞句（Lying with ...）が主語。with＋O＋過去分詞（with my eyes closed）「目を閉じて」。make＋O＋原形不定詞。",
    "repeated": false
  },
  {
    "no": 223,
    "sourceNo": 223,
    "level": 4,
    "japanese": "彼は両親に叱られると思った。",
    "english": "He was afraid of being scolded by his parents.",
    "explanation": "be afraid of＋動名詞の受動態（being scolded by ...）「～に叱られるのを恐れる」。",
    "repeated": false
  },
  {
    "no": 224,
    "sourceNo": 224,
    "level": 4,
    "japanese": "もう数分歩けば駅に出るよ。",
    "english": "Another few minutes' walk will take us to the station.",
    "explanation": "無生物主語構文（Another few minutes' walk will take us to ...）「もう数分歩けば～へ着く」。",
    "repeated": false
  },
  {
    "no": 225,
    "sourceNo": 225,
    "level": 4,
    "japanese": "とっても長らくお待たせして申し訳ない。",
    "english": "I am sorry to have kept you waiting so long.",
    "explanation": "完了不定詞（to have＋過去分詞）で主節（am sorry）より前の時を表す。keep＋O＋現在分詞「Oを～させ続ける」。",
    "repeated": false
  },
  {
    "no": 226,
    "sourceNo": 226,
    "level": 4,
    "japanese": "このバッグは小さい書類を入れるポケットがありません。",
    "english": "This bag has no pocket to put small documents in.",
    "explanation": "不定詞の形容詞的用法（pocket to put ... in）。put ... in the pocket の関係なので末尾に in が必要。",
    "repeated": false
  },
  {
    "no": 227,
    "sourceNo": 227,
    "level": 4,
    "japanese": "ここの気候はニューヨークよりずっと暖かいです。",
    "english": "The climate here is much warmer than that of New York.",
    "explanation": "比較の文で前の単数名詞（The climate）を受ける代名詞 that（that of New York）。much＋比較級で強調。",
    "repeated": false
  },
  {
    "no": 228,
    "sourceNo": 228,
    "level": 4,
    "japanese": "カレンの日本語は通じているのでしょうか。",
    "english": "Can Karen make herself understood in Japanese?",
    "explanation": "make oneself understood「自分の言うことを理解してもらう」（過去分詞 understood を用いる）。",
    "repeated": false
  },
  {
    "no": 229,
    "sourceNo": 229,
    "level": 4,
    "japanese": "この人形を見ると沖縄で生まれた祖母のことを思い出します。",
    "english": "This doll reminds me of my grandmother who was born in Okinawa.",
    "explanation": "remind A of B「AにBを思い出させる」。主格の関係代名詞 who＋be born in ...。",
    "repeated": false
  },
  {
    "no": 230,
    "sourceNo": 230,
    "level": 4,
    "japanese": "彼の考えを変えさせるのはさほど難しくないと思います。",
    "english": "I don't think it so hard to change his mind.",
    "explanation": "think＋it＋形容詞＋to不定詞（形式目的語 it）。「（否定文で）so＋原級」で「それほど～ない」。",
    "repeated": false
  },
  {
    "no": 231,
    "sourceNo": 231,
    "level": 4,
    "japanese": "私たちはこわれたドアを修理してもらわなければなりませんでした。",
    "english": "We had to have the broken door repaired.",
    "explanation": "have to＋動詞の原形「～しなければならない」。have＋O＋過去分詞（have the broken door repaired）「Oを修理してもらう」。",
    "repeated": false
  },
  {
    "no": 232,
    "sourceNo": 232,
    "level": 4,
    "japanese": "その本が何語で書かれているのか，誰にも分かりませんでした。",
    "english": "No one knew what language the book was written in.",
    "explanation": "間接疑問文（what language＋S＋V）。written in＋言語 の形になるため末尾に in が必要。",
    "repeated": false
  },
  {
    "no": 233,
    "sourceNo": 233,
    "level": 4,
    "japanese": "あの紳士は何歳だと思いますか。",
    "english": "How old do you think that gentleman is?",
    "explanation": "疑問詞が文頭に出る間接疑問文（疑問詞＋do you think＋S＋V?）。think があるときは疑問詞を文頭に置く。",
    "repeated": false
  },
  {
    "no": 234,
    "sourceNo": 234,
    "level": 4,
    "japanese": "私たちの先生は，私たちにその問題を未解決のままにしておかないようにと助言した。",
    "english": "Our teacher advised us not to leave the problem unsolved.",
    "explanation": "advise＋O＋not to不定詞「Oに～しないよう助言する」。leave＋O＋形容詞（過去分詞）「Oを～のままにしておく」。",
    "repeated": false
  },
  {
    "no": 235,
    "sourceNo": 235,
    "level": 4,
    "japanese": "メアリーの行動全てから，彼女がとても誠実であることがわかる。",
    "english": "Every action of Mary's shows that she is very honest.",
    "explanation": "二重所有格（every action of Mary's）＋接続詞 that 節。",
    "repeated": false
  },
  {
    "no": 236,
    "sourceNo": 236,
    "level": 4,
    "japanese": "あなたが忙しくないときにいつでも私に会いに来なさい。",
    "english": "Come and see me at any time you are not busy.",
    "explanation": "Come and see me「私に会いに来なさい」。at any time (when) S＋V「～するときはいつでも」。",
    "repeated": false
  },
  {
    "no": 237,
    "sourceNo": 237,
    "level": 4,
    "japanese": "中には，本当に幸せだということがどんなものなのかを知らない人がいる。",
    "english": "Some people don't know what it is like to be really happy.",
    "explanation": "間接疑問文（what it is like to不定詞）「～することがどんなものか」。",
    "repeated": false
  },
  {
    "no": 238,
    "sourceNo": 238,
    "level": 4,
    "japanese": "あなたはパーティーに招待してくれたことを彼に感謝した方がよい。",
    "english": "You had better thank him for inviting you to the party.",
    "explanation": "had better＋動詞の原形「～した方がよい」。thank＋人＋for＋動名詞「～してくれたことを人に感謝する」。",
    "repeated": false
  },
  {
    "no": 239,
    "sourceNo": 239,
    "level": 4,
    "japanese": "電車の中に鞄を置き忘れてくるとは彼はなんと不注意だったのだろう。",
    "english": "How careless he was to leave his bag on the train!",
    "explanation": "How＋形容詞＋S＋V＋to不定詞! の感嘆文。「～するとはなんと不注意だったのだろう」。",
    "repeated": false
  },
  {
    "no": 240,
    "sourceNo": 240,
    "level": 4,
    "japanese": "そのパーティーに招かれている人の中には来ない人がいるかもね。",
    "english": "Some of the people invited to the party may not come.",
    "explanation": "過去分詞の後置修飾（the people invited to the party）。助動詞 may not「～ないかもしれない」。",
    "repeated": false
  },
  {
    "no": 241,
    "sourceNo": 241,
    "level": 4,
    "japanese": "この国は最も貧しい国々の中の一つであると言われていた。",
    "english": "This country was said to be one of the poorest ones.",
    "explanation": "S＋be said to不定詞「Sは～と言われている」。one of the＋最上級＋複数名詞。",
    "repeated": false
  },
  {
    "no": 242,
    "sourceNo": 242,
    "level": 4,
    "japanese": "昨日一緒にいた老紳士はどなたですか。",
    "english": "Who is the old gentleman you were with yesterday?",
    "explanation": "目的格の関係代名詞の省略（the old gentleman (whom) you were with yesterday）。",
    "repeated": false
  },
  {
    "no": 243,
    "sourceNo": 243,
    "level": 4,
    "japanese": "今我々がしなければならないことは，我々についてのあらゆることをあなたに話すということです。",
    "english": "What we must do now is to tell you everything about ourselves.",
    "explanation": "関係代名詞 what「～すること」（What we must do now が主語）。is to tell ... は名詞的用法。",
    "repeated": false
  },
  {
    "no": 244,
    "sourceNo": 244,
    "level": 4,
    "japanese": "しばらく水を出しっ放しにしておいたらどう。",
    "english": "Why don't you keep the water running for a while?",
    "explanation": "Why don't you＋動詞の原形?「～したらどうですか」。keep＋O＋現在分詞「Oを～し続ける」。",
    "repeated": false
  },
  {
    "no": 245,
    "sourceNo": 245,
    "level": 4,
    "japanese": "彼が私にそのフライトを予約するように頼んだかどうか覚えていますか。",
    "english": "Do you remember if he asked me to book the flight?",
    "explanation": "接続詞 if「～かどうか」（remember の目的語）。ask＋O＋to不定詞「Oに～するよう頼む」。",
    "repeated": false
  },
  {
    "no": 246,
    "sourceNo": 246,
    "level": 4,
    "japanese": "報告書を金曜日までに提出しなさい。",
    "english": "I want you to hand in the report by Friday.",
    "explanation": "want＋O＋to不定詞「Oに～してほしい」。hand in ...「～を提出する」。by Friday「金曜日までに（期限）」。",
    "repeated": false
  },
  {
    "no": 247,
    "sourceNo": 247,
    "level": 4,
    "japanese": "このバスのおかげで時間が節約できるでしょう。",
    "english": "This bus will allow you to save time.",
    "explanation": "allow＋O＋to不定詞「Oが～できるようにする（～のおかげで…できる）」。",
    "repeated": false
  },
  {
    "no": 248,
    "sourceNo": 248,
    "level": 4,
    "japanese": "先週私が読んだ小説はどちらもあまりよくなかった。",
    "english": "Neither novel I read last week was very good.",
    "explanation": "neither＋単数名詞「どちらの～も…ない」（単数扱いなので動詞は was）。目的格の関係代名詞省略。",
    "repeated": false
  },
  {
    "no": 249,
    "sourceNo": 249,
    "level": 4,
    "japanese": "トムが撮った写真を見なさい。",
    "english": "Take a look at the picture taken by Tom.",
    "explanation": "take a look at ...「～を見る」。過去分詞の後置修飾（taken by Tom）。",
    "repeated": false
  },
  {
    "no": 250,
    "sourceNo": 250,
    "level": 4,
    "japanese": "この機械に何か問題があるに違いない。",
    "english": "There must be something wrong with this machine.",
    "explanation": "There＋助動詞 must＋be＋something＋形容詞（wrong）「～に何か問題があるに違いない」。",
    "repeated": false
  },
  {
    "no": 251,
    "sourceNo": 251,
    "level": 4,
    "japanese": "先生が出したある質問に答えるのは難しかった。",
    "english": "I found it difficult to answer a question given by the teacher.",
    "explanation": "形式目的語 it（found it difficult to answer ...）＋過去分詞の後置修飾（given by the teacher）。",
    "repeated": false
  },
  {
    "no": 252,
    "sourceNo": 252,
    "level": 4,
    "japanese": "トムはとてもおもしろい話をしたので，私たちは皆笑った。",
    "english": "Tom told us such a funny story that we all laughed.",
    "explanation": "such＋a＋形容詞＋単数名詞＋that＋S＋V「とても～なので…」。",
    "repeated": false
  },
  {
    "no": 253,
    "sourceNo": 253,
    "level": 4,
    "japanese": "報道によると，たくさんの人々が事故で負傷したそうだ。",
    "english": "It is reported that many people were injured in the accident.",
    "explanation": "It is reported that ...「～と報道されている」。be injured in ...「～で負傷する」。",
    "repeated": false
  },
  {
    "no": 254,
    "sourceNo": 254,
    "level": 4,
    "japanese": "その機械の動かし方はもう習いましたね。",
    "english": "You have already learned how to run the machine, haven't you?",
    "explanation": "付加疑問文（前が現在完了の肯定文 have learned なので、後ろは haven't you?）。how to＋原形。",
    "repeated": false
  },
  {
    "no": 255,
    "sourceNo": 255,
    "level": 4,
    "japanese": "彼が正直なら、そんなうそはつかないだろう。",
    "english": "If he were honest, he would not tell such a lie.",
    "explanation": "仮定法過去。現在の事実に反する仮定で、be動詞は主語に関わらず were を用いるのが標準。",
    "repeated": false
  },
  {
    "no": 256,
    "sourceNo": 256,
    "level": 4,
    "japanese": "何をするにしても、最善を尽くさなければならない。",
    "english": "Whatever you do, you must do your best.",
    "explanation": "複合関係代名詞 whatever（＝no matter what）「たとえ何を～しても」。副詞節（譲歩）を導く。",
    "repeated": false
  },
  {
    "no": 257,
    "sourceNo": 257,
    "level": 4,
    "japanese": "どんなに一生懸命努力しても、彼は時間通りにそれを終えられなかった。",
    "english": "However hard he tried, he could not finish it on time.",
    "explanation": "複合関係副詞 however＋形容詞/副詞＋S＋V「どれほど～しても」（＝no matter how hard）。",
    "repeated": false
  },
  {
    "no": 258,
    "sourceNo": 258,
    "level": 4,
    "japanese": "彼が言ったことはすべて真実だった。",
    "english": "All he said was true.",
    "explanation": "先行詞が all, everything, nothing などの場合、関係代名詞は原則として that を使う。",
    "repeated": false
  },
  {
    "no": 259,
    "sourceNo": 259,
    "level": 4,
    "japanese": "彼女の話し方が私はあまり好きではない。",
    "english": "I do not like the way she speaks.",
    "explanation": "関係副詞 how と先行詞 the way は同時に使わない（the way S＋V または how S＋V）。",
    "repeated": false
  },
  {
    "no": 260,
    "sourceNo": 260,
    "level": 4,
    "japanese": "この問題はその問題よりずっと難しい。",
    "english": "This problem is far more difficult than that one.",
    "explanation": "比較級の強調（much / far / even / still＋比較級）。very は使えない。",
    "repeated": false
  },
  {
    "no": 261,
    "sourceNo": 261,
    "level": 4,
    "japanese": "日本の人口はイギリスの人口のおよそ2倍である。",
    "english": "The population of Japan is about twice as large as that of the UK.",
    "explanation": "population の大小は large/small で表し、比較対象を合わせるため that of ～ を使う。",
    "repeated": false
  },
  {
    "no": 262,
    "sourceNo": 262,
    "level": 4,
    "japanese": "少なくとも500人の生徒がその集会に参加した。",
    "english": "Not less than five hundred students took part in the meeting.",
    "explanation": "not less than ～「少なくとも～（＝at least ～）」。no less than ～「～もの（多さの強調）」と区別。",
    "repeated": false
  },
  {
    "no": 263,
    "sourceNo": 263,
    "level": 4,
    "japanese": "私が家に帰って初めて、財布を落としたことに気づいた。",
    "english": "It was not until I got home that I realized I had lost my wallet.",
    "explanation": "not until ～ の強調構文（It was not until A that B）「Aして初めてBした」。",
    "repeated": false
  },
  {
    "no": 264,
    "sourceNo": 264,
    "level": 4,
    "japanese": "激しい雨のために私たちは遠足を中止せざるを得なかった。",
    "english": "The heavy rain forced us to cancel the excursion.",
    "explanation": "無生物主語＋force＋O＋to不定詞「～のせいでOは…せざるを得なかった」。",
    "repeated": false
  },
  {
    "no": 265,
    "sourceNo": 265,
    "level": 4,
    "japanese": "私はその映画が好きではないし、弟も同様だ。",
    "english": "I do not like the movie, and neither does my brother.",
    "explanation": "否定の同意を表す倒置（neither/nor＋助動詞/be動詞＋S）「～もまたそうではない」。",
    "repeated": false
  },
  {
    "no": 266,
    "sourceNo": 266,
    "level": 4,
    "japanese": "私は誰かが私の名前を呼ぶのを聞いた。",
    "english": "I heard my name called by someone.",
    "explanation": "知覚動詞 hear＋O＋過去分詞「Oが～されるのを聞く」。name は「呼ばれる」側なので過去分詞。",
    "repeated": false
  },
  {
    "no": 267,
    "sourceNo": 267,
    "level": 4,
    "japanese": "玄関のドアに鍵をかけたままにしてはいけません。",
    "english": "Do not leave the front door unlocked.",
    "explanation": "leave＋O＋C（形容詞・過去分詞）「Oを～の状態のままにしておく」。unlocked「鍵のかかっていない」。",
    "repeated": false
  },
  {
    "no": 268,
    "sourceNo": 268,
    "level": 4,
    "japanese": "彼はクラスメート全員から尊敬されている。",
    "english": "He is looked up to by all his classmates.",
    "explanation": "群動詞の受動態（look up to「～を尊敬する」→ be looked up to by ～）。前置詞を落とさない。",
    "repeated": false
  },
  {
    "no": 269,
    "sourceNo": 269,
    "level": 4,
    "japanese": "彼が試験に合格したという知らせは私たち全員を喜ばせた。",
    "english": "The news that he passed the exam made all of us happy.",
    "explanation": "同格の that（The news that＋完全な文「～という知らせ」）。関係代名詞と区別する。",
    "repeated": false
  },
  {
    "no": 270,
    "sourceNo": 270,
    "level": 5,
    "japanese": "残念なことに，若者たちは言われなければ，年取った人たちに親切にしない。",
    "english": "Sad to say, young people aren't kind to the old before they are told to.",
    "explanation": "the＋形容詞（the old）「年取った人々」。before＋S＋V「～する前に」。代不定詞 to（to be kind の省略）。",
    "repeated": false
  },
  {
    "no": 271,
    "sourceNo": 271,
    "level": 5,
    "japanese": "子供を夜遅くそんな危険な場所に行かせてはいけない。",
    "english": "Don't let a child go to such a dangerous spot late at night.",
    "explanation": "使役動詞 let＋O＋動詞の原形「Oに～させる」。such a＋形容詞＋単数名詞。",
    "repeated": false
  },
  {
    "no": 272,
    "sourceNo": 272,
    "level": 5,
    "japanese": "ジョンは学校に行く途中で知らない人から話しかけられた。",
    "english": "John was spoken to by a stranger on his way to school.",
    "explanation": "群動詞（speak to）の受動態（was spoken to by ...）。on one's way to ...「～へ行く途中で」。",
    "repeated": false
  },
  {
    "no": 273,
    "sourceNo": 273,
    "level": 5,
    "japanese": "物事は時にうまくいかないことがあるとわかることは大事だ。",
    "english": "It is important to find out that things can sometimes go wrong.",
    "explanation": "形式主語 It＋is＋形容詞＋to不定詞。find out that ...「～ということがわかる」。go wrong「うまくいかない」。",
    "repeated": false
  },
  {
    "no": 274,
    "sourceNo": 274,
    "level": 5,
    "japanese": "隣家の騒音で私は一晩中眠れなかった。",
    "english": "The noise from the house next door kept me awake all night.",
    "explanation": "keep＋O＋形容詞（kept me awake）「Oを～の状態にしておく」。next door「隣の」。",
    "repeated": false
  },
  {
    "no": 275,
    "sourceNo": 275,
    "level": 5,
    "japanese": "残念ながら彼女はとても失望していると言わなければなりません。",
    "english": "I regret to tell you that she is greatly disappointed.",
    "explanation": "regret＋to不定詞「残念ながら～しなければならない」。be disappointed「失望している」。",
    "repeated": false
  },
  {
    "no": 276,
    "sourceNo": 276,
    "level": 5,
    "japanese": "僕は人が自分のことをどう思っているか気にならない。",
    "english": "I don't care about what people think of me.",
    "explanation": "care about ...「～を気にする」。関係代名詞 what「～すること」。think of ...「～について思う」。",
    "repeated": false
  },
  {
    "no": 277,
    "sourceNo": 277,
    "level": 5,
    "japanese": "この学校には生徒が何人いると思いますか。",
    "english": "How many students do you think there are in this school?",
    "explanation": "疑問詞が文頭に出る間接疑問文（How many students do you think there are ...?）。",
    "repeated": false
  },
  {
    "no": 278,
    "sourceNo": 278,
    "level": 5,
    "japanese": "ほとんどの学校に図書館がありますが，どうしてだと思いますか。",
    "english": "Why do you think almost every school has a library?",
    "explanation": "疑問詞が文頭に出る間接疑問文（Why do you think ...?）。almost every＋単数名詞。",
    "repeated": false
  },
  {
    "no": 279,
    "sourceNo": 279,
    "level": 5,
    "japanese": "彼が会議に遅れた理由は、電車が雪で止まったからだった。",
    "english": "The reason why he was late for the meeting was that the train stopped because of the snow.",
    "explanation": "関係副詞 why（先行詞 the reason）と、補語になる名詞節の that「～ということ」。",
    "repeated": false
  },
  {
    "no": 280,
    "sourceNo": 280,
    "level": 5,
    "japanese": "彼女はクラスの中で誰にも劣らず優秀な生徒だ。",
    "english": "She is second to none in her class.",
    "explanation": "second to none「誰にも劣らない（＝一番である）」。最上級に相当する重要イディオム。",
    "repeated": false
  },
  {
    "no": 281,
    "sourceNo": 281,
    "level": 5,
    "japanese": "彼はどちらかといえば学者というより詩人だ。",
    "english": "He is more of a poet than a scholar.",
    "explanation": "more A than B「BというよりむしろA」。",
    "repeated": false
  },
  {
    "no": 282,
    "sourceNo": 282,
    "level": 5,
    "japanese": "私が昨日駅で会ったのはトムだった。",
    "english": "It was Tom that I met at the station yesterday.",
    "explanation": "強調構文（It is/was＋強調したい語句＋that ...）。人でも that（または who）を使う。",
    "repeated": false
  },
  {
    "no": 283,
    "sourceNo": 283,
    "level": 5,
    "japanese": "一体何が彼女をそんなに怒らせたのですか。",
    "english": "What was it that made her so angry?",
    "explanation": "疑問詞の強調構文（疑問詞＋is/was it that ...?）。難関私立で語順整序の定番。",
    "repeated": false
  },
  {
    "no": 284,
    "sourceNo": 284,
    "level": 5,
    "japanese": "彼は英語が話せるだけでなく、フランス語も上手に話せる。",
    "english": "Not only can he speak English, but he can also speak French well.",
    "explanation": "Not only が文頭に出たときの倒置（Not only＋助動詞＋S＋V, but ... also ...）。",
    "repeated": false
  },
  {
    "no": 285,
    "sourceNo": 285,
    "level": 5,
    "japanese": "遠くから見ると、その島は大きなクジラのように見える。",
    "english": "Seen from a distance, the island looks like a big whale.",
    "explanation": "受動態の分詞構文（(Being) Seen from ...）。主節の主語 the island との受動関係から過去分詞を使う。",
    "repeated": false
  },
  {
    "no": 286,
    "sourceNo": 286,
    "level": 5,
    "japanese": "何をすべきかわからなかったので、私は先生に助けを求めた。",
    "english": "Not knowing what to do, I asked my teacher for help.",
    "explanation": "否定の分詞構文（Not＋現在分詞）。not は分詞の直前に置く。",
    "repeated": false
  },
  {
    "no": 287,
    "sourceNo": 287,
    "level": 5,
    "japanese": "一般に言って、日本人はとても礼儀正しいと言われている。",
    "english": "Generally speaking, Japanese people are said to be very polite.",
    "explanation": "独立分詞構文の慣用表現（Generally speaking「一般に言って」）。",
    "repeated": false
  },
  {
    "no": 288,
    "sourceNo": 288,
    "level": 5,
    "japanese": "彼は腕を組んでそこに立っていた。",
    "english": "He was standing there with his arms folded.",
    "explanation": "付帯状況の with（with＋O＋過去分詞）。腕は「組まれる」ので過去分詞 folded を使う。",
    "repeated": false
  },
  {
    "no": 289,
    "sourceNo": 289,
    "level": 5,
    "japanese": "犬が後ろをついてくるので、その少女は公園を歩いていた。",
    "english": "The girl was walking in the park with her dog following her.",
    "explanation": "付帯状況の with（with＋O＋現在分詞）。犬が「ついてくる」能動関係なので following。",
    "repeated": false
  },
  {
    "no": 290,
    "sourceNo": 290,
    "level": 5,
    "japanese": "天気さえよければ、私たちは明日ハイキングに行くつもりだ。",
    "english": "Weather permitting, we will go hiking tomorrow.",
    "explanation": "独立分詞構文の慣用（Weather permitting「天気が許せば」＝If weather permits）。",
    "repeated": false
  },
  {
    "no": 291,
    "sourceNo": 291,
    "level": 5,
    "japanese": "私は昨日、駅前の床屋で髪を切ってもらった。",
    "english": "I had my hair cut at the barber's in front of the station yesterday.",
    "explanation": "have＋O（物）＋過去分詞「Oを～してもらう（させる）」。cut の過去分詞は cut。",
    "repeated": false
  },
  {
    "no": 292,
    "sourceNo": 292,
    "level": 5,
    "japanese": "混雑した部屋の中で自分の声を相手に届かせるのは難しかった。",
    "english": "It was difficult to make myself heard in the crowded room.",
    "explanation": "make oneself heard / understood「自分の声を聞かせる／意思を伝える」（再帰代名詞＋過去分詞）。",
    "repeated": false
  },
  {
    "no": 293,
    "sourceNo": 293,
    "level": 5,
    "japanese": "私は毎朝6時に起きることにしている。",
    "english": "I make it a rule to get up at six every morning.",
    "explanation": "make it a rule to do「～することにしている」（形式目的語 it）。",
    "repeated": false
  },
  {
    "no": 294,
    "sourceNo": 294,
    "level": 5,
    "japanese": "私が今日あるのはすべて両親のおかげだ。",
    "english": "I owe what I am today to my parents.",
    "explanation": "owe A to B「AはBのおかげである」。what I am「現在の私」。",
    "repeated": false
  },
  {
    "no": 295,
    "sourceNo": 295,
    "level": 5,
    "japanese": "私たちはその計画に反対せざるを得なかった。",
    "english": "We could not help but object to the plan.",
    "explanation": "cannot help but＋動詞の原形「～せざるを得ない」（＝cannot help ~ing）。object to「～に反対する」。",
    "repeated": false
  },
  {
    "no": 296,
    "sourceNo": 296,
    "level": 5,
    "japanese": "この写真を見ると、いつも子どものころを思い出す。",
    "english": "Whenever I look at this picture, I am reminded of my childhood.",
    "explanation": "remind A of B の受動態（A be reminded of B）「AはBを思い出す」。whenever「～するときはいつでも」。",
    "repeated": false
  },
  {
    "no": 297,
    "sourceNo": 297,
    "level": 5,
    "japanese": "君が言おうとしていることが私にはよくわからない。",
    "english": "I cannot make out what you are trying to say.",
    "explanation": "make out「～を理解する・見分ける」。what＋S＋V「～すること」。",
    "repeated": false
  },
  {
    "no": 298,
    "sourceNo": 298,
    "level": 5,
    "japanese": "雨が降るといけないので、傘を持っていきなさい。",
    "english": "Take an umbrella with you in case it rains.",
    "explanation": "in case＋S＋V「～するといけないから／～する場合に備えて」。",
    "repeated": false
  },
  {
    "no": 299,
    "sourceNo": 299,
    "level": 5,
    "japanese": "約束を守る限り、君はどこへ行ってもよい。",
    "english": "As long as you keep your promise, you may go anywhere.",
    "explanation": "as long as＋S＋V「～する限り（条件）」。keep one's promise「約束を守る」。",
    "repeated": false
  },
  {
    "no": 300,
    "sourceNo": 300,
    "level": 5,
    "japanese": "彼は健康のために酒をやめた。",
    "english": "He gave up drinking for the sake of health.",
    "explanation": "for the sake of ～「～のために」",
    "repeated": false
  },
  {
    "no": 301,
    "sourceNo": 1,
    "level": 1,
    "japanese": "私の父は誕生日に新しい自転車を買ってくれました。",
    "english": "My father bought me a new bicycle for my birthday.",
    "explanation": "第4文型（SVOO：buy＋人＋物）「人に物を買ってあげる」。第3文型に書き換えると buy a new bicycle for me となる。",
    "repeated": true
  },
  {
    "no": 302,
    "sourceNo": 2,
    "level": 1,
    "japanese": "あなたの新しい写真を私たちに見せてくれませんか。",
    "english": "Will you show us your new picture?",
    "explanation": "第4文型（SVOO：show＋人＋物）「人に物を見せる」。丁寧な依頼の Will you ...?。",
    "repeated": true
  },
  {
    "no": 303,
    "sourceNo": 3,
    "level": 1,
    "japanese": "毎日英語を勉強することは大切です。",
    "english": "It is important to study English every day.",
    "explanation": "形式主語構文（It is＋形容詞＋to不定詞）「～することは…だ」。",
    "repeated": true
  },
  {
    "no": 304,
    "sourceNo": 4,
    "level": 1,
    "japanese": "私は将来、世界中で働きたいと思っています。",
    "english": "I hope to work around the world in the future.",
    "explanation": "hope＋to不定詞「～することを望む」。in the future「将来」。",
    "repeated": true
  },
  {
    "no": 305,
    "sourceNo": 5,
    "level": 1,
    "japanese": "彼女は音楽を聴くことを楽しんでいます。",
    "english": "She enjoys listening to music.",
    "explanation": "enjoy＋動名詞（～ing）「～することを楽しむ」。enjoy の後ろは不定詞ではなく動名詞をとる。",
    "repeated": true
  },
  {
    "no": 306,
    "sourceNo": 6,
    "level": 1,
    "japanese": "私はサッカーをすることが得意です。",
    "english": "I am good at playing soccer.",
    "explanation": "be good at＋動名詞「～することが得意だ」。前置詞 at の後ろなので動詞は動名詞にする。",
    "repeated": true
  },
  {
    "no": 307,
    "sourceNo": 7,
    "level": 1,
    "japanese": "彼はさようならも言わずに部屋を出て行った。",
    "english": "He left the room without saying goodbye.",
    "explanation": "without＋動名詞「～することなしに」。",
    "repeated": true
  },
  {
    "no": 308,
    "sourceNo": 8,
    "level": 1,
    "japanese": "次に何をすべきか私には分かりません。",
    "english": "I do not know what to do next.",
    "explanation": "疑問詞＋to不定詞（what to do）「何をすべきか」。",
    "repeated": true
  },
  {
    "no": 309,
    "sourceNo": 9,
    "level": 1,
    "japanese": "いつ出発するか決めるのは難しい。",
    "english": "It is difficult to decide when to leave.",
    "explanation": "形式主語（It ... to不定詞）と 疑問詞＋to不定詞（when to leave「いつ出発すべきか」）の組み合わせ。",
    "repeated": true
  },
  {
    "no": 310,
    "sourceNo": 10,
    "level": 1,
    "japanese": "あなたは授業に遅れてはいけません。",
    "english": "You must not be late for class.",
    "explanation": "must not＋動詞の原形「～してはいけない」（禁止）。be late for ...「～に遅れる」。",
    "repeated": true
  },
  {
    "no": 311,
    "sourceNo": 11,
    "level": 1,
    "japanese": "今すぐこの部屋を掃除しなければなりませんか。",
    "english": "Do I have to clean this room right now?",
    "explanation": "have to の疑問文（Do＋S＋have to＋動詞の原形?）「～しなければなりませんか」。",
    "repeated": true
  },
  {
    "no": 312,
    "sourceNo": 12,
    "level": 1,
    "japanese": "ここはとても静かなので、よく眠れます。",
    "english": "It is so quiet here that I can sleep well.",
    "explanation": "so＋形容詞＋that ...「とても～なので…」。",
    "repeated": true
  },
  {
    "no": 313,
    "sourceNo": 13,
    "level": 1,
    "japanese": "なんて背の高い建物なんだろう。",
    "english": "What a tall building that is!",
    "explanation": "感嘆文（What＋a＋形容詞＋単数名詞＋S＋V!）。",
    "repeated": true
  },
  {
    "no": 314,
    "sourceNo": 14,
    "level": 1,
    "japanese": "彼はなんて速く走るのだろう。",
    "english": "How fast he runs!",
    "explanation": "感嘆文（How＋副詞＋S＋V!）。",
    "repeated": true
  },
  {
    "no": 315,
    "sourceNo": 15,
    "level": 1,
    "japanese": "東京は大阪よりもずっと大きい。",
    "english": "Tokyo is much bigger than Osaka.",
    "explanation": "比較級の強調（much＋比較級）「ずっと～」。big は語尾を重ねて bigger。",
    "repeated": true
  },
  {
    "no": 316,
    "sourceNo": 16,
    "level": 1,
    "japanese": "この本はあの本と同じくらい面白い。",
    "english": "This book is as interesting as that one.",
    "explanation": "原級比較（as＋原級＋as）「～と同じくらい…」。前の単数名詞 book の言い換えに one を用いる。",
    "repeated": true
  },
  {
    "no": 317,
    "sourceNo": 17,
    "level": 1,
    "japanese": "すべての季節の中で、私は秋が一番好きです。",
    "english": "Of all the seasons, I like autumn the best.",
    "explanation": "最上級（like ... the best）「一番好きだ」。3つ以上の比較対象には of all ... を用いる。",
    "repeated": true
  },
  {
    "no": 318,
    "sourceNo": 18,
    "level": 1,
    "japanese": "英語と数学ではどちらが好きですか。",
    "english": "Which do you like better, English or math?",
    "explanation": "2つのものを比べる疑問文（Which do you like better, A or B?）。",
    "repeated": true
  },
  {
    "no": 319,
    "sourceNo": 19,
    "level": 1,
    "japanese": "この歌は世界中の人々に愛されています。",
    "english": "This song is loved by people all over the world.",
    "explanation": "受動態の基本形（be動詞＋過去分詞＋by ...）。",
    "repeated": true
  },
  {
    "no": 320,
    "sourceNo": 20,
    "level": 1,
    "japanese": "その窓は昨日、ケンによって割られました。",
    "english": "The window was broken by Ken yesterday.",
    "explanation": "過去形の受動態（was＋過去分詞）。break の過去分詞は broken。",
    "repeated": true
  },
  {
    "no": 321,
    "sourceNo": 21,
    "level": 1,
    "japanese": "私はもう昼食を食べ終えました。",
    "english": "I have already finished eating lunch.",
    "explanation": "現在完了形（完了：have＋already＋過去分詞）と finish＋動名詞「～し終える」。",
    "repeated": true
  },
  {
    "no": 322,
    "sourceNo": 22,
    "level": 1,
    "japanese": "彼女は3年間ずっとここに住んでいます。",
    "english": "She has lived here for three years.",
    "explanation": "現在完了形（継続：have/has＋過去分詞＋for＋期間）。",
    "repeated": true
  },
  {
    "no": 323,
    "sourceNo": 23,
    "level": 1,
    "japanese": "あなたは今までに富士山に登ったことがありますか。",
    "english": "Have you ever climbed Mt. Fuji?",
    "explanation": "現在完了形（経験：Have you ever＋過去分詞?）「今までに～したことがありますか」。",
    "repeated": true
  },
  {
    "no": 324,
    "sourceNo": 24,
    "level": 1,
    "japanese": "これは私が先週買った時計です。",
    "english": "This is the watch which I bought last week.",
    "explanation": "目的格の関係代名詞（which / that）の文。先行詞が物（the watch）。",
    "repeated": true
  },
  {
    "no": 325,
    "sourceNo": 25,
    "level": 1,
    "japanese": "昨日私を訪ねてきた少年は私のいとこです。",
    "english": "The boy who visited me yesterday is my cousin.",
    "explanation": "主格の関係代名詞（who）の文。先行詞が人（The boy）。",
    "repeated": true
  },
  {
    "no": 326,
    "sourceNo": 26,
    "level": 1,
    "japanese": "公園で眠っている猫はとてもかわいいです。",
    "english": "The cat sleeping in the park is very cute.",
    "explanation": "現在分詞の後置修飾（sleeping in the park が The cat を後ろから修飾）。",
    "repeated": true
  },
  {
    "no": 327,
    "sourceNo": 27,
    "level": 1,
    "japanese": "雨が降っていたので、私たちは家にいました。",
    "english": "Because it was raining, we stayed at home.",
    "explanation": "理由を表す接続詞 because「～なので」。stay at home「家にいる」。",
    "repeated": true
  },
  {
    "no": 328,
    "sourceNo": 28,
    "level": 1,
    "japanese": "彼らがいつ到着するか知っていますか。",
    "english": "Do you know when they will arrive?",
    "explanation": "間接疑問文（疑問詞＋主語＋動詞の語順）。when they will arrive。",
    "repeated": true
  },
  {
    "no": 329,
    "sourceNo": 29,
    "level": 1,
    "japanese": "電車に乗る前に切符を買わなければなりません。",
    "english": "You have to buy a ticket before you get on the train.",
    "explanation": "時を表す接続詞 before「～する前に」と熟語 get on「～に乗る」。",
    "repeated": true
  },
  {
    "no": 330,
    "sourceNo": 30,
    "level": 1,
    "japanese": "このパソコンの使い方を教えていただけませんか。",
    "english": "Could you tell me how to use this computer?",
    "explanation": "丁寧な依頼 Could you tell me ...? と 疑問詞＋to不定詞（how to use）「～の使い方」。",
    "repeated": true
  },
  {
    "no": 331,
    "sourceNo": 31,
    "level": 1,
    "japanese": "私の兄は日本の歴史に興味があります。",
    "english": "My brother is interested in Japanese history.",
    "explanation": "重要熟語 be interested in ...「～に興味がある」。",
    "repeated": true
  },
  {
    "no": 332,
    "sourceNo": 32,
    "level": 1,
    "japanese": "彼はあまりにもびっくりしたので，一言もいえなかった。",
    "english": "He was so surprised that he couldn't say a word.",
    "explanation": "so＋形容詞＋that＋S＋can't [couldn't] ...「あまりに～なので…できない」。",
    "repeated": true
  },
  {
    "no": 333,
    "sourceNo": 33,
    "level": 1,
    "japanese": "彼は医者であるばかりでなく音楽家でもある。",
    "english": "He is not only a doctor but also a musician.",
    "explanation": "not only A but also B「AだけでなくBも」。",
    "repeated": true
  },
  {
    "no": 334,
    "sourceNo": 34,
    "level": 1,
    "japanese": "先週の水曜日，わたしはたいへん忙しかったので彼に会えませんでした。",
    "english": "Last Wednesday I was so busy that I couldn't meet him.",
    "explanation": "so＋形容詞＋that＋S＋couldn't ...「大変～だったので…できなかった」。",
    "repeated": true
  },
  {
    "no": 335,
    "sourceNo": 35,
    "level": 1,
    "japanese": "もし今出発すればわたしたちはその列車に間に合うでしょう。",
    "english": "If we start now, we will be in time for the train.",
    "explanation": "条件の副詞節（if節）では未来も現在形（start）。be in time for ...「～に間に合う」。",
    "repeated": true
  },
  {
    "no": 336,
    "sourceNo": 36,
    "level": 1,
    "japanese": "駅に着いたらすぐにわたしに電話をください。",
    "english": "Please call me as soon as you arrive at the station.",
    "explanation": "as soon as＋S＋V「～するとすぐに」。時を表す副詞節なので未来でも現在形（arrive）。",
    "repeated": true
  },
  {
    "no": 337,
    "sourceNo": 37,
    "level": 1,
    "japanese": "母が亡くなってから１０年になります。",
    "english": "It is ten years since my mother died.",
    "explanation": "It is＋時間＋since＋S＋過去形「～してから…年になる」。",
    "repeated": true
  },
  {
    "no": 338,
    "sourceNo": 38,
    "level": 1,
    "japanese": "彼だけでなく彼の両親もテニスがうまい。",
    "english": "Not only he but also his parents are good at tennis.",
    "explanation": "not only A but also B が主語のとき、動詞は B（his parents）に一致して複数扱い（are）。",
    "repeated": true
  },
  {
    "no": 339,
    "sourceNo": 39,
    "level": 1,
    "japanese": "彼女は少し熱があったが学校へ行った。",
    "english": "Though she had a little fever, she went to school.",
    "explanation": "接続詞 though「～だけれども（譲歩）」。have a little fever「少し熱がある」。",
    "repeated": true
  },
  {
    "no": 340,
    "sourceNo": 40,
    "level": 1,
    "japanese": "わたしの知る限りでは彼は正直だ。",
    "english": "As far as I know, he is honest.",
    "explanation": "as far as I know「私の知る限りでは」。",
    "repeated": true
  },
  {
    "no": 341,
    "sourceNo": 41,
    "level": 1,
    "japanese": "彼はわたしを見るやいなや逃げ出した。",
    "english": "As soon as he saw me, he ran away.",
    "explanation": "as soon as＋S＋V「～するやいなや」。run away「逃げ出す」。",
    "repeated": true
  },
  {
    "no": 342,
    "sourceNo": 42,
    "level": 1,
    "japanese": "彼はフランス語と同様にドイツ語も話す。",
    "english": "He speaks German as well as French.",
    "explanation": "B as well as A「Aと同様にBも」。",
    "repeated": true
  },
  {
    "no": 343,
    "sourceNo": 43,
    "level": 1,
    "japanese": "わたしたちは雨のために外出しなかった。",
    "english": "We didn't go out because of the rain.",
    "explanation": "because of＋名詞（句）「～のために」（接続詞 because との使い分けに注意）。",
    "repeated": true
  },
  {
    "no": 344,
    "sourceNo": 44,
    "level": 1,
    "japanese": "彼はフランス語もドイツ語も話す。",
    "english": "He speaks both French and German.",
    "explanation": "both A and B「AもBも両方」。",
    "repeated": true
  },
  {
    "no": 345,
    "sourceNo": 45,
    "level": 1,
    "japanese": "君か彼のどちらかが行かなければならない。",
    "english": "Either you or he has to go.",
    "explanation": "either A or B「AかBのどちらか」。動詞は B（he）に一致して has to go。",
    "repeated": true
  },
  {
    "no": 346,
    "sourceNo": 46,
    "level": 1,
    "japanese": "とても暑かったので眠れなかった。",
    "english": "It was so hot that I could not sleep.",
    "explanation": "so＋形容詞＋that＋S＋could not ...「とても～だったので…できなかった」。",
    "repeated": true
  },
  {
    "no": 347,
    "sourceNo": 47,
    "level": 1,
    "japanese": "できるだけたくさん本を読みなさい。",
    "english": "Read as many books as you can.",
    "explanation": "as＋many＋複数名詞＋as＋S＋can「できるだけ多くの～」。",
    "repeated": true
  },
  {
    "no": 348,
    "sourceNo": 48,
    "level": 1,
    "japanese": "彼女はいつものように遅れてきた。",
    "english": "She came late as usual.",
    "explanation": "as usual「いつものように」。",
    "repeated": true
  },
  {
    "no": 349,
    "sourceNo": 49,
    "level": 1,
    "japanese": "３０人以上の人々がそのパーティーに来た。",
    "english": "More than 30 people came to the party.",
    "explanation": "more than＋数詞「～より多くの、～以上の」。",
    "repeated": true
  },
  {
    "no": 350,
    "sourceNo": 50,
    "level": 1,
    "japanese": "彼女はもうそこには住んでいない。",
    "english": "She doesn't live there any more.",
    "explanation": "not ... any more「もはや～ない」（＝ no more）。",
    "repeated": true
  },
  {
    "no": 351,
    "sourceNo": 51,
    "level": 1,
    "japanese": "わたしはいつもより早く起きた。",
    "english": "I got up earlier than usual.",
    "explanation": "比較級＋than usual「いつもより～」。",
    "repeated": true
  },
  {
    "no": 352,
    "sourceNo": 52,
    "level": 1,
    "japanese": "彼女のお母さんはアメリカ人にちがいない。",
    "english": "Her mother must be an American.",
    "explanation": "助動詞 must「～に違いない（強い推量）」。",
    "repeated": true
  },
  {
    "no": 353,
    "sourceNo": 53,
    "level": 1,
    "japanese": "あした雨ならばそこに行かなくてもいいよ。",
    "english": "You need not go there if it rains tomorrow.",
    "explanation": "助動詞 need not＋動詞の原形「～する必要はない（＝ don't have to）」。",
    "repeated": true
  },
  {
    "no": 354,
    "sourceNo": 54,
    "level": 1,
    "japanese": "わたしはその川を泳いで渡ることができた。",
    "english": "I was able to swim across the river.",
    "explanation": "was able to＋動詞の原形「（実際に）～することができた」（1回の実現には could ではなく was able to を使う）。",
    "repeated": true
  },
  {
    "no": 355,
    "sourceNo": 55,
    "level": 1,
    "japanese": "早く家に帰ったほうがよい。",
    "english": "You had better go home early.",
    "explanation": "had better＋動詞の原形「～したほうがよい」。",
    "repeated": true
  },
  {
    "no": 356,
    "sourceNo": 56,
    "level": 1,
    "japanese": "これはわたしが今までに見た最も大きな飛行機です。",
    "english": "This is the biggest plane I have ever seen.",
    "explanation": "最上級＋(that) S have ever＋過去分詞「Sが今までに～した中で最も…」。",
    "repeated": true
  },
  {
    "no": 357,
    "sourceNo": 57,
    "level": 1,
    "japanese": "彼女は音楽を学びにオーストリアへ行く決心をした。",
    "english": "She decided to go to Austria to study music.",
    "explanation": "decide to＋動詞の原形「～する決心をする」。to study music は不定詞の副詞的用法（目的）。",
    "repeated": true
  },
  {
    "no": 358,
    "sourceNo": 58,
    "level": 1,
    "japanese": "わたしの夢は貧しい人々を助けるためにボランティアとして働くことです。",
    "english": "My dream is to work as a volunteer to help poor people.",
    "explanation": "不定詞の名詞的用法（be動詞の補語：is to work ...）＋目的（to help ...）。",
    "repeated": true
  },
  {
    "no": 359,
    "sourceNo": 59,
    "level": 1,
    "japanese": "あなたがたにとって，本をたくさん読むことはとても重要です。",
    "english": "It is very important for you to read a lot of books.",
    "explanation": "形式主語構文（It is＋形容詞＋for＋人＋to不定詞）「人にとって～することは…だ」。",
    "repeated": true
  },
  {
    "no": 360,
    "sourceNo": 60,
    "level": 1,
    "japanese": "このコーヒーはとても熱くてわたしには飲めません。",
    "english": "This coffee is too hot for me to drink.",
    "explanation": "too＋形容詞＋for＋人＋to不定詞「～すぎて人にとって…できない」。",
    "repeated": true
  },
  {
    "no": 361,
    "sourceNo": 61,
    "level": 1,
    "japanese": "彼女は母親の手伝いができる年齢です。",
    "english": "She is old enough to help her mother.",
    "explanation": "形容詞＋enough＋to不定詞「～できるほど十分…だ」。",
    "repeated": true
  },
  {
    "no": 362,
    "sourceNo": 62,
    "level": 1,
    "japanese": "ぼくはこの本が買えるだけのお金をもっている。",
    "english": "I have enough money to buy this book.",
    "explanation": "enough＋名詞＋to不定詞「～できるだけ十分な…」。",
    "repeated": true
  },
  {
    "no": 363,
    "sourceNo": 63,
    "level": 1,
    "japanese": "多くの母親が息子にもっと勉強して欲しいと思っています。",
    "english": "A lot of mothers want their sons to study more.",
    "explanation": "want＋O＋to不定詞「Oに～してほしい」。",
    "repeated": true
  },
  {
    "no": 364,
    "sourceNo": 64,
    "level": 1,
    "japanese": "昨夜は暑すぎて眠れなかった。",
    "english": "It was too hot to sleep last night.",
    "explanation": "too＋形容詞＋to不定詞「～すぎて…できない」。",
    "repeated": true
  },
  {
    "no": 365,
    "sourceNo": 65,
    "level": 1,
    "japanese": "きょうの午後，釣りに行かないか。",
    "english": "How about going fishing this afternoon?",
    "explanation": "How about＋動名詞?「～してはどうですか（提案）」。go＋-ing。",
    "repeated": true
  },
  {
    "no": 366,
    "sourceNo": 66,
    "level": 1,
    "japanese": "わたしを夕食に招待してくれてありがとう。",
    "english": "Thank you for inviting me to the dinner.",
    "explanation": "thank＋人＋for＋動名詞「～してくれてありがとう」。",
    "repeated": true
  },
  {
    "no": 367,
    "sourceNo": 67,
    "level": 1,
    "japanese": "この動物は英語で何と呼びますか。",
    "english": "What do you call this animal in English?",
    "explanation": "call＋A＋B の疑問文（What do you call A in English?）「英語でAを何と呼びますか」。",
    "repeated": true
  },
  {
    "no": 368,
    "sourceNo": 68,
    "level": 1,
    "japanese": "彼女は８月１０日に生まれた。",
    "english": "She was born on August 10th.",
    "explanation": "be born on＋日付「（月日）に生まれる」。",
    "repeated": true
  },
  {
    "no": 369,
    "sourceNo": 69,
    "level": 1,
    "japanese": "その部屋は子供たちでいっぱいだった。",
    "english": "The room was filled with children.",
    "explanation": "be filled with ...「～でいっぱいである」。",
    "repeated": true
  },
  {
    "no": 370,
    "sourceNo": 70,
    "level": 1,
    "japanese": "彼はそのプレゼントに喜んだ。",
    "english": "He was pleased with the present.",
    "explanation": "be pleased with ...「～に喜ぶ」。",
    "repeated": true
  },
  {
    "no": 371,
    "sourceNo": 71,
    "level": 1,
    "japanese": "あなたは以前，私の母に京都駅で会ったことがありますか。",
    "english": "Have you seen my mother at Kyoto Station before?",
    "explanation": "現在完了形（経験：Have you seen ... before?）「以前に～に会ったことがありますか」。",
    "repeated": true
  },
  {
    "no": 372,
    "sourceNo": 72,
    "level": 1,
    "japanese": "そのランナーはできるだけ速く走った。",
    "english": "The runner ran as fast as he could.",
    "explanation": "as＋原級＋as＋S＋can/could「できるだけ～」。過去時制に合わせて could を用いる。",
    "repeated": true
  },
  {
    "no": 373,
    "sourceNo": 73,
    "level": 1,
    "japanese": "来週の日曜日，晴れたらピクニックへ行こう。",
    "english": "Let's go on a picnic if it is fine next Sunday.",
    "explanation": "時・条件を表す副詞節（if節）の中では、未来のことでも現在形（is）を用いる。",
    "repeated": true
  },
  {
    "no": 374,
    "sourceNo": 74,
    "level": 1,
    "japanese": "大阪は日本で最も大きい都市の１つです。",
    "english": "Osaka is one of the biggest cities in Japan.",
    "explanation": "one of the＋最上級＋複数名詞「最も～な…の1つ」。複数名詞 cities に注意。",
    "repeated": true
  },
  {
    "no": 375,
    "sourceNo": 75,
    "level": 1,
    "japanese": "あなたは彼女がいつ帰ってくるか知ってますか。",
    "english": "Do you know when she will come back?",
    "explanation": "間接疑問文（疑問詞＋S＋V）。「いつ帰ってくるか」は未来の内容なので will come back とする。",
    "repeated": true
  },
  {
    "no": 376,
    "sourceNo": 76,
    "level": 1,
    "japanese": "あなたはあそこで遊んでいる女の子を知っていますか。",
    "english": "Do you know the girl playing over there?",
    "explanation": "現在分詞の形容詞的用法（playing over there が the girl を後置修飾）。",
    "repeated": true
  },
  {
    "no": 377,
    "sourceNo": 77,
    "level": 1,
    "japanese": "タケシはこのクラスの他のどの生徒よりも速く走りました。",
    "english": "Takeshi ran faster than any other student in this class.",
    "explanation": "比較級＋than any other＋単数名詞「他のどの～よりも…」（最上級相当表現）。",
    "repeated": true
  },
  {
    "no": 378,
    "sourceNo": 78,
    "level": 1,
    "japanese": "宏美は正直なだけでなく親切でもある。",
    "english": "Hiromi is not only honest but also kind.",
    "explanation": "not only A but also B「AだけでなくBも」。",
    "repeated": true
  },
  {
    "no": 379,
    "sourceNo": 79,
    "level": 1,
    "japanese": "一緒に川に泳ぎに行きませんか。",
    "english": "Why don't we go swimming in the river?",
    "explanation": "Why don't we＋動詞の原形?「一緒に～しませんか」。go＋-ing「～しに行く」。",
    "repeated": true
  },
  {
    "no": 380,
    "sourceNo": 80,
    "level": 2,
    "japanese": "試合はまさに始まろうとしている。",
    "english": "The game is about to start.",
    "explanation": "be about to＋動詞の原形「まさに～しようとしている」。",
    "repeated": true
  },
  {
    "no": 381,
    "sourceNo": 81,
    "level": 2,
    "japanese": "日曜日ごとにキャンプへ行ったものだ。",
    "english": "I used to go camping every Sunday.",
    "explanation": "used to＋動詞の原形「（以前はよく）～したものだ（過去の習慣）」。go＋-ing。",
    "repeated": true
  },
  {
    "no": 382,
    "sourceNo": 82,
    "level": 2,
    "japanese": "わたしの父が亡くなってから５年になります。",
    "english": "My father has been dead for five years.",
    "explanation": "has been dead for＋期間「亡くなってから～年になる」（状態を表す形容詞 dead を使う）。",
    "repeated": true
  },
  {
    "no": 383,
    "sourceNo": 83,
    "level": 2,
    "japanese": "わたしの祖父が亡くなって３年になります。",
    "english": "Three years have passed since my grandfather died.",
    "explanation": "期間＋have passed since＋S＋過去形「～してから…年になる」。",
    "repeated": true
  },
  {
    "no": 384,
    "sourceNo": 84,
    "level": 2,
    "japanese": "ここには見るべきおもしろいものは何もありません。",
    "english": "There is nothing interesting to see here.",
    "explanation": "nothing＋形容詞＋to不定詞「～すべき…なものは何もない」（-thing は形容詞を後ろに置く）。",
    "repeated": true
  },
  {
    "no": 385,
    "sourceNo": 85,
    "level": 2,
    "japanese": "その貧しい家族には住む家がありません。",
    "english": "The poor family has no house to live in.",
    "explanation": "不定詞の形容詞的用法（house to live in）。live in a house の関係なので末尾に in が必要。",
    "repeated": true
  },
  {
    "no": 386,
    "sourceNo": 86,
    "level": 2,
    "japanese": "外国に住むのが外国語を習う最善の方法だ。",
    "english": "To live abroad is the best way to learn a foreign language.",
    "explanation": "不定詞の名詞的用法が主語（To live abroad ...）。the best way to ... は形容詞的用法。",
    "repeated": true
  },
  {
    "no": 387,
    "sourceNo": 87,
    "level": 2,
    "japanese": "彼は親切にもわたしたちを助けてくれた。",
    "english": "He was kind enough to help us.",
    "explanation": "be＋形容詞＋enough to不定詞「親切にも～してくれる」。",
    "repeated": true
  },
  {
    "no": 388,
    "sourceNo": 88,
    "level": 2,
    "japanese": "わたしは医者になる決心をした。",
    "english": "I made up my mind to be a doctor.",
    "explanation": "make up one's mind to＋動詞の原形「～する決心をする」。",
    "repeated": true
  },
  {
    "no": 389,
    "sourceNo": 89,
    "level": 2,
    "japanese": "あなたにパーティーに来ていただきたい。",
    "english": "I would like you to come to the party.",
    "explanation": "would like＋O＋to不定詞「Oに～していただきたい」。",
    "repeated": true
  },
  {
    "no": 390,
    "sourceNo": 90,
    "level": 2,
    "japanese": "その本を２日で読み終えたそうですね。",
    "english": "I hear you finished reading the book in two days.",
    "explanation": "finish＋動名詞（finished reading）「～し終える」。I hear (that) ...「～だそうだ」。",
    "repeated": true
  },
  {
    "no": 391,
    "sourceNo": 91,
    "level": 2,
    "japanese": "彼は２時間話し続けた。",
    "english": "He went on speaking for two hours.",
    "explanation": "go on＋動名詞「～し続ける」。",
    "repeated": true
  },
  {
    "no": 392,
    "sourceNo": 92,
    "level": 2,
    "japanese": "わたしたちは嵐と遭遇した。",
    "english": "We were caught in a storm.",
    "explanation": "be caught in ...「（嵐・雨などに）遭う」。",
    "repeated": true
  },
  {
    "no": 393,
    "sourceNo": 93,
    "level": 2,
    "japanese": "向こうを走っているあの少年と彼の犬たちを見なさい。",
    "english": "Look at the boy and his dogs that are running over there.",
    "explanation": "先行詞が「人＋動物（the boy and his dogs）」のとき、関係代名詞は that を用いる。",
    "repeated": true
  },
  {
    "no": 394,
    "sourceNo": 94,
    "level": 2,
    "japanese": "毎朝誰が朝食を作るのか私に教えてください。",
    "english": "Please tell me who cooks breakfast every morning.",
    "explanation": "間接疑問文（疑問詞＋V...）。who が主語を兼ねるため who cooks の語順になる。",
    "repeated": true
  },
  {
    "no": 395,
    "sourceNo": 95,
    "level": 2,
    "japanese": "その花は英語で何というのですか。",
    "english": "What is the flower called in English?",
    "explanation": "受動態の疑問文（What is ... called in English?）「～は英語で何と呼ばれますか」。",
    "repeated": true
  },
  {
    "no": 396,
    "sourceNo": 96,
    "level": 2,
    "japanese": "このウェブサイトを見れば，どこでその靴が買えるかわかりますよ。",
    "english": "This website will tell you where to buy the shoes.",
    "explanation": "無生物主語（This website will tell you ...）。疑問詞＋to不定詞（where to buy ...）「どこで買うべきか」。",
    "repeated": true
  },
  {
    "no": 397,
    "sourceNo": 97,
    "level": 2,
    "japanese": "郵便局へ行く道を教えていただけませんか。",
    "english": "Would you tell me the way to the post office?",
    "explanation": "Would you tell me ...?「～を教えていただけませんか」。the way to ...「～への道」。",
    "repeated": true
  },
  {
    "no": 398,
    "sourceNo": 98,
    "level": 2,
    "japanese": "おばさんからの手紙を読んで彼女はうれしかった。",
    "english": "The letter from her aunt made her happy.",
    "explanation": "make＋O＋形容詞（made her happy）「Oを幸せな気分にする」。",
    "repeated": true
  },
  {
    "no": 399,
    "sourceNo": 99,
    "level": 2,
    "japanese": "母は私に犬の世話をするように頼んだ。",
    "english": "My mother asked me to look after the dog.",
    "explanation": "ask＋O＋to不定詞「Oに～するよう頼む」。look after ...「～の世話をする」。",
    "repeated": true
  },
  {
    "no": 400,
    "sourceNo": 100,
    "level": 2,
    "japanese": "メアリーは持っていたお金をみんな使ってしまった。",
    "english": "Mary spent all the money that she had.",
    "explanation": "all the money (that) she had（先行詞に all があるため関係代名詞は that を用いる）。",
    "repeated": true
  }
];
