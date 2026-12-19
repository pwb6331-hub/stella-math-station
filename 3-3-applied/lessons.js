/* 3-3 應用問題白板講解：教學內容（由 build.py 產生）
   say＝字幕、tts＝唸讀稿、add＝寫上白板的內容
   項目 t：m 算式　c 驗算　a 答案　nl 數線　k 觀念　w 常錯　p 補充　r 重點回顧 */
window.LESSONS = [
 {
  "id": "con",
  "tag": "觀念",
  "name": "解應用問題五步驟",
  "page": "A",
  "q": "主題 1　應用問題：用一元一次方程式解應用問題<br>① 依題意假設未知數 <i>x</i> → ② 列 <i>x</i> 的一元一次方程式 → ③ 利用等量公理或移項法則，解方程式 → ④ 檢查 <i>x</i> 的值是否符合題目或情境要求 → ⑤ 寫出答案<br>檢驗：若所求得的解與現實生活或原題意不符合時，則稱這個問題<b>無解</b>或沒有答案。<br>例 (1) 人數、(票)張數、題數、(樹)棵數、(筆)枝數等一定是正整數。(2) 圖形的長度、角度、面積等一定是正數。",
  "ans": "設 → 列 → 解 → 驗 → 答",
  "steps": [
   {
    "say": "應用題一大段文字，看了就不知道從哪裡下手？其實它就是一個翻譯遊戲——把中文，翻成方程式。翻譯有固定的五個步驟，照著走，就不會迷路喔。",
    "tts": "應用題一大段文字，看了就不知道從哪裡下手？其實它就是一個翻譯遊戲——把中文，翻成方程式。翻譯有固定的五個步驟，照著走，就不會迷路喔。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 300",
      "svg": "<g class=\"fx a-pop\" style=\"--d:0.20s\"><rect x=\"110\" y=\"8\" width=\"340\" height=\"40\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"280.0\" y=\"33.76\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#1d2330\">① 依題意假設未知數 <tspan font-style=\"italic\">x</tspan></text></g><path d=\"M280.0 51L280.0 65\" pathLength=\"1\" fill=\"none\" stroke=\"#17804a\" stroke-width=\"3\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.65s\"/><path d=\"M276.5 57.8L280.0 65L283.5 57.8\" fill=\"none\" stroke=\"#17804a\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:1.25s\"/><g class=\"fx a-pop\" style=\"--d:1.10s\"><rect x=\"110\" y=\"68\" width=\"340\" height=\"40\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"280.0\" y=\"93.76\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#1d2330\">② 列 <tspan font-style=\"italic\">x</tspan> 的一元一次方程式</text></g><path d=\"M280.0 111L280.0 125\" pathLength=\"1\" fill=\"none\" stroke=\"#17804a\" stroke-width=\"3\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.55s\"/><path d=\"M276.5 117.8L280.0 125L283.5 117.8\" fill=\"none\" stroke=\"#17804a\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:2.15s\"/><g class=\"fx a-pop\" style=\"--d:2.00s\"><rect x=\"110\" y=\"128\" width=\"340\" height=\"40\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"280.0\" y=\"153.76\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#1d2330\">③ 用等量公理或移項法則解方程式</text></g><path d=\"M280.0 171L280.0 185\" pathLength=\"1\" fill=\"none\" stroke=\"#17804a\" stroke-width=\"3\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:2.45s\"/><path d=\"M276.5 177.8L280.0 185L283.5 177.8\" fill=\"none\" stroke=\"#17804a\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:3.05s\"/><g class=\"fx a-pop\" style=\"--d:2.90s\"><rect x=\"110\" y=\"188\" width=\"340\" height=\"40\" rx=\"8\" fill=\"#ffd9d3\" stroke=\"#d63a2f\" stroke-width=\"2\"/><text x=\"280.0\" y=\"213.76\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#1d2330\">④ 檢查 <tspan font-style=\"italic\">x</tspan> 是否符合題目或情境</text></g><path d=\"M280.0 231L280.0 245\" pathLength=\"1\" fill=\"none\" stroke=\"#17804a\" stroke-width=\"3\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:3.35s\"/><path d=\"M276.5 237.8L280.0 245L283.5 237.8\" fill=\"none\" stroke=\"#17804a\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:3.95s\"/><g class=\"fx a-pop\" style=\"--d:3.80s\"><rect x=\"110\" y=\"248\" width=\"340\" height=\"40\" rx=\"8\" fill=\"#d7f1dc\" stroke=\"#17804a\" stroke-width=\"2\"/><text x=\"280.0\" y=\"273.76\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#1d2330\">⑤ 寫出答案</text></g>",
      "cap": "一元一次方程式解應用問題：五個步驟",
      "alt": "五步驟流程圖"
     },
     {
      "t": "k",
      "h": "解應用問題五步驟：設 → 列 → 解 → 驗 → 答"
     }
    ]
   },
   {
    "say": "我們用一題小題目，把五步走一遍。買 3 本一樣的筆記本，付 100 元，找回 10 元，一本多少錢？第一步——假設未知數。題目問一本多少錢，就設一本 x 元。記得把單位一起寫上去。",
    "tts": "我們用一題小題目，把五步走一遍。買 3 本一樣的筆記本，付 100 元，找回 10 元，一本多少錢？第一步——假設未知數。題目問一本多少錢，就設一本 x 元。記得把單位一起寫上去。",
    "add": [
     {
      "t": "p",
      "h": "小題目：買 3 本同價的筆記本，付 100 元，找回 10 元，一本多少元？"
     },
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 70",
      "svg": "<g class=\"fx a-pop\" style=\"--d:0.30s\"><rect x=\"10\" y=\"12\" width=\"160\" height=\"44\" rx=\"8\" fill=\"#eef1f4\" stroke=\"#6b7686\" stroke-width=\"2\"/><text x=\"90.0\" y=\"39.4\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\">問什麼？</text></g><path d=\"M173 34.0L197 34.0\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.75s\"/><path d=\"M189.8 37.5L197 34.0L189.8 30.5\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:1.35s\"/><g class=\"fx a-pop\" style=\"--d:1.20s\"><rect x=\"200\" y=\"12\" width=\"160\" height=\"44\" rx=\"8\" fill=\"#ffe2c2\" stroke=\"#e07b00\" stroke-width=\"2\"/><text x=\"280.0\" y=\"39.4\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\">一本多少元</text></g><path d=\"M363 34.0L387 34.0\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.65s\"/><path d=\"M379.8 37.5L387 34.0L379.8 30.5\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:2.25s\"/><g class=\"fx a-pop\" style=\"--d:2.10s\"><rect x=\"390\" y=\"12\" width=\"160\" height=\"44\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"470.0\" y=\"39.4\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\">設一本 <tspan font-style=\"italic\">x</tspan> 元</text></g>",
      "cap": "① 問什麼，通常就設什麼"
     },
     {
      "t": "m",
      "h": "設一本筆記本 x 元",
      "n": "① 設未知數，寫單位"
     }
    ]
   },
   {
    "say": "第二步，列方程式。關鍵是找出「一樣多」的東西。3 本的錢，加上找回的 10 元，就是付出去的 100 元。",
    "tts": "第二步，列方程式。關鍵是找出「一樣多」的東西。3 本的錢，加上找回的 10 元，就是付出去的 100 元。",
    "add": [
     {
      "t": "fig",
      "k": "items",
      "g": [
       {
        "i": "book",
        "n": 3,
        "tag": "3x 元",
        "sub": "3 本",
        "c": "b"
       },
       {
        "i": "coin",
        "n": 1,
        "tag": "10 元",
        "sub": "找回",
        "c": "y"
       }
      ],
      "tot": "= 100 元（付出去的錢）",
      "op": "＋",
      "cap": "付的錢＝東西的錢＋找回的錢"
     },
     {
      "t": "m",
      "h": "3x+10=100",
      "n": "② 列方程式"
     }
    ]
   },
   {
    "say": "應用題裡常出現的中文，有固定翻法。「比……多」是加，「比……少」是減，「幾倍」是乘，「共、總和」就是全部加起來；「是、等於」，就是等號。",
    "tts": "應用題裡常出現的中文，有固定翻法。「比……多」是加，「比……少」是減，「幾倍」是乘，「共、總和」就是全部加起來；「是、等於」，就是等號。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "題目的中文",
       "翻成算式"
      ],
      "rows": [
       [
        "A 比 B 多 5",
        "A=B+5"
       ],
       [
        "A 比 B 少 5",
        "A=B-5"
       ],
       [
        "A 是 B 的 2 倍",
        "A=2B"
       ],
       [
        "A 是 B 的 2 倍少 7",
        "A=2B-7"
       ],
       [
        "A 和 B 共 30",
        "A+B=30"
       ]
      ],
      "hc": 1,
      "cap": "中文翻譯成算式",
      "gap": 0.8
     },
     {
      "t": "k",
      "h": "找「一樣多」的兩件事，用等號接起來，就是方程式。"
     }
    ]
   },
   {
    "say": "第三步，解方程式。用等量公理，兩邊同減 10，得到 3x 等於 90；兩邊再同除以 3，x 等於 30。",
    "tts": "第三步，解方程式。用等量公理，兩邊同減 10，得到 3x 等於 90；兩邊再同除以 3，x 等於 30。",
    "add": [
     {
      "t": "fig",
      "k": "bal",
      "l": "3x+10",
      "r": "100",
      "op": "-10",
      "l2": "3x",
      "r2": "90",
      "cap": "兩邊同減 10"
     },
     {
      "t": "fig",
      "k": "bal",
      "l": "3x",
      "r": "90",
      "op": "÷3",
      "l2": "x",
      "r2": "30",
      "cap": "兩邊同除以 3",
      "t0": 3.4
     },
     {
      "t": "m",
      "h": "3x=90，x=30",
      "n": "③ 解方程式"
     }
    ]
   },
   {
    "say": "解出來就結束了嗎？還沒喔！第四步，檢查。方程式只負責算數字，它不知道題目在講筆記本。所以要回到題目，確認這個數字說得通。",
    "tts": "解出來就結束了嗎？還沒喔！第四步，檢查。方程式只負責算數字，它不知道題目在講筆記本。所以要回到題目，確認這個數字說得通。",
    "add": [
     {
      "t": "c",
      "h": "3 本：3×30=90 元，90+10=100 元 ✓"
     },
     {
      "t": "c",
      "h": "一本 30 元，是正數、價錢合理 ✓"
     },
     {
      "t": "k",
      "h": "檢查要代回「題目的文字」，不只是代回自己列的式子——式子列錯，代回去也會對。"
     }
    ]
   },
   {
    "say": "這一步最常被跳過。想像一下，如果算出人數是三分之三十四人，或是長度是負 4 公分——數字算得再漂亮，現實中也不可能。",
    "tts": "這一步最常被跳過。想像一下，如果算出人數是三分之三十四人，或是長度是負 4 公分——數字算得再漂亮，現實中也不可能。",
    "add": [
     {
      "t": "fig",
      "k": "opt",
      "opts": [
       {
        "k": "人數",
        "h": "x=12 人",
        "ok": true
       },
       {
        "k": "人數",
        "h": "x=<span class=\"fr\"><span>34</span><span>3</span></span> 人",
        "ok": false,
        "why": "人不能切開"
       },
       {
        "k": "長度",
        "h": "x=2.5 公分",
        "ok": true,
        "why": "正數就可以"
       },
       {
        "k": "長度",
        "h": "x=-4 公分",
        "ok": false,
        "why": "長度不能是負的"
       },
       {
        "k": "溫度",
        "h": "x=-3 ℃",
        "ok": true,
        "why": "溫度可以是負的"
       }
      ],
      "cap": "合不合理？看題目在講什麼",
      "gap": 1.0
     }
    ]
   },
   {
    "say": "課本幫我們整理了兩類。人數、張數、題數、棵數、枝數，這些一個一個數的東西——一定是正整數。圖形的長度、角度、面積——一定是正數，可以是小數或分數。",
    "tts": "課本幫我們整理了兩類。人數、張數、題數、棵數、枝數，這些一個一個數的東西——一定是正整數。圖形的長度、角度、面積——一定是正數，可以是小數或分數。",
    "add": [
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "一定是正整數",
        "h": [
         "人數、(票)張數、題數",
         "(樹)棵數、(筆)枝數"
        ],
        "c": "b"
       },
       {
        "t": "一定是正數",
        "h": [
         "圖形的長度、角度、面積",
         "可以是分數、小數"
        ],
        "c": "g"
       }
      ],
      "cap": "檢驗的兩大類"
     },
     {
      "t": "k",
      "h": "人數、張數、題數、棵數、枝數 ⇒ 正整數；長度、角度、面積 ⇒ 正數。"
     }
    ]
   },
   {
    "say": "如果解出來的數，跟現實或題意不合，我們就說——這個問題無解，或是沒有答案。方程式有解，不代表應用問題有答案喔。",
    "tts": "如果解出來的數，跟現實或題意不合，我們就說——這個問題無解，或是沒有答案。方程式有解，不代表應用問題有答案喔。",
    "add": [
     {
      "t": "m",
      "h": "解與現實或題意不合 ⇒ 本題無解（沒有答案）",
      "n": "④ 檢驗"
     },
     {
      "t": "w",
      "h": "算出 <span class=\"fr\"><span>34</span><span>3</span></span> 人，就四捨五入寫成 11 人：答案要寫「無解」，不能自己湊整數。"
     }
    ]
   },
   {
    "say": "最後一步，寫答案。回答題目問的東西，還要帶單位。題目問兩樣，就要答兩樣。",
    "tts": "最後一步，寫答案。回答題目問的東西，還要帶單位。題目問兩樣，就要答兩樣。",
    "add": [
     {
      "t": "a",
      "h": "答：一本筆記本 30 元"
     },
     {
      "t": "w",
      "h": "只寫 x=30，沒有回答題目問的東西、也沒寫單位。"
     }
    ]
   },
   {
    "say": "先停下來想一想——排隊買票的人數，解出 x 等於 7.5，答案應該寫什麼？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "tts": "先停下來想一想——排隊買票的人數，解出 x 等於 7.5，答案應該寫什麼？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "add": [
     {
      "t": "p",
      "h": "想一想：排隊買票的人數，解出 x 等於 7.5，答案應該寫什麼？"
     }
    ]
   },
   {
    "say": "答案是「無解」。人數一定是正整數，7.5 人不可能，所以這個問題沒有答案。",
    "tts": "答案是「無解」。人數一定是正整數，7.5 人不可能，所以這個問題沒有答案。",
    "add": [
     {
      "t": "p",
      "h": "想一想解答：人數要是正整數，x=7.5 不合，本題無解。"
     }
    ]
   },
   {
    "say": "幫你抓重點：設、列、解、驗、答，五步一步都不能少；特別是第四步「驗」——人數、張數要正整數，長度、面積要正數，不合就寫無解。",
    "tts": "幫你抓重點：設、列、解、驗、答，五步一步都不能少；特別是第四步「驗」——人數、張數要正整數，長度、面積要正數，不合就寫無解。",
    "add": [
     {
      "t": "r",
      "h": [
       "設：問什麼設什麼，寫單位",
       "列：找「一樣多」的兩件事用等號接",
       "解：等量公理或移項",
       "驗：代回題目，看合不合理",
       "答：回答問題、寫單位"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "ex1",
  "tag": "範例 1",
  "name": "連續整數",
  "page": "B",
  "q": "有七個連續的正整數，最大數是最小數的 2 倍少 7，則最小數為何？",
  "ans": "13",
  "steps": [
   {
    "say": "七個數，一個都不知道，要設七個未知數嗎？不用喔！連續整數一個比一個多 1，只要知道最小的那一個，其他全部都跟著出來。",
    "tts": "七個數，一個都不知道，要設七個未知數嗎？不用喔！連續整數一個比一個多 1，只要知道最小的那一個，其他全部都跟著出來。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 96",
      "svg": "<g class=\"fx a-pop\" style=\"--d:0.20s\"><rect x=\"20\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"52.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">?</text></g><path d=\"M60 36Q90 8 120 36\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:2.10s\"/><text x=\"90\" y=\"16\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:2.30s\">+1</text><g class=\"fx a-pop\" style=\"--d:0.45s\"><rect x=\"96\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"128.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">?</text></g><path d=\"M136 36Q166 8 196 36\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:2.40s\"/><text x=\"166\" y=\"16\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:2.60s\">+1</text><g class=\"fx a-pop\" style=\"--d:0.70s\"><rect x=\"172\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"204.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">?</text></g><path d=\"M212 36Q242 8 272 36\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:2.70s\"/><text x=\"242\" y=\"16\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:2.90s\">+1</text><g class=\"fx a-pop\" style=\"--d:0.95s\"><rect x=\"248\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"280.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">?</text></g><path d=\"M288 36Q318 8 348 36\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:3.00s\"/><text x=\"318\" y=\"16\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:3.20s\">+1</text><g class=\"fx a-pop\" style=\"--d:1.20s\"><rect x=\"324\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"356.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">?</text></g><path d=\"M364 36Q394 8 424 36\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:3.30s\"/><text x=\"394\" y=\"16\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:3.50s\">+1</text><g class=\"fx a-pop\" style=\"--d:1.45s\"><rect x=\"400\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"432.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">?</text></g><path d=\"M440 36Q470 8 500 36\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:3.60s\"/><text x=\"470\" y=\"16\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:3.80s\">+1</text><g class=\"fx a-pop\" style=\"--d:1.70s\"><rect x=\"476\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"508.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">?</text></g>",
      "cap": "七個連續正整數，一個比一個多 1"
     },
     {
      "t": "m",
      "h": "七個連續正整數：一個比一個多 1",
      "n": "讀題"
     }
    ]
   },
   {
    "say": "所以，設最小數是 x。後面依序是 x 加 1、x 加 2……一直到第七個。第七個是 x 加幾？",
    "tts": "所以，設最小數是 x。後面依序是 x 加 1、x 加 2……一直到第七個。第七個是 x 加幾？",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 96",
      "svg": "<g class=\"fx a-pop\" style=\"--d:0.20s\"><rect x=\"20\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#d7f1dc\" stroke=\"#17804a\" stroke-width=\"2\"/><text x=\"52.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\"><tspan font-style=\"italic\">x</tspan></text></g><path d=\"M60 36Q90 8 120 36\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:2.10s\"/><text x=\"90\" y=\"16\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:2.30s\">+1</text><g class=\"fx a-pop\" style=\"--d:0.45s\"><rect x=\"96\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"128.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\"><tspan font-style=\"italic\">x</tspan>+1</text></g><path d=\"M136 36Q166 8 196 36\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:2.40s\"/><text x=\"166\" y=\"16\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:2.60s\">+1</text><g class=\"fx a-pop\" style=\"--d:0.70s\"><rect x=\"172\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"204.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\"><tspan font-style=\"italic\">x</tspan>+2</text></g><path d=\"M212 36Q242 8 272 36\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:2.70s\"/><text x=\"242\" y=\"16\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:2.90s\">+1</text><g class=\"fx a-pop\" style=\"--d:0.95s\"><rect x=\"248\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"280.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\"><tspan font-style=\"italic\">x</tspan>+3</text></g><path d=\"M288 36Q318 8 348 36\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:3.00s\"/><text x=\"318\" y=\"16\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:3.20s\">+1</text><g class=\"fx a-pop\" style=\"--d:1.20s\"><rect x=\"324\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"356.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\"><tspan font-style=\"italic\">x</tspan>+4</text></g><path d=\"M364 36Q394 8 424 36\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:3.30s\"/><text x=\"394\" y=\"16\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:3.50s\">+1</text><g class=\"fx a-pop\" style=\"--d:1.45s\"><rect x=\"400\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"432.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\"><tspan font-style=\"italic\">x</tspan>+5</text></g><path d=\"M440 36Q470 8 500 36\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:3.60s\"/><text x=\"470\" y=\"16\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:3.80s\">+1</text><g class=\"fx a-pop\" style=\"--d:1.70s\"><rect x=\"476\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#ffe2c2\" stroke=\"#e07b00\" stroke-width=\"2\"/><text x=\"508.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\"><tspan font-style=\"italic\">x</tspan>+6</text></g>",
      "cap": "設最小數 x"
     },
     {
      "t": "m",
      "h": "設最小數為 x",
      "n": "① 設"
     }
    ]
   },
   {
    "say": "從第一個走到第七個，只跳了 6 次，所以最大數是 x 加 6。很多人直覺寫成 x 加 7——七個數，間隔只有六個喔。",
    "tts": "從第一個走到第七個，只跳了 6 次，所以最大數是 x 加 6。很多人直覺寫成 x 加 7——七個數，間隔只有六個喔。",
    "add": [
     {
      "t": "m",
      "h": "則最大數為 (x+6)"
     },
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "對",
        "h": [
         "最大數 = x+6",
         "7 個數，只跳 6 次"
        ],
        "c": "g",
        "mk": "ok"
       },
       {
        "t": "錯",
        "h": [
         "最大數 = x+7",
         "那是第 8 個數"
        ],
        "c": "r",
        "mk": "no"
       }
      ]
     },
     {
      "t": "w",
      "h": "最大數寫成 x+7：七個連續整數，最大比最小多 6。"
     }
    ]
   },
   {
    "say": "接著翻譯題目：「最大數，是最小數的 2 倍少 7」。最小數的 2 倍是 2x，少 7 就是 2x 減 7。所以最大數等於 2x 減 7。",
    "tts": "接著翻譯題目：「最大數，是最小數的 2 倍少 7」。最小數的 2 倍是 2x，少 7 就是 2x 減 7。所以最大數等於 2x 減 7。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "最大數",
          "c": "o"
         },
         "=",
         {
          "h": "最小數的 2 倍",
          "c": "g"
         },
         {
          "h": "少 7",
          "c": "r"
         }
        ]
       },
       {
        "c": [
         {
          "h": "x+6",
          "s": "new"
         },
         "=",
         {
          "h": "2x",
          "s": "new"
         },
         {
          "h": "-7",
          "s": "new"
         }
        ],
        "lab": "翻成算式"
       }
      ],
      "cap": "一句中文，翻成一條方程式"
     },
     {
      "t": "m",
      "h": "x+6=2x-7",
      "n": "② 列方程式"
     }
    ]
   },
   {
    "say": "解方程式。x 搬到右邊變減 x，負 7 搬到左邊變加 7。6 加 7 是 13，2x 減 x 是 x，所以 x 等於 13。",
    "tts": "解方程式。x 搬到右邊變減 x，負 7 搬到左邊變加 7。6 加 7 是 13，2x 減 x 是 x，所以 x 等於 13。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "x",
         {
          "h": "+6"
         },
         "=",
         "2x",
         {
          "h": "-7",
          "s": "mvl"
         }
        ]
       },
       {
        "c": [
         {
          "h": "6"
         },
         {
          "h": "+7",
          "s": "new"
         },
         "=",
         "2x",
         {
          "h": "-x",
          "s": "new"
         }
        ],
        "lab": "移項變號"
       },
       {
        "c": [
         {
          "h": "13",
          "s": "new"
         },
         "=",
         {
          "h": "x",
          "s": "new"
         }
        ],
        "lab": "合併"
       }
      ],
      "cap": "移項：搬過等號就變號"
     },
     {
      "t": "m",
      "h": "6+7=2x-x"
     },
     {
      "t": "m",
      "h": "x=13",
      "n": "③ 解"
     }
    ]
   },
   {
    "say": "檢查一下。x 等於 13，是正整數 ✓。七個數就是 13 到 19。最大數 19；最小數的 2 倍少 7，26 減 7——也是 19。完全對上！",
    "tts": "檢查一下。x 等於 13，是正整數 ✓。七個數就是 13 到 19。最大數 19；最小數的 2 倍少 7，26 減 7——也是 19。完全對上！",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 96",
      "svg": "<g class=\"fx a-pop\" style=\"--d:0.20s\"><rect x=\"20\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#d7f1dc\" stroke=\"#17804a\" stroke-width=\"2\"/><text x=\"52.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">13</text></g><g class=\"fx a-pop\" style=\"--d:0.45s\"><rect x=\"96\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"128.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">14</text></g><g class=\"fx a-pop\" style=\"--d:0.70s\"><rect x=\"172\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"204.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">15</text></g><g class=\"fx a-pop\" style=\"--d:0.95s\"><rect x=\"248\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"280.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">16</text></g><g class=\"fx a-pop\" style=\"--d:1.20s\"><rect x=\"324\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"356.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">17</text></g><g class=\"fx a-pop\" style=\"--d:1.45s\"><rect x=\"400\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"432.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">18</text></g><g class=\"fx a-pop\" style=\"--d:1.70s\"><rect x=\"476\" y=\"40\" width=\"64\" height=\"42\" rx=\"8\" fill=\"#ffe2c2\" stroke=\"#e07b00\" stroke-width=\"2\"/><text x=\"508.0\" y=\"67.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">19</text></g>",
      "cap": "代回題目：13、14、…、19"
     },
     {
      "t": "c",
      "h": "13 是正整數 ✓"
     },
     {
      "t": "c",
      "h": "最大數 19，2×13-7=19　✓"
     }
    ]
   },
   {
    "say": "答案是 13。",
    "tts": "答案是 13。",
    "add": [
     {
      "t": "a",
      "h": "答：13"
     }
    ]
   },
   {
    "say": "課本還有一個另解。最大數，能不能直接寫成 2x 減 7？可以！題目本來就說最大數是 2x 減 7。而它又比最小數多 6，所以 x 加 6 等於 2x 減 7——同一條方程式。",
    "tts": "課本還有一個另解。最大數，能不能直接寫成 2x 減 7？可以！題目本來就說最大數是 2x 減 7。而它又比最小數多 6，所以 x 加 6 等於 2x 減 7——同一條方程式。",
    "add": [
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "寫法一",
        "h": [
         "最大數 = 最小數 + 6",
         "= x+6"
        ],
        "c": "b"
       },
       {
        "t": "寫法二",
        "h": [
         "最大數 = 最小數的 2 倍少 7",
         "= 2x-7"
        ],
        "c": "o"
       }
      ],
      "cap": "同一個「最大數」，兩種寫法"
     },
     {
      "t": "m",
      "h": "另解：設最小數 x，最大數 (2x-7)；又最大數比最小數多 6 ⇒ x+6=2x-7"
     },
     {
      "t": "k",
      "h": "列方程式的訣竅：同一個量，用兩種方式表示，再用等號接起來。"
     }
    ]
   },
   {
    "say": "來一題類題，練習一下手感。五個連續正整數，最大數是最小數的 3 倍少 6，最小數是多少？先自己算算看。……",
    "tts": "來一題類題，練習一下手感。五個連續正整數，最大數是最小數的 3 倍少 6，最小數是多少？先自己算算看。……",
    "add": [
     {
      "t": "p",
      "h": "類題：五個連續正整數，最大數是最小數的 3 倍少 6，求最小數。"
     }
    ]
   },
   {
    "say": "設最小數 x，五個數只跳 4 次，最大數是 x 加 4。所以 x 加 4 等於 3x 減 6，2x 等於 10，x 等於 5。檢查：5 到 9，3 乘 5 減 6 剛好是 9 ✓。",
    "tts": "設最小數 x，五個數只跳 4 次，最大數是 x 加 4。所以 x 加 4 等於 3x 減 6，2x 等於 10，x 等於 5。檢查：5 到 9，3 乘 5 減 6 剛好是 9 ✓。",
    "add": [
     {
      "t": "p",
      "h": "類題解答：x+4=3x-6，x=5；5、6、7、8、9，3×5-6=9 ✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：連續整數，設最小的那個；n 個數，最大比最小多 n 減 1；同一個量寫兩種樣子，等號一接，方程式就出來了。",
    "tts": "幫你抓重點：連續整數，設最小的那個；n 個數，最大比最小多 n 減 1；同一個量寫兩種樣子，等號一接，方程式就出來了。",
    "add": [
     {
      "t": "r",
      "h": [
       "連續整數：設最小數 x，其餘 x+1、x+2…",
       "七個數：最大數是 x+6，不是 x+7",
       "同一個量兩種寫法 ⇒ 列等式",
       "驗：要是正整數，再代回題目"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "ex2",
  "tag": "範例 2",
  "name": "繩子對摺垂入井中",
  "page": "B",
  "q": "一條繩子對摺垂入井中，繩子超出井口 5 公尺，若摺成相等的 3 段後，垂入井中，恰好距離井底 2 公尺，求繩長和井深。",
  "ans": "繩長 42 公尺，井深 16 公尺",
  "steps": [
   {
    "say": "繩長、井深，兩個都不知道，怎麼辦？這種題目，先畫圖就贏一半。我們把繩子跟井，一步一步畫出來。",
    "tts": "繩長、井深，兩個都不知道，怎麼辦？這種題目，先畫圖就贏一半。我們把繩子跟井，一步一步畫出來。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 80",
      "svg": "<path d=\"M40 40L520 40\" pathLength=\"1\" fill=\"none\" stroke=\"#e07b00\" stroke-width=\"6\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.30s\"/><path d=\"M40 64L520 64\" pathLength=\"1\" fill=\"none\" stroke=\"#e07b00\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.20s\"/><path d=\"M40 59L40 69\" fill=\"none\" stroke=\"#e07b00\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:1.20s\"/><path d=\"M520 59L520 69\" fill=\"none\" stroke=\"#e07b00\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:1.20s\"/><text x=\"280.0\" y=\"90\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#e07b00\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.70s\">繩長</text>",
      "cap": "一條繩子"
     },
     {
      "t": "m",
      "h": "兩個未知：繩長、井深",
      "n": "讀題"
     }
    ]
   },
   {
    "say": "先設繩長 x 公尺。對摺，就是把繩子分成一樣長的 2 段，每段是二分之 x。",
    "tts": "先設繩長 x 公尺。對摺，就是把繩子分成一樣長的 2 段，每段是二分之 x。",
    "add": [
     {
      "t": "fig",
      "k": "seg",
      "bars": [
       {
        "l": "繩長 x",
        "w": 6,
        "n": 2,
        "c": "o",
        "t": [
         "<span class=\"fr\"><span>x</span><span>2</span></span>",
         "<span class=\"fr\"><span>x</span><span>2</span></span>"
        ]
       }
      ],
      "cap": "對摺：分成 2 段"
     },
     {
      "t": "m",
      "h": "設繩長 x 公尺",
      "n": "① 設"
     }
    ]
   },
   {
    "say": "對摺後垂入井中，一路碰到井底，上面還超出井口 5 公尺。所以井深，就是二分之 x 減掉 5。",
    "tts": "對摺後垂入井中，一路碰到井底，上面還超出井口 5 公尺。所以井深，就是二分之 x 減掉 5。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 290",
      "svg": "<path d=\"M120 90L180 90\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"3\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.20s\"/><path d=\"M280 90L340 90\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"3\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.20s\"/><path d=\"M114 92L106 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.20s\"/><path d=\"M288 92L280 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.20s\"/><path d=\"M125 92L117 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.20s\"/><path d=\"M299 92L291 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.20s\"/><path d=\"M136 92L128 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.20s\"/><path d=\"M310 92L302 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.20s\"/><path d=\"M147 92L139 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.20s\"/><path d=\"M321 92L313 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.20s\"/><path d=\"M158 92L150 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.20s\"/><path d=\"M332 92L324 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.20s\"/><rect x=\"180\" y=\"90\" width=\"100\" height=\"180\" rx=\"0\" fill=\"#e9f4ff\" stroke=\"#6b7686\" stroke-width=\"0\" class=\"fx a-fade\" style=\"--d:0.20s\"/><path d=\"M180 90V270H280V90\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:0.20s\"/><path d=\"M222 33.75V264Q230 274 238 264V33.75\" pathLength=\"1\" fill=\"none\" stroke=\"#e07b00\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:1.00s\"/><path d=\"M262 33.75L262 90\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:2.00s\"/><path d=\"M257 33.75L267 33.75\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:2.00s\"/><path d=\"M257 90L267 90\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:2.00s\"/><text x=\"270\" y=\"66.875\" text-anchor=\"start\" font-size=\"15\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:2.50s\">5</text><text x=\"210\" y=\"190\" text-anchor=\"end\" font-size=\"15\" style=\"fill:#e07b00\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:2.40s\"><tspan font-style=\"italic\">x</tspan>/2</text><path d=\"M166 90L166 270\" pathLength=\"1\" fill=\"none\" stroke=\"#1f5fd1\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:2.80s\"/><path d=\"M161 90L171 90\" fill=\"none\" stroke=\"#1f5fd1\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:2.80s\"/><path d=\"M161 270L171 270\" fill=\"none\" stroke=\"#1f5fd1\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:2.80s\"/><text x=\"158\" y=\"185.0\" text-anchor=\"end\" font-size=\"15\" style=\"fill:#1f5fd1\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:3.30s\">井深</text>",
      "cap": "對摺：繩子比井深多 5 公尺"
     },
     {
      "t": "m",
      "h": "井深 = <span class=\"fr\"><span>x</span><span>2</span></span>-5",
      "n": "對摺"
     }
    ]
   },
   {
    "say": "再看第二種。摺成相等的 3 段，每段是三分之 x。這次放下去，離井底還差 2 公尺。井深要加 2，還是減 2？繩子比較短，所以井深是三分之 x 加 2。",
    "tts": "再看第二種。摺成相等的 3 段，每段是三分之 x。這次放下去，離井底還差 2 公尺。井深要加 2，還是減 2？繩子比較短，所以井深是三分之 x 加 2。",
    "add": [
     {
      "t": "fig",
      "k": "seg",
      "bars": [
       {
        "l": "繩長 x",
        "w": 6,
        "n": 3,
        "c": "p",
        "t": [
         "<span class=\"fr\"><span>x</span><span>3</span></span>",
         "<span class=\"fr\"><span>x</span><span>3</span></span>",
         "<span class=\"fr\"><span>x</span><span>3</span></span>"
        ]
       }
      ],
      "cap": "三摺：分成 3 段"
     },
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 290",
      "svg": "<path d=\"M120 90L180 90\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"3\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.60s\"/><path d=\"M280 90L340 90\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"3\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.60s\"/><path d=\"M114 92L106 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.60s\"/><path d=\"M288 92L280 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.60s\"/><path d=\"M125 92L117 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.60s\"/><path d=\"M299 92L291 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.60s\"/><path d=\"M136 92L128 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.60s\"/><path d=\"M310 92L302 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.60s\"/><path d=\"M147 92L139 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.60s\"/><path d=\"M321 92L313 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.60s\"/><path d=\"M158 92L150 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.60s\"/><path d=\"M332 92L324 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.60s\"/><rect x=\"180\" y=\"90\" width=\"100\" height=\"180\" rx=\"0\" fill=\"#e9f4ff\" stroke=\"#6b7686\" stroke-width=\"0\" class=\"fx a-fade\" style=\"--d:0.60s\"/><path d=\"M180 90V270H280V90\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:0.60s\"/><path d=\"M214 90V243.5Q222 253.5 230 243.5V94Q238 84 246 94V247.5\" pathLength=\"1\" fill=\"none\" stroke=\"#7b4bc4\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:1.40s\"/><path d=\"M264 247.5L264 270\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:2.40s\"/><path d=\"M259 247.5L269 247.5\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:2.40s\"/><path d=\"M259 270L269 270\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:2.40s\"/><text x=\"272\" y=\"263.75\" text-anchor=\"start\" font-size=\"15\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:2.90s\">2</text><text x=\"206\" y=\"190\" text-anchor=\"end\" font-size=\"15\" style=\"fill:#7b4bc4\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:2.80s\"><tspan font-style=\"italic\">x</tspan>/3</text><path d=\"M166 90L166 270\" pathLength=\"1\" fill=\"none\" stroke=\"#1f5fd1\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:3.20s\"/><path d=\"M161 90L171 90\" fill=\"none\" stroke=\"#1f5fd1\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:3.20s\"/><path d=\"M161 270L171 270\" fill=\"none\" stroke=\"#1f5fd1\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:3.20s\"/><text x=\"158\" y=\"185.0\" text-anchor=\"end\" font-size=\"15\" style=\"fill:#1f5fd1\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:3.70s\">井深</text>",
      "cap": "三摺：繩子比井深少 2 公尺"
     },
     {
      "t": "m",
      "h": "井深 = <span class=\"fr\"><span>x</span><span>3</span></span>+2",
      "n": "三摺"
     }
    ]
   },
   {
    "say": "同一口井，深度不會變。兩種說法說的都是井深，用等號接起來——方程式就出來了。",
    "tts": "同一口井，深度不會變。兩種說法說的都是井深，用等號接起來——方程式就出來了。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 310",
      "svg": "<path d=\"M30 90L90 90\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"3\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.10s\"/><path d=\"M190 90L250 90\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"3\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.10s\"/><path d=\"M24 92L16 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M198 92L190 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M35 92L27 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M209 92L201 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M46 92L38 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M220 92L212 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M57 92L49 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M231 92L223 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M68 92L60 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M242 92L234 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><rect x=\"90\" y=\"90\" width=\"100\" height=\"180\" rx=\"0\" fill=\"#e9f4ff\" stroke=\"#6b7686\" stroke-width=\"0\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M90 90V270H190V90\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:0.10s\"/><path d=\"M132 33.75V264Q140 274 148 264V33.75\" pathLength=\"1\" fill=\"none\" stroke=\"#e07b00\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:0.30s\"/><path d=\"M172 33.75L172 90\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.30s\"/><path d=\"M167 33.75L177 33.75\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:1.30s\"/><path d=\"M167 90L177 90\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:1.30s\"/><text x=\"180\" y=\"66.875\" text-anchor=\"start\" font-size=\"15\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.80s\">5</text><path d=\"M310 90L370 90\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"3\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.10s\"/><path d=\"M470 90L530 90\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"3\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.10s\"/><path d=\"M304 92L296 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M478 92L470 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M315 92L307 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M489 92L481 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M326 92L318 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M500 92L492 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M337 92L329 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M511 92L503 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M348 92L340 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M522 92L514 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><rect x=\"370\" y=\"90\" width=\"100\" height=\"180\" rx=\"0\" fill=\"#e9f4ff\" stroke=\"#6b7686\" stroke-width=\"0\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M370 90V270H470V90\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:0.10s\"/><path d=\"M404 90V243.5Q412 253.5 420 243.5V94Q428 84 436 94V247.5\" pathLength=\"1\" fill=\"none\" stroke=\"#7b4bc4\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:0.30s\"/><path d=\"M454 247.5L454 270\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.30s\"/><path d=\"M449 247.5L459 247.5\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:1.30s\"/><path d=\"M449 270L459 270\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:1.30s\"/><text x=\"462\" y=\"263.75\" text-anchor=\"start\" font-size=\"15\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.80s\">2</text><path d=\"M76 90L76 270\" pathLength=\"1\" fill=\"none\" stroke=\"#e07b00\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.30s\"/><path d=\"M71 90L81 90\" fill=\"none\" stroke=\"#e07b00\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:1.30s\"/><path d=\"M71 270L81 270\" fill=\"none\" stroke=\"#e07b00\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:1.30s\"/><text x=\"68\" y=\"185.0\" text-anchor=\"end\" font-size=\"14\" style=\"fill:#e07b00\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.80s\"><tspan font-style=\"italic\">x</tspan>/2−5</text><path d=\"M356 90L356 270\" pathLength=\"1\" fill=\"none\" stroke=\"#7b4bc4\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.60s\"/><path d=\"M351 90L361 90\" fill=\"none\" stroke=\"#7b4bc4\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:1.60s\"/><path d=\"M351 270L361 270\" fill=\"none\" stroke=\"#7b4bc4\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:1.60s\"/><text x=\"348\" y=\"185.0\" text-anchor=\"end\" font-size=\"14\" style=\"fill:#7b4bc4\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:2.10s\"><tspan font-style=\"italic\">x</tspan>/3+2</text><text x=\"280\" y=\"304\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:2.40s\">井深一樣 ⇒ 用等號接起來</text>",
      "cap": "同一口井，井深相等"
     },
     {
      "t": "m",
      "h": "<span class=\"fr\"><span>x</span><span>2</span></span>-5=<span class=\"fr\"><span>x</span><span>3</span></span>+2",
      "n": "② 列方程式"
     },
     {
      "t": "k",
      "h": "同一個量（井深）的兩種表示 ⇒ 相等。"
     }
    ]
   },
   {
    "say": "分母 2 跟 3，最小公倍數是 6，兩邊同乘 6。每一項都要乘到——負 5 變負 30，加 2 變加 12，別漏掉！",
    "tts": "分母 2 跟 3，最小公倍數是 6，兩邊同乘 6。每一項都要乘到——負 5 變負 30，加 2 變加 12，別漏掉！",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "<span class=\"fr\"><span>x</span><span>2</span></span>",
          "b": "×6"
         },
         {
          "h": "-5",
          "b": "×6",
          "bc": "r"
         },
         "=",
         {
          "h": "<span class=\"fr\"><span>x</span><span>3</span></span>",
          "b": "×6"
         },
         {
          "h": "+2",
          "b": "×6",
          "bc": "r"
         }
        ]
       },
       {
        "c": [
         {
          "h": "3x",
          "s": "new"
         },
         {
          "h": "-30",
          "s": "new"
         },
         "=",
         {
          "h": "2x",
          "s": "new"
         },
         {
          "h": "+12",
          "s": "new"
         }
        ],
        "lab": "同乘 6"
       }
      ],
      "cap": "每一項都乘 6"
     },
     {
      "t": "m",
      "h": "3x-30=2x+12",
      "n": "兩邊同乘 6"
     },
     {
      "t": "w",
      "h": "只乘分數項：寫成 3x-5=2x+2。"
     }
    ]
   },
   {
    "say": "移項：3x 減 2x 等於 12 加 30，x 等於 42。所以繩長是 42 公尺。",
    "tts": "移項：3x 減 2x 等於 12 加 30，x 等於 42。所以繩長是 42 公尺。",
    "add": [
     {
      "t": "m",
      "h": "3x-2x=12+30"
     },
     {
      "t": "m",
      "h": "x=42",
      "n": "③ 解"
     }
    ]
   },
   {
    "say": "答案只有繩長嗎？題目還問井深！代回去：二分之 42 是 21，減 5，井深是 16 公尺。",
    "tts": "答案只有繩長嗎？題目還問井深！代回去：二分之 42 是 21，減 5，井深是 16 公尺。",
    "add": [
     {
      "t": "m",
      "h": "<span class=\"fr\"><span>1</span><span>2</span></span>×42-5=16",
      "n": "求井深"
     }
    ]
   },
   {
    "say": "檢查。用另一個條件驗算：三分之 42 是 14，加 2，也是 16 ✓。兩種算法井深一樣，而且長度都是正數，合理！",
    "tts": "檢查。用另一個條件驗算：三分之 42 是 14，加 2，也是 16 ✓。兩種算法井深一樣，而且長度都是正數，合理！",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 310",
      "svg": "<path d=\"M30 90L90 90\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"3\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.10s\"/><path d=\"M190 90L250 90\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"3\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.10s\"/><path d=\"M24 92L16 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M198 92L190 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M35 92L27 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M209 92L201 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M46 92L38 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M220 92L212 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M57 92L49 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M231 92L223 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M68 92L60 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M242 92L234 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><rect x=\"90\" y=\"90\" width=\"100\" height=\"180\" rx=\"0\" fill=\"#e9f4ff\" stroke=\"#6b7686\" stroke-width=\"0\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M90 90V270H190V90\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:0.10s\"/><path d=\"M132 33.75V264Q140 274 148 264V33.75\" pathLength=\"1\" fill=\"none\" stroke=\"#e07b00\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:0.30s\"/><path d=\"M172 33.75L172 90\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.30s\"/><path d=\"M167 33.75L177 33.75\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:1.30s\"/><path d=\"M167 90L177 90\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:1.30s\"/><text x=\"180\" y=\"66.875\" text-anchor=\"start\" font-size=\"15\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.80s\">5</text><text x=\"124\" y=\"190\" text-anchor=\"end\" font-size=\"16\" style=\"fill:#e07b00\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.20s\">21</text><path d=\"M310 90L370 90\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"3\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.10s\"/><path d=\"M470 90L530 90\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"3\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.10s\"/><path d=\"M304 92L296 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M478 92L470 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M315 92L307 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M489 92L481 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M326 92L318 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M500 92L492 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M337 92L329 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M511 92L503 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M348 92L340 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M522 92L514 102\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.10s\"/><rect x=\"370\" y=\"90\" width=\"100\" height=\"180\" rx=\"0\" fill=\"#e9f4ff\" stroke=\"#6b7686\" stroke-width=\"0\" class=\"fx a-fade\" style=\"--d:0.10s\"/><path d=\"M370 90V270H470V90\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:0.10s\"/><path d=\"M404 90V243.5Q412 253.5 420 243.5V94Q428 84 436 94V247.5\" pathLength=\"1\" fill=\"none\" stroke=\"#7b4bc4\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:0.30s\"/><path d=\"M454 247.5L454 270\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.30s\"/><path d=\"M449 247.5L459 247.5\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:1.30s\"/><path d=\"M449 270L459 270\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:1.30s\"/><text x=\"462\" y=\"263.75\" text-anchor=\"start\" font-size=\"15\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.80s\">2</text><text x=\"396\" y=\"190\" text-anchor=\"end\" font-size=\"16\" style=\"fill:#7b4bc4\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.20s\">14</text><text x=\"280\" y=\"304\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#17804a\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:2.00s\">21−5＝16　14＋2＝16</text>",
      "cap": "代回兩個條件"
     },
     {
      "t": "c",
      "h": "對摺：42÷2-5=16；三摺：42÷3+2=16　✓"
     },
     {
      "t": "c",
      "h": "繩長、井深都是正數 ✓"
     }
    ]
   },
   {
    "say": "答案：繩長 42 公尺，井深 16 公尺。",
    "tts": "答案：繩長 42 公尺，井深 16 公尺。",
    "add": [
     {
      "t": "a",
      "h": "答：繩長 42 公尺，井深 16 公尺"
     }
    ]
   },
   {
    "say": "先停下來想一想——為什麼「超出井口」是減 5，「離井底還有 2 公尺」卻是加 2？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "tts": "先停下來想一想——為什麼「超出井口」是減 5，「離井底還有 2 公尺」卻是加 2？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "add": [
     {
      "t": "p",
      "h": "想一想：為什麼「超出井口」是減 5，「離井底還有 2 公尺」卻是加 2？"
     }
    ]
   },
   {
    "say": "看圖就懂：超出井口，代表繩子比井長，井深要扣掉多的 5；離井底還有一段，代表繩子不夠長，井深要補上那 2 公尺。",
    "tts": "看圖就懂：超出井口，代表繩子比井長，井深要扣掉多的 5；離井底還有一段，代表繩子不夠長，井深要補上那 2 公尺。",
    "add": [
     {
      "t": "p",
      "h": "想一想解答：繩子比井長 ⇒ 井深＝繩段－5；繩子比井短 ⇒ 井深＝繩段＋2。"
     }
    ]
   },
   {
    "say": "幫你抓重點：先畫圖；對摺是除以 2、三摺是除以 3；超出要減、不夠要加；同一口井，井深相等就是方程式。",
    "tts": "幫你抓重點：先畫圖；對摺是除以 2、三摺是除以 3；超出要減、不夠要加；同一口井，井深相等就是方程式。",
    "add": [
     {
      "t": "r",
      "h": [
       "先畫圖再列式",
       "對摺每段 x÷2、三摺每段 x÷3",
       "超出井口要減，不到井底要加",
       "題目問兩個，答案寫兩個"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "ex3",
  "tag": "範例 3",
  "name": "原子筆與鉛筆",
  "page": "B",
  "q": "已知一枝原子筆比一枝鉛筆貴 7 元，若<u>小新</u>買了 6 枝原子筆和 2 枝鉛筆，共花了 74 元，則原子筆和鉛筆每枝各多少元？",
  "ans": "原子筆每枝 11 元，鉛筆每枝 4 元",
  "steps": [
   {
    "say": "兩種東西、兩個價錢，只能設一個 x，怎麼辦？用「比較」的那句話，把兩個價錢綁在一起就好。",
    "tts": "兩種東西、兩個價錢，只能設一個 x，怎麼辦？用「比較」的那句話，把兩個價錢綁在一起就好。",
    "add": [
     {
      "t": "fig",
      "k": "seg",
      "bars": [
       {
        "l": "原子筆",
        "w": 11,
        "n": 1,
        "c": "b",
        "t": "一枝原子筆"
       },
       {
        "l": "鉛筆",
        "w": 4,
        "n": 1,
        "c": "o",
        "t": "鉛筆"
       }
      ],
      "br": [
       {
        "bar": 0,
        "a": 4,
        "b": 11,
        "l": "貴 7 元",
        "pos": "top",
        "c": "r"
       }
      ],
      "max": 11,
      "cap": "原子筆比鉛筆貴 7 元"
     },
     {
      "t": "m",
      "h": "原子筆比鉛筆貴 7 元",
      "n": "讀題"
     }
    ]
   },
   {
    "say": "設原子筆每枝 x 元。鉛筆比較便宜 7 元，所以鉛筆每枝 x 減 7 元。",
    "tts": "設原子筆每枝 x 元。鉛筆比較便宜 7 元，所以鉛筆每枝 x 減 7 元。",
    "add": [
     {
      "t": "m",
      "h": "設原子筆每枝 x 元，鉛筆每枝 (x-7) 元",
      "n": "① 設"
     }
    ]
   },
   {
    "say": "6 枝原子筆是 6x 元；2 枝鉛筆是 2 乘括號 x 減 7。兩樣加起來，共 74 元。",
    "tts": "6 枝原子筆是 6x 元；2 枝鉛筆是 2 乘括號 x 減 7。兩樣加起來，共 74 元。",
    "add": [
     {
      "t": "fig",
      "k": "items",
      "g": [
       {
        "i": "pencil",
        "n": 6,
        "tag": "6x",
        "sub": "6 枝原子筆",
        "c": "b"
       },
       {
        "i": "pencil",
        "n": 2,
        "tag": "2(x-7)",
        "sub": "2 枝鉛筆",
        "c": "o"
       }
      ],
      "tot": "= 74 元",
      "cap": "全部花的錢"
     },
     {
      "t": "m",
      "h": "6x+2(x-7)=74",
      "n": "② 列方程式"
     },
     {
      "t": "w",
      "h": "寫成 6x+2x-7=74：2 要乘到括號裡的每一項，是 -14。"
     }
    ]
   },
   {
    "say": "解方程式。2 乘進去，得到 2x 減 14。6x 加 2x 是 8x，所以 8x 減 14 等於 74。",
    "tts": "解方程式。2 乘進去，得到 2x 減 14。6x 加 2x 是 8x，所以 8x 減 14 等於 74。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "6x+",
         {
          "h": "2",
          "c": "r",
          "to": [
           2,
           3
          ]
         },
         {
          "h": "(x"
         },
         {
          "h": "-7)"
         },
         "=74"
        ]
       },
       {
        "c": [
         "6x",
         {
          "h": "+2x",
          "s": "new"
         },
         {
          "h": "-14",
          "s": "new"
         },
         "=74"
        ],
        "lab": "乘開"
       }
      ],
      "cap": "2 要乘到每一項"
     },
     {
      "t": "m",
      "h": "6x+2x-14=74"
     },
     {
      "t": "m",
      "h": "8x-14=74"
     }
    ]
   },
   {
    "say": "負 14 移到右邊，8x 等於 88；兩邊同除以 8，x 等於 11。原子筆每枝 11 元。",
    "tts": "負 14 移到右邊，8x 等於 88；兩邊同除以 8，x 等於 11。原子筆每枝 11 元。",
    "add": [
     {
      "t": "fig",
      "k": "bal",
      "l": "8x",
      "r": "88",
      "op": "÷8",
      "l2": "x",
      "r2": "11",
      "cap": "兩邊同除以 8"
     },
     {
      "t": "m",
      "h": "8x=88，x=11",
      "n": "③ 解"
     }
    ]
   },
   {
    "say": "還沒完喔，題目問兩樣！鉛筆是 x 減 7，11 減 7，等於 4 元。",
    "tts": "還沒完喔，題目問兩樣！鉛筆是 x 減 7，11 減 7，等於 4 元。",
    "add": [
     {
      "t": "m",
      "h": "11-7=4",
      "n": "求鉛筆"
     }
    ]
   },
   {
    "say": "檢查：6 枝原子筆 66 元，2 枝鉛筆 8 元，加起來 74 元 ✓；11 比 4 貴 7 元 ✓；價錢都是正數，合理。",
    "tts": "檢查：6 枝原子筆 66 元，2 枝鉛筆 8 元，加起來 74 元 ✓；11 比 4 貴 7 元 ✓；價錢都是正數，合理。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "",
       "每枝",
       "枝數",
       "小計"
      ],
      "rows": [
       [
        "原子筆",
        "11",
        "6",
        "66"
       ],
       [
        "鉛筆",
        "4",
        "2",
        "8"
       ],
       [
        "合計",
        "",
        "",
        "74 ✓"
       ]
      ],
      "hc": 3,
      "cap": "代回題目"
     },
     {
      "t": "c",
      "h": "6×11+2×4=66+8=74　✓"
     },
     {
      "t": "c",
      "h": "11-4=7　✓"
     }
    ]
   },
   {
    "say": "答案：原子筆每枝 11 元，鉛筆每枝 4 元。",
    "tts": "答案：原子筆每枝 11 元，鉛筆每枝 4 元。",
    "add": [
     {
      "t": "a",
      "h": "答：原子筆每枝 11 元，鉛筆每枝 4 元"
     }
    ]
   },
   {
    "say": "換個設法，設鉛筆 y 元可以嗎？當然可以。原子筆就是 y 加 7。6 乘括號 y 加 7，加 2y，等於 74，8y 加 42 等於 74，y 等於 4——答案一樣。",
    "tts": "換個設法，設鉛筆 y 元可以嗎？當然可以。原子筆就是 y 加 7。6 乘括號 y 加 7，加 2y，等於 74，8y 加 42 等於 74，y 等於 4——答案一樣。",
    "add": [
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "設原子筆 x 元",
        "h": [
         "鉛筆 (x-7) 元",
         "6x+2(x-7)=74",
         "x=11"
        ],
        "c": "b"
       },
       {
        "t": "設鉛筆 y 元",
        "h": [
         "原子筆 (y+7) 元",
         "6(y+7)+2y=74",
         "y=4"
        ],
        "c": "o"
       }
      ],
      "cap": "設誰都可以，答案一樣"
     },
     {
      "t": "k",
      "h": "設貴的或便宜的都可以；設好之後，另一個用「比較」的關係表示。"
     }
    ]
   },
   {
    "say": "幫你抓重點：兩種東西，用「貴 7 元」綁成 x 跟 x 減 7；單價乘數量，再加起來等於總價；題目問兩個，就答兩個。",
    "tts": "幫你抓重點：兩種東西，用「貴 7 元」綁成 x 跟 x 減 7；單價乘數量，再加起來等於總價；題目問兩個，就答兩個。",
    "add": [
     {
      "t": "r",
      "h": [
       "用比較關係，只設一個未知數",
       "總價＝單價×數量 的和",
       "括號乘開，每一項都要乘",
       "問兩樣，答兩樣"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "ex4",
  "tag": "範例 4",
  "name": "成本、定價、打折",
  "page": "B",
  "q": "已知一瓶香水先依成本提高 20% 當作定價，再以此定價的九折當作售價，若售價為 1620 元，請問一瓶香水的成本為多少元？",
  "ans": "1500 元",
  "steps": [
   {
    "say": "成本、定價、售價，三個價錢繞來繞去，搞得頭昏？畫成一條流程線就清楚了：成本先「加價」變定價，定價再「打折」變售價。",
    "tts": "成本、定價、售價，三個價錢繞來繞去，搞得頭昏？畫成一條流程線就清楚了：成本先「加價」變定價，定價再「打折」變售價。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 100",
      "svg": "<g class=\"fx a-pop\" style=\"--d:0.20s\"><rect x=\"8\" y=\"34\" width=\"150\" height=\"50\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"83.0\" y=\"64.76\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#1d2330\">成本</text></g><path d=\"M161 59.0L203 59.0\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.65s\"/><path d=\"M195.8 62.5L203 59.0L195.8 55.5\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:1.25s\"/><text x=\"182.0\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:0.70s\">×(1+20%)</text><g class=\"fx a-pop\" style=\"--d:1.50s\"><rect x=\"206\" y=\"34\" width=\"150\" height=\"50\" rx=\"8\" fill=\"#ffe2c2\" stroke=\"#e07b00\" stroke-width=\"2\"/><text x=\"281.0\" y=\"64.76\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#1d2330\">定價</text></g><path d=\"M359 59.0L401 59.0\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.95s\"/><path d=\"M393.8 62.5L401 59.0L393.8 55.5\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:2.55s\"/><text x=\"380.0\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:2.00s\">×90%</text><g class=\"fx a-pop\" style=\"--d:2.80s\"><rect x=\"404\" y=\"34\" width=\"150\" height=\"50\" rx=\"8\" fill=\"#d7f1dc\" stroke=\"#17804a\" stroke-width=\"2\"/><text x=\"479.0\" y=\"64.76\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#1d2330\">售價</text></g>",
      "cap": "價錢的流程"
     },
     {
      "t": "m",
      "h": "成本 → 提高 20% → 定價 → 打九折 → 售價",
      "n": "讀題"
     }
    ]
   },
   {
    "say": "設成本 x 元。提高 20%，是在原本的 100% 上，再多 20%——變成成本的 1 加 20%，也就是乘 1.2。",
    "tts": "設成本 x 元。提高 20%，是在原本的 100% 上，再多 20%——變成成本的 1 加 20%，也就是乘 1.2。",
    "add": [
     {
      "t": "fig",
      "k": "pct",
      "parts": [
       {
        "p": 83.33,
        "l": "成本 100%",
        "c": "b"
       },
       {
        "p": 16.67,
        "l": "+20%",
        "c": "r"
       }
      ],
      "tot": "定價＝成本×120%＝1.2x",
      "cap": "提高 20%：變成 120%"
     },
     {
      "t": "m",
      "h": "設成本 x 元",
      "n": "① 設"
     },
     {
      "t": "m",
      "h": "定價 x×(1+20%) 元"
     }
    ]
   },
   {
    "say": "九折是乘多少？九折就是原價的 90%，乘 0.9。不是乘 0.1，也不是減 9 喔。",
    "tts": "九折是乘多少？九折就是原價的 90%，乘 0.9。不是乘 0.1，也不是減 9 喔。",
    "add": [
     {
      "t": "m",
      "h": "售價 x×(1+20%)×90% 元"
     },
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "九折",
        "h": [
         "×90%＝×0.9"
        ],
        "c": "g",
        "mk": "ok"
       },
       {
        "t": "不是",
        "h": [
         "×10%、或 -9"
        ],
        "c": "r",
        "mk": "no"
       }
      ],
      "cap": "打九折＝付 90%"
     }
    ]
   },
   {
    "say": "售價是 1620 元，所以 x 乘 1.2，再乘 0.9，等於 1620。",
    "tts": "售價是 1620 元，所以 x 乘 1.2，再乘 0.9，等於 1620。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 140",
      "svg": "<g class=\"fx a-pop\" style=\"--d:0.20s\"><rect x=\"8\" y=\"34\" width=\"150\" height=\"50\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"83.0\" y=\"64.76\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#1d2330\">成本 <tspan font-style=\"italic\">x</tspan></text></g><path d=\"M161 59.0L203 59.0\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.65s\"/><path d=\"M195.8 62.5L203 59.0L195.8 55.5\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:1.25s\"/><text x=\"182.0\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:0.70s\">×(1+20%)</text><g class=\"fx a-pop\" style=\"--d:1.50s\"><rect x=\"206\" y=\"34\" width=\"150\" height=\"50\" rx=\"8\" fill=\"#ffe2c2\" stroke=\"#e07b00\" stroke-width=\"2\"/><text x=\"281.0\" y=\"64.76\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#1d2330\">定價 1.2<tspan font-style=\"italic\">x</tspan></text></g><path d=\"M359 59.0L401 59.0\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.95s\"/><path d=\"M393.8 62.5L401 59.0L393.8 55.5\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:2.55s\"/><text x=\"380.0\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:2.00s\">×90%</text><g class=\"fx a-pop\" style=\"--d:2.80s\"><rect x=\"404\" y=\"34\" width=\"150\" height=\"50\" rx=\"8\" fill=\"#d7f1dc\" stroke=\"#17804a\" stroke-width=\"2\"/><text x=\"479.0\" y=\"64.76\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#1d2330\">售價 1.08<tspan font-style=\"italic\">x</tspan></text></g><text x=\"475\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:3.20s\">＝ 1620 元</text>",
      "cap": "一路乘下來"
     },
     {
      "t": "m",
      "h": "x×(1+20%)×90%=1620",
      "n": "② 列方程式"
     }
    ]
   },
   {
    "say": "1.2 乘 0.9 等於 1.08，所以 1.08x 等於 1620。兩邊同除以 1.08，x 等於 1500。",
    "tts": "1.2 乘 0.9 等於 1.08，所以 1.08x 等於 1620。兩邊同除以 1.08，x 等於 1500。",
    "add": [
     {
      "t": "m",
      "h": "x×1.2×0.9=1620"
     },
     {
      "t": "m",
      "h": "1.08x=1620"
     },
     {
      "t": "fig",
      "k": "bal",
      "l": "1.08x",
      "r": "1620",
      "op": "÷1.08",
      "l2": "x",
      "r2": "1500",
      "cap": "兩邊同除以 1.08"
     },
     {
      "t": "m",
      "h": "x=1500",
      "n": "③ 解"
     }
    ]
   },
   {
    "say": "檢查，從成本往後算一遍：1500 提高 20%，定價 1800 元；1800 打九折，售價 1620 元 ✓。成本是正數，而且比售價低，賣了有賺，說得通。",
    "tts": "檢查，從成本往後算一遍：1500 提高 20%，定價 1800 元；1800 打九折，售價 1620 元 ✓。成本是正數，而且比售價低，賣了有賺，說得通。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 140",
      "svg": "<g class=\"fx a-pop\" style=\"--d:0.20s\"><rect x=\"8\" y=\"34\" width=\"150\" height=\"50\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"83.0\" y=\"64.76\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#1d2330\">1500 元</text></g><path d=\"M161 59.0L203 59.0\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.65s\"/><path d=\"M195.8 62.5L203 59.0L195.8 55.5\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:1.25s\"/><text x=\"182.0\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:0.70s\">×(1+20%)</text><g class=\"fx a-pop\" style=\"--d:1.50s\"><rect x=\"206\" y=\"34\" width=\"150\" height=\"50\" rx=\"8\" fill=\"#ffe2c2\" stroke=\"#e07b00\" stroke-width=\"2\"/><text x=\"281.0\" y=\"64.76\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#1d2330\">1800 元</text></g><path d=\"M359 59.0L401 59.0\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.95s\"/><path d=\"M393.8 62.5L401 59.0L393.8 55.5\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:2.55s\"/><text x=\"380.0\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:2.00s\">×90%</text><g class=\"fx a-pop\" style=\"--d:2.80s\"><rect x=\"404\" y=\"34\" width=\"150\" height=\"50\" rx=\"8\" fill=\"#d7f1dc\" stroke=\"#17804a\" stroke-width=\"2\"/><text x=\"479.0\" y=\"64.76\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#1d2330\">1620 元</text></g><text x=\"280\" y=\"128\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#17804a\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:3.00s\">1500×1.2＝1800　1800×0.9＝1620</text>",
      "cap": "代回題目"
     },
     {
      "t": "c",
      "h": "1500×1.2=1800，1800×0.9=1620　✓"
     }
    ]
   },
   {
    "say": "答案：成本是 1500 元。",
    "tts": "答案：成本是 1500 元。",
    "add": [
     {
      "t": "a",
      "h": "答：1500 元"
     }
    ]
   },
   {
    "say": "這裡有個超常見的陷阱：先加 20%、再打九折，不等於加 10%！因為打折是用「定價」去打，不是用成本。1.2 乘 0.9 是 1.08，只賺 8%。",
    "tts": "這裡有個超常見的陷阱：先加 20%、再打九折，不等於加 10%！因為打折是用「定價」去打，不是用成本。1.2 乘 0.9 是 1.08，只賺 8%。",
    "add": [
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "對",
        "h": [
         "×1.2×0.9＝×1.08",
         "只多 8%"
        ],
        "c": "g",
        "mk": "ok"
       },
       {
        "t": "錯",
        "h": [
         "+20%-10%＝+10%",
         "×1.1"
        ],
        "c": "r",
        "mk": "no"
       }
      ]
     },
     {
      "t": "w",
      "h": "百分率直接加減：20%-10%=10%，寫成 1.1x=1620。"
     }
    ]
   },
   {
    "say": "先停下來想一想——如果成本提高 20% 當定價，再打八折賣出，是賺錢還是賠錢？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "tts": "先停下來想一想——如果成本提高 20% 當定價，再打八折賣出，是賺錢還是賠錢？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "add": [
     {
      "t": "p",
      "h": "想一想：如果成本提高 20% 當定價，再打八折賣出，是賺錢還是賠錢？"
     }
    ]
   },
   {
    "say": "1.2 乘 0.8 等於 0.96，售價只有成本的 96%——反而賠 4%！看起來先加價，打折打太多還是會賠喔。",
    "tts": "1.2 乘 0.8 等於 0.96，售價只有成本的 96%——反而賠 4%！看起來先加價，打折打太多還是會賠喔。",
    "add": [
     {
      "t": "p",
      "h": "想一想解答：1.2×0.8=0.96，售價是成本的 96%，賠 4%。"
     }
    ]
   },
   {
    "say": "幫你抓重點：提高百分之幾是乘 1 加多少；打幾折是乘零點幾；一路乘下去再列方程式；驗算時，從成本往後算一遍。",
    "tts": "幫你抓重點：提高百分之幾是乘 1 加多少；打幾折是乘零點幾；一路乘下去再列方程式；驗算時，從成本往後算一遍。",
    "add": [
     {
      "t": "r",
      "h": [
       "提高 20% ⇒ ×(1+20%)＝×1.2",
       "九折 ⇒ ×90%＝×0.9",
       "打折是用定價打",
       "驗算：從成本順著算到售價"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "ex5",
  "tag": "範例 5",
  "name": "父子年齡",
  "page": "B",
  "q": "已知父子的年齡和為 59 歲，若七年前，父親的年齡是兒子的 4 倍，則父親現年多少歲？",
  "ans": "43 歲",
  "steps": [
   {
    "say": "年齡題最容易卡在哪？「現在」跟「七年前」混在一起。先畫一條時間軸，把兩個時間點分開放。",
    "tts": "年齡題最容易卡在哪？「現在」跟「七年前」混在一起。先畫一條時間軸，把兩個時間點分開放。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 190",
      "svg": "<text x=\"200\" y=\"22\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#7b4bc4\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:0.20s\">七年前</text><text x=\"420\" y=\"22\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#1f5fd1\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:0.20s\">現在</text><path d=\"M140 176L480 176\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.20s\"/><path d=\"M472.8 179.5L480 176L472.8 172.5\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:0.80s\"/><text x=\"500\" y=\"181\" text-anchor=\"start\" font-size=\"13\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.20s\">時間</text><text x=\"40\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:0.40s\">父</text><text x=\"40\" y=\"140\" text-anchor=\"middle\" font-size=\"18\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:0.40s\">子</text><g class=\"fx a-pop\" style=\"--d:0.70s\"><rect x=\"360\" y=\"46\" width=\"120\" height=\"40\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"420.0\" y=\"72.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">?</text></g><g class=\"fx a-pop\" style=\"--d:1.00s\"><rect x=\"360\" y=\"114\" width=\"120\" height=\"40\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"420.0\" y=\"140.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">?</text></g><path d=\"M356 66L266 66\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.60s\"/><path d=\"M273.2 62.5L266 66L273.2 69.5\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:2.20s\"/><text x=\"311\" y=\"58\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:1.80s\">−7</text><path d=\"M356 134L266 134\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.80s\"/><path d=\"M273.2 130.5L266 134L273.2 137.5\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:2.40s\"/><text x=\"311\" y=\"126\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:2.00s\">−7</text><g class=\"fx a-pop\" style=\"--d:2.40s\"><rect x=\"140\" y=\"46\" width=\"120\" height=\"40\" rx=\"8\" fill=\"#e9ddff\" stroke=\"#7b4bc4\" stroke-width=\"2\"/><text x=\"200.0\" y=\"72.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">?</text></g><g class=\"fx a-pop\" style=\"--d:2.70s\"><rect x=\"140\" y=\"114\" width=\"120\" height=\"40\" rx=\"8\" fill=\"#e9ddff\" stroke=\"#7b4bc4\" stroke-width=\"2\"/><text x=\"200.0\" y=\"140.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">?</text></g><path d=\"M132 70Q104 100 132 130\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:3.40s\"/><text x=\"100\" y=\"105\" text-anchor=\"end\" font-size=\"15\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:3.80s\">4 倍</text>",
      "cap": "年齡時間軸：現在、七年前"
     },
     {
      "t": "m",
      "h": "現在：父+子=59；七年前：父=4×子",
      "n": "讀題"
     }
    ]
   },
   {
    "say": "設父親現年 x 歲。兩人年齡和 59，兒子現在就是 59 減 x 歲。",
    "tts": "設父親現年 x 歲。兩人年齡和 59，兒子現在就是 59 減 x 歲。",
    "add": [
     {
      "t": "m",
      "h": "設父現年 x 歲，子現年 (59-x) 歲",
      "n": "① 設"
     }
    ]
   },
   {
    "say": "回到七年前，兩個人都年輕 7 歲。是兩個人都要減 7，兒子也要減！父親是 x 減 7；兒子是 59 減 x 再減 7。",
    "tts": "回到七年前，兩個人都年輕 7 歲。是兩個人都要減 7，兒子也要減！父親是 x 減 7；兒子是 59 減 x 再減 7。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 190",
      "svg": "<text x=\"200\" y=\"22\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#7b4bc4\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:0.20s\">七年前</text><text x=\"420\" y=\"22\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#1f5fd1\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:0.20s\">現在</text><path d=\"M140 176L480 176\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.20s\"/><path d=\"M472.8 179.5L480 176L472.8 172.5\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:0.80s\"/><text x=\"500\" y=\"181\" text-anchor=\"start\" font-size=\"13\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.20s\">時間</text><text x=\"40\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:0.40s\">父</text><text x=\"40\" y=\"140\" text-anchor=\"middle\" font-size=\"18\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:0.40s\">子</text><g class=\"fx a-pop\" style=\"--d:0.70s\"><rect x=\"360\" y=\"46\" width=\"120\" height=\"40\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"420.0\" y=\"72.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\"><tspan font-style=\"italic\">x</tspan></text></g><g class=\"fx a-pop\" style=\"--d:1.00s\"><rect x=\"360\" y=\"114\" width=\"120\" height=\"40\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"420.0\" y=\"140.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">59−<tspan font-style=\"italic\">x</tspan></text></g><path d=\"M356 66L266 66\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.60s\"/><path d=\"M273.2 62.5L266 66L273.2 69.5\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:2.20s\"/><text x=\"311\" y=\"58\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:1.80s\">−7</text><path d=\"M356 134L266 134\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.80s\"/><path d=\"M273.2 130.5L266 134L273.2 137.5\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:2.40s\"/><text x=\"311\" y=\"126\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:2.00s\">−7</text><g class=\"fx a-pop\" style=\"--d:2.40s\"><rect x=\"140\" y=\"46\" width=\"120\" height=\"40\" rx=\"8\" fill=\"#e9ddff\" stroke=\"#7b4bc4\" stroke-width=\"2\"/><text x=\"200.0\" y=\"72.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\"><tspan font-style=\"italic\">x</tspan>−7</text></g><g class=\"fx a-pop\" style=\"--d:2.70s\"><rect x=\"140\" y=\"114\" width=\"120\" height=\"40\" rx=\"8\" fill=\"#e9ddff\" stroke=\"#7b4bc4\" stroke-width=\"2\"/><text x=\"200.0\" y=\"140.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">59−<tspan font-style=\"italic\">x</tspan>−7</text></g><path d=\"M132 70Q104 100 132 130\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:3.40s\"/><text x=\"100\" y=\"105\" text-anchor=\"end\" font-size=\"15\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:3.80s\">4 倍</text>",
      "cap": "往回推 7 年：每個人都減 7"
     },
     {
      "t": "w",
      "h": "只把父親減 7，兒子忘了減。"
     }
    ]
   },
   {
    "say": "七年前，父親是兒子的 4 倍。所以 x 減 7，等於 4 乘括號 59 減 x 減 7。",
    "tts": "七年前，父親是兒子的 4 倍。所以 x 減 7，等於 4 乘括號 59 減 x 減 7。",
    "add": [
     {
      "t": "m",
      "h": "x-7=4(59-x-7)",
      "n": "② 列方程式"
     },
     {
      "t": "w",
      "h": "寫成 x-7=4(59-x)-7：「七年前的兒子」整個要放在括號裡，再乘 4。"
     }
    ]
   },
   {
    "say": "解方程式。4 乘進去：4 乘 59 是 236，4 乘負 x 是負 4x，4 乘負 7 是負 28。",
    "tts": "解方程式。4 乘進去：4 乘 59 是 236，4 乘負 x 是負 4x，4 乘負 7 是負 28。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "4",
          "c": "r",
          "to": [
           1,
           2,
           3
          ]
         },
         {
          "h": "(59"
         },
         {
          "h": "-x"
         },
         {
          "h": "-7)"
         }
        ]
       },
       {
        "c": [
         {
          "h": "236",
          "s": "new"
         },
         {
          "h": "-4x",
          "s": "new"
         },
         {
          "h": "-28",
          "s": "new"
         }
        ],
        "lab": "乘開"
       }
      ],
      "cap": "4 乘到每一項"
     },
     {
      "t": "m",
      "h": "x-7=236-4x-28"
     }
    ]
   },
   {
    "say": "移項：負 4x 搬到左邊變加 4x，負 7 搬到右邊變加 7。5x 等於 236 減 28 加 7，等於 215。x 等於 43。",
    "tts": "移項：負 4x 搬到左邊變加 4x，負 7 搬到右邊變加 7。5x 等於 236 減 28 加 7，等於 215。x 等於 43。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "x",
         {
          "h": "-7",
          "s": "mvr"
         },
         "=236",
         {
          "h": "-4x",
          "s": "mvl"
         },
         "-28"
        ]
       },
       {
        "c": [
         "x",
         {
          "h": "+4x",
          "s": "new"
         },
         "=236-28",
         {
          "h": "+7",
          "s": "new"
         }
        ],
        "lab": "移項變號"
       },
       {
        "c": [
         {
          "h": "5x",
          "s": "new"
         },
         "=",
         {
          "h": "215",
          "s": "new"
         }
        ],
        "lab": "合併"
       }
      ],
      "cap": "搬過等號就變號"
     },
     {
      "t": "m",
      "h": "x+4x=236-28+7"
     },
     {
      "t": "fig",
      "k": "bal",
      "l": "5x",
      "r": "215",
      "op": "÷5",
      "l2": "x",
      "r2": "43",
      "cap": "兩邊同除以 5",
      "t0": 4.6
     },
     {
      "t": "m",
      "h": "5x=215，x=43",
      "n": "③ 解"
     }
    ]
   },
   {
    "say": "檢查。父親 43 歲，兒子 59 減 43，16 歲。七年前，父親 36、兒子 9 歲。36 剛好是 9 的 4 倍 ✓。年齡都是正整數，也合理。",
    "tts": "檢查。父親 43 歲，兒子 59 減 43，16 歲。七年前，父親 36、兒子 9 歲。36 剛好是 9 的 4 倍 ✓。年齡都是正整數，也合理。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 190",
      "svg": "<text x=\"200\" y=\"22\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#7b4bc4\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:0.20s\">七年前</text><text x=\"420\" y=\"22\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#1f5fd1\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:0.20s\">現在</text><path d=\"M140 176L480 176\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.20s\"/><path d=\"M472.8 179.5L480 176L472.8 172.5\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:0.80s\"/><text x=\"500\" y=\"181\" text-anchor=\"start\" font-size=\"13\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.20s\">時間</text><text x=\"40\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:0.40s\">父</text><text x=\"40\" y=\"140\" text-anchor=\"middle\" font-size=\"18\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:0.40s\">子</text><g class=\"fx a-pop\" style=\"--d:0.70s\"><rect x=\"360\" y=\"46\" width=\"120\" height=\"40\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"420.0\" y=\"72.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">43</text></g><g class=\"fx a-pop\" style=\"--d:1.00s\"><rect x=\"360\" y=\"114\" width=\"120\" height=\"40\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"420.0\" y=\"140.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">16</text></g><path d=\"M356 66L266 66\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.60s\"/><path d=\"M273.2 62.5L266 66L273.2 69.5\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:2.20s\"/><text x=\"311\" y=\"58\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:1.80s\">−7</text><path d=\"M356 134L266 134\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.80s\"/><path d=\"M273.2 130.5L266 134L273.2 137.5\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:2.40s\"/><text x=\"311\" y=\"126\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:2.00s\">−7</text><g class=\"fx a-pop\" style=\"--d:2.40s\"><rect x=\"140\" y=\"46\" width=\"120\" height=\"40\" rx=\"8\" fill=\"#e9ddff\" stroke=\"#7b4bc4\" stroke-width=\"2\"/><text x=\"200.0\" y=\"72.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">36</text></g><g class=\"fx a-pop\" style=\"--d:2.70s\"><rect x=\"140\" y=\"114\" width=\"120\" height=\"40\" rx=\"8\" fill=\"#e9ddff\" stroke=\"#7b4bc4\" stroke-width=\"2\"/><text x=\"200.0\" y=\"140.12\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\">9</text></g><path d=\"M132 70Q104 100 132 130\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:3.40s\"/><text x=\"100\" y=\"105\" text-anchor=\"end\" font-size=\"15\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:3.80s\">4 倍</text>",
      "cap": "代回題目"
     },
     {
      "t": "c",
      "h": "現在：43+16=59 ✓"
     },
     {
      "t": "c",
      "h": "七年前：36=4×9　✓"
     }
    ]
   },
   {
    "say": "答案：父親現年 43 歲。",
    "tts": "答案：父親現年 43 歲。",
    "add": [
     {
      "t": "a",
      "h": "答：43 歲"
     }
    ]
   },
   {
    "say": "補充一個好用的觀念：父子相差幾歲？43 減 16 是 27。七年前，36 減 9——還是 27。年齡差，不管過幾年都不會變。",
    "tts": "補充一個好用的觀念：父子相差幾歲？43 減 16 是 27。七年前，36 減 9——還是 27。年齡差，不管過幾年都不會變。",
    "add": [
     {
      "t": "p",
      "h": "年齡差不變：43-16=36-9=27。"
     }
    ]
   },
   {
    "say": "先停下來想一想——再過幾年，父親的年齡會剛好是兒子的 2 倍？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "tts": "先停下來想一想——再過幾年，父親的年齡會剛好是兒子的 2 倍？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "add": [
     {
      "t": "p",
      "h": "想一想：再過幾年，父親的年齡會剛好是兒子的 2 倍？"
     }
    ]
   },
   {
    "say": "設再過 y 年：43 加 y 等於 2 乘括號 16 加 y，y 等於 11。11 年後，父親 54、兒子 27，剛好 2 倍。",
    "tts": "設再過 y 年：43 加 y 等於 2 乘括號 16 加 y，y 等於 11。11 年後，父親 54、兒子 27，剛好 2 倍。",
    "add": [
     {
      "t": "p",
      "h": "想一想解答：43+y=2(16+y)，y=11；54=2×27 ✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：先畫時間軸；每個人都要一起加減年數；「七年前的兒子」要整包放進括號再乘倍數；最後代回兩個條件。",
    "tts": "幫你抓重點：先畫時間軸；每個人都要一起加減年數；「七年前的兒子」要整包放進括號再乘倍數；最後代回兩個條件。",
    "add": [
     {
      "t": "r",
      "h": [
       "時間軸分開「現在」「七年前」",
       "往回推 7 年：每個人都減 7",
       "倍數要乘整個括號",
       "年齡差永遠不變"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "ex6",
  "tag": "範例 6",
  "name": "相反數",
  "page": "B",
  "q": "當 -2 和 18 同時減多少時，所得的兩個新數互為相反數？",
  "ans": "同時減 8",
  "steps": [
   {
    "say": "相反數，還記得是什麼嗎？像 5 跟負 5，在數線上離 0 一樣遠、方向相反。它們有一個超好用的性質——加起來等於 0。",
    "tts": "相反數，還記得是什麼嗎？像 5 跟負 5，在數線上離 0 一樣遠、方向相反。它們有一個超好用的性質——加起來等於 0。",
    "add": [
     {
      "t": "fig",
      "k": "nl",
      "min": -6,
      "max": 6,
      "pts": [
       {
        "v": -5,
        "tag": "-5",
        "c": "r"
       },
       {
        "v": 5,
        "tag": "5",
        "c": "b"
       }
      ],
      "arcs": [
       {
        "a": -5,
        "b": 0,
        "l": "5"
       },
       {
        "a": 0,
        "b": 5,
        "l": "5"
       }
      ],
      "cap": "相反數：離 0 一樣遠"
     },
     {
      "t": "k",
      "h": "a 與 b 互為相反數 ⇔ a+b=0"
     }
    ]
   },
   {
    "say": "設同時減 x。負 2 減 x，變成負 2 減 x；18 減 x，變成 18 減 x。",
    "tts": "設同時減 x。負 2 減 x，變成負 2 減 x；18 減 x，變成 18 減 x。",
    "add": [
     {
      "t": "fig",
      "k": "nl",
      "min": -4,
      "max": 20,
      "pts": [
       {
        "v": -2,
        "tag": "-2",
        "c": "r"
       },
       {
        "v": 18,
        "tag": "18",
        "c": "b"
       },
       {
        "v": 0,
        "tag": "0",
        "c": "g"
       }
      ],
      "lab": [
       -2,
       0,
       18
      ],
      "cap": "兩個數同時往左移 x 格"
     },
     {
      "t": "m",
      "h": "設同時減 x",
      "n": "① 設"
     },
     {
      "t": "m",
      "h": "新數：(-2-x)、(18-x)"
     }
    ]
   },
   {
    "say": "兩個新數互為相反數，就是加起來等於 0。",
    "tts": "兩個新數互為相反數，就是加起來等於 0。",
    "add": [
     {
      "t": "m",
      "h": "(-2-x)+(18-x)=0",
      "n": "② 列方程式"
     }
    ]
   },
   {
    "say": "去括號合併：負 2 加 18 等於 16，負 x 減 x 是負 2x。16 減 2x 等於 0，2x 等於 16，x 等於 8。",
    "tts": "去括號合併：負 2 加 18 等於 16，負 x 減 x 是負 2x。16 減 2x 等於 0，2x 等於 16，x 等於 8。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "(",
         {
          "h": "-2",
          "s": "hl"
         },
         {
          "h": "-x",
          "c": "b"
         },
         ")+(",
         {
          "h": "18",
          "s": "hl"
         },
         {
          "h": "-x",
          "c": "b"
         },
         ")=0"
        ]
       },
       {
        "c": [
         {
          "h": "16",
          "s": "new"
         },
         {
          "h": "-2x",
          "s": "new"
         },
         "=0"
        ],
        "lab": "合併"
       },
       {
        "c": [
         {
          "h": "16",
          "s": "hl"
         },
         "=",
         {
          "h": "2x",
          "s": "new"
         }
        ],
        "lab": "移項"
       }
      ],
      "cap": "數字一起算，x 一起算"
     },
     {
      "t": "m",
      "h": "16-2x=0"
     },
     {
      "t": "fig",
      "k": "bal",
      "l": "2x",
      "r": "16",
      "op": "÷2",
      "l2": "x",
      "r2": "8",
      "cap": "兩邊同除以 2",
      "t0": 4.6
     },
     {
      "t": "m",
      "h": "x=8",
      "n": "③ 解"
     }
    ]
   },
   {
    "say": "檢查：負 2 減 8 是負 10，18 減 8 是 10。負 10 跟 10，正好是相反數 ✓。",
    "tts": "檢查：負 2 減 8 是負 10，18 減 8 是 10。負 10 跟 10，正好是相反數 ✓。",
    "add": [
     {
      "t": "fig",
      "k": "nl",
      "min": -12,
      "max": 20,
      "pts": [
       {
        "v": -2,
        "tag": "-2",
        "c": "k"
       },
       {
        "v": 18,
        "tag": "18",
        "c": "k"
       },
       {
        "v": 0,
        "tag": "0",
        "c": "g"
       }
      ],
      "lab": [
       -10,
       -2,
       0,
       10,
       18
      ],
      "mv": [
       {
        "a": -2,
        "b": -10,
        "l": "-10",
        "c": "r"
       },
       {
        "a": 18,
        "b": 10,
        "l": "10",
        "c": "b"
       }
      ],
      "cap": "兩點一起往左移 8 格",
      "ft": "−10 和 10 離 0 一樣遠 ✓"
     },
     {
      "t": "c",
      "h": "-2-8=-10，18-8=10，-10+10=0　✓"
     }
    ]
   },
   {
    "say": "答案：同時減 8。",
    "tts": "答案：同時減 8。",
    "add": [
     {
      "t": "a",
      "h": "答：同時減 8"
     }
    ]
   },
   {
    "say": "有沒有更快的看法？有！負 2 跟 18 的正中間是 8。兩個數同時減 8，中間點就從 8 搬到 0——兩邊離 0 一樣遠，就變成相反數了。",
    "tts": "有沒有更快的看法？有！負 2 跟 18 的正中間是 8。兩個數同時減 8，中間點就從 8 搬到 0——兩邊離 0 一樣遠，就變成相反數了。",
    "add": [
     {
      "t": "fig",
      "k": "nl",
      "min": -12,
      "max": 20,
      "pts": [
       {
        "v": -2,
        "tag": "-2",
        "c": "k"
       },
       {
        "v": 18,
        "tag": "18",
        "c": "k"
       }
      ],
      "regs": [
       {
        "a": -2,
        "b": 8,
        "l": "10"
       },
       {
        "a": 8,
        "b": 18,
        "l": "10"
       }
      ],
      "lab": [
       -10,
       -2,
       0,
       8,
       10,
       18
      ],
      "cap": "中點是 8"
     },
     {
      "t": "p",
      "h": "中點：(-2+18)÷2=8，同減 8 後中點移到 0。"
     }
    ]
   },
   {
    "say": "這題的 x 可以是負數嗎？可以，題目沒有限制。像下面的類題，答案就是負的。",
    "tts": "這題的 x 可以是負數嗎？可以，題目沒有限制。像下面的類題，答案就是負的。",
    "add": [
     {
      "t": "k",
      "h": "檢查合不合理，要看題目在講什麼：這題是「數」，正負都可以。"
     }
    ]
   },
   {
    "say": "來一題類題，練習一下手感。負 5 和 13 同時加多少，兩個新數互為相反數？先自己算算看。……",
    "tts": "來一題類題，練習一下手感。負 5 和 13 同時加多少，兩個新數互為相反數？先自己算算看。……",
    "add": [
     {
      "t": "p",
      "h": "類題：-5 和 13 同時加多少時，兩個新數互為相反數？"
     }
    ]
   },
   {
    "say": "設同時加 x，負 5 加 x，加上 13 加 x，等於 0。8 加 2x 等於 0，x 等於負 4。也就是同時加負 4：負 9 跟 9 ✓。",
    "tts": "設同時加 x，負 5 加 x，加上 13 加 x，等於 0。8 加 2x 等於 0，x 等於負 4。也就是同時加負 4：負 9 跟 9 ✓。",
    "add": [
     {
      "t": "p",
      "h": "類題解答：(-5+x)+(13+x)=0，x=-4；-9 與 9 ✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：相反數加起來是 0；設同時減 x，兩個新數加起來等於 0；這題的未知數是「數」，正負都合理。",
    "tts": "幫你抓重點：相反數加起來是 0；設同時減 x，兩個新數加起來等於 0；這題的未知數是「數」，正負都合理。",
    "add": [
     {
      "t": "r",
      "h": [
       "相反數 ⇔ 和為 0",
       "同時減 x：(-2-x)+(18-x)=0",
       "中點移到 0 也能想通",
       "「數」的題目，答案可以是負數"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "ex7",
  "tag": "範例 7",
  "name": "檢查：籃球社人數（無解）",
  "page": "B",
  "q": "若籃球社的社員有 30 人，且男生的人數比女生的 2 倍少 4 人，則男生有多少人？",
  "ans": "無解",
  "steps": [
   {
    "say": "這題看起來超普通，陷阱在哪？先照五個步驟算——算完你就會發現，答案怪怪的。",
    "tts": "這題看起來超普通，陷阱在哪？先照五個步驟算——算完你就會發現，答案怪怪的。",
    "add": [
     {
      "t": "fig",
      "k": "items",
      "g": [
       {
        "i": "person",
        "n": 5,
        "tag": "男生",
        "c": "b",
        "more": true
       },
       {
        "i": "person",
        "n": 3,
        "tag": "女生",
        "c": "r",
        "more": true
       }
      ],
      "tot": "共 30 人",
      "cap": "籃球社 30 人"
     },
     {
      "t": "m",
      "h": "男+女=30；男=女×2-4",
      "n": "讀題"
     }
    ]
   },
   {
    "say": "設女生有 x 人。男生比女生的 2 倍少 4 人，就是 2x 減 4 人。",
    "tts": "設女生有 x 人。男生比女生的 2 倍少 4 人，就是 2x 減 4 人。",
    "add": [
     {
      "t": "fig",
      "k": "seg",
      "bars": [
       {
        "l": "女生",
        "w": 2,
        "n": 1,
        "c": "r",
        "t": "x"
       },
       {
        "l": "男生",
        "w": 4,
        "n": 2,
        "c": "b",
        "t": [
         "x",
         "x"
        ],
        "ex": [
         {
          "a": 3.2,
          "b": 4,
          "l": "-4",
          "kind": "cut",
          "c": "r"
         }
        ]
       }
      ],
      "max": 4,
      "cap": "男生＝女生的 2 倍再少 4"
     },
     {
      "t": "m",
      "h": "設女生有 x 人，則男生有 (2x-4) 人",
      "n": "① 設"
     }
    ]
   },
   {
    "say": "男生加女生，共 30 人。",
    "tts": "男生加女生，共 30 人。",
    "add": [
     {
      "t": "m",
      "h": "x+(2x-4)=30",
      "n": "② 列方程式"
     }
    ]
   },
   {
    "say": "合併：x 加 2x 是 3x，3x 減 4 等於 30，3x 等於 34。x 等於三分之三十四。",
    "tts": "合併：x 加 2x 是 3x，3x 減 4 等於 30，3x 等於 34。x 等於三分之三十四。",
    "add": [
     {
      "t": "m",
      "h": "3x-4=30"
     },
     {
      "t": "fig",
      "k": "bal",
      "l": "3x",
      "r": "34",
      "op": "÷3",
      "l2": "x",
      "r2": "<span class=\"fr\"><span>34</span><span>3</span></span>",
      "cap": "兩邊同除以 3"
     },
     {
      "t": "m",
      "h": "3x=34，x=<span class=\"fr\"><span>34</span><span>3</span></span>",
      "n": "③ 解"
     }
    ]
   },
   {
    "say": "三分之三十四個人……這是什麼？大約是 11.33 人。人數一定要是正整數，不可能有三分之一個人。所以，這個數不合題意。",
    "tts": "三分之三十四個人……這是什麼？大約是 11.33 人。人數一定要是正整數，不可能有三分之一個人。所以，這個數不合題意。",
    "add": [
     {
      "t": "fig",
      "k": "opt",
      "opts": [
       {
        "k": "女生人數",
        "h": "x=<span class=\"fr\"><span>34</span><span>3</span></span>≈11.33",
        "ok": false,
        "why": "人數要是正整數"
       }
      ],
      "cap": "④ 檢查：人數是正整數嗎？"
     },
     {
      "t": "m",
      "h": "但是人數要是正整數，所以本題無解",
      "n": "④ 檢查"
     }
    ]
   },
   {
    "say": "我們也可以列表試試看。女生 11 人，男生 18 人，共 29 人；女生 12 人，男生 20 人，共 32 人。30 人在哪裡？直接從 29 跳到 32——不管怎麼試，都湊不出 30 人。",
    "tts": "我們也可以列表試試看。女生 11 人，男生 18 人，共 29 人；女生 12 人，男生 20 人，共 32 人。30 人在哪裡？直接從 29 跳到 32——不管怎麼試，都湊不出 30 人。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "女生 x",
       "男生 2x-4",
       "合計"
      ],
      "rows": [
       [
        "10",
        "16",
        "26"
       ],
       [
        "11",
        "18",
        "29"
       ],
       [
        "12",
        "20",
        "32"
       ],
       [
        "13",
        "22",
        "35"
       ]
      ],
      "mk": [
       "no",
       "no",
       "no",
       "no"
      ],
      "hc": 2,
      "cap": "每多 1 個女生，總數多 3 人",
      "ft": "合計 26、29、32、35……永遠湊不到 30",
      "gap": 0.9
     },
     {
      "t": "p",
      "h": "女生每多 1 人，男生多 2 人，總數一次多 3 人，跳過了 30。"
     }
    ]
   },
   {
    "say": "所以答案就寫「無解」。這不是算錯，而是題目設定的情況，在現實中不可能發生。",
    "tts": "所以答案就寫「無解」。這不是算錯，而是題目設定的情況，在現實中不可能發生。",
    "add": [
     {
      "t": "a",
      "h": "答：無解"
     }
    ]
   },
   {
    "say": "最常見的錯誤：看到 11.33，就自己四捨五入成 11，再算男生 18 人。可是 11 加 18 是 29，根本不是 30 人啊！",
    "tts": "最常見的錯誤：看到 11.33，就自己四捨五入成 11，再算男生 18 人。可是 11 加 18 是 29，根本不是 30 人啊！",
    "add": [
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "對",
        "h": [
         "x=<span class=\"fr\"><span>34</span><span>3</span></span> 不是正整數",
         "⇒ 無解"
        ],
        "c": "g",
        "mk": "ok"
       },
       {
        "t": "錯",
        "h": [
         "四捨五入 x≈11",
         "男生 18 人（合計 29≠30）"
        ],
        "c": "r",
        "mk": "no"
       }
      ]
     },
     {
      "t": "w",
      "h": "把 <span class=\"fr\"><span>34</span><span>3</span></span> 四捨五入成 11 人：代回去總數不是 30，答案要寫「無解」。"
     }
    ]
   },
   {
    "say": "先停下來想一想——如果社員改成 29 人，這題還會無解嗎？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "tts": "先停下來想一想——如果社員改成 29 人，這題還會無解嗎？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "add": [
     {
      "t": "p",
      "h": "想一想：如果社員改成 29 人，這題還會無解嗎？"
     }
    ]
   },
   {
    "say": "3x 減 4 等於 29，3x 等於 33，x 等於 11——是正整數！女生 11 人、男生 18 人，就有答案了。",
    "tts": "3x 減 4 等於 29，3x 等於 33，x 等於 11——是正整數！女生 11 人、男生 18 人，就有答案了。",
    "add": [
     {
      "t": "p",
      "h": "想一想解答：3x-4=29，x=11，男生 18 人 ✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：方程式有解，應用問題不一定有答案；人數、張數、枝數要正整數，算出分數就寫無解；千萬不要自己四捨五入。",
    "tts": "幫你抓重點：方程式有解，應用問題不一定有答案；人數、張數、枝數要正整數，算出分數就寫無解；千萬不要自己四捨五入。",
    "add": [
     {
      "t": "r",
      "h": [
       "照五步驟算，第 ④ 步一定要檢查",
       "人數要正整數：<span class=\"fr\"><span>34</span><span>3</span></span> 不合",
       "不合題意 ⇒ 寫「無解」",
       "不可以自己四捨五入湊答案"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "ex8",
  "tag": "範例 8",
  "name": "梨子買賣",
  "page": "C",
  "q": "<u>老王</u>用每公斤 60 元的價格，買了若干公斤的梨子後，從中挑選較好的 20 公斤，以每公斤 90 元賣出，剩下的用每公斤 50 元賣出，結果共賺了 400 元，請問<u>老王</u>原本買了多少公斤的梨子？",
  "ans": "40 公斤",
  "steps": [
   {
    "say": "買、賣、賺，三種錢混在一起？先記住一個關係就好——賣出去收到的錢，等於買進來的成本，再加上賺的錢。",
    "tts": "買、賣、賺，三種錢混在一起？先記住一個關係就好——賣出去收到的錢，等於買進來的成本，再加上賺的錢。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 80",
      "svg": "<g class=\"fx a-pop\" style=\"--d:0.30s\"><rect x=\"20\" y=\"16\" width=\"150\" height=\"48\" rx=\"8\" fill=\"#d7f1dc\" stroke=\"#17804a\" stroke-width=\"2\"/><text x=\"95.0\" y=\"45.76\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#1d2330\">收入（賣出）</text></g><text x=\"200\" y=\"47\" text-anchor=\"middle\" font-size=\"24\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.00s\">＝</text><g class=\"fx a-pop\" style=\"--d:1.30s\"><rect x=\"230\" y=\"16\" width=\"150\" height=\"48\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"305.0\" y=\"45.76\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#1d2330\">成本（買進）</text></g><text x=\"408\" y=\"47\" text-anchor=\"middle\" font-size=\"22\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.80s\">＋</text><g class=\"fx a-pop\" style=\"--d:2.10s\"><rect x=\"430\" y=\"16\" width=\"110\" height=\"48\" rx=\"8\" fill=\"#ffd9d3\" stroke=\"#d63a2f\" stroke-width=\"2\"/><text x=\"485.0\" y=\"45.76\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#1d2330\">賺 400 元</text></g>",
      "cap": "買賣問題的基本關係"
     },
     {
      "t": "k",
      "h": "收入＝成本＋利潤（賺的錢）"
     }
    ]
   },
   {
    "say": "設原本買了 x 公斤。每公斤 60 元，成本就是 60x 元。",
    "tts": "設原本買了 x 公斤。每公斤 60 元，成本就是 60x 元。",
    "add": [
     {
      "t": "m",
      "h": "設原本買了 x 公斤",
      "n": "① 設"
     },
     {
      "t": "m",
      "h": "成本：60x 元"
     }
    ]
   },
   {
    "say": "賣的部分分兩批。好的 20 公斤，每公斤 90 元；剩下的是 x 減 20 公斤，每公斤 50 元。",
    "tts": "賣的部分分兩批。好的 20 公斤，每公斤 90 元；剩下的是 x 減 20 公斤，每公斤 50 元。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "",
       "公斤數",
       "每公斤",
       "金額（元）"
      ],
      "rows": [
       [
        "好的",
        "20",
        "90",
        "20×90"
       ],
       [
        "剩下的",
        "x-20",
        "50",
        "(x-20)×50"
       ],
       [
        "成本",
        "x",
        "60",
        "60x"
       ]
      ],
      "hc": 3,
      "cap": "用表格整理",
      "gap": 1.0
     },
     {
      "t": "w",
      "h": "剩下的寫成 x：要先扣掉挑走的 20 公斤，是 (x-20)。"
     }
    ]
   },
   {
    "say": "收入，等於成本加上賺的 400 元。所以列式：20 乘 90，加括號 x 減 20 乘 50，等於 60x 加 400。",
    "tts": "收入，等於成本加上賺的 400 元。所以列式：20 乘 90，加括號 x 減 20 乘 50，等於 60x 加 400。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 140",
      "svg": "<text x=\"60\" y=\"40\" text-anchor=\"end\" font-size=\"16\" style=\"fill:#17804a\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:0.20s\">收入</text><text x=\"60\" y=\"110\" text-anchor=\"end\" font-size=\"16\" style=\"fill:#1f5fd1\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:1.40s\">成本＋賺</text><g class=\"fx a-grow\" style=\"--d:0.40s\"><rect x=\"70\" y=\"18\" width=\"200\" height=\"36\" rx=\"8\" fill=\"#d7f1dc\" stroke=\"#17804a\" stroke-width=\"2\"/><text x=\"170.0\" y=\"41.4\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\">20×90</text></g><g class=\"fx a-grow\" style=\"--d:0.80s\"><rect x=\"270\" y=\"18\" width=\"220\" height=\"36\" rx=\"8\" fill=\"#fff1a8\" stroke=\"#e0a800\" stroke-width=\"2\"/><text x=\"380.0\" y=\"41.4\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\">(<tspan font-style=\"italic\">x</tspan>−20)×50</text></g><g class=\"fx a-grow\" style=\"--d:1.60s\"><rect x=\"70\" y=\"88\" width=\"330\" height=\"36\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"235.0\" y=\"111.4\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\">60<tspan font-style=\"italic\">x</tspan></text></g><g class=\"fx a-grow\" style=\"--d:2.10s\"><rect x=\"400\" y=\"88\" width=\"90\" height=\"36\" rx=\"8\" fill=\"#ffd9d3\" stroke=\"#d63a2f\" stroke-width=\"2\"/><text x=\"445.0\" y=\"111.4\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\">400</text></g><path d=\"M490 10L490 132\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\" class=\"fx a-fade\" style=\"--d:2.70s\"/><text x=\"512\" y=\"76\" text-anchor=\"middle\" font-size=\"20\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:3.00s\">＝</text>",
      "cap": "收入＝成本＋賺的 400 元"
     },
     {
      "t": "m",
      "h": "20×90+(x-20)×50=60x+400",
      "n": "② 列方程式"
     }
    ]
   },
   {
    "say": "解方程式。20 乘 90 是 1800；50 乘進括號，是 50x 減 1000。左邊合併，800 加 50x。",
    "tts": "解方程式。20 乘 90 是 1800；50 乘進括號，是 50x 減 1000。左邊合併，800 加 50x。",
    "add": [
     {
      "t": "m",
      "h": "1800+50x-1000=60x+400"
     },
     {
      "t": "m",
      "h": "800+50x=60x+400"
     }
    ]
   },
   {
    "say": "把 x 都搬到右邊、數字搬到左邊：800 減 400 等於 60x 減 50x，400 等於 10x，x 等於 40。",
    "tts": "把 x 都搬到右邊、數字搬到左邊：800 減 400 等於 60x 減 50x，400 等於 10x，x 等於 40。",
    "add": [
     {
      "t": "m",
      "h": "800-400=60x-50x"
     },
     {
      "t": "m",
      "h": "400=10x，x=40",
      "n": "③ 解"
     }
    ]
   },
   {
    "say": "檢查。買了 40 公斤，成本 2400 元。好的 20 公斤賣 1800 元，剩下 20 公斤賣 1000 元，收入 2800 元。2800 減 2400，剛好賺 400 ✓。",
    "tts": "檢查。買了 40 公斤，成本 2400 元。好的 20 公斤賣 1800 元，剩下 20 公斤賣 1000 元，收入 2800 元。2800 減 2400，剛好賺 400 ✓。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 140",
      "svg": "<text x=\"60\" y=\"40\" text-anchor=\"end\" font-size=\"16\" style=\"fill:#17804a\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:0.20s\">收入</text><text x=\"60\" y=\"110\" text-anchor=\"end\" font-size=\"16\" style=\"fill:#1f5fd1\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:1.40s\">成本＋賺</text><g class=\"fx a-grow\" style=\"--d:0.40s\"><rect x=\"70\" y=\"18\" width=\"200\" height=\"36\" rx=\"8\" fill=\"#d7f1dc\" stroke=\"#17804a\" stroke-width=\"2\"/><text x=\"170.0\" y=\"41.4\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\">1800</text></g><g class=\"fx a-grow\" style=\"--d:0.80s\"><rect x=\"270\" y=\"18\" width=\"220\" height=\"36\" rx=\"8\" fill=\"#fff1a8\" stroke=\"#e0a800\" stroke-width=\"2\"/><text x=\"380.0\" y=\"41.4\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\">1000</text></g><g class=\"fx a-grow\" style=\"--d:1.60s\"><rect x=\"70\" y=\"88\" width=\"330\" height=\"36\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"235.0\" y=\"111.4\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\">2400</text></g><g class=\"fx a-grow\" style=\"--d:2.10s\"><rect x=\"400\" y=\"88\" width=\"90\" height=\"36\" rx=\"8\" fill=\"#ffd9d3\" stroke=\"#d63a2f\" stroke-width=\"2\"/><text x=\"445.0\" y=\"111.4\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\">400</text></g><path d=\"M490 10L490 132\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\" class=\"fx a-fade\" style=\"--d:2.70s\"/><text x=\"512\" y=\"76\" text-anchor=\"middle\" font-size=\"20\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:3.00s\">＝</text>",
      "cap": "代回題目"
     },
     {
      "t": "c",
      "h": "成本 60×40=2400；收入 1800+20×50=2800"
     },
     {
      "t": "c",
      "h": "2800-2400=400　✓"
     }
    ]
   },
   {
    "say": "還有一個條件要看喔。他挑出 20 公斤，所以買的一定要超過 20 公斤。40 大於 20，合理 ✓。",
    "tts": "還有一個條件要看喔。他挑出 20 公斤，所以買的一定要超過 20 公斤。40 大於 20，合理 ✓。",
    "add": [
     {
      "t": "c",
      "h": "x=40>20，挑得出 20 公斤 ✓"
     },
     {
      "t": "k",
      "h": "檢查時，也要看題目暗藏的條件：要能挑出 20 公斤，x 要大於 20。"
     }
    ]
   },
   {
    "say": "答案：老王原本買了 40 公斤的梨子。",
    "tts": "答案：老王原本買了 40 公斤的梨子。",
    "add": [
     {
      "t": "a",
      "h": "答：40 公斤"
     }
    ]
   },
   {
    "say": "方向別寫反！賺錢，代表收入比成本多。如果寫成收入加 400 等於成本，那就變成賠錢了。",
    "tts": "方向別寫反！賺錢，代表收入比成本多。如果寫成收入加 400 等於成本，那就變成賠錢了。",
    "add": [
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "對（賺）",
        "h": [
         "收入＝成本＋400"
        ],
        "c": "g",
        "mk": "ok"
       },
       {
        "t": "錯",
        "h": [
         "收入＋400＝成本",
         "這是賠 400"
        ],
        "c": "r",
        "mk": "no"
       }
      ]
     },
     {
      "t": "w",
      "h": "賺 400 元寫成「收入＋400＝成本」：方向相反，變成賠錢。"
     }
    ]
   },
   {
    "say": "幫你抓重點：收入等於成本加利潤；用表格整理公斤數、單價、金額；剩下的要先扣掉挑走的；最後檢查 x 要大於 20。",
    "tts": "幫你抓重點：收入等於成本加利潤；用表格整理公斤數、單價、金額；剩下的要先扣掉挑走的；最後檢查 x 要大於 20。",
    "add": [
     {
      "t": "r",
      "h": [
       "收入＝成本＋利潤",
       "表格：數量×單價＝金額",
       "剩下的是 (x-20) 公斤",
       "驗：x 要大於 20"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "ex9",
  "tag": "範例 9",
  "name": "通話費率方案",
  "page": "C",
  "q": "下表是<u>臺灣大姐大</u>兩種通話費率的計算方式，請問通話多少秒時，兩種方案的收費是一樣的？<br>甲方案：月租費 300 元（免費通話 400 秒），超過 400 秒，每秒費率 0.2 元。<br>乙方案：月租費 200 元（免費通話 400 秒），超過 400 秒，每秒費率 0.3 元。<br>註：若每月通話秒數未達 400 秒，則只收月租費；若超過 400 秒，則超過的時間每秒加收規定的費用。",
  "ans": "1400 秒",
  "steps": [
   {
    "say": "月租費、免費秒數、每秒費率……一堆數字，先看哪個？先搞懂怎麼收錢：400 秒以內，只收月租費；超過 400 秒，只有「超過的部分」才每秒加錢。",
    "tts": "月租費、免費秒數、每秒費率……一堆數字，先看哪個？先搞懂怎麼收錢：400 秒以內，只收月租費；超過 400 秒，只有「超過的部分」才每秒加錢。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "",
       "月租費",
       "免費秒數",
       "超過後每秒"
      ],
      "rows": [
       [
        "甲方案",
        "300 元",
        "400 秒",
        "0.2 元"
       ],
       [
        "乙方案",
        "200 元",
        "400 秒",
        "0.3 元"
       ]
      ],
      "cap": "兩種方案",
      "gap": 1.0
     },
     {
      "t": "k",
      "h": "超過的時間 = 通話秒數 - 400，只有這段要另外算錢。"
     }
    ]
   },
   {
    "say": "講不到 400 秒的時候，兩個方案會一樣嗎？不會。甲一定收 300、乙一定收 200，永遠差 100 元。所以要收費一樣，一定要超過 400 秒。",
    "tts": "講不到 400 秒的時候，兩個方案會一樣嗎？不會。甲一定收 300、乙一定收 200，永遠差 100 元。所以要收費一樣，一定要超過 400 秒。",
    "add": [
     {
      "t": "p",
      "h": "400 秒以內：甲 300 元、乙 200 元，不可能相等 ⇒ 通話一定超過 400 秒。"
     }
    ]
   },
   {
    "say": "設通話秒數為 x 秒，超過的時間就是 x 減 400 秒。",
    "tts": "設通話秒數為 x 秒，超過的時間就是 x 減 400 秒。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 90",
      "svg": "<path d=\"M30 50L530 50\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.20s\"/><rect x=\"30\" y=\"34\" width=\"120\" height=\"32\" rx=\"4\" fill=\"#d7f1dc\" stroke=\"#17804a\" stroke-width=\"2\" class=\"fx a-grow\" style=\"--d:0.60s\"/><text x=\"90\" y=\"56\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#17804a\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:0.90s\">免費 400 秒</text><rect x=\"150\" y=\"34\" width=\"380\" height=\"32\" rx=\"4\" fill=\"#ffd9d3\" stroke=\"#d63a2f\" stroke-width=\"2\" class=\"fx a-grow\" style=\"--d:1.40s\"/><text x=\"340\" y=\"56\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:1.80s\">超過的 (<tspan font-style=\"italic\">x</tspan>−400) 秒：每秒加錢</text><text x=\"30\" y=\"86\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.20s\">0</text><text x=\"150\" y=\"86\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.60s\">400</text><text x=\"530\" y=\"86\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:1.40s\"><tspan font-style=\"italic\">x</tspan> 秒</text>",
      "cap": "通話 x 秒：前 400 秒免費"
     },
     {
      "t": "m",
      "h": "設通話秒數為 x 秒（x>400）",
      "n": "① 設"
     },
     {
      "t": "m",
      "h": "超過的時間：(x-400) 秒"
     }
    ]
   },
   {
    "say": "甲方案：300 加上括號 x 減 400 乘 0.2。乙方案：200 加上括號 x 減 400 乘 0.3。收費一樣，用等號接起來。",
    "tts": "甲方案：300 加上括號 x 減 400 乘 0.2。乙方案：200 加上括號 x 減 400 乘 0.3。收費一樣，用等號接起來。",
    "add": [
     {
      "t": "m",
      "h": "300+(x-400)×0.2=200+(x-400)×0.3",
      "n": "② 列方程式"
     },
     {
      "t": "w",
      "h": "寫成 300+0.2x：忘了扣掉免費的 400 秒，整段都算錢。"
     }
    ]
   },
   {
    "say": "乘開：0.2 乘 x 是 0.2x，0.2 乘負 400 是負 80；0.3 乘 x 是 0.3x，0.3 乘負 400 是負 120。",
    "tts": "乘開：0.2 乘 x 是 0.2x，0.2 乘負 400 是負 80；0.3 乘 x 是 0.3x，0.3 乘負 400 是負 120。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "300+",
         {
          "h": "0.2",
          "c": "r",
          "to": [
           2,
           3
          ]
         },
         {
          "h": "(x"
         },
         {
          "h": "-400)"
         }
        ]
       },
       {
        "c": [
         "300",
         {
          "h": "+0.2x",
          "s": "new"
         },
         {
          "h": "-80",
          "s": "new"
         }
        ],
        "lab": "甲"
       },
       {
        "c": [
         "200+",
         {
          "h": "0.3",
          "c": "r",
          "to": [
           2,
           3
          ]
         },
         {
          "h": "(x"
         },
         {
          "h": "-400)"
         }
        ]
       },
       {
        "c": [
         "200",
         {
          "h": "+0.3x",
          "s": "new"
         },
         {
          "h": "-120",
          "s": "new"
         }
        ],
        "lab": "乙"
       }
      ],
      "cap": "費率要乘到括號裡每一項"
     },
     {
      "t": "m",
      "h": "300+0.2x-80=200+0.3x-120"
     },
     {
      "t": "m",
      "h": "220+0.2x=80+0.3x",
      "n": "合併"
     }
    ]
   },
   {
    "say": "0.2x 搬到右邊、80 搬到左邊：220 減 80 是 140，0.3x 減 0.2x 是 0.1x。140 等於 0.1x，x 等於 1400。",
    "tts": "0.2x 搬到右邊、80 搬到左邊：220 減 80 是 140，0.3x 減 0.2x 是 0.1x。140 等於 0.1x，x 等於 1400。",
    "add": [
     {
      "t": "m",
      "h": "140=0.1x",
      "n": "移項"
     },
     {
      "t": "fig",
      "k": "bal",
      "l": "0.1x",
      "r": "140",
      "op": "×10",
      "l2": "x",
      "r2": "1400",
      "cap": "兩邊同乘 10"
     },
     {
      "t": "m",
      "h": "x=1400",
      "n": "③ 解"
     }
    ]
   },
   {
    "say": "檢查。超過的時間是 1400 減 400，1000 秒。甲：300 加 200，500 元；乙：200 加 300，也是 500 元 ✓。而且 1400 大於 400，符合前提。",
    "tts": "檢查。超過的時間是 1400 減 400，1000 秒。甲：300 加 200，500 元；乙：200 加 300，也是 500 元 ✓。而且 1400 大於 400，符合前提。",
    "add": [
     {
      "t": "c",
      "h": "甲：300+1000×0.2=500；乙：200+1000×0.3=500　✓"
     },
     {
      "t": "c",
      "h": "x=1400>400 ✓"
     }
    ]
   },
   {
    "say": "畫成圖更好懂。前 400 秒，兩條線都是平的；超過之後，乙爬得比較快。兩條線，就在 1400 秒交會——那一點，收費一樣。",
    "tts": "畫成圖更好懂。前 400 秒，兩條線都是平的；超過之後，乙爬得比較快。兩條線，就在 1400 秒交會——那一點，收費一樣。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 262",
      "svg": "<path d=\"M60 232L548 232\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.20s\"/><path d=\"M540.8 235.5L548 232L540.8 228.5\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:0.80s\"/><path d=\"M60 232L60 10\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.20s\"/><path d=\"M63.5 17.2L60 10L56.5 17.2\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:0.80s\"/><text x=\"552\" y=\"224\" text-anchor=\"end\" font-size=\"13\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.20s\">秒</text><text x=\"66\" y=\"14\" text-anchor=\"start\" font-size=\"13\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.20s\">元</text><path d=\"M56 170.0L64 170.0\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.20s\"/><text x=\"52\" y=\"175.0\" text-anchor=\"end\" font-size=\"12\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.20s\">200</text><path d=\"M56 140.0L64 140.0\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.20s\"/><text x=\"52\" y=\"145.0\" text-anchor=\"end\" font-size=\"12\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.20s\">300</text><path d=\"M56 80.0L64 80.0\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.20s\"/><text x=\"52\" y=\"85.0\" text-anchor=\"end\" font-size=\"12\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.20s\">500</text><path d=\"M156.0 228L156.0 236\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.20s\"/><text x=\"156.0\" y=\"250\" text-anchor=\"middle\" font-size=\"12\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.20s\">400</text><path d=\"M396.0 228L396.0 236\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.20s\"/><text x=\"396.0\" y=\"250\" text-anchor=\"middle\" font-size=\"12\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.20s\">1400</text><path d=\"M540.0 228L540.0 236\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.20s\"/><text x=\"540.0\" y=\"250\" text-anchor=\"middle\" font-size=\"12\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.20s\">2000</text><path d=\"M60.0 140.0H156.0L540.0 44.0\" pathLength=\"1\" fill=\"none\" stroke=\"#1f5fd1\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:0.80s\"/><path d=\"M60.0 170.0H156.0L540.0 26.0\" pathLength=\"1\" fill=\"none\" stroke=\"#e07b00\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:1.60s\"/><text x=\"536.0\" y=\"66.0\" text-anchor=\"end\" font-size=\"15\" style=\"fill:#1f5fd1\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.50s\">甲</text><text x=\"500.0\" y=\"24.0\" text-anchor=\"end\" font-size=\"15\" style=\"fill:#e07b00\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:2.30s\">乙</text><path d=\"M156.0 140.0L156.0 232\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"4 4\" class=\"fx a-fade\" style=\"--d:2.20s\"/><text x=\"108.0\" y=\"132.0\" text-anchor=\"middle\" font-size=\"12\" style=\"fill:#1f5fd1\" class=\"fx a-fade\" style=\"--d:1.20s\">月租 300</text><text x=\"108.0\" y=\"188.0\" text-anchor=\"middle\" font-size=\"12\" style=\"fill:#e07b00\" class=\"fx a-fade\" style=\"--d:2.00s\">月租 200</text><path d=\"M396.0 80.0L396.0 232\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"4 4\" class=\"fx a-fade\" style=\"--d:3.00s\"/><path d=\"M60 80.0L396.0 80.0\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"4 4\" class=\"fx a-fade\" style=\"--d:3.00s\"/><circle cx=\"396.0\" cy=\"80.0\" r=\"7\" fill=\"#d63a2f\" stroke=\"#d63a2f\" stroke-width=\"2\" class=\"fx a-pop\" style=\"--d:3.20s\"/><text x=\"408.0\" y=\"102.0\" text-anchor=\"start\" font-size=\"14\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:3.50s\">1400 秒，都是 500 元</text>",
      "cap": "收費與通話秒數"
     }
    ]
   },
   {
    "say": "答案：通話 1400 秒時，兩種方案收費一樣。",
    "tts": "答案：通話 1400 秒時，兩種方案收費一樣。",
    "add": [
     {
      "t": "a",
      "h": "答：1400 秒"
     }
    ]
   },
   {
    "say": "先停下來想一想——如果一個月大概講 1000 秒，選哪個方案比較省？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "tts": "先停下來想一想——如果一個月大概講 1000 秒，選哪個方案比較省？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "add": [
     {
      "t": "p",
      "h": "想一想：如果一個月大概講 1000 秒，選哪個方案比較省？"
     }
    ]
   },
   {
    "say": "算算看：甲是 300 加 600 乘 0.2，420 元；乙是 200 加 600 乘 0.3，380 元——乙比較省。從圖上看，1400 秒以前乙比較便宜，超過 1400 秒才換甲划算。",
    "tts": "算算看：甲是 300 加 600 乘 0.2，420 元；乙是 200 加 600 乘 0.3，380 元——乙比較省。從圖上看，1400 秒以前乙比較便宜，超過 1400 秒才換甲划算。",
    "add": [
     {
      "t": "p",
      "h": "想一想解答：1000 秒時甲 420 元、乙 380 元，選乙；超過 1400 秒才選甲。"
     }
    ]
   },
   {
    "say": "幫你抓重點：只有超過 400 秒的部分要另外算；先判斷一定要超過 400 秒；收費一樣就把兩邊用等號接起來；最後檢查 x 有沒有大於 400。",
    "tts": "幫你抓重點：只有超過 400 秒的部分要另外算；先判斷一定要超過 400 秒；收費一樣就把兩邊用等號接起來；最後檢查 x 有沒有大於 400。",
    "add": [
     {
      "t": "r",
      "h": [
       "超過的時間＝(x-400) 秒",
       "收費一樣 ⇒ 甲的式子＝乙的式子",
       "乘開時 -400 也要乘",
       "驗：x 要大於 400"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "ex10",
  "tag": "範例 10",
  "name": "位數的應用：二位數對調",
  "page": "C",
  "q": "有一個二位數，其十位數字比個位數字的 3 倍大 1，若將此二位數的十位數字與個位數字互換後，所得的新數比原數小 45，請問原數是多少？",
  "ans": "72",
  "steps": [
   {
    "say": "二位數怎麼用 x 表示？先想一個真的數：72。7 在十位，代表 7 個十；2 在個位，代表 2 個一。所以 72 等於 10 乘 7，加 2。",
    "tts": "二位數怎麼用 x 表示？先想一個真的數：72。7 在十位，代表 7 個十；2 在個位，代表 2 個一。所以 72 等於 10 乘 7，加 2。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 116",
      "svg": "<text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.20s\">十位</text><text x=\"330\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.20s\">個位</text><g class=\"fx a-pop\" style=\"--d:0.40s\"><rect x=\"180\" y=\"30\" width=\"100\" height=\"56\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"230.0\" y=\"65.2\" text-anchor=\"middle\" font-size=\"20\" style=\"fill:#1d2330\">7</text></g><g class=\"fx a-pop\" style=\"--d:0.70s\"><rect x=\"280\" y=\"30\" width=\"100\" height=\"56\" rx=\"8\" fill=\"#ffe2c2\" stroke=\"#e07b00\" stroke-width=\"2\"/><text x=\"330.0\" y=\"65.2\" text-anchor=\"middle\" font-size=\"20\" style=\"fill:#1d2330\">2</text></g><text x=\"280\" y=\"112\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.20s\">72 ＝ 10×7＋2</text>",
      "cap": "位值：十位要乘 10"
     },
     {
      "t": "k",
      "h": "二位數 = 10×十位數字 + 個位數字"
     }
    ]
   },
   {
    "say": "設個位數字是 x。十位數字比個位的 3 倍大 1，就是 3x 加 1。",
    "tts": "設個位數字是 x。十位數字比個位的 3 倍大 1，就是 3x 加 1。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 96",
      "svg": "<text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.20s\">十位</text><text x=\"330\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.20s\">個位</text><g class=\"fx a-pop\" style=\"--d:0.40s\"><rect x=\"180\" y=\"30\" width=\"100\" height=\"56\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"230.0\" y=\"65.2\" text-anchor=\"middle\" font-size=\"20\" style=\"fill:#1d2330\">3<tspan font-style=\"italic\">x</tspan>+1</text></g><g class=\"fx a-pop\" style=\"--d:0.70s\"><rect x=\"280\" y=\"30\" width=\"100\" height=\"56\" rx=\"8\" fill=\"#ffe2c2\" stroke=\"#e07b00\" stroke-width=\"2\"/><text x=\"330.0\" y=\"65.2\" text-anchor=\"middle\" font-size=\"20\" style=\"fill:#1d2330\"><tspan font-style=\"italic\">x</tspan></text></g>",
      "cap": "設個位數字 x"
     },
     {
      "t": "m",
      "h": "設個位數字是 x，十位數字是 (3x+1)",
      "n": "① 設"
     }
    ]
   },
   {
    "say": "原數，是十位乘 10 加個位：10 乘括號 3x 加 1，再加 x，整理成 31x 加 10。",
    "tts": "原數，是十位乘 10 加個位：10 乘括號 3x 加 1，再加 x，整理成 31x 加 10。",
    "add": [
     {
      "t": "m",
      "h": "原數 10(3x+1)+x=31x+10"
     },
     {
      "t": "w",
      "h": "原數寫成 (3x+1)x：數字不能直接「黏」在一起，要用位值 10×十位+個位。"
     }
    ]
   },
   {
    "say": "十位跟個位對調。現在 x 跑到十位，3x 加 1 跑到個位。新數是 10x 加括號 3x 加 1，整理成 13x 加 1。",
    "tts": "十位跟個位對調。現在 x 跑到十位，3x 加 1 跑到個位。新數是 10x 加括號 3x 加 1，整理成 13x 加 1。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 96",
      "svg": "<text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.20s\">十位</text><text x=\"330\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.20s\">個位</text><g class=\"fx a-move\" style=\"--d:0.50s;--sx:100px;--sy:0px\"><g class=\"fx a-pop\" style=\"--d:0.00s\"><rect x=\"180\" y=\"30\" width=\"100\" height=\"56\" rx=\"8\" fill=\"#ffe2c2\" stroke=\"#e07b00\" stroke-width=\"2\"/><text x=\"230.0\" y=\"65.2\" text-anchor=\"middle\" font-size=\"20\" style=\"fill:#1d2330\"><tspan font-style=\"italic\">x</tspan></text></g></g><g class=\"fx a-move\" style=\"--d:0.50s;--sx:-100px;--sy:0px\"><g class=\"fx a-pop\" style=\"--d:0.00s\"><rect x=\"280\" y=\"30\" width=\"100\" height=\"56\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"330.0\" y=\"65.2\" text-anchor=\"middle\" font-size=\"20\" style=\"fill:#1d2330\">3<tspan font-style=\"italic\">x</tspan>+1</text></g></g>",
      "cap": "十位、個位互換"
     },
     {
      "t": "m",
      "h": "新數 10x+(3x+1)=13x+1"
     }
    ]
   },
   {
    "say": "新數比原數小 45，就是新數等於原數減 45。",
    "tts": "新數比原數小 45，就是新數等於原數減 45。",
    "add": [
     {
      "t": "m",
      "h": "13x+1=31x+10-45",
      "n": "② 列方程式"
     },
     {
      "t": "w",
      "h": "寫成 13x+1-45=31x+10：小 45 的是新數，要從「原數」減。"
     }
    ]
   },
   {
    "say": "右邊 10 減 45 是負 35。移項：1 加 35 等於 31x 減 13x，36 等於 18x，x 等於 2。",
    "tts": "右邊 10 減 45 是負 35。移項：1 加 35 等於 31x 減 13x，36 等於 18x，x 等於 2。",
    "add": [
     {
      "t": "m",
      "h": "13x+1=31x-35"
     },
     {
      "t": "m",
      "h": "36=18x，x=2",
      "n": "③ 解"
     }
    ]
   },
   {
    "say": "個位是 2，十位是 3 乘 2 加 1，等於 7。原數就是 72。",
    "tts": "個位是 2，十位是 3 乘 2 加 1，等於 7。原數就是 72。",
    "add": [
     {
      "t": "m",
      "h": "3×2+1=7，原數 72"
     }
    ]
   },
   {
    "say": "檢查：7 是 2 的 3 倍加 1 ✓。對調後是 27，72 減 27 剛好 45 ✓。而且 7 跟 2 都是 0 到 9 的數字，合理。",
    "tts": "檢查：7 是 2 的 3 倍加 1 ✓。對調後是 27，72 減 27 剛好 45 ✓。而且 7 跟 2 都是 0 到 9 的數字，合理。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 116",
      "svg": "<text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.20s\">十位</text><text x=\"330\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#6b7686\" class=\"fx a-fade\" style=\"--d:0.20s\">個位</text><g class=\"fx a-move\" style=\"--d:0.50s;--sx:100px;--sy:0px\"><g class=\"fx a-pop\" style=\"--d:0.00s\"><rect x=\"180\" y=\"30\" width=\"100\" height=\"56\" rx=\"8\" fill=\"#ffe2c2\" stroke=\"#e07b00\" stroke-width=\"2\"/><text x=\"230.0\" y=\"65.2\" text-anchor=\"middle\" font-size=\"20\" style=\"fill:#1d2330\">7</text></g></g><g class=\"fx a-move\" style=\"--d:0.50s;--sx:-100px;--sy:0px\"><g class=\"fx a-pop\" style=\"--d:0.00s\"><rect x=\"280\" y=\"30\" width=\"100\" height=\"56\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"330.0\" y=\"65.2\" text-anchor=\"middle\" font-size=\"20\" style=\"fill:#1d2330\">2</text></g></g><text x=\"280\" y=\"112\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#17804a\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.80s\">72 − 27 ＝ 45 ✓</text>",
      "cap": "代回題目：對調變 27"
     },
     {
      "t": "c",
      "h": "7=3×2+1 ✓"
     },
     {
      "t": "c",
      "h": "72-27=45　✓"
     }
    ]
   },
   {
    "say": "位數題特別要檢查什麼？每一位都只能是 0 到 9 的整數。十位 3x 加 1 不能超過 9，所以 x 最多是 2——我們可以列表確認，只有 x 等於 2 符合。",
    "tts": "位數題特別要檢查什麼？每一位都只能是 0 到 9 的整數。十位 3x 加 1 不能超過 9，所以 x 最多是 2——我們可以列表確認，只有 x 等於 2 符合。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "個位 x",
       "十位 3x+1",
       "原數",
       "對調",
       "相差"
      ],
      "rows": [
       [
        "0",
        "1",
        "10",
        "01",
        "9"
       ],
       [
        "1",
        "4",
        "41",
        "14",
        "27"
       ],
       [
        "2",
        "7",
        "72",
        "27",
        "45"
       ],
       [
        "3",
        "10",
        "×",
        "",
        ""
       ]
      ],
      "mk": [
       "no",
       "no",
       "ok",
       "no"
      ],
      "cap": "每一位都要是 0～9",
      "gap": 0.9
     },
     {
      "t": "k",
      "h": "位數問題：每一位數字都要是 0～9 的整數，十位不能是 0。"
     }
    ]
   },
   {
    "say": "答案：原數是 72。",
    "tts": "答案：原數是 72。",
    "add": [
     {
      "t": "a",
      "h": "答：72"
     }
    ]
   },
   {
    "say": "幫你抓重點：二位數是 10 乘十位加個位；對調後，十位跟個位交換位置再套一次；誰比誰小，方向要看清楚；最後檢查每一位都是 0 到 9。",
    "tts": "幫你抓重點：二位數是 10 乘十位加個位；對調後，十位跟個位交換位置再套一次；誰比誰小，方向要看清楚；最後檢查每一位都是 0 到 9。",
    "add": [
     {
      "t": "r",
      "h": [
       "二位數＝10×十位＋個位",
       "對調：換位置再用位值寫",
       "新數＝原數－45",
       "驗：每一位是 0～9 的整數"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "ex11",
  "tag": "範例 11",
  "name": "食鹽水濃度",
  "page": "C",
  "q": "將 6% 的食鹽水 500 公克和 9% 的食鹽水多少公克混合後，可得到 8% 的食鹽水？<br>註：重量百分率濃度 = <span class=\"fr\"><span>鹽</span><span>水＋鹽</span></span>×100%",
  "ans": "1000 公克",
  "steps": [
   {
    "say": "濃度題，到底要盯著哪個量？盯著「鹽」！兩杯倒在一起，水會變多，但鹽一粒也不會不見。混合前的鹽，等於混合後的鹽。",
    "tts": "濃度題，到底要盯著哪個量？盯著「鹽」！兩杯倒在一起，水會變多，但鹽一粒也不會不見。混合前的鹽，等於混合後的鹽。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 200",
      "svg": "<rect x=\"24\" y=\"86\" width=\"112\" height=\"60\" rx=\"0\" fill=\"#d8e6ff\" fill-opacity=\"0.9\" stroke=\"#1f5fd1\" stroke-width=\"0\" class=\"fx a-growy\" style=\"--d:0.50s\"/><path d=\"M20 26V138Q20 146 28 146H132Q140 146 140 138V26\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:0.20s\"/><text x=\"80.0\" y=\"122.0\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.00s\">6%</text><text x=\"80.0\" y=\"168\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:1.20s\">500 公克</text><text x=\"80.0\" y=\"190\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:1.50s\"></text><text x=\"170\" y=\"110\" text-anchor=\"middle\" font-size=\"26\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.40s\">＋</text><rect x=\"204\" y=\"76\" width=\"112\" height=\"70\" rx=\"0\" fill=\"#ffe2c2\" fill-opacity=\"0.9\" stroke=\"#e07b00\" stroke-width=\"0\" class=\"fx a-growy\" style=\"--d:1.90s\"/><path d=\"M200 26V138Q200 146 208 146H312Q320 146 320 138V26\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:1.60s\"/><text x=\"260.0\" y=\"117.0\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:2.40s\">9%</text><text x=\"260.0\" y=\"168\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:2.60s\">? 公克</text><text x=\"260.0\" y=\"190\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:2.90s\"></text><text x=\"350\" y=\"110\" text-anchor=\"middle\" font-size=\"26\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:2.80s\">＝</text><rect x=\"384\" y=\"46\" width=\"152\" height=\"100\" rx=\"0\" fill=\"#e9ddff\" fill-opacity=\"0.9\" stroke=\"#7b4bc4\" stroke-width=\"0\" class=\"fx a-growy\" style=\"--d:3.30s\"/><path d=\"M380 26V138Q380 146 388 146H532Q540 146 540 138V26\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:3.00s\"/><text x=\"460.0\" y=\"102.0\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:3.80s\">8%</text><text x=\"460.0\" y=\"168\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:4.00s\">混合後</text><text x=\"460.0\" y=\"190\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:4.30s\"></text>",
      "cap": "兩杯混合"
     },
     {
      "t": "k",
      "h": "混合前後，鹽的總量不變。"
     }
    ]
   },
   {
    "say": "先看濃度的意思。百分之 6 的食鹽水，代表每 100 公克食鹽水裡，有 6 公克鹽。所以，鹽的重量等於食鹽水的重量，乘上濃度。",
    "tts": "先看濃度的意思。百分之 6 的食鹽水，代表每 100 公克食鹽水裡，有 6 公克鹽。所以，鹽的重量等於食鹽水的重量，乘上濃度。",
    "add": [
     {
      "t": "m",
      "h": "鹽的重量 = 食鹽水重量 × 濃度",
      "n": "濃度公式變形"
     },
     {
      "t": "p",
      "h": "重量百分率濃度 = <span class=\"fr\"><span>鹽</span><span>水＋鹽</span></span>×100%（分母是整杯食鹽水）"
     }
    ]
   },
   {
    "say": "設 9% 的食鹽水 x 公克。用表格整理：6% 那杯，500 公克，鹽是 500 乘 6%；9% 那杯，x 公克，鹽是 x 乘 9%。",
    "tts": "設 9% 的食鹽水 x 公克。用表格整理：6% 那杯，500 公克，鹽是 500 乘 6%；9% 那杯，x 公克，鹽是 x 乘 9%。",
    "add": [
     {
      "t": "m",
      "h": "設 9% 的食鹽水 x 公克",
      "n": "① 設"
     },
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "",
       "6% 食鹽水",
       "9% 食鹽水"
      ],
      "rows": [
       [
        "食鹽水質量（公克）",
        "500",
        "x"
       ],
       [
        "鹽質量（公克）",
        "500×6%",
        "x×9%"
       ]
      ],
      "cap": "表格整理",
      "gap": 1.0
     }
    ]
   },
   {
    "say": "混合後是 8% 的食鹽水，總共 x 加 500 公克，裡面的鹽是括號 x 加 500，乘 8%。",
    "tts": "混合後是 8% 的食鹽水，總共 x 加 500 公克，裡面的鹽是括號 x 加 500，乘 8%。",
    "add": [
     {
      "t": "m",
      "h": "混合後 8% 的食鹽水有 (x+500) 公克，其中鹽有 (x+500)×8% 公克"
     },
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 200",
      "svg": "<rect x=\"24\" y=\"86\" width=\"112\" height=\"60\" rx=\"0\" fill=\"#d8e6ff\" fill-opacity=\"0.9\" stroke=\"#1f5fd1\" stroke-width=\"0\" class=\"fx a-growy\" style=\"--d:0.50s\"/><path d=\"M20 26V138Q20 146 28 146H132Q140 146 140 138V26\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:0.20s\"/><text x=\"80.0\" y=\"122.0\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.00s\">6%</text><text x=\"80.0\" y=\"168\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:1.20s\">500 公克</text><text x=\"80.0\" y=\"190\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:1.50s\">鹽 500×6%</text><text x=\"170\" y=\"110\" text-anchor=\"middle\" font-size=\"26\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.40s\">＋</text><rect x=\"204\" y=\"76\" width=\"112\" height=\"70\" rx=\"0\" fill=\"#ffe2c2\" fill-opacity=\"0.9\" stroke=\"#e07b00\" stroke-width=\"0\" class=\"fx a-growy\" style=\"--d:1.90s\"/><path d=\"M200 26V138Q200 146 208 146H312Q320 146 320 138V26\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:1.60s\"/><text x=\"260.0\" y=\"117.0\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:2.40s\">9%</text><text x=\"260.0\" y=\"168\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:2.60s\"><tspan font-style=\"italic\">x</tspan> 公克</text><text x=\"260.0\" y=\"190\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:2.90s\">鹽 <tspan font-style=\"italic\">x</tspan>×9%</text><text x=\"350\" y=\"110\" text-anchor=\"middle\" font-size=\"26\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:2.80s\">＝</text><rect x=\"384\" y=\"46\" width=\"152\" height=\"100\" rx=\"0\" fill=\"#e9ddff\" fill-opacity=\"0.9\" stroke=\"#7b4bc4\" stroke-width=\"0\" class=\"fx a-growy\" style=\"--d:3.30s\"/><path d=\"M380 26V138Q380 146 388 146H532Q540 146 540 138V26\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:3.00s\"/><text x=\"460.0\" y=\"102.0\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:3.80s\">8%</text><text x=\"460.0\" y=\"168\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:4.00s\">(<tspan font-style=\"italic\">x</tspan>+500) 公克</text><text x=\"460.0\" y=\"190\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:4.30s\">鹽 (<tspan font-style=\"italic\">x</tspan>+500)×8%</text>",
      "cap": "混合前後的鹽"
     }
    ]
   },
   {
    "say": "混合前的鹽加起來，等於混合後的鹽。",
    "tts": "混合前的鹽加起來，等於混合後的鹽。",
    "add": [
     {
      "t": "m",
      "h": "500×6%+x×9%=(x+500)×8%",
      "n": "② 列方程式"
     }
    ]
   },
   {
    "say": "算算看：500 乘 6% 是 30；x 乘 9% 是 0.09x；右邊是 0.08x 加 40。",
    "tts": "算算看：500 乘 6% 是 30；x 乘 9% 是 0.09x；右邊是 0.08x 加 40。",
    "add": [
     {
      "t": "m",
      "h": "30+0.09x=0.08x+40"
     }
    ]
   },
   {
    "say": "移項：0.09x 減 0.08x 等於 40 減 30，0.01x 等於 10，x 等於 1000。",
    "tts": "移項：0.09x 減 0.08x 等於 40 減 30，0.01x 等於 10，x 等於 1000。",
    "add": [
     {
      "t": "m",
      "h": "0.01x=10",
      "n": "移項"
     },
     {
      "t": "fig",
      "k": "bal",
      "l": "0.01x",
      "r": "10",
      "op": "×100",
      "l2": "x",
      "r2": "1000",
      "cap": "兩邊同乘 100"
     },
     {
      "t": "m",
      "h": "x=1000",
      "n": "③ 解"
     }
    ]
   },
   {
    "say": "檢查。鹽：30 加 90，共 120 公克；食鹽水：500 加 1000，共 1500 公克。120 除以 1500，正好是 8% ✓。",
    "tts": "檢查。鹽：30 加 90，共 120 公克；食鹽水：500 加 1000，共 1500 公克。120 除以 1500，正好是 8% ✓。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 200",
      "svg": "<rect x=\"24\" y=\"86\" width=\"112\" height=\"60\" rx=\"0\" fill=\"#d8e6ff\" fill-opacity=\"0.9\" stroke=\"#1f5fd1\" stroke-width=\"0\" class=\"fx a-growy\" style=\"--d:0.50s\"/><path d=\"M20 26V138Q20 146 28 146H132Q140 146 140 138V26\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:0.20s\"/><text x=\"80.0\" y=\"122.0\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.00s\">6%</text><text x=\"80.0\" y=\"168\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:1.20s\">500 公克</text><text x=\"80.0\" y=\"190\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:1.50s\">鹽 30</text><text x=\"170\" y=\"110\" text-anchor=\"middle\" font-size=\"26\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.40s\">＋</text><rect x=\"204\" y=\"76\" width=\"112\" height=\"70\" rx=\"0\" fill=\"#ffe2c2\" fill-opacity=\"0.9\" stroke=\"#e07b00\" stroke-width=\"0\" class=\"fx a-growy\" style=\"--d:1.90s\"/><path d=\"M200 26V138Q200 146 208 146H312Q320 146 320 138V26\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:1.60s\"/><text x=\"260.0\" y=\"117.0\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:2.40s\">9%</text><text x=\"260.0\" y=\"168\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:2.60s\">1000 公克</text><text x=\"260.0\" y=\"190\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:2.90s\">鹽 90</text><text x=\"350\" y=\"110\" text-anchor=\"middle\" font-size=\"26\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:2.80s\">＝</text><rect x=\"384\" y=\"46\" width=\"152\" height=\"100\" rx=\"0\" fill=\"#e9ddff\" fill-opacity=\"0.9\" stroke=\"#7b4bc4\" stroke-width=\"0\" class=\"fx a-growy\" style=\"--d:3.30s\"/><path d=\"M380 26V138Q380 146 388 146H532Q540 146 540 138V26\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:3.00s\"/><text x=\"460.0\" y=\"102.0\" text-anchor=\"middle\" font-size=\"17\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:3.80s\">8%</text><text x=\"460.0\" y=\"168\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:4.00s\">1500 公克</text><text x=\"460.0\" y=\"190\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:4.30s\">鹽 120</text>",
      "cap": "代回題目"
     },
     {
      "t": "c",
      "h": "鹽：30+90=120；食鹽水：1500"
     },
     {
      "t": "c",
      "h": "<span class=\"fr\"><span>120</span><span>1500</span></span>×100%=8%　✓"
     }
    ]
   },
   {
    "say": "8% 合理嗎？混合後的濃度，一定會落在 6% 跟 9% 中間。8% 比較靠近 9%，代表 9% 的那杯要放比較多——1000 公克比 500 公克多，說得通。",
    "tts": "8% 合理嗎？混合後的濃度，一定會落在 6% 跟 9% 中間。8% 比較靠近 9%，代表 9% 的那杯要放比較多——1000 公克比 500 公克多，說得通。",
    "add": [
     {
      "t": "c",
      "h": "8% 在 6%～9% 之間，且靠近 9% ⇒ 9% 的放比較多 ✓"
     }
    ]
   },
   {
    "say": "答案：要加 9% 的食鹽水 1000 公克。",
    "tts": "答案：要加 9% 的食鹽水 1000 公克。",
    "add": [
     {
      "t": "a",
      "h": "答：1000 公克"
     }
    ]
   },
   {
    "say": "兩個常見錯誤：濃度不能直接相加，6% 加 9% 不會變 15%；還有，混合後的總重是 x 加 500，別只寫 x。",
    "tts": "兩個常見錯誤：濃度不能直接相加，6% 加 9% 不會變 15%；還有，混合後的總重是 x 加 500，別只寫 x。",
    "add": [
     {
      "t": "w",
      "h": "濃度直接相加：6%+9%=15% 是錯的，要用鹽的重量來算。"
     },
     {
      "t": "w",
      "h": "混合後的重量寫成 x：要加上原本的 500 公克。"
     }
    ]
   },
   {
    "say": "幫你抓重點：濃度題盯著鹽；鹽等於食鹽水乘濃度；混合前的鹽加起來，等於混合後的鹽；最後檢查濃度有沒有落在兩杯中間。",
    "tts": "幫你抓重點：濃度題盯著鹽；鹽等於食鹽水乘濃度；混合前的鹽加起來，等於混合後的鹽；最後檢查濃度有沒有落在兩杯中間。",
    "add": [
     {
      "t": "r",
      "h": [
       "鹽＝食鹽水×濃度",
       "混合前後鹽的總量不變",
       "混合後的重量是 (x+500)",
       "驗：混合濃度在兩杯中間"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "ex12",
  "tag": "範例 12",
  "name": "速率：上下山",
  "page": "C",
  "q": "<u>阿邦</u>沿著相同的路徑上、下山共花了 6 個小時，上山時每小時可走 2 公里，下山時每小時可走 2.5 公里，求山路長。<br>解題要訣：距離＝時間×速率。",
  "ans": "6<span class=\"fr\"><span>2</span><span>3</span></span> 公里（或 <span class=\"fr\"><span>20</span><span>3</span></span> 公里）",
  "steps": [
   {
    "say": "上山慢、下山快，總時間 6 小時，山路到底多長？速率問題只要一個公式：距離等於時間乘速率。反過來，時間等於距離除以速率。",
    "tts": "上山慢、下山快，總時間 6 小時，山路到底多長？速率問題只要一個公式：距離等於時間乘速率。反過來，時間等於距離除以速率。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 230",
      "svg": "<path d=\"M40 190L280 40L520 190\" pathLength=\"1\" fill=\"none\" stroke=\"#17804a\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:0.20s\"/><path d=\"M30 190H530\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:0.20s\"/><path d=\"M70 160L240 54\" pathLength=\"1\" fill=\"none\" stroke=\"#1f5fd1\" stroke-width=\"3\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.10s\"/><path d=\"M235.7 60.8L240 54L232.0 54.9\" fill=\"none\" stroke=\"#1f5fd1\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:1.70s\"/><text x=\"140\" y=\"92\" text-anchor=\"end\" font-size=\"14\" style=\"fill:#1f5fd1\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.60s\">上山 每小時 2 公里</text><path d=\"M320 54L490 160\" pathLength=\"1\" fill=\"none\" stroke=\"#e07b00\" stroke-width=\"3\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:2.00s\"/><path d=\"M482.0 159.1L490 160L485.7 153.2\" fill=\"none\" stroke=\"#e07b00\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:2.60s\"/><text x=\"420\" y=\"92\" text-anchor=\"start\" font-size=\"14\" style=\"fill:#e07b00\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:2.50s\">下山 每小時 2.5 公里</text><text x=\"150\" y=\"150\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:3.00s\">?</text><text x=\"410\" y=\"150\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:3.00s\">?</text>",
      "cap": "同一條路：上山、下山"
     },
     {
      "t": "k",
      "h": "距離＝時間×速率；時間＝距離÷速率"
     }
    ]
   },
   {
    "say": "上山跟下山走的是同一條路，所以路長一樣。設山路長 x 公里。",
    "tts": "上山跟下山走的是同一條路，所以路長一樣。設山路長 x 公里。",
    "add": [
     {
      "t": "m",
      "h": "設山路長 x 公里",
      "n": "① 設"
     }
    ]
   },
   {
    "say": "上山時間：x 除以 2，就是二分之 x 小時。下山時間：x 除以 2.5，就是 2.5 分之 x 小時。",
    "tts": "上山時間：x 除以 2，就是二分之 x 小時。下山時間：x 除以 2.5，就是 2.5 分之 x 小時。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "",
       "距離（公里）",
       "速率（公里/時）",
       "時間（小時）"
      ],
      "rows": [
       [
        "上山",
        "x",
        "2",
        "<span class=\"fr\"><span>x</span><span>2</span></span>"
       ],
       [
        "下山",
        "x",
        "2.5",
        "<span class=\"fr\"><span>x</span><span>2.5</span></span>"
       ]
      ],
      "hc": 3,
      "cap": "時間＝距離÷速率",
      "gap": 1.0
     }
    ]
   },
   {
    "say": "上山時間加下山時間，共 6 小時。",
    "tts": "上山時間加下山時間，共 6 小時。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 100",
      "svg": "<g class=\"fx a-grow\" style=\"--d:0.30s\"><rect x=\"30\" y=\"40\" width=\"270\" height=\"40\" rx=\"8\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2\"/><text x=\"165.0\" y=\"65.4\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\">上山 <tspan font-style=\"italic\">x</tspan>/2 小時</text></g><g class=\"fx a-grow\" style=\"--d:1.20s\"><rect x=\"300\" y=\"40\" width=\"230\" height=\"40\" rx=\"8\" fill=\"#ffe2c2\" stroke=\"#e07b00\" stroke-width=\"2\"/><text x=\"415.0\" y=\"65.4\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#1d2330\">下山 <tspan font-style=\"italic\">x</tspan>/2.5 小時</text></g><path d=\"M30 32V22H530V32\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:2.00s\"/><text x=\"280\" y=\"16\" text-anchor=\"middle\" font-size=\"15\" style=\"fill:#d63a2f\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:2.50s\">總共 6 小時</text>",
      "cap": "上山時間＋下山時間＝6"
     },
     {
      "t": "m",
      "h": "<span class=\"fr\"><span>x</span><span>2</span></span>+<span class=\"fr\"><span>x</span><span>2.5</span></span>=6",
      "n": "② 列方程式"
     }
    ]
   },
   {
    "say": "分母有 2.5，怎麼消？兩邊同乘 10：二分之 x 乘 10 是 5x；2.5 分之 x 乘 10 是 4x；6 乘 10 是 60。",
    "tts": "分母有 2.5，怎麼消？兩邊同乘 10：二分之 x 乘 10 是 5x；2.5 分之 x 乘 10 是 4x；6 乘 10 是 60。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "<span class=\"fr\"><span>x</span><span>2</span></span>",
          "b": "×10"
         },
         "+",
         {
          "h": "<span class=\"fr\"><span>x</span><span>2.5</span></span>",
          "b": "×10"
         },
         "=",
         {
          "h": "6",
          "b": "×10",
          "bc": "r"
         }
        ]
       },
       {
        "c": [
         {
          "h": "5x",
          "s": "new"
         },
         "+",
         {
          "h": "4x",
          "s": "new"
         },
         "=",
         {
          "h": "60",
          "s": "new"
         }
        ],
        "lab": "同乘 10"
       }
      ],
      "cap": "10÷2=5，10÷2.5=4"
     },
     {
      "t": "m",
      "h": "5x+4x=60",
      "n": "兩邊同乘 10"
     }
    ]
   },
   {
    "say": "9x 等於 60，x 等於九分之六十，約分是三分之二十，也就是 6 又三分之二。",
    "tts": "9x 等於 60，x 等於九分之六十，約分是三分之二十，也就是 6 又三分之二。",
    "add": [
     {
      "t": "fig",
      "k": "bal",
      "l": "9x",
      "r": "60",
      "op": "÷9",
      "l2": "x",
      "r2": "<span class=\"fr\"><span>20</span><span>3</span></span>",
      "cap": "兩邊同除以 9，再約分"
     },
     {
      "t": "m",
      "h": "9x=60，x=<span class=\"fr\"><span>60</span><span>9</span></span>=<span class=\"fr\"><span>20</span><span>3</span></span>=6<span class=\"fr\"><span>2</span><span>3</span></span>",
      "n": "③ 解"
     }
    ]
   },
   {
    "say": "檢查：上山時間是三分之二十除以 2，三分之十小時；下山是三分之二十除以 2.5，三分之八小時。加起來三分之十八，剛好 6 小時 ✓。路長是正數，合理。",
    "tts": "檢查：上山時間是三分之二十除以 2，三分之十小時；下山是三分之二十除以 2.5，三分之八小時。加起來三分之十八，剛好 6 小時 ✓。路長是正數，合理。",
    "add": [
     {
      "t": "c",
      "h": "<span class=\"fr\"><span>20</span><span>3</span></span>÷2=<span class=\"fr\"><span>10</span><span>3</span></span>，<span class=\"fr\"><span>20</span><span>3</span></span>÷2.5=<span class=\"fr\"><span>8</span><span>3</span></span>"
     },
     {
      "t": "c",
      "h": "<span class=\"fr\"><span>10</span><span>3</span></span>+<span class=\"fr\"><span>8</span><span>3</span></span>=<span class=\"fr\"><span>18</span><span>3</span></span>=6　✓"
     }
    ]
   },
   {
    "say": "答案：山路長 6 又三分之二公里，也可以寫三分之二十公里。",
    "tts": "答案：山路長 6 又三分之二公里，也可以寫三分之二十公里。",
    "add": [
     {
      "t": "a",
      "h": "答：6<span class=\"fr\"><span>2</span><span>3</span></span> 公里（或 <span class=\"fr\"><span>20</span><span>3</span></span> 公里）"
     }
    ]
   },
   {
    "say": "課本還有另解：改設時間。設上山花 x 小時，下山就是 6 減 x 小時。上山距離 2x，下山距離 2.5 乘括號 6 減 x——同一條路，距離相等。",
    "tts": "課本還有另解：改設時間。設上山花 x 小時，下山就是 6 減 x 小時。上山距離 2x，下山距離 2.5 乘括號 6 減 x——同一條路，距離相等。",
    "add": [
     {
      "t": "m",
      "h": "另解：設上山花了 x 小時，則下山花了 (6-x) 小時"
     },
     {
      "t": "m",
      "h": "2x=2.5(6-x)",
      "n": "距離相等"
     }
    ]
   },
   {
    "say": "乘開：2x 等於 15 減 2.5x，4.5x 等於 15，x 等於三分之十小時。注意，這是時間，不是答案！山路長還要再乘速率：三分之十乘 2，等於三分之二十公里。",
    "tts": "乘開：2x 等於 15 減 2.5x，4.5x 等於 15，x 等於三分之十小時。注意，這是時間，不是答案！山路長還要再乘速率：三分之十乘 2，等於三分之二十公里。",
    "add": [
     {
      "t": "m",
      "h": "4.5x=15，x=<span class=\"fr\"><span>10</span><span>3</span></span>"
     },
     {
      "t": "m",
      "h": "山路長 <span class=\"fr\"><span>10</span><span>3</span></span>×2=<span class=\"fr\"><span>20</span><span>3</span></span>（公里）"
     },
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "設路長 x",
        "h": [
         "<span class=\"fr\"><span>x</span><span>2</span></span>+<span class=\"fr\"><span>x</span><span>2.5</span></span>=6",
         "x 就是答案"
        ],
        "c": "b"
       },
       {
        "t": "設上山時間 x",
        "h": [
         "2x=2.5(6-x)",
         "還要 ×2 才是路長"
        ],
        "c": "o"
       }
      ],
      "cap": "兩種設法，答案一樣"
     },
     {
      "t": "w",
      "h": "另解算出 x=<span class=\"fr\"><span>10</span><span>3</span></span> 就當答案：x 是時間，要再乘 2 才是路長。"
     }
    ]
   },
   {
    "say": "幫你抓重點：距離等於時間乘速率；同一條路，上下山距離一樣；設路長就加時間，設時間就讓距離相等；設的是什麼，最後要對照題目問什麼。",
    "tts": "幫你抓重點：距離等於時間乘速率；同一條路，上下山距離一樣；設路長就加時間，設時間就讓距離相等；設的是什麼，最後要對照題目問什麼。",
    "add": [
     {
      "t": "r",
      "h": [
       "距離＝時間×速率",
       "設路長：時間相加＝6",
       "設時間：上下山距離相等",
       "看清楚 x 代表什麼，再寫答案"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "ex13",
  "tag": "範例 13",
  "name": "工作問題：uPad 電量",
  "page": "C",
  "q": "新一代電子產品 <i>uPad</i> 推出後，某網紅進行電池效能測試，第一個是「影片測試」，結果發現 <i>uPad</i> 充滿電後，可連續播放影片 8 小時。第二個是「遊戲測試」，結果發現 <i>uPad</i> 充滿電後，可連續玩遊戲 5 小時。若 <i>uPad</i> 在中午 12 點充滿電後，<u>老蕭</u>馬上使用它來看影片 2 小時，並從下午 2 點起開始使用它來玩遊戲，假設此期間未再執行其他功能，則這臺 <i>uPad</i> 會在幾點幾分開始沒電？",
  "ans": "下午 5 點 45 分",
  "steps": [
   {
    "say": "沒有給電池幾毫安培，要怎麼算？這種工作問題有個小技巧：把「充滿的電」整個看成 1。",
    "tts": "沒有給電池幾毫安培，要怎麼算？這種工作問題有個小技巧：把「充滿的電」整個看成 1。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 120",
      "svg": "<rect x=\"60\" y=\"30\" width=\"400\" height=\"56\" rx=\"8\" fill=\"#ffffff\" stroke=\"#1d2330\" stroke-width=\"3\" class=\"fx a-fade\" style=\"--d:0.20s\"/><rect x=\"462\" y=\"46\" width=\"12\" height=\"24\" rx=\"3\" fill=\"#e6e9ee\" stroke=\"#1d2330\" stroke-width=\"0\" class=\"fx a-fade\" style=\"--d:0.20s\"/><g class=\"fx a-grow\" style=\"--d:0.70s\"><rect x=\"62\" y=\"32\" width=\"50\" height=\"52\" rx=\"2\" fill=\"#ffe2c2\" stroke=\"#e07b00\" stroke-width=\"2\"/><text x=\"87.0\" y=\"63.04\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#1d2330\">1/8</text></g><g class=\"fx a-grow\" style=\"--d:1.20s\"><rect x=\"112\" y=\"32\" width=\"50\" height=\"52\" rx=\"2\" fill=\"#ffe2c2\" stroke=\"#e07b00\" stroke-width=\"2\"/><text x=\"137.0\" y=\"63.04\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#1d2330\">1/8</text></g><text x=\"260\" y=\"112\" text-anchor=\"middle\" font-size=\"16\" style=\"fill:#17804a\" font-weight=\"700\" class=\"fx a-pop\" style=\"--d:1.80s\">充滿電 ＝ 1</text>",
      "cap": "把總電量看成 1"
     },
     {
      "t": "k",
      "h": "工作問題：把全部的工作量（總電量）看成 1。"
     }
    ]
   },
   {
    "say": "看影片能撐 8 小時，代表每小時用掉八分之一的電。玩遊戲只能撐 5 小時，每小時用掉五分之一。",
    "tts": "看影片能撐 8 小時，代表每小時用掉八分之一的電。玩遊戲只能撐 5 小時，每小時用掉五分之一。",
    "add": [
     {
      "t": "m",
      "h": "播放影片每小時耗電是總電量的 <span class=\"fr\"><span>1</span><span>8</span></span>"
     },
     {
      "t": "m",
      "h": "玩遊戲每小時耗電是總電量的 <span class=\"fr\"><span>1</span><span>5</span></span>"
     }
    ]
   },
   {
    "say": "設玩遊戲 x 小時。看影片 2 小時，用掉八分之一乘 2；玩遊戲 x 小時，用掉五分之一乘 x。兩個加起來，剛好把電用完，等於 1。",
    "tts": "設玩遊戲 x 小時。看影片 2 小時，用掉八分之一乘 2；玩遊戲 x 小時，用掉五分之一乘 x。兩個加起來，剛好把電用完，等於 1。",
    "add": [
     {
      "t": "m",
      "h": "設使用 uPad 玩遊戲 x 小時",
      "n": "① 設"
     },
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 120",
      "svg": "<rect x=\"60\" y=\"30\" width=\"400\" height=\"56\" rx=\"8\" fill=\"#ffffff\" stroke=\"#1d2330\" stroke-width=\"3\" class=\"fx a-fade\" style=\"--d:0.20s\"/><rect x=\"462\" y=\"46\" width=\"12\" height=\"24\" rx=\"3\" fill=\"#e6e9ee\" stroke=\"#1d2330\" stroke-width=\"0\" class=\"fx a-fade\" style=\"--d:0.20s\"/><g class=\"fx a-grow\" style=\"--d:0.70s\"><rect x=\"62\" y=\"32\" width=\"50\" height=\"52\" rx=\"2\" fill=\"#ffe2c2\" stroke=\"#e07b00\" stroke-width=\"2\"/><text x=\"87.0\" y=\"63.04\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#1d2330\">1/8</text></g><g class=\"fx a-grow\" style=\"--d:1.20s\"><rect x=\"112\" y=\"32\" width=\"50\" height=\"52\" rx=\"2\" fill=\"#ffe2c2\" stroke=\"#e07b00\" stroke-width=\"2\"/><text x=\"137.0\" y=\"63.04\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#1d2330\">1/8</text></g><text x=\"112\" y=\"106\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#e07b00\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:1.80s\">看影片 2 小時</text><g class=\"fx a-grow\" style=\"--d:2.20s\"><rect x=\"162\" y=\"32\" width=\"80\" height=\"52\" rx=\"2\" fill=\"#e9ddff\" stroke=\"#7b4bc4\" stroke-width=\"2\"/><text x=\"202.0\" y=\"63.04\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#1d2330\">1/5</text></g><g class=\"fx a-grow\" style=\"--d:2.80s\"><rect x=\"242\" y=\"32\" width=\"80\" height=\"52\" rx=\"2\" fill=\"#e9ddff\" stroke=\"#7b4bc4\" stroke-width=\"2\"/><text x=\"282.0\" y=\"63.04\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#1d2330\">1/5</text></g><g class=\"fx a-grow\" style=\"--d:3.40s\"><rect x=\"322\" y=\"32\" width=\"80\" height=\"52\" rx=\"2\" fill=\"#e9ddff\" stroke=\"#7b4bc4\" stroke-width=\"2\"/><text x=\"362.0\" y=\"63.04\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#1d2330\">1/5</text></g><g class=\"fx a-grow\" style=\"--d:4.00s\"><rect x=\"402\" y=\"32\" width=\"58\" height=\"52\" rx=\"2\" fill=\"#f3edff\" stroke=\"#7b4bc4\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"431.0\" y=\"62.68\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#1d2330\">¾ 份</text></g><text x=\"311\" y=\"106\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#7b4bc4\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:4.40s\">玩遊戲 <tspan font-style=\"italic\">x</tspan> 小時</text>",
      "cap": "影片用掉 2 個 1/8，遊戲用掉 x 個 1/5"
     },
     {
      "t": "m",
      "h": "<span class=\"fr\"><span>1</span><span>8</span></span>×2+<span class=\"fr\"><span>1</span><span>5</span></span>x=1",
      "n": "② 列方程式"
     }
    ]
   },
   {
    "say": "分母 8 跟 5，課本先把八分之一乘 2 約成四分之一，再兩邊同乘 20：四分之一乘 20 是 5，五分之 x 乘 20 是 4x，1 乘 20 是 20。",
    "tts": "分母 8 跟 5，課本先把八分之一乘 2 約成四分之一，再兩邊同乘 20：四分之一乘 20 是 5，五分之 x 乘 20 是 4x，1 乘 20 是 20。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "<span class=\"fr\"><span>1</span><span>4</span></span>",
          "b": "×20"
         },
         "+",
         {
          "h": "<span class=\"fr\"><span>x</span><span>5</span></span>",
          "b": "×20"
         },
         "=",
         {
          "h": "1",
          "b": "×20",
          "bc": "r"
         }
        ]
       },
       {
        "c": [
         {
          "h": "5",
          "s": "new"
         },
         "+",
         {
          "h": "4x",
          "s": "new"
         },
         "=",
         {
          "h": "20",
          "s": "new"
         }
        ],
        "lab": "同乘 20"
       }
      ],
      "cap": "2/8 約成 1/4，4 和 5 的最小公倍數是 20"
     },
     {
      "t": "m",
      "h": "5+4x=20",
      "n": "兩邊同乘 20"
     }
    ]
   },
   {
    "say": "4x 等於 15，x 等於四分之十五小時。",
    "tts": "4x 等於 15，x 等於四分之十五小時。",
    "add": [
     {
      "t": "fig",
      "k": "bal",
      "l": "4x",
      "r": "15",
      "op": "÷4",
      "l2": "x",
      "r2": "<span class=\"fr\"><span>15</span><span>4</span></span>",
      "cap": "兩邊同除以 4"
     },
     {
      "t": "m",
      "h": "4x=15，x=<span class=\"fr\"><span>15</span><span>4</span></span>（小時）",
      "n": "③ 解"
     }
    ]
   },
   {
    "say": "四分之十五小時，是 3.75 小時——可不是 3 小時 75 分喔！0.75 小時乘 60，是 45 分鐘。所以是 3 小時 45 分。",
    "tts": "四分之十五小時，是 3.75 小時——可不是 3 小時 75 分喔！0.75 小時乘 60，是 45 分鐘。所以是 3 小時 45 分。",
    "add": [
     {
      "t": "m",
      "h": "<span class=\"fr\"><span>15</span><span>4</span></span> 小時=3<span class=\"fr\"><span>3</span><span>4</span></span> 小時=3 小時 45 分"
     },
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "對",
        "h": [
         "0.75 小時＝0.75×60",
         "＝45 分"
        ],
        "c": "g",
        "mk": "ok"
       },
       {
        "t": "錯",
        "h": [
         "3.75 小時",
         "＝3 小時 75 分"
        ],
        "c": "r",
        "mk": "no"
       }
      ]
     },
     {
      "t": "w",
      "h": "3.75 小時寫成 3 小時 75 分：一小時只有 60 分，要乘 60。"
     }
    ]
   },
   {
    "say": "從幾點開始加？遊戲是下午 2 點開始玩的，所以 2 點加 3 小時 45 分，是下午 5 點 45 分沒電。",
    "tts": "從幾點開始加？遊戲是下午 2 點開始玩的，所以 2 點加 3 小時 45 分，是下午 5 點 45 分沒電。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 560 110",
      "svg": "<path d=\"M50 60L530 60\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.20s\"/><path d=\"M522.8 63.5L530 60L522.8 56.5\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:0.80s\"/><path d=\"M60 52L60 68\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.60s\"/><text x=\"60\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:0.60s\">中午 12:00</text><path d=\"M220 52L220 68\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.60s\"/><text x=\"220\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:0.60s\">下午 2:00</text><path d=\"M520.0 52L520.0 68\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linecap=\"round\" class=\"fx a-fade\" style=\"--d:0.60s\"/><text x=\"520.0\" y=\"92\" text-anchor=\"middle\" font-size=\"14\" style=\"fill:#1d2330\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:0.60s\">下午 5:45</text><rect x=\"60\" y=\"40\" width=\"160\" height=\"14\" rx=\"4\" fill=\"#ffe2c2\" stroke=\"#e07b00\" stroke-width=\"1.5\" class=\"fx a-grow\" style=\"--d:1.00s\"/><text x=\"140\" y=\"32\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#e07b00\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:1.40s\">影片 2 小時</text><rect x=\"220\" y=\"40\" width=\"300\" height=\"14\" rx=\"4\" fill=\"#e9ddff\" stroke=\"#7b4bc4\" stroke-width=\"1.5\" class=\"fx a-grow\" style=\"--d:1.80s\"/><text x=\"370.0\" y=\"32\" text-anchor=\"middle\" font-size=\"13\" style=\"fill:#7b4bc4\" font-weight=\"700\" class=\"fx a-fade\" style=\"--d:2.20s\">遊戲 3 小時 45 分</text><circle cx=\"520.0\" cy=\"60\" r=\"7\" fill=\"#d63a2f\" stroke=\"#d63a2f\" stroke-width=\"2\" class=\"fx a-pop\" style=\"--d:3.00s\"/>",
      "cap": "時間軸"
     },
     {
      "t": "m",
      "h": "下午 2 點＋3 小時 45 分＝下午 5 點 45 分"
     },
     {
      "t": "w",
      "h": "從中午 12 點開始加：12 點那段在看影片，遊戲是 2 點才開始。"
     }
    ]
   },
   {
    "say": "檢查：影片用掉四分之一；遊戲四分之十五小時，用掉四分之十五乘五分之一，四分之三。四分之一加四分之三，剛好 1——電用光了 ✓。",
    "tts": "檢查：影片用掉四分之一；遊戲四分之十五小時，用掉四分之十五乘五分之一，四分之三。四分之一加四分之三，剛好 1——電用光了 ✓。",
    "add": [
     {
      "t": "c",
      "h": "<span class=\"fr\"><span>1</span><span>8</span></span>×2=<span class=\"fr\"><span>1</span><span>4</span></span>，<span class=\"fr\"><span>15</span><span>4</span></span>×<span class=\"fr\"><span>1</span><span>5</span></span>=<span class=\"fr\"><span>3</span><span>4</span></span>"
     },
     {
      "t": "c",
      "h": "<span class=\"fr\"><span>1</span><span>4</span></span>+<span class=\"fr\"><span>3</span><span>4</span></span>=1　✓"
     }
    ]
   },
   {
    "say": "答案：這臺 uPad 會在下午 5 點 45 分開始沒電。",
    "tts": "答案：這臺 uPad 會在下午 5 點 45 分開始沒電。",
    "add": [
     {
      "t": "a",
      "h": "答：uPad 在下午 5 點 45 分開始沒電"
     }
    ]
   },
   {
    "say": "先停下來想一想——如果老蕭一開始就玩遊戲，不看影片，什麼時候會沒電？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "tts": "先停下來想一想——如果老蕭一開始就玩遊戲，不看影片，什麼時候會沒電？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "add": [
     {
      "t": "p",
      "h": "想一想：如果老蕭一開始就玩遊戲，不看影片，什麼時候會沒電？"
     }
    ]
   },
   {
    "say": "只玩遊戲能撐 5 小時，中午 12 點加 5 小時，就是下午 5 點。先看影片比較省電，所以反而多撐了 45 分鐘。",
    "tts": "只玩遊戲能撐 5 小時，中午 12 點加 5 小時，就是下午 5 點。先看影片比較省電，所以反而多撐了 45 分鐘。",
    "add": [
     {
      "t": "p",
      "h": "想一想解答：只玩遊戲 5 小時，下午 5 點沒電。"
     }
    ]
   },
   {
    "say": "幫你抓重點：總電量看成 1；能用幾小時，每小時就用幾分之一；用掉的加起來等於 1；小時換分鐘要乘 60；從遊戲開始的時間往後加。",
    "tts": "幫你抓重點：總電量看成 1；能用幾小時，每小時就用幾分之一；用掉的加起來等於 1；小時換分鐘要乘 60；從遊戲開始的時間往後加。",
    "add": [
     {
      "t": "r",
      "h": [
       "總量看成 1",
       "8 小時用完 ⇒ 每小時用 1/8",
       "用掉的加起來＝1",
       "0.75 小時＝45 分，從下午 2 點起算"
      ]
     }
    ]
   }
  ]
 }
];
