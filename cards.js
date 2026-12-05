// Edition 22 card names and artwork, with background and modern readings for this deck.
const runeCards = [
  {
    "id": "01",
    "rune": "ᚠ",
    "english": "Fehu",
    "chinese": "財富",
    "artwork": "cards/01.webp",
    "keywords": [
      "財富",
      "流通",
      "慷慨"
    ],
    "meaning": "財富",
    "interpretation": "盤點手上的金錢、時間與能力，把資源用在能持續產生價值的地方。",
    "reversed": "擔心匱乏時，容易緊抓資源或用消費換取安心。先弄清楚實際有多少、能花多少。",
    "description": "粉色花樹下，一位銀髮女子一手托著白色幼獸的下巴，一手輕撫牠的額頭。",
    "background": "古英語符文詩將財富寫成人人可得的慰藉，也提醒有餘裕的人與他人分享。",
    "scholarship": {
      "transliteration": "f",
      "name": "Feoh",
      "verse": "財富使眾人安穩，有餘的人應當分贈。",
      "note": "ᚠ 在古弗薩克字母中代表 f 音。學者比對古英語 feoh 與古諾斯語 fé，推定 Fehu 的早期名稱有「牲畜」或「財產」之意。古英語符文詩從擁有寫到分享，將財富視為能使自己安穩、也能扶助別人的資源。",
      "tradition": "古英語符文詩"
    }
  },
  {
    "id": "02",
    "rune": "ᚢ",
    "english": "Uruz",
    "chinese": "力量",
    "artwork": "cards/02.webp",
    "keywords": [
      "力量",
      "韌性",
      "節制"
    ],
    "meaning": "力量",
    "interpretation": "你已有推動局面的力量。用穩定的步調投入最重要的一件事，讓體力跟得上意志。",
    "reversed": "用力過猛和遲遲不敢用力，都可能耗掉同一份力氣。先把負荷調到能長久承受的程度。",
    "description": "巨大的白色長角牛立在霧谷高處，一位銀髮女子從山徑上抬頭仰望。",
    "background": "古英語詩中的野牛有高昂的雙角，在荒野中顯得勇猛而難以馴服。",
    "scholarship": {
      "transliteration": "u",
      "name": "Ur",
      "verse": "野牛高舉雙角，在荒原上以角相搏。",
      "note": "古英語符文詩的 Ur 是一頭以雙角迎敵的野牛，冰島符文詩的 Úr 卻寫從雲中落下的雨。兩首詩為各自傳統中的 u 音符文留下不同意象。本牌取野牛的畫面來表現力量。",
      "tradition": "古英語符文詩"
    }
  },
  {
    "id": "03",
    "rune": "ᚦ",
    "english": "Thurisaz",
    "chinese": "荊棘",
    "artwork": "cards/03.webp",
    "keywords": [
      "界線",
      "防衛",
      "警覺"
    ],
    "meaning": "荊棘",
    "interpretation": "在答應或反擊之前先停一下。看清楚威脅在哪裡，再決定要設下哪一道界線。",
    "reversed": "防備過頭時，提醒也容易聽成攻擊。回到事情本身，再決定是否需要回應。",
    "description": "一位銀髮女子身著酒紅外套，指尖提起一段帶刺的細枝，側臉映在深色花叢間。",
    "background": "古英語詩以刺傷手的荊棘寫這一符文，北歐符文詩則保留了巨人意象。兩者都帶著接近危險的張力。",
    "scholarship": {
      "transliteration": "þ",
      "name": "Þorn",
      "verse": "棘刺銳利，伸手便會受傷。",
      "note": "ᚦ 常用拉丁字母 þ 轉寫，可以想成英語 thin 開頭的音。古英語符文詩稱它為 Þorn，意為荊棘，北歐符文詩的 Þurs 則指巨人。牌名取自尖刺觸手即傷的意象。",
      "tradition": "古英語符文詩"
    }
  },
  {
    "id": "04",
    "rune": "ᚨ",
    "english": "Ansuz",
    "chinese": "信使",
    "artwork": "cards/04.webp",
    "keywords": [
      "訊息",
      "言語",
      "傾聽"
    ],
    "meaning": "信使",
    "interpretation": "留意對話、書信或建議裡真正有用的訊息。重要的話說明白，也給對方確認的空間。",
    "reversed": "訊息可能在轉述時走樣。回頭查問原話與來處，再作判斷。",
    "description": "月下的紫藍花架旁，一位銀髮女子俯身與一隻白鳥對望。",
    "background": "古英語詩把相應符文連到言語的源頭。牌中的「信使」延伸了話語從一人傳到另一人的意象。",
    "scholarship": {
      "transliteration": "a",
      "name": "Ōs",
      "verse": "口是言語的源頭，也是智慧的支柱。",
      "note": "ᚨ 在古弗薩克中通常代表 a 音。古英語符文詩的 Ōs 有不同讀法，英譯者 Bruce Dickins 將它理解為「口」。這一讀法從說話的起點寫到言語如何傳遞智慧，也呼應了本牌的「信使」。",
      "tradition": "古英語符文詩"
    }
  },
  {
    "id": "05",
    "rune": "ᚱ",
    "english": "Raidho",
    "chinese": "旅程",
    "artwork": "cards/05.webp",
    "keywords": [
      "旅程",
      "節奏",
      "方向"
    ],
    "meaning": "旅程",
    "interpretation": "行程、合作或人生轉換需要明確的方向，也需要可維持的速度。先把眼前的一段路走穩。",
    "reversed": "計畫卡住時，檢查路線與時機。重新安排次序，比一味趕路更能解決問題。",
    "description": "一位銀髮女子握著韁繩，坐在銀色馬車上，兩匹白馬拉著車穿過紫藤垂落的山徑。",
    "background": "古英語詩寫騎馬這件事，在室內說來輕鬆，真正走上長路才知道其中的辛苦。",
    "scholarship": {
      "transliteration": "r",
      "name": "Rād",
      "verse": "在廳堂裡說騎行容易，真正跨上馬背才見膽量。",
      "note": "古英語 rād 指騎行。詩先寫坐在廳堂裡談騎行何其容易，再把人帶上真正的道路。騎者上了馬，才知道這段路有多長，又需要多少膽量。",
      "tradition": "古英語符文詩",
      "related": "gripsholm"
    }
  },
  {
    "id": "06",
    "rune": "ᚲ",
    "english": "Kauno",
    "chinese": "火炬",
    "artwork": "cards/06.webp",
    "keywords": [
      "火炬",
      "洞察",
      "技藝"
    ],
    "meaning": "火炬",
    "interpretation": "把模糊的想法帶到光下。一次小規模的試作，能讓你看見該修正的細節。",
    "reversed": "靈感受阻時，縮小目標或換個方法。先照亮一小塊地方，就有下一步。",
    "description": "一位銀髮女子背向觀者坐在桌前，將細長的火種伸向黃銅提燈。",
    "background": "古英語詩的 Cen 是室內照明的火炬，北歐同源符文詩另有潰瘍意象。這副牌取火炬照亮暗處的一面。",
    "scholarship": {
      "transliteration": "k",
      "name": "Cēn",
      "verse": "火炬明亮，在首領聚坐的廳堂中燃燒。",
      "note": "古英語符文詩的 Cēn 照見廳堂裡的火光。北歐符文詩的 Kaun 則以潰瘍為意象。這張牌沿用 Kauno 之名，畫面和牌名「火炬」取自古英語詩裡照亮室內的火把。",
      "tradition": "古英語符文詩"
    }
  },
  {
    "id": "07",
    "rune": "ᚷ",
    "english": "Gebo",
    "chinese": "禮物",
    "artwork": "cards/07.webp",
    "keywords": [
      "贈與",
      "互惠",
      "承諾"
    ],
    "meaning": "禮物",
    "interpretation": "接受或給出一份善意時，留意彼此的意願。清楚的承諾能讓交換成為長久的信任。",
    "reversed": null,
    "description": "花影之中，一雙手遞來繫著粉色緞帶的小盒，一位銀髮女子伸手承接。",
    "background": "古英語詩以贈禮寫慷慨、體面，以及人在缺乏時得到的扶助。",
    "scholarship": {
      "transliteration": "g",
      "name": "Gyfu",
      "verse": "贈禮帶來榮譽，也扶助一無所有的人。",
      "note": "學者比對古語，推定 Gebo 的早期名稱有「贈禮」之意。古英語符文詩寫道，送禮的人獲得敬重，困頓的人則得到維持生活所需的幫助。",
      "tradition": "古英語符文詩"
    }
  },
  {
    "id": "08",
    "rune": "ᚹ",
    "english": "Wunjo",
    "chinese": "喜悅",
    "artwork": "cards/08.webp",
    "keywords": [
      "喜悅",
      "歸屬",
      "圓滿"
    ],
    "meaning": "喜悅",
    "interpretation": "眼前有值得慶祝的進展。讓成果被看見，也與一起付出的人分享。",
    "reversed": "期待中的快樂沒有如期到來時，可以先讓自己休息。辨認失落源於疲累、孤單，還是期待落差。",
    "description": "花瓣飄過成串的暖燈，一位銀髮女子閉眼仰起臉，粉色衣袖隨身姿舒展。",
    "background": "古英語詩把喜悅寫成憂苦歇息後，人得以享受安穩與充實的時刻。",
    "scholarship": {
      "transliteration": "w",
      "name": "Wynn",
      "verse": "少了憂苦，有安身之所，便能享有喜悅。",
      "note": "ᚹ 在古弗薩克中代表 w 音。與它同源的字形 ƿ 後來也出現在古英語手稿中，稱為 wynn。詩裡的喜悅來自憂苦暫歇，也來自有地方能安身。",
      "tradition": "古英語符文詩"
    }
  },
  {
    "id": "09",
    "rune": "ᚺ",
    "english": "Hagalaz",
    "chinese": "風暴",
    "artwork": "cards/09.webp",
    "keywords": [
      "冰雹",
      "變局",
      "重整"
    ],
    "meaning": "風暴",
    "interpretation": "面對突發變動，先保住要緊的事，等局勢穩定再重排計畫。",
    "reversed": null,
    "description": "藍色雨幕斜穿石橋，一位銀髮女子壓低身體頂風前行，長髮與衣襬向後揚起。",
    "background": "古英語詩描寫冰雹隨風落下，最後化成水。猛烈的景象也有消退的一刻。",
    "scholarship": {
      "transliteration": "h",
      "name": "Hægl",
      "verse": "白如穀粒的冰雹被風捲下，最後融成水。",
      "note": "古英語符文詩把冰雹比作白色穀粒。它們被風捲得四散，落下後終究化為水。短短一節詩寫盡風暴的來勢，也寫了它消退的樣子。",
      "tradition": "古英語符文詩",
      "related": "skarpaaker"
    }
  },
  {
    "id": "10",
    "rune": "ᚾ",
    "english": "Nauthiz",
    "chinese": "生存",
    "artwork": "cards/10.webp",
    "keywords": [
      "需求",
      "限制",
      "應變"
    ],
    "meaning": "生存",
    "interpretation": "區分真正的需要與一時的焦躁。先用手上能動用的資源處理最迫切的缺口。",
    "reversed": null,
    "description": "暮藍的雪山裡，一位銀髮女子蜷坐在岩壁下，石頭圍住身旁的一小簇營火。",
    "background": "古英語詩中，需求令人感到逼迫，及早留意卻可能從中得到幫助。",
    "scholarship": {
      "transliteration": "n",
      "name": "Nȳd",
      "verse": "困境壓在心頭，及早留意，也可能由此得救。",
      "note": "古英語 Nȳd 指迫切的需要，也可以指困境施加的逼迫。詩先寫心頭承受的壓力，再說及早察覺困境的人，有時能從中找到助力。本牌以「生存」承接這一轉折。",
      "tradition": "古英語符文詩"
    }
  },
  {
    "id": "11",
    "rune": "ᛁ",
    "english": "Isa",
    "chinese": "靜止",
    "artwork": "cards/11.webp",
    "keywords": [
      "冰",
      "停滯",
      "保存"
    ],
    "meaning": "靜止",
    "interpretation": "暫緩會放大風險的行動，趁局勢安靜整理資訊與資源。",
    "reversed": null,
    "description": "冰瀑圍成一座淡藍山谷。一位銀髮女子背向觀者，身影倒映在腳下的冰面。",
    "background": "古英語詩形容冰如玻璃般明亮，同時冷冽而滑溜。",
    "scholarship": {
      "transliteration": "i",
      "name": "Īs",
      "verse": "冰冷得滑腳，卻像清玻璃和珠寶一樣發亮。",
      "note": "古英語符文詩裡，霜鋪成的冰面像玻璃和寶石一樣明亮，踏上去卻極滑。把這兩種感受放在一起，便能理解「靜止」的牌名為何帶著留心腳下的意味。",
      "tradition": "古英語符文詩"
    }
  },
  {
    "id": "12",
    "rune": "ᛃ",
    "english": "Jera",
    "chinese": "豐收",
    "artwork": "cards/12.webp",
    "keywords": [
      "季節",
      "收成",
      "時機"
    ],
    "meaning": "豐收",
    "interpretation": "把結果放回整個週期看。已播下種子的事情適合持續照料，成熟的部分就可以收取。",
    "reversed": null,
    "description": "金色日光落在熟透的麥穗上，一位銀髮女子俯身整理掌中的一束麥。",
    "background": "古英語詩把好年景連到土地按時長出的果實，收穫有自己的節令。",
    "scholarship": {
      "transliteration": "j",
      "name": "Gēr",
      "verse": "大地結出明亮的果實，富人與窮人都能享有。",
      "note": "ᛃ 常以 j 轉寫，讀音可參照英語 yes 開頭的音。它的名稱與年歲有關。古英語符文詩以土地按季節結出果實的景象，把一年的循環寫成富人與窮人都能分享的收穫。",
      "tradition": "古英語符文詩"
    }
  },
  {
    "id": "13",
    "rune": "ᛇ",
    "english": "Eihwaz",
    "chinese": "異界",
    "artwork": "cards/13.webp",
    "keywords": [
      "紫杉",
      "韌性",
      "過渡"
    ],
    "meaning": "異界",
    "interpretation": "正處在舊安排已鬆動、新位置未站穩的時期。借助一項穩定的習慣，陪自己走過轉換。",
    "reversed": null,
    "description": "一位銀髮女子站在盤根錯節的巨樹旁，手指靠近樹皮，枝根另一側浮現淡紫色的霧影。",
    "background": "古英語詩寫紫杉根深而堅實，彷彿紮根大地的守護者。本牌的「異界」取其跨越階段的象徵。",
    "scholarship": {
      "transliteration": "ï",
      "name": "Ēoh",
      "verse": "紫杉粗皮深根，牢牢站在土地裡。",
      "note": "ᛇ 通常寫作 ï，早期究竟如何發音仍有不同看法。古英語符文詩寫一株根深而堅實的紫杉。本牌再從這株樹延伸出跨越階段與走向「異界」的現代解讀。",
      "tradition": "古英語符文詩"
    }
  },
  {
    "id": "14",
    "rune": "ᛈ",
    "english": "Perthro",
    "chinese": "魔法",
    "artwork": "cards/14.webp",
    "keywords": [
      "機運",
      "變化",
      "未知"
    ],
    "meaning": "魔法",
    "interpretation": "接受局勢仍有未揭露的部分。把能準備的先準備好，替意外的機會留一點空間。",
    "reversed": "資訊不足時，容易把猜測當成預兆。延後不可逆的決定，等條件更清楚。",
    "description": "紫藤垂落的溫室裡，一位銀髮女子凝視銀盆上方，粉紫花瓣沿著光跡逐漸化作蝶翼。",
    "background": "古英語詩把 Peorð 放在眾人歡聚的廳堂，字義至今未定。本牌以花瓣化蝶表現無法完全預料的轉變。",
    "scholarship": {
      "transliteration": "p",
      "name": "Peorð",
      "verse": "在宴飲的廳堂裡，戰士歡聚，Peorð 使人愉悅。",
      "note": "ᛈ 代表 p 音，古英語名稱 Peorð 的原義則至今未定。詩把它放在戰士歡聚的廳堂裡，卻沒有交代它究竟指什麼。繁中節譯保留原名，牌上的花瓣化蝶則是對未知變化的現代想像。",
      "tradition": "古英語符文詩"
    }
  },
  {
    "id": "15",
    "rune": "ᛉ",
    "english": "Algiz",
    "chinese": "守護",
    "artwork": "cards/15.webp",
    "keywords": [
      "守護",
      "警覺",
      "界線"
    ],
    "meaning": "守護",
    "interpretation": "留意身邊能提供支持的人和制度。必要時提早求援，也保留說不的空間。",
    "reversed": "若忽略了不舒服的跡象，現在適合重整界線，讓需要保護的事先得到照顧。",
    "description": "深綠色林地裡，一位銀髮女子舉著圓木盾回望，白鹿群聚在她身後。",
    "background": "古英語詩描寫沼地有一種會割傷手的草，常被拿來對讀本符文，名稱對應仍有爭議。",
    "scholarship": {
      "transliteration": "z／ʀ",
      "name": "Eolh-secg",
      "verse": "沼澤裡的草長在水中，伸手去碰便割傷皮膚。",
      "note": "ᛉ 在古弗薩克裡常寫作 z，北歐後期的相關音常用 ʀ 標記。古英語詩寫沼地裡會割傷手的草，這個草名與早期符文名稱的關係仍有爭議。本牌從草葉提醒人保持距離的意象，延伸出「守護」。",
      "tradition": "古英語符文詩"
    }
  },
  {
    "id": "16",
    "rune": "ᛊ",
    "english": "Sowilo",
    "chinese": "太陽",
    "artwork": "cards/16.webp",
    "keywords": [
      "太陽",
      "指引",
      "活力"
    ],
    "meaning": "太陽",
    "interpretation": "在局勢變得清楚時，把握最明確的方向。善用這段有精神、有把握的時間。",
    "reversed": null,
    "description": "金色日輪懸在雲端，一位銀髮女子抬起臉，伸展衣袖迎向光線。",
    "background": "古英語詩寫水手仰賴太陽的照耀，直到海上的馬，也就是船，載他們回到陸地。",
    "scholarship": {
      "transliteration": "s",
      "name": "Sigel",
      "verse": "日光是航海者的盼望，直到深海的駿馬載他們登岸。",
      "note": "古英語符文詩稱船為「深海的駿馬」。船載著人穿過水面，太陽則是航海者仰望的光，直到他們重新踏上陸地。「指引」在詩裡有一個具體的方向，就是回到岸上。",
      "tradition": "古英語符文詩",
      "related": "rok"
    }
  },
  {
    "id": "17",
    "rune": "ᛏ",
    "english": "Tiwaz",
    "chinese": "戰神",
    "artwork": "cards/17.webp",
    "keywords": [
      "提爾",
      "勇氣",
      "責任"
    ],
    "meaning": "戰神",
    "interpretation": "選擇值得承擔的立場。必要的勇氣也包括接受代價，並對自己的決定負責。",
    "reversed": "察看是否因好勝而堅持到底。若原則與行動已經背離，就重新分配力氣。",
    "description": "一位銀髮女子雙手持長劍立於雪地，豎直的劍尖與天上的星光相接。",
    "background": "北歐符文詩把這一符文與提爾相連，冰島詩稱他為獨臂的神。",
    "scholarship": {
      "transliteration": "t",
      "name": "Týr",
      "verse": "提爾是獨臂的神。",
      "note": "北歐符文詩將 ᛏ 與提爾相連，冰島詩以「獨臂的神」稱呼他。古英語的 Tir 一節則常被讀成在夜霧上循軌而行、為人引路的星光。兩個傳統分別留下神名與天上的形象。",
      "tradition": "冰島符文詩"
    }
  },
  {
    "id": "18",
    "rune": "ᛒ",
    "english": "Berkano",
    "chinese": "誕生",
    "artwork": "cards/18.webp",
    "keywords": [
      "樺樹",
      "萌芽",
      "照料"
    ],
    "meaning": "誕生",
    "interpretation": "新計畫或新關係需要有規律的照料。優先提供足夠的時間、空間與支持。",
    "reversed": "生長得慢時，先找出缺的是什麼。過度保護與過早催促，都會壓縮成長的空間。",
    "description": "林間透進陽光，一位銀髮女子屈膝蹲在土邊，看著一株剛生出兩片嫩葉的幼苗。",
    "background": "古英語詩以樺樹寫枝葉繁茂的景象，牌名「誕生」取其新生與成長的意象。",
    "scholarship": {
      "transliteration": "b",
      "name": "Beorc",
      "verse": "它的枝梢繁茂，高高的樹冠伸向天空。",
      "note": "ᛒ 的早期名稱一般被認為與樺樹有關。古英語詩裡的樹有不同讀法，Bruce Dickins 的英譯採用楊樹。繁中詩句取枝葉繁茂、樹冠向上伸展的景象，呼應「誕生」的成長意象。",
      "tradition": "古英語符文詩"
    }
  },
  {
    "id": "19",
    "rune": "ᛖ",
    "english": "Ehwaz",
    "chinese": "駿馬",
    "artwork": "cards/19.webp",
    "keywords": [
      "馬匹",
      "信任",
      "協作"
    ],
    "meaning": "駿馬",
    "interpretation": "進展仰賴彼此配合。與同行者確認步調、分工和目的地，信任會隨著每次履約累積。",
    "reversed": "若彼此的速度不一，先談清楚怎麼配合。勉強往前可能讓夥伴離得更遠。",
    "description": "一位銀髮女子騎著白馬奔過淡紫色山坡，長髮與深紫衣襬向後飛起。",
    "background": "古英語詩把馬寫成騎者的喜悅，也描寫人們在馬背上交談。",
    "scholarship": {
      "transliteration": "e",
      "name": "Eh",
      "verse": "駿馬是騎者的喜悅，也是焦躁者的慰藉。",
      "note": "ᛖ 在古弗薩克中代表 e 音，古英語符文詩以 Eh 稱呼它，寫的是令人欣喜的駿馬。名稱相近的 Ēoh 指紫杉，對應的是常寫作 ï 的 ᛇ。分清兩個字名，就能看懂「駿馬」與「異界」各自取自哪一節詩。",
      "tradition": "古英語符文詩"
    }
  },
  {
    "id": "20",
    "rune": "ᛗ",
    "english": "Mannaz",
    "chinese": "人性",
    "artwork": "cards/20.webp",
    "keywords": [
      "人群",
      "自省",
      "相依"
    ],
    "meaning": "人性",
    "interpretation": "理解自己在團體中的位置，分清能獨力完成的事和需要借助他人的事。",
    "reversed": "察覺比較或孤立感正在影響判斷。找一位可信任的人核對自己的理解。",
    "description": "一位銀髮女子將手貼上金框鏡面，鏡裡的目光與掌心都與她相對。",
    "background": "古英語詩將人寫成親族的喜悅，也提醒讀者終有分離的一天。",
    "scholarship": {
      "transliteration": "m",
      "name": "Mann",
      "verse": "人為親族帶來喜悅，但終究會彼此離別。",
      "note": "古英語符文詩先寫人與親族相聚的歡喜，接著寫每個人終將離世。把團聚與分離放在同一節裡，也讓「人性」這個題名帶出人為何珍惜彼此相伴的時間。",
      "tradition": "古英語符文詩"
    }
  },
  {
    "id": "21",
    "rune": "ᛚ",
    "english": "Laguz",
    "chinese": "流水",
    "artwork": "cards/21.webp",
    "keywords": [
      "流水",
      "直覺",
      "流向"
    ],
    "meaning": "流水",
    "interpretation": "留意情緒和直覺提示你注意哪裡，再用眼前的事實校準方向。",
    "reversed": "情緒太滿時，先回到能確認的事。等水勢緩下來，下一步會更容易辨認。",
    "description": "一位銀髮女子俯伏在岸邊，指尖碰觸碧綠溪水，水紋繞過岸石與散落的花瓣。",
    "background": "古英語詩中，乘船出海的人被浪潮撼動，手中的方向也不盡由自己掌控。",
    "scholarship": {
      "transliteration": "l",
      "name": "Lagu",
      "verse": "浪濤令人畏懼，海上的駿馬不再聽從韁繩。",
      "note": "「海上的駿馬」是古英語符文詩對船的稱呼。在「太陽」的詩中，它載人歸岸。到了這一節，相同的意象變成在浪中不聽韁繩的船，寫出人在水勢面前難以掌握方向的感受。",
      "tradition": "古英語符文詩"
    }
  },
  {
    "id": "22",
    "rune": "ᛜ",
    "english": "Ingwaz",
    "chinese": "孕育",
    "artwork": "cards/22.webp",
    "keywords": [
      "孕育",
      "蓄勢",
      "整合"
    ],
    "meaning": "孕育",
    "interpretation": "給正在成形的成果一段完整的準備期。先整合零散的材料，等條件成熟再把它帶出去。",
    "reversed": null,
    "description": "一位銀髮女子垂眼看著合攏的雙手，一抹柔光從掌中的新葉間透出。",
    "background": "古英語詩記述名為 Ing 的人物向東離去，車在身後相隨。「孕育」是本牌對內在成長的延伸。",
    "scholarship": {
      "transliteration": "ŋ",
      "name": "Ing",
      "verse": "英格最先出現在東丹人之間，後來越海而去，車輛隨行。",
      "note": "ᛜ 可用 ŋ 轉寫，讀音近似英語 sing 末尾的鼻音。古英語符文詩記下 Ing 曾出現在東丹人之間，後來越海而去。「孕育」是本牌的現代牌義，將焦點放在事物成形、即將啟程的階段。",
      "tradition": "古英語符文詩"
    }
  },
  {
    "id": "23",
    "rune": "ᛞ",
    "english": "Dagaz",
    "chinese": "黎明",
    "artwork": "cards/23.webp",
    "keywords": [
      "黎明",
      "轉折",
      "明朗"
    ],
    "meaning": "黎明",
    "interpretation": "轉折已讓你看見從前未察覺的可能。用具體的小行動試探新局。",
    "reversed": null,
    "description": "一位銀髮女子立在山脊上，俯瞰雲海間蜿蜒的水面，遠方朝陽將天空染成粉金色。",
    "background": "古英語詩把日光視為帶給眾人希望與喜悅的光。「黎明」取一天自暗轉明的片刻。",
    "scholarship": {
      "transliteration": "d",
      "name": "Dæg",
      "verse": "白晝是人間的光，讓貧富同有希望。",
      "note": "學者推定 Dagaz 的早期名稱有「白日」或「一天」之意。古英語符文詩說，日光為富人與窮人同樣帶來希望。本牌題為「黎明」，選取白日初起、景色漸漸看得清楚的時刻。",
      "tradition": "古英語符文詩"
    }
  },
  {
    "id": "24",
    "rune": "ᛟ",
    "english": "Othala",
    "chinese": "傳承",
    "artwork": "cards/24.webp",
    "keywords": [
      "家園",
      "繼承",
      "歸屬"
    ],
    "meaning": "傳承",
    "interpretation": "辨認你想延續的傳統與資源。把繼承來的東西照顧好，再決定如何交給下一個人。",
    "reversed": "家族期待或群體規矩若讓人喘不過氣，可以重新劃分責任，留下仍值得延續的部分。",
    "description": "紅葉掩映木屋的琢花屋簷，一位銀髮女子沿石階抬手指向亮著暖燈的門口。",
    "background": "古英語詩寫人在家園中得以享用自己應有的生活成果。牌中的傳承包含土地、記憶與共同責任。",
    "scholarship": {
      "transliteration": "o",
      "name": "Ēþel",
      "verse": "家園令人珍愛，能在那裡安享應有的生活。",
      "note": "古英語 Ēþel 與家園、祖產有關。詩寫人在家中安穩生活，得以享用自己應有的事物。本牌的「傳承」由此延伸到一代代人如何照料家園，並把其中的記憶與責任交給後來的人。",
      "tradition": "古英語符文詩",
      "related": "karlevi"
    }
  },
  {
    "id": "25",
    "rune": "",
    "english": "Woden",
    "chinese": "未知",
    "artwork": "cards/25.webp",
    "keywords": [
      "留白",
      "未知",
      "可能"
    ],
    "meaning": "未知",
    "interpretation": "事情尚未定形。有些選擇可以先保留，讓新資訊進來後再決定。",
    "reversed": null,
    "description": "一位銀髮女子背向觀者站在淡紫霧林裡，前方小徑消失在霧中，牌面下方的圓印留白。",
    "background": "《高人之言》寫奧丁在樹上懸掛九夜後取得符文。這副牌的 Woden 留白呼應現代占卜的空白符文，歷史上的古弗薩克共有二十四個字元。",
    "scholarship": {
      "transliteration": "",
      "name": "高人之言",
      "verse": "九個長夜，我懸在風中的樹上。",
      "note": "Woden 是古英語神名，與古諾斯語的奧丁（Óðinn）對應。〈高人之言〉裡，奧丁在風中的樹上懸掛九夜，終於取得符文。牌上的空圓則來自現代占卜的空白符文概念，可對照 Ralph Blum 的著作。",
      "tradition": "〈高人之言〉第 138 節",
      "related": "kylver"
    }
  }
];
