// TOEIC Part 5 風：短文穴埋め（全40問・解き方のコツ付き）
const PART5 = [
  // 品詞問題（TOEIC最頻出！）
  { id: "p5_1", tag: "品詞", q: "Please read the instructions (　　) before using the machine.", choices: ["carefully", "careful", "care", "caring"], ans: 0, exp: "文全体（read）を修飾する副詞が必要。語尾が -ly の carefully が正解！" },
  { id: "p5_2", tag: "品詞", q: "Ms. Sato gave a very (　　) presentation at the meeting.", choices: ["impressive", "impress", "impressively", "impression"], ans: 0, exp: "名詞 presentation の前には形容詞（-ive）を置きます。" },
  { id: "p5_3", tag: "品詞", q: "We apologize for the (　　) of your delivery.", choices: ["delay", "delayed", "delaying", "delays"], ans: 0, exp: "the と of の間には名詞が入ります（the delay of 〜）。" },
  { id: "p5_4", tag: "品詞", q: "The new software will make our work much more (　　).", choices: ["efficient", "efficiency", "efficiently", "efficiencies"], ans: 0, exp: "make + O + 形容詞（〜を…にする）の形。形容詞 efficient が正解！" },
  { id: "p5_5", tag: "品詞", q: "Thank you for your quick (　　) to our e-mail.", choices: ["response", "respond", "responsive", "responsively"], ans: 0, exp: "形容詞 quick の後ろには名詞（response）が来ます。" },
  { id: "p5_6", tag: "品詞", q: "All visitors must wear a badge for (　　) reasons.", choices: ["security", "secure", "securely", "secured"], ans: 0, exp: "security reasons（安全上の理由）はTOEIC超定番の複合名詞！" },
  { id: "p5_7", tag: "品詞", q: "The store is (　　) located near the central station.", choices: ["conveniently", "convenient", "convenience", "conveniences"], ans: 0, exp: "過去分詞 located を修飾するので副詞 conveniently（便利な場所に位置して）。" },
  { id: "p5_8", tag: "品詞", q: "Customer (　　) is very important to our company.", choices: ["satisfaction", "satisfy", "satisfied", "satisfactory"], ans: 0, exp: "主語になる名詞が必要。-tion で終わる satisfaction（満足）が正解！" },
  { id: "p5_9", tag: "品詞", q: "Mr. Kim is a (　　) manager with ten years of experience.", choices: ["reliable", "rely", "reliably", "reliability"], ans: 0, exp: "名詞 manager の前には形容詞（-able：reliable 頼りになる）。" },
  { id: "p5_10", tag: "品詞", q: "The company (　　) opened a new branch in Fukuoka.", choices: ["recently", "recent", "recency", "more recent"], ans: 0, exp: "動詞 opened を修飾する副詞 recently（最近）が入ります。" },

  // 前置詞 vs 接続詞（TOEIC頻出ひっかけ！）
  { id: "p5_11", tag: "前置詞/接続詞", q: "Please turn off your phone (　　) the movie.", choices: ["during", "while", "when", "since"], ans: 0, exp: "後ろが名詞（the movie）だけなら前置詞 during！while/when は後ろに「主語＋動詞」が必要。" },
  { id: "p5_12", tag: "前置詞/接続詞", q: "The flight was canceled (　　) the heavy snow.", choices: ["because of", "because", "although", "while"], ans: 0, exp: "後ろが名詞（the heavy snow）なので because of（〜のせいで）。because の後ろは文。" },
  { id: "p5_13", tag: "前置詞/接続詞", q: "(　　) it was raining, many people came to the event.", choices: ["Although", "Despite", "During", "Because of"], ans: 0, exp: "後ろが文（it was raining）なので接続詞 Although（〜だけれども）。Despite の後ろは名詞。" },
  { id: "p5_14", tag: "前置詞/接続詞", q: "Please submit the form (　　) 5:00 P.M. today.", choices: ["by", "until", "on", "for"], ans: 0, exp: "「5時までに（期限）」は by！「ずっと5時まで（継続）」の until と使い分けよう。" },
  { id: "p5_15", tag: "前置詞/接続詞", q: "The cafe stays open (　　) 10:00 P.M. on weekends.", choices: ["until", "by", "since", "at"], ans: 0, exp: "「10時までずっと開いている（継続）」なので until が正解！" },
  { id: "p5_16", tag: "前置詞/接続詞", q: "You can reach us (　　) phone or e-mail.", choices: ["by", "with", "in", "on"], ans: 0, exp: "手段を表すときは by（by phone / by e-mail / by train）。" },
  { id: "p5_17", tag: "前置詞/接続詞", q: "Please let me know (　　) you need any help.", choices: ["if", "during", "despite", "for"], ans: 0, exp: "後ろが文（you need any help）で「もし〜なら」なので if。" },
  { id: "p5_18", tag: "前置詞/接続詞", q: "The workshop will be held (　　) May 15.", choices: ["on", "in", "at", "to"], ans: 0, exp: "特定の日付（May 15）や曜日の前には on を使います。" },

  // 代名詞・動詞の形・時制
  { id: "p5_19", tag: "代名詞", q: "Ms. Chen designed the new logo by (　　).", choices: ["herself", "her", "she", "hers"], ans: 0, exp: "by oneself で「ひとりで・自力で」。Ms. Chen（女性）なので herself。" },
  { id: "p5_20", tag: "代名詞", q: "Please bring (　　) employee ID card to the seminar.", choices: ["your", "you", "yours", "yourself"], ans: 0, exp: "後ろの名詞（employee ID card）を修飾する所有格 your。" },
  { id: "p5_21", tag: "時制", q: "Mr. Park (　　) for this company since 2018.", choices: ["has worked", "works", "worked", "will work"], ans: 0, exp: "since 2018（2018年からずっと）は現在完了 has worked の目印！" },
  { id: "p5_22", tag: "時制", q: "The new store (　　) next Saturday at 10:00 A.M.", choices: ["will open", "opened", "has opened", "opening"], ans: 0, exp: "next Saturday（来週の土曜日）なので未来形 will open。" },
  { id: "p5_23", tag: "受け身", q: "All orders are (　　) within two business days.", choices: ["shipped", "ship", "shipping", "ships"], ans: 0, exp: "「注文は発送される」は受け身（are + 過去分詞 shipped）。" },
  { id: "p5_24", tag: "動名詞/不定詞", q: "We look forward to (　　) you at the party.", choices: ["seeing", "see", "saw", "seen"], ans: 0, exp: "look forward to の to は前置詞！後ろは必ず 〜ing（seeing）にします。" },
  { id: "p5_25", tag: "動名詞/不定詞", q: "Please remember (　　) the lights before leaving.", choices: ["to turn off", "turning off", "turn off", "turned off"], ans: 0, exp: "「これから〜するのを覚えておく」は remember to + 動詞の原形。" },
  { id: "p5_26", tag: "比較", q: "This year's sales are much (　　) than last year's.", choices: ["higher", "high", "highest", "more high"], ans: 0, exp: "than があるので比較級 higher。much は比較級を強調（「ずっと高い」）。" },
  { id: "p5_27", tag: "関係詞", q: "The person (　　) called you left a message.", choices: ["who", "which", "where", "what"], ans: 0, exp: "先行詞が人（The person）なので who を使います。" },
  { id: "p5_28", tag: "語法", q: "Neither Ken (　　) Lisa can attend the meeting today.", choices: ["nor", "or", "and", "but"], ans: 0, exp: "neither A nor B（AもBも〜ない）はTOEIC頻出のペア表現！" },
  { id: "p5_29", tag: "語法", q: "Both the hotel (　　) the restaurant were very clean.", choices: ["and", "or", "nor", "but"], ans: 0, exp: "both A and B（AもBも両方）の定番ペア。" },
  { id: "p5_30", tag: "語法", q: "The meeting was (　　) long that everyone got tired.", choices: ["so", "such", "very", "too"], ans: 0, exp: "so + 形容詞 + that ...（とても〜なので…）の構文。" },

  // ビジネス語彙（意味で選ぶ問題）
  { id: "p5_31", tag: "語彙", q: "Could you (　　) our dinner reservation for 7:00 P.M.?", choices: ["confirm", "attend", "apply", "retire"], ans: 0, exp: "confirm a reservation（予約を確認する）は定番フレーズ。" },
  { id: "p5_32", tag: "語彙", q: "Please keep your (　　) if you want to return the item.", choices: ["receipt", "recipe", "salary", "budget"], ans: 0, exp: "返品に必要なのは receipt（レシート）。recipe（レシピ）とのひっかけに注意！" },
  { id: "p5_33", tag: "語彙", q: "The concert was (　　) until next month because of the typhoon.", choices: ["postponed", "attached", "hired", "replied"], ans: 0, exp: "until next month（来月まで）とつながるのは postponed（延期された）。" },
  { id: "p5_34", tag: "語彙", q: "This coupon is (　　) only at our Tokyo stores.", choices: ["valid", "crowded", "empty", "nervous"], ans: 0, exp: "クーポンやチケットが「有効な」は valid。" },
  { id: "p5_35", tag: "語彙", q: "I'm sorry, but Ms. Suzuki is not (　　) right now.", choices: ["available", "annual", "direct", "domestic"], ans: 0, exp: "電話応対の超定番「いま手が空いていません／対応できません」＝ not available。" },
  { id: "p5_36", tag: "語彙", q: "We offer a 10% (　　) to students with a valid ID.", choices: ["discount", "delay", "deadline", "document"], ans: 0, exp: "10% discount（10%割引）。" },
  { id: "p5_37", tag: "語彙", q: "Please (　　) the sales report to your e-mail.", choices: ["attach", "board", "commute", "depart"], ans: 0, exp: "メールにファイルを「添付する」は attach。" },
  { id: "p5_38", tag: "語彙", q: "Free parking is provided for all hotel (　　).", choices: ["guests", "budgets", "routes", "notices"], ans: 0, exp: "ホテルの宿泊客は guests。" },
  { id: "p5_39", tag: "語彙", q: "Please (　　) us immediately if the package does not arrive.", choices: ["contact", "cancel", "approve", "retire"], ans: 0, exp: "「すぐに連絡してください」は contact us immediately。" },
  { id: "p5_40", tag: "語彙", q: "The museum is within walking (　　) of the station.", choices: ["distance", "direction", "detail", "department"], ans: 0, exp: "within walking distance（徒歩圏内）はTOEIC超頻出表現！" }
];
