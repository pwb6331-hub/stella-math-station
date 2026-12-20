/* 籃球得分題 家教模式內容（由 tutor.py 產生）：say 字幕、seg 語音分段、draw 白板筆畫、write 筆記、quiz 關卡 */
window.TUTOR = {
"title": "籃球得分題",
"q": "18. 某場籃球賽中，書豪投進數顆兩分球及三分球，且沒有罰球，他整場比賽兩分球的命中率為 60%，三分球的命中率為 40%，已知他共出手 20 次，則他總共得到幾分？　(A) 15　(B) 18　(C) 20　(D) 24",
"stages": [
"問題分析",
"設未知數",
"命中率",
"算得分",
"合併",
"神奇驗算",
"類題挑戰",
"重點回顧"
],
"steps": [
{
"stage": "問題分析",
"scene": "main",
"say": "出手 20 次，卻不知道兩分球、三分球各投幾次——這樣還算得出總分嗎？先別急著說不可能……我們先看書豪投一球！",
"seg": [
{
"t": "出手 20 次，卻不知道兩分球、三分球各投幾次——這樣還算得出總分嗎？",
"r": 1,
"p": 1.12,
"b": 200
},
{
"t": "先別急著說不可能",
"r": 1,
"p": 1.06,
"b": 300
},
{
"t": "我們先看書豪投一球！",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "出手 20 次，卻不知道兩分球、三分球各投幾次——這樣還算得出總分嗎？先別急著說不可能……我們先看書豪投一球！",
"draw": [
{
"id": "court",
"svg": "<g class=\"fx a-fade\" style=\"--d:0.20s\"><rect x=\"0\" y=\"266\" width=\"560\" height=\"34\" fill=\"#f2d29b\"/><path d=\"M0 266L560 266\" stroke=\"#c48a3a\" stroke-width=\"2\"/><path d=\"M330 266L330 300\" stroke=\"#ffffff\" stroke-width=\"3\" stroke-dasharray=\"6 4\"/><text x=\"430\" y=\"290\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" style=\"fill:#e07b00\">兩分區</text><text x=\"170\" y=\"290\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" style=\"fill:#e07b00\">三分區（三分線外）</text></g><g class=\"fx a-fade\" style=\"--d:0.40s\"><rect x=\"522\" y=\"18\" width=\"9\" height=\"82\" rx=\"2\" fill=\"#ffffff\" stroke=\"#6b7686\" stroke-width=\"2\"/><rect x=\"531\" y=\"40\" width=\"8\" height=\"226\" fill=\"#9aa3ac\"/><path d=\"M474 70L481 100L509 100L516 70M482 70L490 100M508 70L500 100M495 70L495 100M477 82L513 82M479 92L511 92\" fill=\"none\" stroke=\"#c9ced4\" stroke-width=\"1.6\"/><ellipse cx=\"495\" cy=\"70\" rx=\"22\" ry=\"5\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"3.4\"/><path d=\"M517 70L522 70\" stroke=\"#d63a2f\" stroke-width=\"3\"/></g>"
},
{
"id": "sh",
"svg": "<g class=\"fx a-shoot spk\" style=\"--d:1.20s;--du:1.5s;--tx:385px;--ty:-146px;--h:110px\"><g><circle cx=\"110\" cy=\"210\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M97 210L123 210M110 197L110 223M100.9 200.9Q107.4 210 100.9 219.1M119.1 200.9Q112.6 210 119.1 219.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><text x=\"455\" y=\"128\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#d63a2f;--d:2.60s\">唰！</text><g class=\"fx a-spark spk\" style=\"--d:2.70s;--x:32px;--y:8px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.76s;--x:16px;--y:24px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.82s;--x:-10px;--y:26px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.70s;--x:-30px;--y:13px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.76s;--x:-32px;--y:-8px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.82s;--x:-16px;--y:-24px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.70s;--x:10px;--y:-26px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.76s;--x:30px;--y:-13px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g>"
}
],
"write": [
{
"t": "k",
"h": "問題分析三步：① 已知什麼　② 要求什麼　③ 哪裡特別"
}
],
"hide": [],
"after": 500
},
{
"stage": "問題分析",
"scene": "main",
"say": "第一步，看已知。兩分球的命中率是60%，三分球是40%；兩種加起來，一共出手 20 次。還有一句很關鍵——沒有罰球。所以得分只會來自兩分球跟三分球喔。",
"seg": [
{
"t": "第一步，看已知。兩分球的命中率是百分之六十，三分球是百分之四十；兩種加起來，一共出手 20 次。還有一句很關鍵",
"r": 1,
"p": 1.06,
"b": 180
},
{
"t": "沒有罰球。所以得分只會來自兩分球跟三分球喔。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "第一步，看已知。兩分球的命中率是百分之六十，三分球是百分之四十；兩種加起來，一共出手 20 次。還有一句很關鍵——沒有罰球。所以得分只會來自兩分球跟三分球喔。",
"draw": [
{
"id": "bd",
"svg": "<g class=\"fx a-pop\" style=\"--d:0.50s\"><rect x=\"20\" y=\"20\" width=\"200\" height=\"34\" rx=\"17\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2.4\"/><text x=\"120.0\" y=\"43\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" style=\"fill:#1f5fd1\">兩分球　命中率 60%</text></g><g class=\"fx a-pop\" style=\"--d:2.60s\"><rect x=\"20\" y=\"64\" width=\"200\" height=\"34\" rx=\"17\" fill=\"#ffe2c2\" stroke=\"#e07b00\" stroke-width=\"2.4\"/><text x=\"120.0\" y=\"87\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" style=\"fill:#e07b00\">三分球　命中率 40%</text></g><g class=\"fx a-pop\" style=\"--d:5.00s\"><rect x=\"20\" y=\"108\" width=\"200\" height=\"34\" rx=\"17\" fill=\"#ffffff\" stroke=\"#1d2330\" stroke-width=\"2.4\"/><text x=\"120.0\" y=\"131\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" style=\"fill:#1d2330\">共出手 20 次</text></g><g class=\"fx a-pop\" style=\"--d:7.20s\"><rect x=\"240\" y=\"108\" width=\"130\" height=\"34\" rx=\"17\" fill=\"#ffd9d3\" stroke=\"#d63a2f\" stroke-width=\"2.4\"/><text x=\"305.0\" y=\"131\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" style=\"fill:#d63a2f\">沒有罰球</text></g><text x=\"305\" y=\"100\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#17804a;--d:8.00s\">✓</text>"
}
],
"write": [
{
"t": "m",
"h": "已知：兩分球命中率 60%，三分球命中率 40%"
},
{
"t": "m",
"h": "共出手 20 次，沒有罰球"
}
],
"hide": []
},
{
"stage": "問題分析",
"scene": "main",
"say": "第二步，看要求：總共得幾分。第三步，找特別的地方——兩分球投了幾次？三分球投了幾次？題目完全沒說！這就是這題最卡的地方。",
"seg": [
{
"t": "第二步，看要求：總共得幾分。第三步，找特別的地方",
"r": 1,
"p": 1.06,
"b": 180
},
{
"t": "兩分球投了幾次？三分球投了幾次？",
"r": 1,
"p": 1.12,
"b": 200
},
{
"t": "題目完全沒說！這就是這題最卡的地方。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "第二步，看要求：總共得幾分。第三步，找特別的地方——兩分球投了幾次？三分球投了幾次？題目完全沒說！這就是這題最卡的地方。",
"draw": [
{
"id": "qm",
"svg": "<g class=\"fx a-wob\" style=\"--d:1.40s\"><text x=\"300\" y=\"200\" text-anchor=\"middle\" font-size=\"72\" font-weight=\"700\" style=\"fill:#d63a2f\">?</text></g><g class=\"fx a-wob\" style=\"--d:2.00s\"><text x=\"150\" y=\"200\" text-anchor=\"middle\" font-size=\"48\" font-weight=\"700\" style=\"fill:#1f5fd1\">?</text></g><g class=\"fx a-wob\" style=\"--d:2.40s\"><text x=\"420\" y=\"205\" text-anchor=\"middle\" font-size=\"48\" font-weight=\"700\" style=\"fill:#e07b00\">?</text></g>"
}
],
"write": [
{
"t": "m",
"h": "要求：總共得幾分？"
},
{
"t": "k",
"h": "特別：兩分球、三分球各出手幾次，題目沒說！"
}
],
"hide": []
},
{
"stage": "問題分析",
"scene": "main",
"say": "不知道兩分球出手幾次，要怎麼辦？選一個答案，答對了我們再往下走。",
"seg": [
{
"t": "不知道兩分球出手幾次，要怎麼辦？",
"r": 1,
"p": 1.12,
"b": 200
},
{
"t": "選一個答案，答對了我們再往下走。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "不知道兩分球出手幾次，要怎麼辦？選一個答案，答對了我們再往下走。",
"draw": [],
"write": [],
"hide": [
"qm"
],
"quiz": {
"ask": "不知道兩分球出手幾次，要怎麼辦？",
"opts": [
{
"h": "隨便猜一個數字",
"ok": false,
"hint": {
"say": "猜一個數字，答案可能剛好對，也可能錯——數學不能靠運氣。有沒有一種方法，可以先把「不知道的數」寫下來？",
"seg": [
{
"t": "猜一個數字，答案可能剛好對，也可能錯",
"r": 1,
"p": 1.06,
"b": 180
},
{
"t": "數學不能靠運氣。",
"r": 1,
"p": 1.06,
"b": 0
},
{
"t": "有沒有一種方法，可以先把「不知道的數」寫下來？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "猜一個數字，答案可能剛好對，也可能錯——數學不能靠運氣。有沒有一種方法，可以先把「不知道的數」寫下來？"
}
},
{
"h": "設兩分球出手 x 次",
"ok": true
},
{
"h": "資料不夠，這題沒辦法算",
"ok": false,
"hint": {
"say": "先別放棄！這種「不知道的量」，正是代數最擅長處理的。",
"seg": [
{
"t": "先別放棄！這種「不知道的量」，正是代數最擅長處理的。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "先別放棄！這種「不知道的量」，正是代數最擅長處理的。"
}
}
],
"ok": {
"say": "沒錯！不知道的量，就先設成 x。用 x 把算式列出來，說不定它最後會自己消失呢。",
"seg": [
{
"t": "沒錯！不知道的量，就先設成 x。用 x 把算式列出來，說不定它最後會自己消失呢。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "沒錯！不知道的量，就先設成 x。用 x 把算式列出來，說不定它最後會自己消失呢。"
},
"again": {
"say": "換個說法：代數就像幫不知道的數取一個代號。我們叫它 x，先把它當成已知的數來算就好。",
"seg": [
{
"t": "換個說法：代數就像幫不知道的數取一個代號。我們叫它 x，先把它當成已知的數來算就好。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：代數就像幫不知道的數取一個代號。我們叫它 x，先把它當成已知的數來算就好。"
},
"okdraw": [],
"okwrite": [
{
"t": "k",
"h": "解題要訣：不知道的量，先設成 x"
}
]
}
},
{
"stage": "設未知數",
"scene": "main",
"say": "20 次出手，我們排成 20 顆球。分隔線左邊算兩分球、右邊算三分球……可是線要畫在哪？題目沒說，所以它可以左右移來移去。我們就說：兩分球出手 x 次。",
"seg": [
{
"t": "20 次出手，我們排成 20 顆球。分隔線左邊算兩分球、右邊算三分球",
"r": 1,
"p": 1.06,
"b": 300
},
{
"t": "可是線要畫在哪？題目沒說，所以它可以左右移來移去。我們就說：兩分球出手 x 次。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "20 次出手，我們排成 20 顆球。分隔線左邊算兩分球、右邊算三分球……可是線要畫在哪？題目沒說，所以它可以左右移來移去。我們就說：兩分球出手 x 次。",
"draw": [
{
"id": "grid",
"svg": "<g class=\"fx a-pop\" style=\"--d:0.30s\"><g><circle cx=\"40\" cy=\"62\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M25 62L55 62M40 47L40 77M29.5 51.5Q37.0 62 29.5 72.5M50.5 51.5Q43.0 62 50.5 72.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:0.39s\"><g><circle cx=\"82\" cy=\"62\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M67 62L97 62M82 47L82 77M71.5 51.5Q79.0 62 71.5 72.5M92.5 51.5Q85.0 62 92.5 72.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:0.48s\"><g><circle cx=\"124\" cy=\"62\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M109 62L139 62M124 47L124 77M113.5 51.5Q121.0 62 113.5 72.5M134.5 51.5Q127.0 62 134.5 72.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:0.57s\"><g><circle cx=\"166\" cy=\"62\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M151 62L181 62M166 47L166 77M155.5 51.5Q163.0 62 155.5 72.5M176.5 51.5Q169.0 62 176.5 72.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:0.66s\"><g><circle cx=\"208\" cy=\"62\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M193 62L223 62M208 47L208 77M197.5 51.5Q205.0 62 197.5 72.5M218.5 51.5Q211.0 62 218.5 72.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:0.75s\"><g><circle cx=\"250\" cy=\"62\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M235 62L265 62M250 47L250 77M239.5 51.5Q247.0 62 239.5 72.5M260.5 51.5Q253.0 62 260.5 72.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:0.84s\"><g><circle cx=\"292\" cy=\"62\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M277 62L307 62M292 47L292 77M281.5 51.5Q289.0 62 281.5 72.5M302.5 51.5Q295.0 62 302.5 72.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:0.93s\"><g><circle cx=\"334\" cy=\"62\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M319 62L349 62M334 47L334 77M323.5 51.5Q331.0 62 323.5 72.5M344.5 51.5Q337.0 62 344.5 72.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.02s\"><g><circle cx=\"376\" cy=\"62\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M361 62L391 62M376 47L376 77M365.5 51.5Q373.0 62 365.5 72.5M386.5 51.5Q379.0 62 386.5 72.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.11s\"><g><circle cx=\"418\" cy=\"62\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M403 62L433 62M418 47L418 77M407.5 51.5Q415.0 62 407.5 72.5M428.5 51.5Q421.0 62 428.5 72.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.20s\"><g><circle cx=\"40\" cy=\"108\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M25 108L55 108M40 93L40 123M29.5 97.5Q37.0 108 29.5 118.5M50.5 97.5Q43.0 108 50.5 118.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.29s\"><g><circle cx=\"82\" cy=\"108\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M67 108L97 108M82 93L82 123M71.5 97.5Q79.0 108 71.5 118.5M92.5 97.5Q85.0 108 92.5 118.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.38s\"><g><circle cx=\"124\" cy=\"108\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M109 108L139 108M124 93L124 123M113.5 97.5Q121.0 108 113.5 118.5M134.5 97.5Q127.0 108 134.5 118.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.47s\"><g><circle cx=\"166\" cy=\"108\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M151 108L181 108M166 93L166 123M155.5 97.5Q163.0 108 155.5 118.5M176.5 97.5Q169.0 108 176.5 118.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.56s\"><g><circle cx=\"208\" cy=\"108\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M193 108L223 108M208 93L208 123M197.5 97.5Q205.0 108 197.5 118.5M218.5 97.5Q211.0 108 218.5 118.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.65s\"><g><circle cx=\"250\" cy=\"108\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M235 108L265 108M250 93L250 123M239.5 97.5Q247.0 108 239.5 118.5M260.5 97.5Q253.0 108 260.5 118.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.74s\"><g><circle cx=\"292\" cy=\"108\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M277 108L307 108M292 93L292 123M281.5 97.5Q289.0 108 281.5 118.5M302.5 97.5Q295.0 108 302.5 118.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.83s\"><g><circle cx=\"334\" cy=\"108\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M319 108L349 108M334 93L334 123M323.5 97.5Q331.0 108 323.5 118.5M344.5 97.5Q337.0 108 344.5 118.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.92s\"><g><circle cx=\"376\" cy=\"108\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M361 108L391 108M376 93L376 123M365.5 97.5Q373.0 108 365.5 118.5M386.5 97.5Q379.0 108 386.5 118.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:2.01s\"><g><circle cx=\"418\" cy=\"108\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M403 108L433 108M418 93L418 123M407.5 97.5Q415.0 108 407.5 118.5M428.5 97.5Q421.0 108 428.5 118.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><text x=\"230\" y=\"30\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1d2330;--d:2.20s\">共出手 20 次</text>"
},
{
"id": "div",
"svg": "<g class=\"fx a-swing\" style=\"--d:3.60s;--du:3.0s;--a:80px\"><g class=\"fx a-pop\" style=\"--d:3.00s\"><path d=\"M229 38L229 152\" stroke=\"#d63a2f\" stroke-width=\"4\" stroke-dasharray=\"7 5\"/></g></g>"
},
{
"id": "br",
"svg": "<path d=\"M22 164L22 172L222 172L222 164\" pathLength=\"1\" fill=\"none\" stroke=\"#1f5fd1\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:7.00s\"/><text x=\"122\" y=\"198\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1f5fd1;--d:7.40s\">兩分球 <tspan font-style=\"italic\">x</tspan> 次</text><path d=\"M236 164L236 172L436 172L436 164\" pathLength=\"1\" fill=\"none\" stroke=\"#e07b00\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:8.20s\"/>"
},
{
"id": "q3",
"svg": "<text x=\"336\" y=\"198\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#e07b00;--d:8.60s\">三分球 ? 次</text>"
}
],
"write": [
{
"t": "m",
"h": "設兩分球出手 x 次"
}
],
"hide": [
"bd",
"sh"
]
},
{
"stage": "設未知數",
"scene": "main",
"say": "那三分球出手幾次？",
"seg": [
{
"t": "那三分球出手幾次？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "那三分球出手幾次？",
"draw": [],
"write": [],
"hide": [],
"quiz": {
"ask": "兩分球出手 x 次，三分球出手幾次？",
"opts": [
{
"h": "x-20",
"ok": false,
"hint": {
"say": "x−20，x 比 20 小，減出來會是負的——出手次數不會是負的喔。是誰減誰呢？",
"seg": [
{
"t": "x 減 20，x 比 20 小，減出來會是負的",
"r": 1,
"p": 1.06,
"b": 180
},
{
"t": "出手次數不會是負的喔。是誰減誰呢？",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "x 減 20，x 比 20 小，減出來會是負的——出手次數不會是負的喔。是誰減誰呢？"
}
},
{
"h": "20-x",
"ok": true
},
{
"h": "20x",
"ok": false,
"hint": {
"say": "20x是 20 乘 x，次數只會比 20 小，不會變好幾倍。",
"seg": [
{
"t": "20x是 20 乘 x，次數只會比 20 小，不會變好幾倍。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "20x是 20 乘 x，次數只會比 20 小，不會變好幾倍。"
}
},
{
"h": "20+x",
"ok": false,
"hint": {
"say": "20 是全部的出手次數，三分球只是其中一部分，應該比 20 少才對。",
"seg": [
{
"t": "20 是全部的出手次數，三分球只是其中一部分，應該比 20 少才對。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "20 是全部的出手次數，三分球只是其中一部分，應該比 20 少才對。"
}
}
],
"ok": {
"say": "答對了！全部 20 次，扣掉兩分球的 x 次，剩下20−x次，就是三分球。",
"seg": [
{
"t": "答對了！全部 20 次，扣掉兩分球的 x 次，剩下20 減 x次，就是三分球。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "答對了！全部 20 次，扣掉兩分球的 x 次，剩下20 減 x次，就是三分球。"
},
"again": {
"say": "換個說法：如果兩分球投 8 次，三分球就是 20 減 8 等於 12 次。把 8 換成 x，三分球就是20−x次。",
"seg": [
{
"t": "換個說法：如果兩分球投 8 次，三分球就是 20 減 8 等於 12 次。把 8 換成 x，三分球就是20 減 x次。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：如果兩分球投 8 次，三分球就是 20 減 8 等於 12 次。把 8 換成 x，三分球就是20 減 x次。"
},
"okdraw": [
{
"id": "r3",
"svg": "<g class=\"fx a-bounce\" style=\"--d:0.30s\"><text x=\"336\" y=\"228\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" style=\"fill:#e07b00\">＝ (20−<tspan font-style=\"italic\">x</tspan>) 次</text></g><g class=\"fx a-spark spk\" style=\"--d:0.65s;--x:44px;--y:11px\"><path transform=\"translate(336 221.35)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.71s;--x:21px;--y:33px\"><path transform=\"translate(336 221.35)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.77s;--x:-14px;--y:35px\"><path transform=\"translate(336 221.35)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.65s;--x:-41px;--y:17px\"><path transform=\"translate(336 221.35)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.71s;--x:-44px;--y:-11px\"><path transform=\"translate(336 221.35)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.77s;--x:-21px;--y:-33px\"><path transform=\"translate(336 221.35)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.65s;--x:14px;--y:-35px\"><path transform=\"translate(336 221.35)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.71s;--x:41px;--y:-17px\"><path transform=\"translate(336 221.35)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g>"
}
],
"okwrite": [
{
"t": "m",
"h": "三分球出手 (20-x) 次"
}
]
}
},
{
"stage": "命中率",
"scene": "main",
"say": "先搞懂命中率。60%的意思是：每投 10 球，會進 6 球。所以進球數，就是出手數乘上0.6。",
"seg": [
{
"t": "先搞懂命中率。百分之六十的意思是：每投 10 球，會進 6 球。所以進球數，就是出手數乘上零點六。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "先搞懂命中率。百分之六十的意思是：每投 10 球，會進 6 球。所以進球數，就是出手數乘上零點六。",
"draw": [
{
"id": "h60",
"svg": "<text x=\"230\" y=\"28\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1f5fd1;--d:0.20s\">兩分球：投 10 進 6 → 60%＝0.6</text><g class=\"fx a-pop\" style=\"--d:0.50s\"><g><circle cx=\"34\" cy=\"80\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M21 80L47 80M34 67L34 93M24.9 70.9Q31.4 80 24.9 89.1M43.1 70.9Q36.6 80 43.1 89.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:0.62s\"><g><circle cx=\"70\" cy=\"80\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M57 80L83 80M70 67L70 93M60.9 70.9Q67.4 80 60.9 89.1M79.1 70.9Q72.6 80 79.1 89.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:0.74s\"><g><circle cx=\"106\" cy=\"80\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M93 80L119 80M106 67L106 93M96.9 70.9Q103.4 80 96.9 89.1M115.1 70.9Q108.6 80 115.1 89.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:0.86s\"><g><circle cx=\"142\" cy=\"80\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M129 80L155 80M142 67L142 93M132.9 70.9Q139.4 80 132.9 89.1M151.1 70.9Q144.6 80 151.1 89.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:0.98s\"><g><circle cx=\"178\" cy=\"80\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M165 80L191 80M178 67L178 93M168.9 70.9Q175.4 80 168.9 89.1M187.1 70.9Q180.6 80 187.1 89.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.10s\"><g><circle cx=\"214\" cy=\"80\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M201 80L227 80M214 67L214 93M204.9 70.9Q211.4 80 204.9 89.1M223.1 70.9Q216.6 80 223.1 89.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.22s\"><g><circle cx=\"250\" cy=\"80\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M237 80L263 80M250 67L250 93M240.9 70.9Q247.4 80 240.9 89.1M259.1 70.9Q252.6 80 259.1 89.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.34s\"><g><circle cx=\"286\" cy=\"80\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M273 80L299 80M286 67L286 93M276.9 70.9Q283.4 80 276.9 89.1M295.1 70.9Q288.6 80 295.1 89.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.46s\"><g><circle cx=\"322\" cy=\"80\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M309 80L335 80M322 67L322 93M312.9 70.9Q319.4 80 312.9 89.1M331.1 70.9Q324.6 80 331.1 89.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.58s\"><g><circle cx=\"358\" cy=\"80\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M345 80L371 80M358 67L358 93M348.9 70.9Q355.4 80 348.9 89.1M367.1 70.9Q360.6 80 367.1 89.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><text x=\"34\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#17804a;--d:2.20s\">✓</text><text x=\"70\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#17804a;--d:2.38s\">✓</text><text x=\"106\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#17804a;--d:2.56s\">✓</text><text x=\"142\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#17804a;--d:2.74s\">✓</text><text x=\"178\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#17804a;--d:2.92s\">✓</text><text x=\"214\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#17804a;--d:3.10s\">✓</text><text x=\"250\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#6b7686;--d:3.28s\">✗</text><text x=\"286\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#6b7686;--d:3.46s\">✗</text><text x=\"322\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#6b7686;--d:3.64s\">✗</text><text x=\"358\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#6b7686;--d:3.82s\">✗</text><g class=\"fx a-fade\" style=\"--d:4.10s\"><rect x=\"16\" y=\"62\" width=\"216\" height=\"36\" rx=\"10\" fill=\"none\" stroke=\"#1f5fd1\" stroke-width=\"3\"/></g><text x=\"386\" y=\"86\" text-anchor=\"start\" font-size=\"16\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1f5fd1;--d:4.30s\">進 6 顆</text>"
}
],
"write": [
{
"t": "m",
"h": "命中率 60%＝0.6"
},
{
"t": "m",
"h": "進球數＝出手數×命中率"
}
],
"hide": [
"grid",
"div",
"br",
"q3",
"r3"
]
},
{
"stage": "命中率",
"scene": "main",
"say": "兩分球出手 x 次，會進幾球？",
"seg": [
{
"t": "兩分球出手 x 次，會進幾球？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "兩分球出手 x 次，會進幾球？",
"draw": [],
"write": [],
"hide": [],
"quiz": {
"ask": "兩分球出手 x 次，會進幾球？",
"opts": [
{
"h": "0.6x",
"ok": true
},
{
"h": "60x",
"ok": false,
"hint": {
"say": "60%要先換成小數0.6，不是 60 喔。",
"seg": [
{
"t": "百分之六十要先換成小數零點六，不是 60 喔。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "百分之六十要先換成小數零點六，不是 60 喔。"
}
},
{
"h": "0.6×20",
"ok": false,
"hint": {
"say": "20 是全部的出手次數。兩分球只有 x 次，要拿 x 去乘喔。",
"seg": [
{
"t": "20 是全部的出手次數。兩分球只有 x 次，要拿 x 去乘喔。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "20 是全部的出手次數。兩分球只有 x 次，要拿 x 去乘喔。"
}
},
{
"h": "0.4x",
"ok": false,
"hint": {
"say": "0.4是三分球的命中率。兩分球的命中率是60%。",
"seg": [
{
"t": "零點四是三分球的命中率。兩分球的命中率是百分之六十。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "零點四是三分球的命中率。兩分球的命中率是百分之六十。"
}
}
],
"ok": {
"say": "對！出手 x 次，乘0.6，兩分球進0.6x顆。",
"seg": [
{
"t": "對！出手 x 次，乘零點六，兩分球進零點六 x顆。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "對！出手 x 次，乘零點六，兩分球進零點六 x顆。"
},
"again": {
"say": "換個說法：投 10 次進 6 顆，是 10 乘 0.6；投 x 次，就是 x 乘0.6，寫成0.6x。",
"seg": [
{
"t": "換個說法：投 10 次進 6 顆，是 10 乘 0.6；投 x 次，就是 x 乘零點六，寫成零點六 x。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：投 10 次進 6 顆，是 10 乘 0.6；投 x 次，就是 x 乘零點六，寫成零點六 x。"
},
"okdraw": [
{
"id": "m2",
"svg": "<g class=\"fx a-bounce\" style=\"--d:0.30s\"><text x=\"230\" y=\"140\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" style=\"fill:#1f5fd1\">兩分球進 0.6<tspan font-style=\"italic\">x</tspan> 顆</text></g><g class=\"fx a-spark spk\" style=\"--d:0.65s;--x:44px;--y:11px\"><path transform=\"translate(230 133.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.71s;--x:21px;--y:33px\"><path transform=\"translate(230 133.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.77s;--x:-14px;--y:35px\"><path transform=\"translate(230 133.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.65s;--x:-41px;--y:17px\"><path transform=\"translate(230 133.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.71s;--x:-44px;--y:-11px\"><path transform=\"translate(230 133.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.77s;--x:-21px;--y:-33px\"><path transform=\"translate(230 133.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.65s;--x:14px;--y:-35px\"><path transform=\"translate(230 133.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.71s;--x:41px;--y:-17px\"><path transform=\"translate(230 133.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g>"
}
],
"okwrite": [
{
"t": "m",
"h": "兩分球進 0.6x 顆"
}
]
}
},
{
"stage": "命中率",
"scene": "main",
"say": "三分球也一樣。40%，就是每投 10 球進 4 球，等於0.4。",
"seg": [
{
"t": "三分球也一樣。百分之四十，就是每投 10 球進 4 球，等於零點四。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "三分球也一樣。百分之四十，就是每投 10 球進 4 球，等於零點四。",
"draw": [
{
"id": "h40",
"svg": "<text x=\"230\" y=\"180\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#e07b00;--d:0.20s\">三分球：投 10 進 4 → 40%＝0.4</text><g class=\"fx a-pop\" style=\"--d:0.50s\"><g><circle cx=\"34\" cy=\"228\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M21 228L47 228M34 215L34 241M24.9 218.9Q31.4 228 24.9 237.1M43.1 218.9Q36.6 228 43.1 237.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:0.62s\"><g><circle cx=\"70\" cy=\"228\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M57 228L83 228M70 215L70 241M60.9 218.9Q67.4 228 60.9 237.1M79.1 218.9Q72.6 228 79.1 237.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:0.74s\"><g><circle cx=\"106\" cy=\"228\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M93 228L119 228M106 215L106 241M96.9 218.9Q103.4 228 96.9 237.1M115.1 218.9Q108.6 228 115.1 237.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:0.86s\"><g><circle cx=\"142\" cy=\"228\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M129 228L155 228M142 215L142 241M132.9 218.9Q139.4 228 132.9 237.1M151.1 218.9Q144.6 228 151.1 237.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:0.98s\"><g><circle cx=\"178\" cy=\"228\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M165 228L191 228M178 215L178 241M168.9 218.9Q175.4 228 168.9 237.1M187.1 218.9Q180.6 228 187.1 237.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.10s\"><g><circle cx=\"214\" cy=\"228\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M201 228L227 228M214 215L214 241M204.9 218.9Q211.4 228 204.9 237.1M223.1 218.9Q216.6 228 223.1 237.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.22s\"><g><circle cx=\"250\" cy=\"228\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M237 228L263 228M250 215L250 241M240.9 218.9Q247.4 228 240.9 237.1M259.1 218.9Q252.6 228 259.1 237.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.34s\"><g><circle cx=\"286\" cy=\"228\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M273 228L299 228M286 215L286 241M276.9 218.9Q283.4 228 276.9 237.1M295.1 218.9Q288.6 228 295.1 237.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.46s\"><g><circle cx=\"322\" cy=\"228\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M309 228L335 228M322 215L322 241M312.9 218.9Q319.4 228 312.9 237.1M331.1 218.9Q324.6 228 331.1 237.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><g class=\"fx a-pop\" style=\"--d:1.58s\"><g><circle cx=\"358\" cy=\"228\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M345 228L371 228M358 215L358 241M348.9 218.9Q355.4 228 348.9 237.1M367.1 218.9Q360.6 228 367.1 237.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><text x=\"34\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#17804a;--d:2.20s\">✓</text><text x=\"70\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#17804a;--d:2.38s\">✓</text><text x=\"106\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#17804a;--d:2.56s\">✓</text><text x=\"142\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#17804a;--d:2.74s\">✓</text><text x=\"178\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#6b7686;--d:2.92s\">✗</text><text x=\"214\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#6b7686;--d:3.10s\">✗</text><text x=\"250\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#6b7686;--d:3.28s\">✗</text><text x=\"286\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#6b7686;--d:3.46s\">✗</text><text x=\"322\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#6b7686;--d:3.64s\">✗</text><text x=\"358\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#6b7686;--d:3.82s\">✗</text><g class=\"fx a-fade\" style=\"--d:4.10s\"><rect x=\"16\" y=\"210\" width=\"144\" height=\"36\" rx=\"10\" fill=\"none\" stroke=\"#e07b00\" stroke-width=\"3\"/></g><text x=\"386\" y=\"234\" text-anchor=\"start\" font-size=\"16\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#e07b00;--d:4.30s\">進 4 顆</text>"
}
],
"write": [
{
"t": "m",
"h": "命中率 40%＝0.4"
}
],
"hide": []
},
{
"stage": "命中率",
"scene": "main",
"say": "三分球出手20−x次，會進幾球？",
"seg": [
{
"t": "三分球出手20 減 x次，會進幾球？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "三分球出手20 減 x次，會進幾球？",
"draw": [],
"write": [],
"hide": [],
"quiz": {
"ask": "三分球出手 (20-x) 次，會進幾球？",
"opts": [
{
"h": "0.4x",
"ok": false,
"hint": {
"say": "三分球不是出手 x 次喔，是20−x次。要拿整個(20−x)去乘。",
"seg": [
{
"t": "三分球不是出手 x 次喔，是20 減 x次。要拿整個括號 20 減 x去乘。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "三分球不是出手 x 次喔，是20 減 x次。要拿整個括號 20 減 x去乘。"
}
},
{
"h": "0.6(20-x)",
"ok": false,
"hint": {
"say": "0.6是兩分球的命中率，三分球要用0.4。",
"seg": [
{
"t": "零點六是兩分球的命中率，三分球要用零點四。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "零點六是兩分球的命中率，三分球要用零點四。"
}
},
{
"h": "0.4(20-x)",
"ok": true
},
{
"h": "40(20-x)",
"ok": false,
"hint": {
"say": "40%要換成0.4喔。",
"seg": [
{
"t": "百分之四十要換成零點四喔。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "百分之四十要換成零點四喔。"
}
}
],
"ok": {
"say": "答對！(20−x)乘0.4，三分球進0.4(20−x)顆。",
"seg": [
{
"t": "答對！括號 20 減 x乘零點四，三分球進零點四乘括號 20 減 x顆。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "答對！括號 20 減 x乘零點四，三分球進零點四乘括號 20 減 x顆。"
},
"again": {
"say": "換個說法：進球數等於出手數乘命中率。三分球出手20−x次，命中率0.4，所以是0.4(20−x)。",
"seg": [
{
"t": "換個說法：進球數等於出手數乘命中率。三分球出手20 減 x次，命中率零點四，所以是零點四乘括號 20 減 x。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：進球數等於出手數乘命中率。三分球出手20 減 x次，命中率零點四，所以是零點四乘括號 20 減 x。"
},
"okdraw": [],
"okwrite": [
{
"t": "m",
"h": "三分球進 0.4(20-x) 顆"
},
{
"t": "w",
"h": "出手數要整個乘命中率：(20-x) 要加括號，不能寫成 0.4×20-x。"
}
]
}
},
{
"stage": "算得分",
"scene": "main",
"say": "進球數有了，再來算分數。小心，進一顆兩分球拿 2 分——不是 1 分喔。所以兩分球的得分，是0.6x乘 2，等於1.2x。",
"seg": [
{
"t": "進球數有了，再來算分數。",
"r": 1,
"p": 1.06,
"b": 0
},
{
"t": "小心，進一顆兩分球拿 2 分——不是 1 分喔。",
"r": 0.92,
"p": 1.06,
"b": 0
},
{
"t": "所以兩分球的得分，是零點六 x乘 2，等於一點二 x。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "進球數有了，再來算分數。小心，進一顆兩分球拿 2 分——不是 1 分喔。所以兩分球的得分，是零點六 x乘 2，等於一點二 x。",
"draw": [
{
"id": "p2",
"svg": "<g><circle cx=\"46\" cy=\"52\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M31 52L61 52M46 37L46 67M35.5 41.5Q43.0 52 35.5 62.5M56.5 41.5Q49.0 52 56.5 62.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g><text x=\"80\" y=\"58\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1d2330;--d:0.40s\">＝</text><g class=\"fx a-bounce\" style=\"--d:0.70s\"><rect x=\"100\" y=\"40\" width=\"22\" height=\"22\" rx=\"4\" fill=\"#1f5fd1\" stroke=\"#1f5fd1\" stroke-width=\"1.5\"/></g><g class=\"fx a-bounce\" style=\"--d:0.95s\"><rect x=\"126\" y=\"40\" width=\"22\" height=\"22\" rx=\"4\" fill=\"#1f5fd1\" stroke=\"#1f5fd1\" stroke-width=\"1.5\"/></g><text x=\"170\" y=\"58\" text-anchor=\"start\" font-size=\"18\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1f5fd1;--d:1.30s\">2 分</text><g><circle cx=\"46\" cy=\"112\" r=\"15\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M31 112L61 112M46 97L46 127M35.5 101.5Q43.0 112 35.5 122.5M56.5 101.5Q49.0 112 56.5 122.5\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g><text x=\"80\" y=\"118\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1d2330;--d:1.80s\">＝</text><g class=\"fx a-bounce\" style=\"--d:2.10s\"><rect x=\"100\" y=\"100\" width=\"22\" height=\"22\" rx=\"4\" fill=\"#e07b00\" stroke=\"#e07b00\" stroke-width=\"1.5\"/></g><g class=\"fx a-bounce\" style=\"--d:2.35s\"><rect x=\"126\" y=\"100\" width=\"22\" height=\"22\" rx=\"4\" fill=\"#e07b00\" stroke=\"#e07b00\" stroke-width=\"1.5\"/></g><g class=\"fx a-bounce\" style=\"--d:2.60s\"><rect x=\"152\" y=\"100\" width=\"22\" height=\"22\" rx=\"4\" fill=\"#e07b00\" stroke=\"#e07b00\" stroke-width=\"1.5\"/></g><text x=\"196\" y=\"118\" text-anchor=\"start\" font-size=\"18\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#e07b00;--d:2.90s\">3 分</text>"
},
{
"id": "s2",
"svg": "<text x=\"130\" y=\"180\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1f5fd1;--d:5.00s\">0.6<tspan font-style=\"italic\">x</tspan> 顆 × 2 分</text><g class=\"fx a-bounce\" style=\"--d:6.60s\"><text x=\"130\" y=\"222\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" style=\"fill:#1f5fd1\">1.2<tspan font-style=\"italic\">x</tspan> 分</text></g><g class=\"fx a-spark spk\" style=\"--d:6.95s;--x:44px;--y:11px\"><path transform=\"translate(130 213.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.01s;--x:21px;--y:33px\"><path transform=\"translate(130 213.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.07s;--x:-14px;--y:35px\"><path transform=\"translate(130 213.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:6.95s;--x:-41px;--y:17px\"><path transform=\"translate(130 213.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.01s;--x:-44px;--y:-11px\"><path transform=\"translate(130 213.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.07s;--x:-21px;--y:-33px\"><path transform=\"translate(130 213.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:6.95s;--x:14px;--y:-35px\"><path transform=\"translate(130 213.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.01s;--x:41px;--y:-17px\"><path transform=\"translate(130 213.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g>"
}
],
"write": [
{
"t": "m",
"h": "兩分球得分＝0.6x×2＝1.2x"
}
],
"hide": [
"h60",
"h40",
"m2"
]
},
{
"stage": "算得分",
"scene": "main",
"say": "那三分球的得分是多少？",
"seg": [
{
"t": "那三分球的得分是多少？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "那三分球的得分是多少？",
"draw": [],
"write": [],
"hide": [],
"quiz": {
"ask": "三分球得分＝0.4(20-x)×3＝？",
"opts": [
{
"h": "8-1.2x",
"ok": false,
"hint": {
"say": "0.4乘 20 是 8，可是還要再乘 3 分喔。3 要乘到每一項。",
"seg": [
{
"t": "零點四乘 20 是 8，可是還要再乘 3 分喔。3 要乘到每一項。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "零點四乘 20 是 8，可是還要再乘 3 分喔。3 要乘到每一項。"
}
},
{
"h": "24-0.4x",
"ok": false,
"hint": {
"say": "0.4x這一項也要乘 3，變成1.2x。",
"seg": [
{
"t": "零點四 x這一項也要乘 3，變成一點二 x。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "零點四 x這一項也要乘 3，變成一點二 x。"
}
},
{
"h": "24-1.2x",
"ok": true
},
{
"h": "24+1.2x",
"ok": false,
"hint": {
"say": "括號裡是減 x，乘開以後也是減。0.4乘 3 乘負 x，是負1.2x。",
"seg": [
{
"t": "括號裡是減 x，乘開以後也是減。零點四乘 3 乘負 x，是負一點二 x。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "括號裡是減 x，乘開以後也是減。零點四乘 3 乘負 x，是負一點二 x。"
}
}
],
"ok": {
"say": "完全正確！0.4乘 3 是1.2；1.2乘(20−x)，分配律：24 減1.2x。",
"seg": [
{
"t": "完全正確！零點四乘 3 是一點二；一點二乘括號 20 減 x，分配律：24 減一點二 x。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "完全正確！零點四乘 3 是一點二；一點二乘括號 20 減 x，分配律：24 減一點二 x。"
},
"again": {
"say": "換個說法：先把兩個數字乘起來，0.4乘 3 等於1.2。再分給括號裡兩項：1.2乘 20 是 24，1.2乘 x 是1.2x，中間是減號。",
"seg": [
{
"t": "換個說法：先把兩個數字乘起來，零點四乘 3 等於一點二。再分給括號裡兩項：一點二乘 20 是 24，一點二乘 x 是一點二 x，中間是減號。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：先把兩個數字乘起來，零點四乘 3 等於一點二。再分給括號裡兩項：一點二乘 20 是 24，一點二乘 x 是一點二 x，中間是減號。"
},
"okdraw": [
{
"id": "s3",
"svg": "<text x=\"380\" y=\"180\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#e07b00;--d:0.20s\">0.4(20−<tspan font-style=\"italic\">x</tspan>) 顆 × 3 分</text><g class=\"fx a-bounce\" style=\"--d:0.90s\"><text x=\"380\" y=\"222\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" style=\"fill:#e07b00\">24−1.2<tspan font-style=\"italic\">x</tspan> 分</text></g><g class=\"fx a-spark spk\" style=\"--d:1.25s;--x:44px;--y:11px\"><path transform=\"translate(380 213.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.31s;--x:21px;--y:33px\"><path transform=\"translate(380 213.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.37s;--x:-14px;--y:35px\"><path transform=\"translate(380 213.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.25s;--x:-41px;--y:17px\"><path transform=\"translate(380 213.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.31s;--x:-44px;--y:-11px\"><path transform=\"translate(380 213.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.37s;--x:-21px;--y:-33px\"><path transform=\"translate(380 213.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.25s;--x:14px;--y:-35px\"><path transform=\"translate(380 213.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.31s;--x:41px;--y:-17px\"><path transform=\"translate(380 213.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g>"
}
],
"okwrite": [
{
"t": "m",
"h": "三分球得分＝0.4(20-x)×3"
},
{
"t": "m",
"h": "＝1.2(20-x)＝24-1.2x",
"n": "分配律"
}
]
}
},
{
"stage": "合併",
"scene": "main",
"say": "最後，把兩種得分加起來。你有沒有發現，1.2x跟−1.2x，長得一模一樣，只差一個負號？",
"seg": [
{
"t": "最後，把兩種得分加起來。",
"r": 1,
"p": 1.06,
"b": 0
},
{
"t": "你有沒有發現，一點二 x跟負一點二 x，長得一模一樣，只差一個負號？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "最後，把兩種得分加起來。你有沒有發現，一點二 x跟負一點二 x，長得一模一樣，只差一個負號？",
"draw": [
{
"id": "eq",
"svg": "<g class=\"fx a-pop\" style=\"--d:0.20s\"><rect x=\"40\" y=\"110\" width=\"420\" height=\"70\" rx=\"14\" fill=\"#ffffff\" stroke=\"#1d2330\" stroke-width=\"3\"/></g><text x=\"140\" y=\"158\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1f5fd1;--d:0.60s\">1.2<tspan font-style=\"italic\">x</tspan></text><text x=\"205\" y=\"158\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1d2330;--d:0.80s\">＋</text><text x=\"265\" y=\"158\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#e07b00;--d:1.00s\">24</text><text x=\"380\" y=\"158\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#e07b00;--d:1.20s\">−1.2<tspan font-style=\"italic\">x</tspan></text><g class=\"fx a-blink\" style=\"--d:3.4s\"><path d=\"M104 172L176 172M340 172L420 172\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g>"
}
],
"write": [
{
"t": "m",
"h": "總得分＝1.2x＋(24-1.2x)"
}
],
"hide": [
"p2",
"s2",
"s3"
]
},
{
"stage": "合併",
"scene": "main",
"say": "1.2x加 24 減1.2x，等於多少？",
"seg": [
{
"t": "一點二 x加 24 減一點二 x，等於多少？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "一點二 x加 24 減一點二 x，等於多少？",
"draw": [],
"write": [],
"hide": [],
"quiz": {
"ask": "1.2x＋24-1.2x＝？",
"opts": [
{
"h": "24",
"ok": true
},
{
"h": "2.4x+24",
"ok": false,
"hint": {
"say": "正1.2x加負1.2x，是互相抵銷，不是加倍喔。",
"seg": [
{
"t": "正一點二 x加負一點二 x，是互相抵銷，不是加倍喔。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "正一點二 x加負一點二 x，是互相抵銷，不是加倍喔。"
}
},
{
"h": "24-2.4x",
"ok": false,
"hint": {
"say": "1.2x前面是加號，後面是減號，兩個剛好抵銷，不是變成負2.4x。",
"seg": [
{
"t": "一點二 x前面是加號，後面是減號，兩個剛好抵銷，不是變成負二點四 x。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "一點二 x前面是加號，後面是減號，兩個剛好抵銷，不是變成負二點四 x。"
}
},
{
"h": "算不出來，因為不知道 x",
"ok": false,
"hint": {
"say": "先合併同類項看看——x 的項會自己消掉喔！",
"seg": [
{
"t": "先合併同類項看看",
"r": 1,
"p": 1.06,
"b": 180
},
{
"t": "x 的項會自己消掉喔！",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "先合併同類項看看——x 的項會自己消掉喔！"
}
}
],
"ok": {
"say": "答對！1.2x減1.2x等於 0，x 不見了，只剩下 24。",
"seg": [
{
"t": "答對！一點二 x減一點二 x等於 0，x 不見了，只剩下 24。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "答對！一點二 x減一點二 x等於 0，x 不見了，只剩下 24。"
},
"again": {
"say": "換個說法：就像你口袋先放進 1.2 個蘋果，再拿走 1.2 個蘋果，一個都不剩。剩下的只有那 24。",
"seg": [
{
"t": "換個說法：就像你口袋先放進 1.2 個蘋果，再拿走 1.2 個蘋果，一個都不剩。剩下的只有那 24。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：就像你口袋先放進 1.2 個蘋果，再拿走 1.2 個蘋果，一個都不剩。剩下的只有那 24。"
},
"okdraw": [],
"okwrite": [
{
"t": "m",
"h": "＝24",
"n": "1.2x 和 -1.2x 抵銷"
}
]
}
},
{
"stage": "合併",
"scene": "main",
"say": "來看 x 消失的瞬間——砰！兩個1.2x撞在一起，抵銷掉了。不管 x 是多少，總分都是 24 分，答案選 D。",
"seg": [
{
"t": "來看 x 消失的瞬間",
"r": 1,
"p": 1.06,
"b": 180
},
{
"t": "砰！兩個一點二 x撞在一起，抵銷掉了。不管 x 是多少，總分都是 24 分，答案選 D。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "來看 x 消失的瞬間——砰！兩個一點二 x撞在一起，抵銷掉了。不管 x 是多少，總分都是 24 分，答案選 D。",
"draw": [
{
"id": "mg",
"svg": "<g class=\"fx a-fade\" style=\"--d:0.00s\"><rect x=\"40\" y=\"110\" width=\"420\" height=\"70\" rx=\"14\" fill=\"#ffffff\" stroke=\"#1d2330\" stroke-width=\"3\"/></g><g class=\"fx a-merge spk\" style=\"--d:0.60s;--du:1.6s;--tx:120px\"><text x=\"140\" y=\"158\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" style=\"fill:#1f5fd1\">1.2<tspan font-style=\"italic\">x</tspan></text></g><g class=\"fx a-merge spk\" style=\"--d:0.60s;--du:1.6s;--tx:-120px\"><text x=\"380\" y=\"158\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" style=\"fill:#e07b00\">−1.2<tspan font-style=\"italic\">x</tspan></text></g><g class=\"fx a-spark spk\" style=\"--d:1.90s;--x:67px;--y:17px\"><path transform=\"translate(260 148)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.96s;--x:48px;--y:41px\"><path transform=\"translate(260 148)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.02s;--x:16px;--y:55px\"><path transform=\"translate(260 148)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.90s;--x:-21px;--y:53px\"><path transform=\"translate(260 148)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.96s;--x:-51px;--y:38px\"><path transform=\"translate(260 148)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.02s;--x:-68px;--y:12px\"><path transform=\"translate(260 148)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.90s;--x:-67px;--y:-17px\"><path transform=\"translate(260 148)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.96s;--x:-48px;--y:-41px\"><path transform=\"translate(260 148)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.02s;--x:-16px;--y:-55px\"><path transform=\"translate(260 148)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.90s;--x:21px;--y:-53px\"><path transform=\"translate(260 148)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.96s;--x:51px;--y:-38px\"><path transform=\"translate(260 148)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.02s;--x:68px;--y:-12px\"><path transform=\"translate(260 148)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><text x=\"260\" y=\"212\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#d63a2f;--d:2.20s\"><tspan font-style=\"italic\">x</tspan> 消失了！</text><g class=\"fx a-bounce\" style=\"--d:2.00s\"><text x=\"260\" y=\"160\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" style=\"fill:#d63a2f\">24</text></g>"
},
{
"id": "sb",
"svg": "<g class=\"fx a-bounce\" style=\"--d:3.40s\"><rect x=\"290\" y=\"22\" width=\"150\" height=\"64\" rx=\"10\" fill=\"#1d2330\" stroke=\"#1d2330\" stroke-width=\"3\"/><text x=\"365\" y=\"46\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" style=\"fill:#ffd84a\">總得分</text><text x=\"365\" y=\"78\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" style=\"fill:#ffd84a\">24 分</text></g><text x=\"180\" y=\"64\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#d63a2f;--d:4.60s\">選 (D)</text>"
}
],
"write": [
{
"t": "a",
"h": "總共得 24 分，選 (D)"
}
],
"hide": [
"eq"
]
},
{
"stage": "神奇驗算",
"scene": "main",
"say": "x 消失了，會不會怪怪的？我們代真的數字進去試試看。x 要是 5 的倍數，進球數才會是整數，所以試 5、10、15。藍色是兩分球得分，橘色是三分球得分——你看，三根柱子一樣高，都是 24！",
"seg": [
{
"t": "x 消失了，會不會怪怪的？",
"r": 1,
"p": 1.12,
"b": 200
},
{
"t": "我們代真的數字進去試試看。x 要是 5 的倍數，進球數才會是整數，所以試 5、10、15。藍色是兩分球得分，橘色是三分球得分",
"r": 1,
"p": 1.06,
"b": 180
},
{
"t": "你看，三根柱子一樣高，都是 24！",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "x 消失了，會不會怪怪的？我們代真的數字進去試試看。x 要是 5 的倍數，進球數才會是整數，所以試 5、10、15。藍色是兩分球得分，橘色是三分球得分——你看，三根柱子一樣高，都是 24！",
"draw": [
{
"id": "cols",
"svg": "<g class=\"fx a-grow\" style=\"--d:0.60s\"><rect x=\"60\" y=\"199.0\" width=\"70\" height=\"39.0\" rx=\"4\" fill=\"#1f5fd1\" stroke=\"#163f8f\" stroke-width=\"2\"/><text x=\"95.0\" y=\"224.5\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" style=\"fill:#ffffff\">6</text></g><g class=\"fx a-grow\" style=\"--d:1.50s\"><rect x=\"60\" y=\"82.0\" width=\"70\" height=\"117.0\" rx=\"4\" fill=\"#e07b00\" stroke=\"#8a4a00\" stroke-width=\"2\"/><text x=\"95.0\" y=\"146.5\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" style=\"fill:#ffffff\">18</text></g><text x=\"95.0\" y=\"258\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1d2330;--d:0.60s\"><tspan font-style=\"italic\">x</tspan>＝5</text><g class=\"fx a-grow\" style=\"--d:3.20s\"><rect x=\"200\" y=\"160.0\" width=\"70\" height=\"78.0\" rx=\"4\" fill=\"#1f5fd1\" stroke=\"#163f8f\" stroke-width=\"2\"/><text x=\"235.0\" y=\"205.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" style=\"fill:#ffffff\">12</text></g><g class=\"fx a-grow\" style=\"--d:4.10s\"><rect x=\"200\" y=\"82.0\" width=\"70\" height=\"78.0\" rx=\"4\" fill=\"#e07b00\" stroke=\"#8a4a00\" stroke-width=\"2\"/><text x=\"235.0\" y=\"127.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" style=\"fill:#ffffff\">12</text></g><text x=\"235.0\" y=\"258\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1d2330;--d:3.20s\"><tspan font-style=\"italic\">x</tspan>＝10</text><g class=\"fx a-grow\" style=\"--d:5.80s\"><rect x=\"340\" y=\"121.0\" width=\"70\" height=\"117.0\" rx=\"4\" fill=\"#1f5fd1\" stroke=\"#163f8f\" stroke-width=\"2\"/><text x=\"375.0\" y=\"185.5\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" style=\"fill:#ffffff\">18</text></g><g class=\"fx a-grow\" style=\"--d:6.70s\"><rect x=\"340\" y=\"82.0\" width=\"70\" height=\"39.0\" rx=\"4\" fill=\"#e07b00\" stroke=\"#8a4a00\" stroke-width=\"2\"/><text x=\"375.0\" y=\"107.5\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" style=\"fill:#ffffff\">6</text></g><text x=\"375.0\" y=\"258\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1d2330;--d:5.80s\"><tspan font-style=\"italic\">x</tspan>＝15</text><g class=\"fx a-fade\" style=\"--d:8.2s\"><path d=\"M40 82L440 82\" stroke=\"#d63a2f\" stroke-width=\"2.6\" stroke-dasharray=\"7 5\"/></g><text x=\"440\" y=\"74\" text-anchor=\"end\" font-size=\"18\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#d63a2f;--d:8.60s\">24 分</text><g class=\"fx a-spark spk\" style=\"--d:8.80s;--x:38px;--y:9px\"><path transform=\"translate(420 68)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:8.86s;--x:19px;--y:28px\"><path transform=\"translate(420 68)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:8.92s;--x:-12px;--y:31px\"><path transform=\"translate(420 68)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:8.80s;--x:-35px;--y:15px\"><path transform=\"translate(420 68)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:8.86s;--x:-38px;--y:-9px\"><path transform=\"translate(420 68)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:8.92s;--x:-19px;--y:-28px\"><path transform=\"translate(420 68)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:8.80s;--x:12px;--y:-31px\"><path transform=\"translate(420 68)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:8.86s;--x:35px;--y:-15px\"><path transform=\"translate(420 68)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g>"
}
],
"write": [
{
"t": "c",
"h": "x＝5：兩分球 5 次進 3 顆得 6 分；三分球 15 次進 6 顆得 18 分；6＋18＝24 ✓"
},
{
"t": "c",
"h": "x＝10：進 6 顆得 12 分；進 4 顆得 12 分；12＋12＝24 ✓"
},
{
"t": "c",
"h": "x＝15：進 9 顆得 18 分；進 2 顆得 6 分；18＋6＝24 ✓"
}
],
"hide": [
"mg",
"sb"
]
},
{
"stage": "神奇驗算",
"scene": "main",
"say": "為什麼不管 x 是多少，總分都是 24？",
"seg": [
{
"t": "為什麼不管 x 是多少，總分都是 24？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "為什麼不管 x 是多少，總分都是 24？",
"draw": [],
"write": [],
"hide": [],
"quiz": {
"ask": "為什麼不管怎麼分配出手，總分都是 24？",
"opts": [
{
"h": "60%＋40% 剛好是 100%",
"ok": false,
"hint": {
"say": "兩個命中率加起來剛好 100%，只是巧合。想想看，兩分球投一次，平均拿幾分？三分球呢？",
"seg": [
{
"t": "兩個命中率加起來剛好 100%，只是巧合。",
"r": 1,
"p": 1.06,
"b": 0
},
{
"t": "想想看，兩分球投一次，平均拿幾分？三分球呢？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "兩個命中率加起來剛好 100%，只是巧合。想想看，兩分球投一次，平均拿幾分？三分球呢？"
}
},
{
"h": "每出手一次，平均都拿 1.2 分",
"ok": true
},
{
"h": "書豪運氣特別好",
"ok": false,
"hint": {
"say": "跟運氣無關喔。我們用 5、10、15 試，每次都是 24，一定有原因。",
"seg": [
{
"t": "跟運氣無關喔。我們用 5、10、15 試，每次都是 24，一定有原因。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "跟運氣無關喔。我們用 5、10、15 試，每次都是 24，一定有原因。"
}
}
],
"ok": {
"say": "太厲害了！兩分球投一次，平均 2 乘0.6，是1.2分；三分球投一次，3 乘0.4，也是1.2分。每球都一樣，所以 20 次出手，20 乘1.2，就是 24 分。",
"seg": [
{
"t": "太厲害了！兩分球投一次，平均 2 乘零點六，是一點二分；三分球投一次，3 乘零點四，也是一點二分。每球都一樣，所以 20 次出手，20 乘一點二，就是 24 分。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "太厲害了！兩分球投一次，平均 2 乘零點六，是一點二分；三分球投一次，3 乘零點四，也是一點二分。每球都一樣，所以 20 次出手，20 乘一點二，就是 24 分。"
},
"again": {
"say": "換個說法：把每次出手想成一張「平均 1.2 分」的票。兩分球的票跟三分球的票，價值一模一樣。手上有 20 張票，怎麼換都是 24 分。",
"seg": [
{
"t": "換個說法：把每次出手想成一張「平均 1.2 分」的票。兩分球的票跟三分球的票，價值一模一樣。手上有 20 張票，怎麼換都是 24 分。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：把每次出手想成一張「平均 1.2 分」的票。兩分球的票跟三分球的票，價值一模一樣。手上有 20 張票，怎麼換都是 24 分。"
},
"okdraw": [
{
"id": "avg",
"svg": "<g class=\"fx a-bounce\" style=\"--d:0.30s\"><rect x=\"150\" y=\"6\" width=\"260\" height=\"30\" rx=\"15\" fill=\"#d7f1dc\" stroke=\"#17804a\" stroke-width=\"2.4\"/><text x=\"280\" y=\"27\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" style=\"fill:#17804a\">每次出手平均 1.2 分 × 20 次 ＝ 24</text></g>"
}
],
"okwrite": [
{
"t": "k",
"h": "秘密：兩分 2×0.6＝1.2，三分 3×0.4＝1.2；每次出手平均都是 1.2 分，20×1.2＝24"
}
]
}
},
{
"stage": "類題挑戰",
"scene": "lei",
"say": "換你來挑戰！小安也只投兩分球跟三分球，沒有罰球。兩分球命中率75%，三分球命中率50%，一共出手 12 次。她總共得幾分？一樣設兩分球出手 x 次，這次每一步都由你來回答。",
"seg": [
{
"t": "換你來挑戰！小安也只投兩分球跟三分球，沒有罰球。兩分球命中率百分之七十五，三分球命中率百分之五十，一共出手 12 次。",
"r": 1,
"p": 1.06,
"b": 0
},
{
"t": "她總共得幾分？",
"r": 1,
"p": 1.12,
"b": 200
},
{
"t": "一樣設兩分球出手 x 次，這次每一步都由你來回答。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換你來挑戰！小安也只投兩分球跟三分球，沒有罰球。兩分球命中率百分之七十五，三分球命中率百分之五十，一共出手 12 次。她總共得幾分？一樣設兩分球出手 x 次，這次每一步都由你來回答。",
"draw": [
{
"id": "lcourt",
"svg": "<g class=\"fx a-fade\" style=\"--d:0.20s\"><rect x=\"0\" y=\"266\" width=\"560\" height=\"34\" fill=\"#f2d29b\"/><path d=\"M0 266L560 266\" stroke=\"#c48a3a\" stroke-width=\"2\"/><path d=\"M330 266L330 300\" stroke=\"#ffffff\" stroke-width=\"3\" stroke-dasharray=\"6 4\"/><text x=\"430\" y=\"290\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" style=\"fill:#e07b00\">兩分區</text><text x=\"170\" y=\"290\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" style=\"fill:#e07b00\">三分區（三分線外）</text></g><g class=\"fx a-fade\" style=\"--d:0.40s\"><rect x=\"522\" y=\"18\" width=\"9\" height=\"82\" rx=\"2\" fill=\"#ffffff\" stroke=\"#6b7686\" stroke-width=\"2\"/><rect x=\"531\" y=\"40\" width=\"8\" height=\"226\" fill=\"#9aa3ac\"/><path d=\"M474 70L481 100L509 100L516 70M482 70L490 100M508 70L500 100M495 70L495 100M477 82L513 82M479 92L511 92\" fill=\"none\" stroke=\"#c9ced4\" stroke-width=\"1.6\"/><ellipse cx=\"495\" cy=\"70\" rx=\"22\" ry=\"5\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"3.4\"/><path d=\"M517 70L522 70\" stroke=\"#d63a2f\" stroke-width=\"3\"/></g>"
},
{
"id": "lsh",
"svg": "<g class=\"fx a-shoot spk\" style=\"--d:1.00s;--du:1.5s;--tx:385px;--ty:-146px;--h:110px\"><g><circle cx=\"110\" cy=\"210\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M97 210L123 210M110 197L110 223M100.9 200.9Q107.4 210 100.9 219.1M119.1 200.9Q112.6 210 119.1 219.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><text x=\"455\" y=\"128\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#d63a2f;--d:2.40s\">唰！</text><g class=\"fx a-spark spk\" style=\"--d:2.50s;--x:32px;--y:8px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.56s;--x:16px;--y:24px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.62s;--x:-10px;--y:26px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.50s;--x:-30px;--y:13px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.56s;--x:-32px;--y:-8px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.62s;--x:-16px;--y:-24px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.50s;--x:10px;--y:-26px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.56s;--x:30px;--y:-13px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g>"
},
{
"id": "lbd",
"svg": "<g class=\"fx a-pop\" style=\"--d:3.00s\"><rect x=\"20\" y=\"20\" width=\"200\" height=\"34\" rx=\"17\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2.4\"/><text x=\"120.0\" y=\"43\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" style=\"fill:#1f5fd1\">兩分球　命中率 75%</text></g><g class=\"fx a-pop\" style=\"--d:4.40s\"><rect x=\"20\" y=\"64\" width=\"200\" height=\"34\" rx=\"17\" fill=\"#ffe2c2\" stroke=\"#e07b00\" stroke-width=\"2.4\"/><text x=\"120.0\" y=\"87\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" style=\"fill:#e07b00\">三分球　命中率 50%</text></g><g class=\"fx a-pop\" style=\"--d:5.80s\"><rect x=\"20\" y=\"108\" width=\"200\" height=\"34\" rx=\"17\" fill=\"#ffffff\" stroke=\"#1d2330\" stroke-width=\"2.4\"/><text x=\"120.0\" y=\"131\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" style=\"fill:#1d2330\">共出手 12 次</text></g>"
}
],
"write": [
{
"t": "p",
"h": "類題：小安只投進兩分球和三分球，沒有罰球；兩分球命中率 75%，三分球命中率 50%，共出手 12 次。總共得幾分？"
},
{
"t": "m",
"h": "設兩分球出手 x 次，三分球 (12-x) 次"
}
],
"hide": []
},
{
"stage": "類題挑戰",
"scene": "lei",
"say": "兩分球的得分是多少？",
"seg": [
{
"t": "兩分球的得分是多少？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "兩分球的得分是多少？",
"draw": [],
"write": [],
"hide": [],
"quiz": {
"ask": "兩分球得分＝？（出手 x 次，命中率 75%）",
"opts": [
{
"h": "0.75x",
"ok": false,
"hint": {
"say": "0.75x是進球數。進一顆拿 2 分，還要再乘 2 喔。",
"seg": [
{
"t": "零點七五 x是進球數。進一顆拿 2 分，還要再乘 2 喔。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "零點七五 x是進球數。進一顆拿 2 分，還要再乘 2 喔。"
}
},
{
"h": "1.5x",
"ok": true
},
{
"h": "2.75x",
"ok": false,
"hint": {
"say": "命中率跟 2 分要相乘，不是相加：0.75乘 2。",
"seg": [
{
"t": "命中率跟 2 分要相乘，不是相加：零點七五乘 2。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "命中率跟 2 分要相乘，不是相加：零點七五乘 2。"
}
},
{
"h": "150x",
"ok": false,
"hint": {
"say": "75%要先換成0.75。",
"seg": [
{
"t": "百分之七十五要先換成零點七五。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "百分之七十五要先換成零點七五。"
}
}
],
"ok": {
"say": "很好！進球數0.75x，乘 2 分，等於1.5x。",
"seg": [
{
"t": "很好！進球數零點七五 x，乘 2 分，等於一點五 x。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "很好！進球數零點七五 x，乘 2 分，等於一點五 x。"
},
"again": {
"say": "換個說法：投 4 次進 3 顆，得 6 分，平均每投一次 1.5 分。投 x 次，就是1.5x分。",
"seg": [
{
"t": "換個說法：投 4 次進 3 顆，得 6 分，平均每投一次 1.5 分。投 x 次，就是一點五 x分。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：投 4 次進 3 顆，得 6 分，平均每投一次 1.5 分。投 x 次，就是一點五 x分。"
},
"okdraw": [
{
"id": "lv1",
"svg": "<g class=\"fx a-bounce\" style=\"--d:0.30s\"><text x=\"130\" y=\"190\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" style=\"fill:#1f5fd1\">1.5<tspan font-style=\"italic\">x</tspan> 分</text></g><g class=\"fx a-spark spk\" style=\"--d:0.65s;--x:44px;--y:11px\"><path transform=\"translate(130 181.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.71s;--x:21px;--y:33px\"><path transform=\"translate(130 181.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.77s;--x:-14px;--y:35px\"><path transform=\"translate(130 181.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.65s;--x:-41px;--y:17px\"><path transform=\"translate(130 181.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.71s;--x:-44px;--y:-11px\"><path transform=\"translate(130 181.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.77s;--x:-21px;--y:-33px\"><path transform=\"translate(130 181.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.65s;--x:14px;--y:-35px\"><path transform=\"translate(130 181.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.71s;--x:41px;--y:-17px\"><path transform=\"translate(130 181.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g>"
}
],
"okwrite": [
{
"t": "m",
"h": "兩分球得分＝0.75x×2＝1.5x"
}
]
}
},
{
"stage": "類題挑戰",
"scene": "lei",
"say": "三分球的得分呢？",
"seg": [
{
"t": "三分球的得分呢？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "三分球的得分呢？",
"draw": [],
"write": [],
"hide": [],
"quiz": {
"ask": "三分球得分＝0.5(12-x)×3＝？",
"opts": [
{
"h": "36-3x",
"ok": false,
"hint": {
"say": "這是 3 乘(12−x)，忘了乘命中率0.5囉。",
"seg": [
{
"t": "這是 3 乘括號 12 減 x，忘了乘命中率零點五囉。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "這是 3 乘括號 12 減 x，忘了乘命中率零點五囉。"
}
},
{
"h": "18-0.5x",
"ok": false,
"hint": {
"say": "x 那一項也要乘1.5，是1.5x。",
"seg": [
{
"t": "x 那一項也要乘一點五，是一點五 x。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "x 那一項也要乘一點五，是一點五 x。"
}
},
{
"h": "18-1.5x",
"ok": true
},
{
"h": "1.5x-18",
"ok": false,
"hint": {
"say": "括號是 12 減 x，乘開是 18 減1.5x，順序不能倒過來。",
"seg": [
{
"t": "括號是 12 減 x，乘開是 18 減一點五 x，順序不能倒過來。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "括號是 12 減 x，乘開是 18 減一點五 x，順序不能倒過來。"
}
}
],
"ok": {
"say": "答對！0.5乘 3 是1.5，1.5乘(12−x)，等於 18 減1.5x。",
"seg": [
{
"t": "答對！零點五乘 3 是一點五，一點五乘括號 12 減 x，等於 18 減一點五 x。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "答對！零點五乘 3 是一點五，一點五乘括號 12 減 x，等於 18 減一點五 x。"
},
"again": {
"say": "換個說法：先算數字0.5乘 3 等於1.5，再用分配律：1.5乘 12 是 18，1.5乘 x 是1.5x。",
"seg": [
{
"t": "換個說法：先算數字零點五乘 3 等於一點五，再用分配律：一點五乘 12 是 18，一點五乘 x 是一點五 x。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：先算數字零點五乘 3 等於一點五，再用分配律：一點五乘 12 是 18，一點五乘 x 是一點五 x。"
},
"okdraw": [
{
"id": "lv2",
"svg": "<g class=\"fx a-bounce\" style=\"--d:0.30s\"><text x=\"330\" y=\"190\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" style=\"fill:#e07b00\">18−1.5<tspan font-style=\"italic\">x</tspan> 分</text></g><g class=\"fx a-spark spk\" style=\"--d:0.65s;--x:44px;--y:11px\"><path transform=\"translate(330 181.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.71s;--x:21px;--y:33px\"><path transform=\"translate(330 181.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.77s;--x:-14px;--y:35px\"><path transform=\"translate(330 181.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.65s;--x:-41px;--y:17px\"><path transform=\"translate(330 181.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.71s;--x:-44px;--y:-11px\"><path transform=\"translate(330 181.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.77s;--x:-21px;--y:-33px\"><path transform=\"translate(330 181.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.65s;--x:14px;--y:-35px\"><path transform=\"translate(330 181.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.71s;--x:41px;--y:-17px\"><path transform=\"translate(330 181.6)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g>"
}
],
"okwrite": [
{
"t": "m",
"h": "三分球得分＝0.5(12-x)×3＝18-1.5x"
}
]
}
},
{
"stage": "類題挑戰",
"scene": "lei",
"say": "總共得幾分？",
"seg": [
{
"t": "總共得幾分？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "總共得幾分？",
"draw": [],
"write": [],
"hide": [],
"quiz": {
"ask": "1.5x＋(18-1.5x)＝？",
"opts": [
{
"h": "3x+18",
"ok": false,
"hint": {
"say": "1.5x跟負1.5x，是抵銷，不是相加。",
"seg": [
{
"t": "一點五 x跟負一點五 x，是抵銷，不是相加。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "一點五 x跟負一點五 x，是抵銷，不是相加。"
}
},
{
"h": "18",
"ok": true
},
{
"h": "36",
"ok": false,
"hint": {
"say": "只有一個 18 喔，x 的兩項抵銷以後就剩 18。",
"seg": [
{
"t": "只有一個 18 喔，x 的兩項抵銷以後就剩 18。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "只有一個 18 喔，x 的兩項抵銷以後就剩 18。"
}
},
{
"h": "算不出來",
"ok": false,
"hint": {
"say": "x 會自己消掉，先合併同類項試試看！",
"seg": [
{
"t": "x 會自己消掉，先合併同類項試試看！",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "x 會自己消掉，先合併同類項試試看！"
}
}
],
"ok": {
"say": "全對！x 又消失了，總共 18 分。驗算：x 是 4，兩分球進 3 顆 6 分，三分球 8 次進 4 顆 12 分，6 加 12 是 18。x 是 8，12 加 6，也是 18！",
"seg": [
{
"t": "全對！x 又消失了，總共 18 分。驗算：x 是 4，兩分球進 3 顆 6 分，三分球 8 次進 4 顆 12 分，6 加 12 是 18。x 是 8，12 加 6，也是 18！",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "全對！x 又消失了，總共 18 分。驗算：x 是 4，兩分球進 3 顆 6 分，三分球 8 次進 4 顆 12 分，6 加 12 是 18。x 是 8，12 加 6，也是 18！"
},
"again": {
"say": "換個說法：兩分球每投一次平均1.5分，三分球每投一次也是1.5分，12 次就是 12 乘1.5，18 分。",
"seg": [
{
"t": "換個說法：兩分球每投一次平均一點五分，三分球每投一次也是一點五分，12 次就是 12 乘一點五，18 分。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：兩分球每投一次平均一點五分，三分球每投一次也是一點五分，12 次就是 12 乘一點五，18 分。"
},
"okdraw": [
{
"id": "lv3",
"svg": "<g class=\"fx a-bounce\" style=\"--d:0.40s\"><rect x=\"300\" y=\"22\" width=\"150\" height=\"64\" rx=\"10\" fill=\"#1d2330\" stroke=\"#1d2330\" stroke-width=\"3\"/><text x=\"375\" y=\"46\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" style=\"fill:#ffd84a\">總得分</text><text x=\"375\" y=\"78\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" style=\"fill:#ffd84a\">18 分</text></g>"
}
],
"okwrite": [
{
"t": "a",
"h": "總共得 18 分"
},
{
"t": "c",
"h": "驗算 x＝4：6＋12＝18；x＝8：12＋6＝18 ✓"
}
]
}
},
{
"stage": "類題挑戰",
"scene": "lei",
"say": "最後一題，動動腦！如果三分球命中率改成40%，兩分球還是75%，總分還會跟 x 無關嗎？",
"seg": [
{
"t": "最後一題，動動腦！",
"r": 1,
"p": 1.06,
"b": 0
},
{
"t": "如果三分球命中率改成百分之四十，兩分球還是百分之七十五，總分還會跟 x 無關嗎？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "最後一題，動動腦！如果三分球命中率改成百分之四十，兩分球還是百分之七十五，總分還會跟 x 無關嗎？",
"draw": [],
"write": [],
"hide": [
"lv1",
"lv2",
"lsh"
],
"quiz": {
"ask": "三分球命中率改成 40%，總分還會跟 x 無關嗎？",
"opts": [
{
"h": "會，一樣跟 x 無關",
"ok": false,
"hint": {
"say": "算算看每次出手平均拿幾分：兩分球 2 乘0.75是1.5，三分球 3 乘0.4是1.2——不一樣了喔。",
"seg": [
{
"t": "算算看每次出手平均拿幾分：兩分球 2 乘零點七五是一點五，三分球 3 乘零點四是一點二",
"r": 1,
"p": 1.06,
"b": 180
},
{
"t": "不一樣了喔。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "算算看每次出手平均拿幾分：兩分球 2 乘零點七五是一點五，三分球 3 乘零點四是一點二——不一樣了喔。"
}
},
{
"h": "不會，總分會跟 x 有關",
"ok": true
}
],
"ok": {
"say": "答對了！兩分球每投平均1.5分，三分球只剩1.2分，不一樣，x 就消不掉了。總分是1.5x加1.2乘(12−x)，等於0.3x+14.4，會跟著 x 變。",
"seg": [
{
"t": "答對了！兩分球每投平均一點五分，三分球只剩一點二分，不一樣，x 就消不掉了。總分是一點五 x加一點二乘括號 12 減 x，等於零點三 x 加十四點四，會跟著 x 變。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "答對了！兩分球每投平均一點五分，三分球只剩一點二分，不一樣，x 就消不掉了。總分是一點五 x加一點二乘括號 12 減 x，等於零點三 x 加十四點四，會跟著 x 變。"
},
"again": {
"say": "換個說法：x 能消掉，是因為兩種球「每投一次的平均分」剛好一樣。只要兩個平均分不一樣，兩分球多投一點、少投一點，總分就會變。",
"seg": [
{
"t": "換個說法：x 能消掉，是因為兩種球「每投一次的平均分」剛好一樣。只要兩個平均分不一樣，兩分球多投一點、少投一點，總分就會變。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：x 能消掉，是因為兩種球「每投一次的平均分」剛好一樣。只要兩個平均分不一樣，兩分球多投一點、少投一點，總分就會變。"
},
"okdraw": [],
"okwrite": [
{
"t": "k",
"h": "x 會消掉的條件：2×兩分命中率＝3×三分命中率"
},
{
"t": "m",
"h": "1.5x＋1.2(12-x)＝0.3x＋14.4",
"n": "跟 x 有關"
}
]
}
},
{
"stage": "重點回顧",
"scene": "lei",
"say": "你真的會了！幫你抓一下重點：不知道的量先設 x；進球數是出手數乘命中率；得分再乘 2 分或 3 分；合併同類項，x 消掉了，答案就跟怎麼分配無關。最後代數字驗算，保證不會錯。",
"seg": [
{
"t": "你真的會了！幫你抓一下重點：不知道的量先設 x；進球數是出手數乘命中率；得分再乘 2 分或 3 分；合併同類項，x 消掉了，答案就跟怎麼分配無關。最後代數字驗算，保證不會錯。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "你真的會了！幫你抓一下重點：不知道的量先設 x；進球數是出手數乘命中率；得分再乘 2 分或 3 分；合併同類項，x 消掉了，答案就跟怎麼分配無關。最後代數字驗算，保證不會錯。",
"draw": [
{
"id": "fin",
"svg": "<g class=\"fx a-fall spk\" style=\"--d:0.20s;--du:1.8s;--x:-30px;--y:180px\"><rect x=\"20\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ffd84a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.32s;--du:2.0s;--x:7px;--y:233px\"><rect x=\"23\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ff8a3d\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.44s;--du:2.2s;--x:-16px;--y:196px\"><rect x=\"26\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#1f5fd1\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.56s;--du:2.4000000000000004s;--x:21px;--y:249px\"><rect x=\"29\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#17804a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.68s;--du:1.8s;--x:-2px;--y:212px\"><rect x=\"32\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#d63a2f\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.80s;--du:2.0s;--x:-25px;--y:265px\"><rect x=\"35\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#7b4bc4\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.92s;--du:2.2s;--x:12px;--y:228px\"><rect x=\"38\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ffd84a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.20s;--du:2.4000000000000004s;--x:-11px;--y:191px\"><rect x=\"41\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ff8a3d\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.32s;--du:1.8s;--x:26px;--y:244px\"><rect x=\"44\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#1f5fd1\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.44s;--du:2.0s;--x:3px;--y:207px\"><rect x=\"47\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#17804a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.56s;--du:2.2s;--x:-20px;--y:260px\"><rect x=\"50\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#d63a2f\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.68s;--du:2.4000000000000004s;--x:17px;--y:223px\"><rect x=\"53\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#7b4bc4\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.80s;--du:1.8s;--x:-6px;--y:186px\"><rect x=\"56\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ffd84a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.92s;--du:2.0s;--x:-29px;--y:239px\"><rect x=\"59\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ff8a3d\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.20s;--du:2.2s;--x:8px;--y:202px\"><rect x=\"62\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#1f5fd1\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.32s;--du:2.4000000000000004s;--x:-15px;--y:255px\"><rect x=\"65\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#17804a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.44s;--du:1.8s;--x:22px;--y:218px\"><rect x=\"68\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#d63a2f\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.56s;--du:2.0s;--x:-1px;--y:181px\"><rect x=\"71\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#7b4bc4\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.68s;--du:2.2s;--x:-24px;--y:234px\"><rect x=\"74\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ffd84a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.80s;--du:2.4000000000000004s;--x:13px;--y:197px\"><rect x=\"77\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ff8a3d\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.92s;--du:1.8s;--x:-10px;--y:250px\"><rect x=\"80\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#1f5fd1\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.20s;--du:2.0s;--x:27px;--y:213px\"><rect x=\"83\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#17804a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.32s;--du:2.2s;--x:4px;--y:266px\"><rect x=\"86\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#d63a2f\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.44s;--du:2.4000000000000004s;--x:-19px;--y:229px\"><rect x=\"89\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#7b4bc4\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.56s;--du:1.8s;--x:18px;--y:192px\"><rect x=\"92\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ffd84a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.68s;--du:2.0s;--x:-5px;--y:245px\"><rect x=\"95\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ff8a3d\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.80s;--du:2.2s;--x:-28px;--y:208px\"><rect x=\"98\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#1f5fd1\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.92s;--du:2.4000000000000004s;--x:9px;--y:261px\"><rect x=\"101\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#17804a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.20s;--du:1.8s;--x:-14px;--y:224px\"><rect x=\"104\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#d63a2f\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.32s;--du:2.0s;--x:23px;--y:187px\"><rect x=\"107\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#7b4bc4\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.44s;--du:2.2s;--x:0px;--y:240px\"><rect x=\"110\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ffd84a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.56s;--du:2.4000000000000004s;--x:-23px;--y:203px\"><rect x=\"113\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ff8a3d\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.68s;--du:1.8s;--x:14px;--y:256px\"><rect x=\"116\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#1f5fd1\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.80s;--du:2.0s;--x:-9px;--y:219px\"><rect x=\"119\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#17804a\"/></g><g class=\"fx a-wob\" style=\"--d:0.60s\"><path transform=\"translate(260 128) scale(5)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\" stroke=\"#e0a800\" stroke-width=\".6\"/></g><g class=\"fx a-bounce\" style=\"--d:1.20s\"><rect x=\"202\" y=\"172\" width=\"116\" height=\"42\" rx=\"12\" fill=\"#ffffff\" stroke=\"#d63a2f\" stroke-width=\"3\"/><text x=\"260\" y=\"202\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" style=\"fill:#d63a2f\">過關！</text></g><g class=\"fx a-spark spk\" style=\"--d:1.00s;--x:86px;--y:21px\"><path transform=\"translate(260 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.06s;--x:61px;--y:53px\"><path transform=\"translate(260 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.12s;--x:20px;--y:70px\"><path transform=\"translate(260 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.00s;--x:-27px;--y:69px\"><path transform=\"translate(260 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.06s;--x:-66px;--y:49px\"><path transform=\"translate(260 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.12s;--x:-88px;--y:16px\"><path transform=\"translate(260 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.00s;--x:-86px;--y:-21px\"><path transform=\"translate(260 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.06s;--x:-61px;--y:-53px\"><path transform=\"translate(260 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.12s;--x:-20px;--y:-70px\"><path transform=\"translate(260 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.00s;--x:27px;--y:-69px\"><path transform=\"translate(260 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.06s;--x:66px;--y:-49px\"><path transform=\"translate(260 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.12s;--x:88px;--y:-16px\"><path transform=\"translate(260 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-shoot spk\" style=\"--d:1.60s;--du:1.5s;--tx:385px;--ty:-146px;--h:110px\"><g><circle cx=\"110\" cy=\"210\" r=\"13\" fill=\"#f08a24\" stroke=\"#7a3500\" stroke-width=\"1.6\"/><path d=\"M97 210L123 210M110 197L110 223M100.9 200.9Q107.4 210 100.9 219.1M119.1 200.9Q112.6 210 119.1 219.1\" fill=\"none\" stroke=\"#7a3500\" stroke-width=\"1.2\"/></g></g><text x=\"455\" y=\"128\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#d63a2f;--d:3.00s\">唰！</text><g class=\"fx a-spark spk\" style=\"--d:3.10s;--x:32px;--y:8px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:3.16s;--x:16px;--y:24px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:3.22s;--x:-10px;--y:26px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:3.10s;--x:-30px;--y:13px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:3.16s;--x:-32px;--y:-8px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:3.22s;--x:-16px;--y:-24px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:3.10s;--x:10px;--y:-26px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:3.16s;--x:30px;--y:-13px\"><path transform=\"translate(495 84)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g>"
}
],
"write": [
{
"t": "r",
"h": [
"不知道各投幾次 ⇒ 設兩分球出手 x 次，三分球 (20-x) 次",
"進球數＝出手數×命中率（60%＝0.6）",
"得分＝進球數×2 或 ×3",
"1.2x＋24-1.2x：x 消掉，總分 24 跟 x 無關",
"秘密：每次出手平均分一樣（2×0.6＝3×0.4＝1.2）",
"代 x＝5、10、15 驗算，都是 24"
]
}
],
"hide": [
"lv3",
"lbd"
]
}
]
};
