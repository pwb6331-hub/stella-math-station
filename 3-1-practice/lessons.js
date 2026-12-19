/* 3-1 練習題白板講解（12/02、12/04、12/09 作業）：教學內容（由 build.py 產生）
   say＝字幕、tts＝唸讀稿、add＝寫上白板的內容
   項目 t：m 算式　c 驗算　a 答案　nl 數線　k 觀念　w 常錯　p 補充　r 重點回顧 */
window.LESSONS = [
 {
  "id": "jian2",
  "tag": "式子的簡記(2)",
  "name": "哪些簡記正確",
  "page": "Y",
  "q": "有關式子的簡記，下列哪些正確？<br>甲：3÷<span class=\"fr\"><span>1</span><span>y</span></span>=3y　乙：(-2-<span class=\"fr\"><span>2</span><span>3</span></span>)×x=-2<span class=\"fr\"><span>2</span><span>3</span></span>x　丙：b×<span class=\"fr\"><span>-7</span><span>5</span></span>+1=<span class=\"fr\"><span>-7b+5</span><span>5</span></span><br>丁：3-b÷(-0.4)=3-<span class=\"fr\"><span>5</span><span>2</span></span>b　戊：<span class=\"fr\"><span>1</span><span>9</span></span>÷x=9x",
  "ans": "甲、乙、丙",
  "steps": [
   {
    "say": "五個簡記，看起來都很合理，哪幾個有陷阱？解題要訣只有一句：除以一個數或代數，就是乘以它的倒數。",
    "tts": "五個簡記，看起來都很合理，哪幾個有陷阱？解題要訣只有一句：除以一個數或代數，就是乘以它的倒數。",
    "add": [
     {
      "t": "k",
      "h": "除以一個數（代數），就是乘以它的倒數：a÷<span class=\"fr\"><span>1</span><span>y</span></span>＝a×y。"
     }
    ]
   },
   {
    "say": "甲：3 除以 y 分之一，就是 3 乘 y，等於 3y，正確。乙：負 2 減三分之二，就是負二又三分之二，乘 x，正確。",
    "tts": "甲：3 除以 y 分之一，就是 3 乘 y，等於 3y，正確。乙：負 2 減三分之二，就是負二又三分之二，乘 x，正確。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "3",
         {
          "h": "÷<span class=\"fr\"><span>1</span><span>y</span></span>",
          "s": "hl"
         },
         "=3",
         {
          "h": "×y",
          "s": "new"
         },
         "=3y"
        ],
        "lab": "甲"
       },
       {
        "c": [
         "(-2-<span class=\"fr\"><span>2</span><span>3</span></span>)x",
         "=",
         {
          "h": "-2<span class=\"fr\"><span>2</span><span>3</span></span>x",
          "s": "new"
         }
        ],
        "lab": "乙"
       }
      ],
      "cap": "甲、乙都對"
     },
     {
      "t": "m",
      "h": "甲 ✓　乙 ✓"
     }
    ]
   },
   {
    "say": "丙：b 乘負五分之七，是負7b/5，再加 1，1 寫成五分之五，合起來(−7b+5)/5，正確。",
    "tts": "丙：b 乘負五分之七，是負五分之 7b，再加 1，1 寫成五分之五，合起來五分之負 7b 加 5，正確。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "b×<span class=\"fr\"><span>-7</span><span>5</span></span>",
         "+1"
        ]
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>-7b</span><span>5</span></span>",
          "s": "new"
         },
         "+",
         {
          "h": "<span class=\"fr\"><span>5</span><span>5</span></span>",
          "s": "new"
         }
        ],
        "lab": "1=<span class=\"fr\"><span>5</span><span>5</span></span>"
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>-7b+5</span><span>5</span></span>",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "丙：通分合成一個分數"
     },
     {
      "t": "m",
      "h": "丙 ✓"
     }
    ]
   },
   {
    "say": "丁：負 0.4 是負五分之二。除以負五分之二，是乘負二分之五。負乘負——前面還有一個減號！3 減 b 乘負二分之五，變成 3 加5/2 b，不是減。丁錯了。",
    "tts": "丁：負 0.4 是負五分之二。除以負五分之二，是乘負二分之五。負乘負——前面還有一個減號！3 減 b 乘負二分之五，變成 3 加二分之五 b，不是減。丁錯了。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "3-b",
         {
          "h": "÷(-0.4)",
          "s": "hl"
         }
        ]
       },
       {
        "c": [
         "=3-b",
         {
          "h": "×(-<span class=\"fr\"><span>5</span><span>2</span></span>)",
          "s": "new"
         }
        ],
        "lab": "乘倒數"
       },
       {
        "c": [
         "=",
         {
          "h": "3+<span class=\"fr\"><span>5</span><span>2</span></span>b",
          "s": "new"
         }
        ],
        "lab": "負負得正"
       }
      ],
      "cap": "丁：應該是加"
     },
     {
      "t": "m",
      "h": "丁 ✗：=3+<span class=\"fr\"><span>5</span><span>2</span></span>b"
     },
     {
      "t": "w",
      "h": "丁：減號跟負號抵消，應為 3+<span class=\"fr\"><span>5</span><span>2</span></span>b。"
     }
    ]
   },
   {
    "say": "戊：九分之一除以 x，是九分之一乘1/x，等於1/9x，不是 9x。戊也錯了。",
    "tts": "戊：九分之一除以 x，是九分之一乘x 分之一，等於9x 分之一，不是 9x。戊也錯了。",
    "add": [
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "對",
        "h": [
         "<span class=\"fr\"><span>1</span><span>9</span></span>÷x",
         "=<span class=\"fr\"><span>1</span><span>9x</span></span>"
        ],
        "c": "g",
        "mk": "ok"
       },
       {
        "t": "錯",
        "h": [
         "<span class=\"fr\"><span>1</span><span>9</span></span>÷x",
         "=9x"
        ],
        "c": "r",
        "mk": "no"
       }
      ],
      "cap": "戊：x 跑到分母"
     },
     {
      "t": "m",
      "h": "戊 ✗：=<span class=\"fr\"><span>1</span><span>9x</span></span>"
     }
    ]
   },
   {
    "say": "所以正確的是甲、乙、丙。",
    "tts": "所以正確的是甲、乙、丙。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "",
       "簡記",
       "對錯"
      ],
      "rows": [
       [
        "甲",
        "3y",
        "對"
       ],
       [
        "乙",
        "−2<span class=\"fr\"><span>2</span><span>3</span></span>x",
        "對"
       ],
       [
        "丙",
        "<span class=\"fr\"><span>−7b+5</span><span>5</span></span>",
        "對"
       ],
       [
        "丁",
        "應為 3+<span class=\"fr\"><span>5</span><span>2</span></span>b",
        "錯"
       ],
       [
        "戊",
        "應為 <span class=\"fr\"><span>1</span><span>9x</span></span>",
        "錯"
       ]
      ],
      "mk": [
       "ok",
       "ok",
       "ok",
       "no",
       "no"
      ],
      "cap": "整理"
     },
     {
      "t": "a",
      "h": "甲、乙、丙"
     }
    ]
   },
   {
    "say": "驗算丁，b 等於 2：3 減 2 除以負 0.4，2 除以負 0.4 是負 5，3 減負 5 等於 8；3 加五分之二乘 2，也是 8。",
    "tts": "驗算丁，b 等於 2：3 減 2 除以負 0.4，2 除以負 0.4 是負 5，3 減負 5 等於 8；3 加五分之二乘 2，也是 8。",
    "add": [
     {
      "t": "c",
      "h": "丁：b=2 ⇒ 3−(−5)=8，3+<span class=\"fr\"><span>5</span><span>2</span></span>×2=8　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：除法一律改乘倒數；負號跟減號碰在一起要特別小心。",
    "tts": "幫你抓重點：除法一律改乘倒數；負號跟減號碰在一起要特別小心。",
    "add": [
     {
      "t": "r",
      "h": [
       "÷<span class=\"fr\"><span>1</span><span>y</span></span>＝×y",
       "÷(−0.4)＝×(−<span class=\"fr\"><span>5</span><span>2</span></span>)",
       "÷x＝×<span class=\"fr\"><span>1</span><span>x</span></span>",
       "答：甲、乙、丙"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "lie-1",
  "tag": "題意列式(2) (1)",
  "name": "年齡和",
  "page": "Y",
  "q": "父子的年齡和是 65 歲，若父親的年齡是 2b 歲，則兒子的年齡是＿＿歲。",
  "ans": "65-2b",
  "steps": [
   {
    "say": "和是 65，父親 2b，兒子怎麼算？和減掉父親，就是兒子：65 減 2b 歲。",
    "tts": "和是 65，父親 2b，兒子怎麼算？和減掉父親，就是兒子：65 減 2b 歲。",
    "add": [
     {
      "t": "fig",
      "k": "seg",
      "bars": [
       {
        "l": "父子",
        "w": 65,
        "n": 1,
        "c": "o",
        "t": "65"
       },
       {
        "l": "",
        "w": 40,
        "n": 1,
        "c": "b",
        "t": "父 2b",
        "ex": [
         {
          "a": 40,
          "b": 65,
          "l": "子 65−2b",
          "kind": "add",
          "c": "g"
         }
        ]
       }
      ],
      "max": 65,
      "cap": "65 拆成兩人"
     },
     {
      "t": "m",
      "h": "兒子＝65-2b（歲）"
     },
     {
      "t": "a",
      "h": "65-2b"
     }
    ]
   },
   {
    "say": "別寫成 2b 減 65，大的減小的才對。驗算：b 等於 20，父親 40 歲，兒子 25 歲，加起來 65。",
    "tts": "別寫成 2b 減 65，大的減小的才對。驗算：b 等於 20，父親 40 歲，兒子 25 歲，加起來 65。",
    "add": [
     {
      "t": "w",
      "h": "寫成 2b−65：和要放在前面減。"
     },
     {
      "t": "c",
      "h": "b=20：65−40=25，40+25=65　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：和減已知，等於另一個。",
    "tts": "幫你抓重點：和減已知，等於另一個。",
    "add": [
     {
      "t": "r",
      "h": [
       "兒子＝65−2b"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "lie-2",
  "tag": "題意列式(2) (2)",
  "name": "面積求長",
  "page": "Y",
  "q": "已知長方形紙片面積為 32 平方公分，若寬為 x 公分，則長為＿＿公分。",
  "ans": "<span class=\"fr\"><span>32</span><span>x</span></span>",
  "steps": [
   {
    "say": "長方形面積等於長乘寬，所以長等於面積除以寬：32 除以 x，寫成32/x公分。",
    "tts": "長方形面積等於長乘寬，所以長等於面積除以寬：32 除以 x，寫成x 分之三十二公分。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 360 170",
      "parts": [
       {
        "s": "<path d=\"M40 30H300V130H40Z\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>",
        "t": 0,
        "a": "a-fade"
       },
       {
        "s": "<text x=\"170\" y=\"88\" text-anchor=\"middle\" class=\"b k\">面積 32</text><text x=\"22\" y=\"86\" text-anchor=\"middle\" class=\"\">x</text>",
        "t": 0.6,
        "a": "a-fade"
       },
       {
        "s": "<text x=\"170\" y=\"156\" text-anchor=\"middle\" class=\"r\">長 = 32÷x</text>",
        "t": 1.3,
        "a": "a-fade"
       }
      ],
      "cap": "長＝面積÷寬",
      "ft": null
     },
     {
      "t": "m",
      "h": "長＝32÷x=<span class=\"fr\"><span>32</span><span>x</span></span>（公分）"
     },
     {
      "t": "a",
      "h": "<span class=\"fr\"><span>32</span><span>x</span></span>"
     }
    ]
   },
   {
    "say": "這次 x 在分母喔。驗算：寬 4，長 8，面積 32。",
    "tts": "這次 x 在分母喔。驗算：寬 4，長 8，面積 32。",
    "add": [
     {
      "t": "w",
      "h": "寫成 <span class=\"fr\"><span>x</span><span>32</span></span> 或 32x。"
     },
     {
      "t": "c",
      "h": "x=4：<span class=\"fr\"><span>32</span><span>4</span></span>=8，8×4=32　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：被除數在分子，除數在分母。",
    "tts": "幫你抓重點：被除數在分子，除數在分母。",
    "add": [
     {
      "t": "r",
      "h": [
       "32÷x＝<span class=\"fr\"><span>32</span><span>x</span></span>"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "lie-3",
  "tag": "題意列式(2) (3)",
  "name": "2 倍還矮 5 公分",
  "page": "Y",
  "q": "小宇的身高比豆子身高的 2 倍還要矮 5 公分，若小宇的身高為 b 公分，則豆子的身高為＿＿公分。",
  "ans": "<span class=\"fr\"><span>b+5</span><span>2</span></span>",
  "steps": [
   {
    "say": "知道小宇，求豆子，要倒著推。先寫順向關係：小宇等於豆子的 2 倍減 5。",
    "tts": "知道小宇，求豆子，要倒著推。先寫順向關係：小宇等於豆子的 2 倍減 5。",
    "add": [
     {
      "t": "fig",
      "k": "chain",
      "nodes": [
       {
        "h": "豆子",
        "c": "o",
        "sub": "<span class=\"fr\"><span>b+5</span><span>2</span></span>"
       },
       {
        "h": "2 倍",
        "c": "b"
       },
       {
        "h": "小宇",
        "c": "g",
        "sub": "b"
       }
      ],
      "links": [
       {
        "l": "×2",
        "dir": "r",
        "c": "r"
       },
       {
        "l": "−5",
        "dir": "r",
        "c": "r"
       }
      ],
      "cap": "順向：先 ×2 再 −5",
      "ft": null
     },
     {
      "t": "k",
      "h": "倒推：運算的順序倒過來，加減、乘除也反過來。"
     }
    ]
   },
   {
    "say": "倒推回去：先把減 5 還原，b 加 5；再把乘 2 還原，除以 2。豆子是(b+5)/2公分。",
    "tts": "倒推回去：先把減 5 還原，b 加 5；再把乘 2 還原，除以 2。豆子是二分之 b 加 5公分。",
    "add": [
     {
      "t": "m",
      "h": "豆子×2-5=b ⇒ 豆子=<span class=\"fr\"><span>b+5</span><span>2</span></span>（公分）"
     },
     {
      "t": "a",
      "h": "<span class=\"fr\"><span>b+5</span><span>2</span></span>"
     }
    ]
   },
   {
    "say": "常錯：寫成b/2加 5。要先加 5 再除以 2，分子 b 加 5 是一包。驗算：豆子 80，小宇 155；155 加 5 除以 2，正是 80。",
    "tts": "常錯：寫成二分之 b加 5。要先加 5 再除以 2，分子 b 加 5 是一包。驗算：豆子 80，小宇 155；155 加 5 除以 2，正是 80。",
    "add": [
     {
      "t": "w",
      "h": "寫成 <span class=\"fr\"><span>b</span><span>2</span></span>+5：倒推順序錯了。"
     },
     {
      "t": "c",
      "h": "b=155：(155+5)÷2=80　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：倒推時，最後做的運算最先還原。",
    "tts": "幫你抓重點：倒推時，最後做的運算最先還原。",
    "add": [
     {
      "t": "r",
      "h": [
       "小宇＝2×豆子−5",
       "豆子＝<span class=\"fr\"><span>b+5</span><span>2</span></span>"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "lie-4",
  "tag": "題意列式(2) (4)",
  "name": "平均分剩下幾顆",
  "page": "Y",
  "q": "老師有一包巧克力，平均分給 30 位學生後，還剩下 5 顆，若全部有 y 顆巧克力，則每位學生分得＿＿顆。",
  "ans": "<span class=\"fr\"><span>y-5</span><span>30</span></span>",
  "steps": [
   {
    "say": "剩下的 5 顆，要先怎麼處理？先拿掉剩下的 5 顆，剩下的 y 減 5 顆，才是平均分掉的。",
    "tts": "剩下的 5 顆，要先怎麼處理？先拿掉剩下的 5 顆，剩下的 y 減 5 顆，才是平均分掉的。",
    "add": [
     {
      "t": "fig",
      "k": "items",
      "g": [
       {
        "i": "box",
        "n": 3,
        "tag": "分掉 y−5",
        "c": "b",
        "more": true
       },
       {
        "i": "star",
        "n": 5,
        "tag": "剩 5 顆",
        "c": "o"
       }
      ],
      "tot": "共 y 顆",
      "op": "＋",
      "cap": "全部＝分掉的＋剩下的"
     },
     {
      "t": "k",
      "h": "被除數＝除數×商＋餘數 ⇒ 商＝(被除數−餘數)÷除數。"
     }
    ]
   },
   {
    "say": "y 減 5 平分給 30 人，每人(y−5)/30顆。",
    "tts": "y 減 5 平分給 30 人，每人三十分之 y 減 5顆。",
    "add": [
     {
      "t": "m",
      "h": "每人＝(y-5)÷30=<span class=\"fr\"><span>y-5</span><span>30</span></span>（顆）"
     },
     {
      "t": "a",
      "h": "<span class=\"fr\"><span>y-5</span><span>30</span></span>"
     }
    ]
   },
   {
    "say": "別寫成y/30減 5。驗算：一包 125 顆，每人 4 顆，30 人分掉 120 顆，剩 5 顆，對。",
    "tts": "別寫成三十分之 y減 5。驗算：一包 125 顆，每人 4 顆，30 人分掉 120 顆，剩 5 顆，對。",
    "add": [
     {
      "t": "w",
      "h": "寫成 <span class=\"fr\"><span>y</span><span>30</span></span>−5：要先扣掉剩下的再平分。"
     },
     {
      "t": "c",
      "h": "y=125：<span class=\"fr\"><span>120</span><span>30</span></span>=4，4×30+5=125　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：先扣餘數，再平分。",
    "tts": "幫你抓重點：先扣餘數，再平分。",
    "add": [
     {
      "t": "r",
      "h": [
       "每人＝<span class=\"fr\"><span>y-5</span><span>30</span></span>"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "val-1",
  "tag": "代數式的值 (1)",
  "name": "填表：代入求值",
  "page": "Y",
  "q": "在下列空格中填入正確代數式的值。（x＝4、−3、<span class=\"fr\"><span>1</span><span>2</span></span>、−0.6；代數式 3x−5 與 −<span class=\"fr\"><span>3</span><span>2</span></span>x+1）",
  "ans": "3x−5：7、−14、−<span class=\"fr\"><span>7</span><span>2</span></span>、−6.8；−<span class=\"fr\"><span>3</span><span>2</span></span>x+1：−5、<span class=\"fr\"><span>11</span><span>2</span></span>、<span class=\"fr\"><span>1</span><span>4</span></span>、1.9",
  "steps": [
   {
    "say": "八個空格，怎麼算才不會亂？把 x 的值代進去，代負數時一定加括號。",
    "tts": "八個空格，怎麼算才不會亂？把 x 的值代進去，代負數時一定加括號。",
    "add": [
     {
      "t": "k",
      "h": "代入求值：把 x 換成數值，負數要加括號。"
     }
    ]
   },
   {
    "say": "先算 3x 減 5。x 等於 4：12 減 5 是 7。x 等於負 3：3 乘括號負 3，負 9，減 5 是負 14。x 等於二分之一：二分之三減 5，負二分之七。x 等於負 0.6：負 1.8 減 5，負 6.8。",
    "tts": "先算 3x 減 5。x 等於 4：12 減 5 是 7。x 等於負 3：3 乘括號負 3，負 9，減 5 是負 14。x 等於二分之一：二分之三減 5，負二分之七。x 等於負 0.6：負 1.8 減 5，負 6.8。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "x",
       "4",
       "−3",
       "<span class=\"fr\"><span>1</span><span>2</span></span>",
       "−0.6"
      ],
      "rows": [
       [
        "3x−5",
        "12−5=7",
        "−9−5=−14",
        "<span class=\"fr\"><span>3</span><span>2</span></span>−5=−<span class=\"fr\"><span>7</span><span>2</span></span>",
        "−1.8−5=−6.8"
       ]
      ],
      "cap": "3x−5"
     },
     {
      "t": "m",
      "h": "3x-5：7、-14、-<span class=\"fr\"><span>7</span><span>2</span></span>、-6.8"
     }
    ]
   },
   {
    "say": "再算負二分之三 x 加 1。x 等於 4：負 6 加 1，負 5。x 等於負 3：負負得正，二分之九加 1，二分之十一。x 等於二分之一：負四分之三加 1，四分之一。x 等於負 0.6：0.9 加 1，1.9。",
    "tts": "再算負二分之三 x 加 1。x 等於 4：負 6 加 1，負 5。x 等於負 3：負負得正，二分之九加 1，二分之十一。x 等於二分之一：負四分之三加 1，四分之一。x 等於負 0.6：0.9 加 1，1.9。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "x",
       "4",
       "−3",
       "<span class=\"fr\"><span>1</span><span>2</span></span>",
       "−0.6"
      ],
      "rows": [
       [
        "−<span class=\"fr\"><span>3</span><span>2</span></span>x+1",
        "−6+1=−5",
        "<span class=\"fr\"><span>9</span><span>2</span></span>+1=<span class=\"fr\"><span>11</span><span>2</span></span>",
        "−<span class=\"fr\"><span>3</span><span>4</span></span>+1=<span class=\"fr\"><span>1</span><span>4</span></span>",
        "0.9+1=1.9"
       ]
      ],
      "cap": "−<span class=\"fr\"><span>3</span><span>2</span></span>x+1"
     },
     {
      "t": "m",
      "h": "-<span class=\"fr\"><span>3</span><span>2</span></span>x+1：-5、<span class=\"fr\"><span>11</span><span>2</span></span>、<span class=\"fr\"><span>1</span><span>4</span></span>、1.9"
     }
    ]
   },
   {
    "say": "x 等於負 3 時，負二分之三乘負 3 是正的。很多人寫成負二分之九，答案變成負二分之七。",
    "tts": "x 等於負 3 時，負二分之三乘負 3 是正的。很多人寫成負二分之九，答案變成負二分之七。",
    "add": [
     {
      "t": "w",
      "h": "−<span class=\"fr\"><span>3</span><span>2</span></span>×(−3) 寫成 −<span class=\"fr\"><span>9</span><span>2</span></span>：負×負＝正。"
     }
    ]
   },
   {
    "say": "完整的表格就是這樣。",
    "tts": "完整的表格就是這樣。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "代數式＼x",
       "4",
       "−3",
       "<span class=\"fr\"><span>1</span><span>2</span></span>",
       "−0.6"
      ],
      "rows": [
       [
        "3x−5",
        "7",
        "−14",
        "−<span class=\"fr\"><span>7</span><span>2</span></span>",
        "−6.8"
       ],
       [
        "−<span class=\"fr\"><span>3</span><span>2</span></span>x+1",
        "−5",
        "<span class=\"fr\"><span>11</span><span>2</span></span>",
        "<span class=\"fr\"><span>1</span><span>4</span></span>",
        "1.9"
       ]
      ],
      "cap": "答案表"
     },
     {
      "t": "a",
      "h": "見表"
     }
    ]
   },
   {
    "say": "幫你抓重點：代負數加括號；乘法先定號。",
    "tts": "幫你抓重點：代負數加括號；乘法先定號。",
    "add": [
     {
      "t": "r",
      "h": [
       "代入：負數加括號",
       "−<span class=\"fr\"><span>3</span><span>2</span></span>×(−3)=+<span class=\"fr\"><span>9</span><span>2</span></span>",
       "−<span class=\"fr\"><span>3</span><span>2</span></span>×(−0.6)=+0.9"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "val-2-1",
  "tag": "代數式的值 (2)①",
  "name": "代入有次方",
  "page": "Y",
  "q": "若 x=-2，求 <span class=\"fr\"><span>3x<sup>3</sup></span><span>2</span></span>-1 的值。",
  "ans": "-13",
  "steps": [
   {
    "say": "x 的三次方，代負 2 進去，是正還是負？負數的奇數次方是負的：負 2 的三次方，是負 8。解題要訣：留意是否要變號。",
    "tts": "x 的三次方，代負 2 進去，是正還是負？負數的奇數次方是負的：負 2 的三次方，是負 8。解題要訣：留意是否要變號。",
    "add": [
     {
      "t": "fig",
      "k": "grid",
      "rows": [
       [
        "(−2)",
        "(−2)",
        "(−2)",
        null,
        "=−8"
       ]
      ],
      "hl": [
       {
        "at": [
         [
          0,
          4
         ]
        ],
        "c": "r",
        "l": "3 個負號 ⇒ 負"
       }
      ],
      "cap": "負 2 的三次方"
     },
     {
      "t": "k",
      "h": "負數的偶數次方為正，奇數次方為負。"
     }
    ]
   },
   {
    "say": "代進去：3 乘負 8 除以 2，是負 12，再減 1，等於負 13。",
    "tts": "代進去：3 乘負 8 除以 2，是負 12，再減 1，等於負 13。",
    "add": [
     {
      "t": "m",
      "h": "原式=<span class=\"fr\"><span>3·(-2)<sup>3</sup></span><span>2</span></span>-1=<span class=\"fr\"><span>-24</span><span>2</span></span>-1=-12-1=-13"
     },
     {
      "t": "a",
      "h": "-13"
     }
    ]
   },
   {
    "say": "x³ 代進去要寫成括號負 2 的三次方。寫成負 2 的三次方沒括號，雖然這題剛好一樣，但到了平方就會出錯。",
    "tts": "x³ 代進去要寫成括號負 2 的三次方。寫成負 2 的三次方沒括號，雖然這題剛好一樣，但到了平方就會出錯。",
    "add": [
     {
      "t": "w",
      "h": "(−2)³ 算成 −6：三次方不是乘 3。"
     }
    ]
   },
   {
    "say": "幫你抓重點：代負數加括號，奇數次方是負的。",
    "tts": "幫你抓重點：代負數加括號，奇數次方是負的。",
    "add": [
     {
      "t": "r",
      "h": [
       "(−2)³=−8",
       "3×(−8)÷2−1=−13"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "val-2-2",
  "tag": "代數式的值 (2)②",
  "name": "平方的變號陷阱",
  "page": "Y",
  "q": "若 x=-2，求 <span class=\"fr\"><span>x+8</span><span>3</span></span>-<span class=\"fr\"><span>x<sup>2</sup>+8</span><span>3</span></span> 的值。",
  "ans": "-2",
  "steps": [
   {
    "say": "x 平方代負 2，是負 4 還是 4？括號負 2 的平方是正 4，負負得正。",
    "tts": "x 平方代負 2，是負 4 還是 4？括號負 2 的平方是正 4，負負得正。",
    "add": [
     {
      "t": "m",
      "h": "(-2)<sup>2</sup>=4"
     },
     {
      "t": "k",
      "h": "(−2)²=4，而 −2²=−4，括號決定負號要不要一起平方。"
     }
    ]
   },
   {
    "say": "第一項：負 2 加 8 是 6，除以 3 是 2。第二項：4 加 8 是 12，除以 3 是 4。2 減 4，等於負 2。",
    "tts": "第一項：負 2 加 8 是 6，除以 3 是 2。第二項：4 加 8 是 12，除以 3 是 4。2 減 4，等於負 2。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "<span class=\"fr\"><span>(-2)+8</span><span>3</span></span>",
          "s": "hl"
         },
         "-",
         {
          "h": "<span class=\"fr\"><span>(-2)<sup>2</sup>+8</span><span>3</span></span>",
          "s": "hl"
         }
        ]
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>6</span><span>3</span></span>",
          "s": "new"
         },
         "-",
         {
          "h": "<span class=\"fr\"><span>12</span><span>3</span></span>",
          "s": "new"
         }
        ]
       },
       {
        "c": [
         "=2-4=",
         {
          "h": "-2",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "分別代入"
     },
     {
      "t": "m",
      "h": "原式=2-4=-2"
     },
     {
      "t": "a",
      "h": "-2"
     }
    ]
   },
   {
    "say": "最常錯在 x 平方寫成負 4，第二項變成三分之四，答案就錯了。",
    "tts": "最常錯在 x 平方寫成負 4，第二項變成三分之四，答案就錯了。",
    "add": [
     {
      "t": "w",
      "h": "(−2)² 算成 −4。"
     },
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "對",
        "h": [
         "(−2)²=4"
        ],
        "c": "g",
        "mk": "ok"
       },
       {
        "t": "錯",
        "h": [
         "(−2)²=−4"
        ],
        "c": "r",
        "mk": "no"
       }
      ],
      "cap": "負數平方是正的"
     }
    ]
   },
   {
    "say": "幫你抓重點：負數平方為正；分子先算完，再除。",
    "tts": "幫你抓重點：負數平方為正；分子先算完，再除。",
    "add": [
     {
      "t": "r",
      "h": [
       "(−2)²=4",
       "<span class=\"fr\"><span>6</span><span>3</span></span>−<span class=\"fr\"><span>12</span><span>3</span></span>=2−4=−2"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "temp-1",
  "tag": "溫度 (1)",
  "name": "把文字變成式子",
  "page": "Y",
  "q": "有一種溫度計標示黃氏溫度（以 °Y 為單位）與林氏溫度（以 °L 為單位），兩者的關係是黃氏溫度乘以 <span class=\"fr\"><span>4</span><span>3</span></span> 後再加上 56 就是林氏溫度，請問：<br>(1) 當黃氏溫度為 x°Y 時，則林氏溫度為何？",
  "ans": "(<span class=\"fr\"><span>4</span><span>3</span></span>x+56)°L",
  "steps": [
   {
    "say": "一句話裡有「乘以」、「加上」、「就是」，怎麼變成式子？照順序翻譯：黃氏溫度 x，乘三分之四，再加 56；「就是」，等於林氏溫度。",
    "tts": "一句話裡有「乘以」、「加上」、「就是」，怎麼變成式子？照順序翻譯：黃氏溫度 x，乘三分之四，再加 56；「就是」，等於林氏溫度。",
    "add": [
     {
      "t": "fig",
      "k": "chain",
      "nodes": [
       {
        "h": "黃氏 x°Y",
        "c": "o"
       },
       {
        "h": "<span class=\"fr\"><span>4</span><span>3</span></span>x",
        "c": "b"
       },
       {
        "h": "林氏",
        "c": "g",
        "sub": "<span class=\"fr\"><span>4</span><span>3</span></span>x+56"
       }
      ],
      "links": [
       {
        "l": "×<span class=\"fr\"><span>4</span><span>3</span></span>",
        "dir": "r",
        "c": "r"
       },
       {
        "l": "+56",
        "dir": "r",
        "c": "r"
       }
      ],
      "cap": "照句子順序",
      "ft": null
     },
     {
      "t": "k",
      "h": "敘述中的「為」、「是」、「比」都是相同概念，都是等號的意思。"
     }
    ]
   },
   {
    "say": "所以林氏溫度等於4/3 x加 56 度。",
    "tts": "所以林氏溫度等於三分之四 x加 56 度。",
    "add": [
     {
      "t": "m",
      "h": "林氏溫度＝<span class=\"fr\"><span>4</span><span>3</span></span>x+56（°L）"
     },
     {
      "t": "a",
      "h": "(<span class=\"fr\"><span>4</span><span>3</span></span>x+56)°L"
     }
    ]
   },
   {
    "say": "別寫成4/3乘括號 x 加 56。句子說「乘以後再加上」，先乘、後加。",
    "tts": "別寫成三分之四乘括號 x 加 56。句子說「乘以後再加上」，先乘、後加。",
    "add": [
     {
      "t": "w",
      "h": "寫成 <span class=\"fr\"><span>4</span><span>3</span></span>(x+56)：順序反了。"
     }
    ]
   },
   {
    "say": "幫你抓重點：照句子順序翻譯；「就是」就是等號。",
    "tts": "幫你抓重點：照句子順序翻譯；「就是」就是等號。",
    "add": [
     {
      "t": "r",
      "h": [
       "林氏＝<span class=\"fr\"><span>4</span><span>3</span></span>x+56"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "temp-2",
  "tag": "溫度 (2)",
  "name": "代入 0",
  "page": "Y",
  "q": "有一種溫度計標示黃氏溫度（以 °Y 為單位）與林氏溫度（以 °L 為單位），兩者的關係是黃氏溫度乘以 <span class=\"fr\"><span>4</span><span>3</span></span> 後再加上 56 就是林氏溫度，請問：<br>(2) 黃氏溫度 0°Y 相當於林氏溫度幾度？",
  "ans": "56°L",
  "steps": [
   {
    "say": "x 等於 0，代進去：三分之四乘 0 是 0，再加 56，就是 56 度。",
    "tts": "x 等於 0，代進去：三分之四乘 0 是 0，再加 56，就是 56 度。",
    "add": [
     {
      "t": "fig",
      "k": "chain",
      "nodes": [
       {
        "h": "0°Y",
        "c": "o"
       },
       {
        "h": "0",
        "c": "b"
       },
       {
        "h": "林氏",
        "c": "g",
        "sub": "56°L"
       }
      ],
      "links": [
       {
        "l": "×<span class=\"fr\"><span>4</span><span>3</span></span>",
        "dir": "r",
        "c": "r"
       },
       {
        "l": "+56",
        "dir": "r",
        "c": "r"
       }
      ],
      "cap": "0 乘任何數都是 0",
      "ft": null
     },
     {
      "t": "m",
      "h": "x=0 代入 ⇒ <span class=\"fr\"><span>4</span><span>3</span></span>×0+56=56（°L）"
     },
     {
      "t": "a",
      "h": "56°L"
     }
    ]
   },
   {
    "say": "黃氏 0 度，林氏卻是 56 度？對，兩種溫度計的零點不一樣。就像攝氏 0 度等於華氏 32 度喔。",
    "tts": "黃氏 0 度，林氏卻是 56 度？對，兩種溫度計的零點不一樣。就像攝氏 0 度等於華氏 32 度喔。",
    "add": [
     {
      "t": "p",
      "h": "兩種溫標的 0 度位置不同，就像 0°C＝32°F。"
     },
     {
      "t": "w",
      "h": "以為黃氏 0 度、林氏也是 0 度：還要加 56。"
     }
    ]
   },
   {
    "say": "幫你抓重點：任何數乘 0 都是 0。",
    "tts": "幫你抓重點：任何數乘 0 都是 0。",
    "add": [
     {
      "t": "r",
      "h": [
       "0°Y ⇒ 56°L"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "temp-3",
  "tag": "溫度 (3)",
  "name": "代入 100",
  "page": "Y",
  "q": "有一種溫度計標示黃氏溫度（以 °Y 為單位）與林氏溫度（以 °L 為單位），兩者的關係是黃氏溫度乘以 <span class=\"fr\"><span>4</span><span>3</span></span> 後再加上 56 就是林氏溫度，請問：<br>(3) 黃氏溫度 100°Y 相當於林氏溫度幾度？",
  "ans": "189<span class=\"fr\"><span>1</span><span>3</span></span>°L",
  "steps": [
   {
    "say": "x 等於 100：三分之四乘 100，是三分之四百，也就是一百三十三又三分之一。",
    "tts": "x 等於 100：三分之四乘 100，是三分之四百，也就是一百三十三又三分之一。",
    "add": [
     {
      "t": "m",
      "h": "<span class=\"fr\"><span>4</span><span>3</span></span>×100=<span class=\"fr\"><span>400</span><span>3</span></span>=133<span class=\"fr\"><span>1</span><span>3</span></span>"
     }
    ]
   },
   {
    "say": "再加 56，等於一百八十九又三分之一度。",
    "tts": "再加 56，等於一百八十九又三分之一度。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "133<span class=\"fr\"><span>1</span><span>3</span></span>",
          "s": "hl"
         },
         "+",
         {
          "h": "56",
          "s": "hl"
         }
        ]
       },
       {
        "c": [
         "=",
         {
          "h": "189<span class=\"fr\"><span>1</span><span>3</span></span>",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "整數部分相加"
     },
     {
      "t": "m",
      "h": "x=100 代入 ⇒ <span class=\"fr\"><span>4</span><span>3</span></span>×100+56=189<span class=\"fr\"><span>1</span><span>3</span></span>（°L）"
     },
     {
      "t": "a",
      "h": "189<span class=\"fr\"><span>1</span><span>3</span></span>°L"
     }
    ]
   },
   {
    "say": "三分之四乘 100，別算成 300 加三分之一。400 除以 3，商 133 餘 1，是一百三十三又三分之一。",
    "tts": "三分之四乘 100，別算成 300 加三分之一。400 除以 3，商 133 餘 1，是一百三十三又三分之一。",
    "add": [
     {
      "t": "w",
      "h": "<span class=\"fr\"><span>400</span><span>3</span></span> 化帶分數算錯：400÷3＝133 餘 1。"
     }
    ]
   },
   {
    "say": "幫你抓重點：分數乘整數，再化成帶分數。",
    "tts": "幫你抓重點：分數乘整數，再化成帶分數。",
    "add": [
     {
      "t": "r",
      "h": [
       "<span class=\"fr\"><span>400</span><span>3</span></span>=133<span class=\"fr\"><span>1</span><span>3</span></span>",
       "+56=189<span class=\"fr\"><span>1</span><span>3</span></span>"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q1",
  "tag": "第 1 題",
  "name": "不可記為 −a/7",
  "page": "Z",
  "q": "下列何者不可記為 -<span class=\"fr\"><span>a</span><span>7</span></span>？　(A) (-a)÷7　(B) a÷(-7)　(C) (-a)÷<span class=\"fr\"><span>1</span><span>7</span></span>　(D) a×(-<span class=\"fr\"><span>1</span><span>7</span></span>)",
  "ans": "(C)",
  "steps": [
   {
    "say": "四個寫法都長得很像，哪一個不等於負七分之 a？除法一律改成乘倒數來看。",
    "tts": "四個寫法都長得很像，哪一個不等於負七分之 a？除法一律改成乘倒數來看。",
    "add": [
     {
      "t": "k",
      "h": "除以 7＝乘 <span class=\"fr\"><span>1</span><span>7</span></span>；除以 <span class=\"fr\"><span>1</span><span>7</span></span>＝乘 7。"
     }
    ]
   },
   {
    "say": "A：負 a 除以 7，是負七分之 a。B：a 除以負 7，也是負七分之 a。D：a 乘負七分之一，一樣。C：負 a 除以七分之一，是負 a 乘 7，負 7a，不一樣。",
    "tts": "A：負 a 除以 7，是負七分之 a。B：a 除以負 7，也是負七分之 a。D：a 乘負七分之一，一樣。C：負 a 除以七分之一，是負 a 乘 7，負 7a，不一樣。",
    "add": [
     {
      "t": "fig",
      "k": "opt",
      "opts": [
       {
        "k": "A",
        "h": "(-a)÷7",
        "ok": true,
        "why": "=−<span class=\"fr\"><span>a</span><span>7</span></span>"
       },
       {
        "k": "B",
        "h": "a÷(-7)",
        "ok": true,
        "why": "=−<span class=\"fr\"><span>a</span><span>7</span></span>"
       },
       {
        "k": "C",
        "h": "(-a)÷<span class=\"fr\"><span>1</span><span>7</span></span>",
        "ok": false,
        "why": "=−7a"
       },
       {
        "k": "D",
        "h": "a×(-<span class=\"fr\"><span>1</span><span>7</span></span>)",
        "ok": true,
        "why": "=−<span class=\"fr\"><span>a</span><span>7</span></span>"
       }
      ],
      "cap": "C 是除以七分之一"
     },
     {
      "t": "a",
      "h": "(C)"
     }
    ]
   },
   {
    "say": "題目問的是「不可」，要選錯的那個。驗算 C：a 等於 7，負 7 除以七分之一是負 49，不是負 1。",
    "tts": "題目問的是「不可」，要選錯的那個。驗算 C：a 等於 7，負 7 除以七分之一是負 49，不是負 1。",
    "add": [
     {
      "t": "w",
      "h": "沒看清楚「不可」就選了 A。"
     },
     {
      "t": "c",
      "h": "a=7：(−7)÷<span class=\"fr\"><span>1</span><span>7</span></span>=−49≠−1　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：除以分數要翻過來乘。",
    "tts": "幫你抓重點：除以分數要翻過來乘。",
    "add": [
     {
      "t": "r",
      "h": [
       "÷<span class=\"fr\"><span>1</span><span>7</span></span>＝×7",
       "答案 (C)"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q2",
  "tag": "第 2 題",
  "name": "負帶分數拆開",
  "page": "Z",
  "q": "下列何者正確？　(A) -3<span class=\"fr\"><span>2</span><span>5</span></span>x=-3×<span class=\"fr\"><span>2</span><span>5</span></span>x　(B) -3<span class=\"fr\"><span>2</span><span>5</span></span>x=-3+<span class=\"fr\"><span>2</span><span>5</span></span>x　(C) -3<span class=\"fr\"><span>2</span><span>5</span></span>x=-3x+<span class=\"fr\"><span>2</span><span>5</span></span>x　(D) -3<span class=\"fr\"><span>2</span><span>5</span></span>x=-3x-<span class=\"fr\"><span>2</span><span>5</span></span>x",
  "ans": "(D)",
  "steps": [
   {
    "say": "負三又五分之二，負號屬於誰？屬於整個帶分數。負三又五分之二，等於負的括號 3 加五分之二，就是負 3 減五分之二。",
    "tts": "負三又五分之二，負號屬於誰？屬於整個帶分數。負三又五分之二，等於負的括號 3 加五分之二，就是負 3 減五分之二。",
    "add": [
     {
      "t": "m",
      "h": "-3<span class=\"fr\"><span>2</span><span>5</span></span>=-(3+<span class=\"fr\"><span>2</span><span>5</span></span>)=-3-<span class=\"fr\"><span>2</span><span>5</span></span>"
     },
     {
      "t": "k",
      "h": "負帶分數：負號分給整數與分數兩部分。"
     }
    ]
   },
   {
    "say": "再乘上 x，用分配律：負 3x 減2/5 x。所以 D 正確。",
    "tts": "再乘上 x，用分配律：負 3x 減五分之二 x。所以 D 正確。",
    "add": [
     {
      "t": "fig",
      "k": "opt",
      "opts": [
       {
        "k": "A",
        "h": "-3×<span class=\"fr\"><span>2</span><span>5</span></span>x",
        "ok": false,
        "why": "帶分數不是乘"
       },
       {
        "k": "B",
        "h": "-3+<span class=\"fr\"><span>2</span><span>5</span></span>x",
        "ok": false,
        "why": "x 沒乘到 3"
       },
       {
        "k": "C",
        "h": "-3x+<span class=\"fr\"><span>2</span><span>5</span></span>x",
        "ok": false,
        "why": "分數那部分沒變號"
       },
       {
        "k": "D",
        "h": "-3x-<span class=\"fr\"><span>2</span><span>5</span></span>x",
        "ok": true,
        "why": "=−<span class=\"fr\"><span>17</span><span>5</span></span>x"
       }
      ],
      "cap": "逐一檢查"
     },
     {
      "t": "a",
      "h": "(D)"
     }
    ]
   },
   {
    "say": "C 最容易選錯：只把負號給了 3。驗算 x 等於 5：負三又五分之二乘 5，負 17；負 15 減 2，也是負 17。",
    "tts": "C 最容易選錯：只把負號給了 3。驗算 x 等於 5：負三又五分之二乘 5，負 17；負 15 減 2，也是負 17。",
    "add": [
     {
      "t": "w",
      "h": "只給 3 負號：−3x+<span class=\"fr\"><span>2</span><span>5</span></span>x。"
     },
     {
      "t": "c",
      "h": "x=5：−<span class=\"fr\"><span>17</span><span>5</span></span>×5=−17；−15−2=−17　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：負帶分數拆開，兩部分都是負的。",
    "tts": "幫你抓重點：負帶分數拆開，兩部分都是負的。",
    "add": [
     {
      "t": "r",
      "h": [
       "−3<span class=\"fr\"><span>2</span><span>5</span></span>x=−3x−<span class=\"fr\"><span>2</span><span>5</span></span>x"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q3",
  "tag": "第 3 題",
  "name": "三年前與五年後",
  "page": "Z",
  "q": "若阿信三年前為 x 歲，則阿信五年後是多少歲？　(A) 3x+5　(B) x+8　(C) x+5　(D) x+2",
  "ans": "(B)",
  "steps": [
   {
    "say": "從三年前到五年後，一共過了幾年？先到今年，過 3 年；再到五年後，又過 5 年，一共 8 年。",
    "tts": "從三年前到五年後，一共過了幾年？先到今年，過 3 年；再到五年後，又過 5 年，一共 8 年。",
    "add": [
     {
      "t": "fig",
      "k": "nl",
      "min": -3,
      "max": 5,
      "regs": [
       {
        "a": -3,
        "b": 0,
        "l": "+3"
       },
       {
        "a": 0,
        "b": 5,
        "l": "+5"
       }
      ],
      "lab": [
       -3,
       0,
       5
      ],
      "mv": [
       {
        "a": -3,
        "b": 5,
        "l": "+8 年",
        "c": "r"
       }
      ],
      "cap": "時間軸"
     },
     {
      "t": "m",
      "h": "今年 x+3，五年後 x+3+5=x+8"
     }
    ]
   },
   {
    "say": "所以五年後是 x 加 8 歲，選 B。",
    "tts": "所以五年後是 x 加 8 歲，選 B。",
    "add": [
     {
      "t": "a",
      "h": "(B)"
     }
    ]
   },
   {
    "say": "有人寫 x 加 5，忘了先回到今年；也有人寫成 3x 加 5，把 3 年當成 3 倍。驗算：三年前 10 歲，今年 13，五年後 18，是 10 加 8。",
    "tts": "有人寫 x 加 5，忘了先回到今年；也有人寫成 3x 加 5，把 3 年當成 3 倍。驗算：三年前 10 歲，今年 13，五年後 18，是 10 加 8。",
    "add": [
     {
      "t": "w",
      "h": "寫成 x+5：沒有先加上 3 年。"
     },
     {
      "t": "c",
      "h": "x=10：18=10+8　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：時間差相加；每過一年加 1 歲。",
    "tts": "幫你抓重點：時間差相加；每過一年加 1 歲。",
    "add": [
     {
      "t": "r",
      "h": [
       "三年前→五年後：共 8 年",
       "x+8"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q4",
  "tag": "第 4 題",
  "name": "比誰高",
  "page": "Z",
  "q": "小育的身高比小萱高 15 公分，小康的身高比小育高 8 公分，如果小育的身高是 x 公分，那麼下列敘述何者正確？<br>(A) 小萱身高是 (15-x) 公分　(B) 小康身高是 (x+15) 公分　(C) 小萱身高是 (8-x) 公分　(D) 小康身高是 (x+8) 公分",
  "ans": "(D)",
  "steps": [
   {
    "say": "三個人，誰高誰矮？排一排：小康比小育高 8，小育比小萱高 15。所以小康最高、小萱最矮。",
    "tts": "三個人，誰高誰矮？排一排：小康比小育高 8，小育比小萱高 15。所以小康最高、小萱最矮。",
    "add": [
     {
      "t": "fig",
      "k": "seg",
      "bars": [
       {
        "l": "小萱",
        "w": 5,
        "n": 1,
        "c": "p",
        "t": "x−15"
       },
       {
        "l": "小育",
        "w": 8,
        "n": 1,
        "c": "b",
        "t": "x"
       },
       {
        "l": "小康",
        "w": 8,
        "n": 1,
        "c": "g",
        "t": "x",
        "ex": [
         {
          "a": 8,
          "b": 9.6,
          "l": "+8",
          "kind": "add",
          "c": "r"
         }
        ]
       }
      ],
      "max": 9.6,
      "cap": "小育 x 公分"
     },
     {
      "t": "m",
      "h": "小萱＝x-15，小康＝x+8"
     }
    ]
   },
   {
    "say": "小萱是 x 減 15，小康是 x 加 8。選項裡只有 D 對。",
    "tts": "小萱是 x 減 15，小康是 x 加 8。選項裡只有 D 對。",
    "add": [
     {
      "t": "fig",
      "k": "opt",
      "opts": [
       {
        "k": "A",
        "h": "小萱 15−x",
        "ok": false,
        "why": "應為 x−15"
       },
       {
        "k": "B",
        "h": "小康 x+15",
        "ok": false,
        "why": "應為 x+8"
       },
       {
        "k": "C",
        "h": "小萱 8−x",
        "ok": false,
        "why": "數字也錯"
       },
       {
        "k": "D",
        "h": "小康 x+8",
        "ok": true
       }
      ],
      "cap": "逐一判斷"
     },
     {
      "t": "a",
      "h": "(D)"
     }
    ]
   },
   {
    "say": "A 把順序寫反了：15 減 x 會是負的。驗算：小育 160，小萱 145，小康 168。",
    "tts": "A 把順序寫反了：15 減 x 會是負的。驗算：小育 160，小萱 145，小康 168。",
    "add": [
     {
      "t": "w",
      "h": "寫成 15−x：比較矮的要從 x 減掉。"
     },
     {
      "t": "c",
      "h": "x=160：小萱 145、小康 168　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：先排高矮，比 x 高就加、矮就減。",
    "tts": "幫你抓重點：先排高矮，比 x 高就加、矮就減。",
    "add": [
     {
      "t": "r",
      "h": [
       "小萱 x−15",
       "小康 x+8"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q5",
  "tag": "第 5 題",
  "name": "倍數多幾",
  "page": "Z",
  "q": "已知長方形的長是寬的 <span class=\"fr\"><span>7</span><span>3</span></span> 倍多 6 公分，若寬為 a 公分，則長為多少公分？　(A) <span class=\"fr\"><span>3</span><span>7</span></span>a-6　(B) <span class=\"fr\"><span>7</span><span>3</span></span>a-6　(C) <span class=\"fr\"><span>3</span><span>7</span></span>a+6　(D) <span class=\"fr\"><span>7</span><span>3</span></span>a+6",
  "ans": "(D)",
  "steps": [
   {
    "say": "「寬的三分之七倍多 6」，先乘還是先加？照句子順序：寬乘三分之七，再多 6。",
    "tts": "「寬的三分之七倍多 6」，先乘還是先加？照句子順序：寬乘三分之七，再多 6。",
    "add": [
     {
      "t": "fig",
      "k": "chain",
      "nodes": [
       {
        "h": "寬 a",
        "c": "o"
       },
       {
        "h": "<span class=\"fr\"><span>7</span><span>3</span></span>a",
        "c": "b"
       },
       {
        "h": "長",
        "c": "g",
        "sub": "<span class=\"fr\"><span>7</span><span>3</span></span>a+6"
       }
      ],
      "links": [
       {
        "l": "×<span class=\"fr\"><span>7</span><span>3</span></span>",
        "dir": "r",
        "c": "r"
       },
       {
        "l": "+6",
        "dir": "r",
        "c": "r"
       }
      ],
      "cap": "先乘再加",
      "ft": null
     }
    ]
   },
   {
    "say": "長等於7/3 a加 6 公分，選 D。",
    "tts": "長等於三分之七 a加 6 公分，選 D。",
    "add": [
     {
      "t": "m",
      "h": "長＝<span class=\"fr\"><span>7</span><span>3</span></span>a+6（公分）"
     },
     {
      "t": "a",
      "h": "(D)"
     }
    ]
   },
   {
    "say": "「多 6」是加，「少 6」才是減；三分之七也別倒過來寫成七分之三。驗算：寬 3，長 7 加 6，13。",
    "tts": "「多 6」是加，「少 6」才是減；三分之七也別倒過來寫成七分之三。驗算：寬 3，長 7 加 6，13。",
    "add": [
     {
      "t": "w",
      "h": "把 <span class=\"fr\"><span>7</span><span>3</span></span> 寫成 <span class=\"fr\"><span>3</span><span>7</span></span>，或把「多」寫成減。"
     },
     {
      "t": "c",
      "h": "a=3：<span class=\"fr\"><span>7</span><span>3</span></span>×3+6=13　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：「的幾倍」用乘，「多」用加。",
    "tts": "幫你抓重點：「的幾倍」用乘，「多」用加。",
    "add": [
     {
      "t": "r",
      "h": [
       "長＝<span class=\"fr\"><span>7</span><span>3</span></span>a+6"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q6",
  "tag": "第 6 題",
  "name": "八五折的原價",
  "page": "Z",
  "q": "小欣在百貨公司以 y 元買了一雙打八五折的皮鞋，請問沒有打折前，該雙皮鞋的原價是多少元？　(A) <span class=\"fr\"><span>5</span><span>8</span></span>y　(B) <span class=\"fr\"><span>17</span><span>20</span></span>y　(C) <span class=\"fr\"><span>8</span><span>5</span></span>y　(D) <span class=\"fr\"><span>20</span><span>17</span></span>y",
  "ans": "(D)",
  "steps": [
   {
    "say": "八五折是多少？八五折是原價的百分之八十五，也就是85/100。原價乘百分之八十五，等於 y。",
    "tts": "八五折是多少？八五折是原價的百分之八十五，也就是一百分之八十五。原價乘百分之八十五，等於 y。",
    "add": [
     {
      "t": "m",
      "h": "原價×<span class=\"fr\"><span>85</span><span>100</span></span>=y"
     },
     {
      "t": "k",
      "h": "打 85 折：售價＝原價×<span class=\"fr\"><span>85</span><span>100</span></span>；求原價要除回去。"
     }
    ]
   },
   {
    "say": "倒推：原價等於 y 除以85/100，就是 y 乘100/85，約分成20/17 y元。",
    "tts": "倒推：原價等於 y 除以一百分之八十五，就是 y 乘八十五分之一百，約分成十七分之二十 y元。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "y",
         "÷",
         {
          "h": "<span class=\"fr\"><span>85</span><span>100</span></span>",
          "s": "hl"
         }
        ]
       },
       {
        "c": [
         "=y",
         "×",
         {
          "h": "<span class=\"fr\"><span>100</span><span>85</span></span>",
          "s": "new"
         }
        ],
        "lab": "乘倒數"
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>20</span><span>17</span></span>y",
          "s": "new"
         }
        ],
        "lab": "同除 5"
       }
      ],
      "cap": "除以分數＝乘倒數"
     },
     {
      "t": "m",
      "h": "原價＝y÷<span class=\"fr\"><span>85</span><span>100</span></span>=<span class=\"fr\"><span>20</span><span>17</span></span>y（元）"
     },
     {
      "t": "a",
      "h": "(D)"
     }
    ]
   },
   {
    "say": "最常選 B，十七分之二十的倒數那個。可是原價一定比折後價高，倍數要大於 1。驗算：原價 2000，八五折 1700；十七分之二十乘 1700，等於 2000。",
    "tts": "最常選 B，十七分之二十的倒數那個。可是原價一定比折後價高，倍數要大於 1。驗算：原價 2000，八五折 1700；十七分之二十乘 1700，等於 2000。",
    "add": [
     {
      "t": "w",
      "h": "寫成 <span class=\"fr\"><span>17</span><span>20</span></span>y：那是折後價的算法。"
     },
     {
      "t": "c",
      "h": "y=1700：<span class=\"fr\"><span>20</span><span>17</span></span>×1700=2000　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：知道折後價求原價，用除。",
    "tts": "幫你抓重點：知道折後價求原價，用除。",
    "add": [
     {
      "t": "r",
      "h": [
       "原價＝y÷0.85＝<span class=\"fr\"><span>20</span><span>17</span></span>y"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q7",
  "tag": "第 7 題",
  "name": "彈珠重新分",
  "page": "Z",
  "q": "老蕭有一包彈珠，若平均分給 35 個小朋友，會剩下 15 顆；若平均分給 7 個小朋友，則會剩下幾顆？　(A) 1　(B) 3　(C) 5　(D) 6",
  "ans": "(A)",
  "steps": [
   {
    "say": "彈珠總數不知道，怎麼算餘數？設分給 35 人時，每人 a 顆。那總數就是 35a 加 15 顆。",
    "tts": "彈珠總數不知道，怎麼算餘數？設分給 35 人時，每人 a 顆。那總數就是 35a 加 15 顆。",
    "add": [
     {
      "t": "m",
      "h": "總數＝35a+15（顆）"
     },
     {
      "t": "k",
      "h": "被除數＝除數×商＋餘數。"
     }
    ]
   },
   {
    "say": "改分給 7 人：35a 除以 7 是 5a，剛好分完；15 除以 7，商 2 餘 1。所以每人 5a 加 2 顆，剩 1 顆。",
    "tts": "改分給 7 人：35a 除以 7 是 5a，剛好分完；15 除以 7，商 2 餘 1。所以每人 5a 加 2 顆，剩 1 顆。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "35a",
          "s": "hl"
         },
         "+",
         {
          "h": "15",
          "s": "hl"
         }
        ]
       },
       {
        "c": [
         "=7×",
         {
          "h": "5a",
          "s": "new"
         },
         "+7×",
         {
          "h": "2",
          "s": "new"
         },
         "+",
         {
          "h": "1",
          "s": "new",
          "c": "r"
         }
        ],
        "lab": "拆成 7 的倍數"
       }
      ],
      "cap": "35a 是 7 的倍數，只看 15"
     },
     {
      "t": "m",
      "h": "(35a+15)÷7=5a+2…1"
     },
     {
      "t": "a",
      "h": "(A)"
     }
    ]
   },
   {
    "say": "有人把 15 直接當餘數，以為還是剩 15。可是 15 比 7 大，還可以再分。驗算：每人 1 顆時共 50 顆，50 除以 7，商 7 餘 1。",
    "tts": "有人把 15 直接當餘數，以為還是剩 15。可是 15 比 7 大，還可以再分。驗算：每人 1 顆時共 50 顆，50 除以 7，商 7 餘 1。",
    "add": [
     {
      "t": "w",
      "h": "餘數 15 比除數 7 大，沒有繼續分。"
     },
     {
      "t": "c",
      "h": "a=1：50÷7=7…1　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：35 是 7 的倍數，所以只要看 15 除以 7 的餘數。",
    "tts": "幫你抓重點：35 是 7 的倍數，所以只要看 15 除以 7 的餘數。",
    "add": [
     {
      "t": "r",
      "h": [
       "總數 35a+15",
       "15÷7 餘 1"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q10",
  "tag": "第 10 題",
  "name": "哪個值最大",
  "page": "Z",
  "q": "若 x=<span class=\"fr\"><span>1</span><span>2</span></span>，則下列哪一個選項所表示的值最大？　(A) 2x　(B) 3x<sup>2</sup>　(C) 4x<sup>3</sup>　(D) 5x<sup>4</sup>",
  "ans": "(A)",
  "steps": [
   {
    "say": "係數越來越大，是不是 D 最大？不一定喔！x 是二分之一，次方越高，值反而越小。一個一個代。",
    "tts": "係數越來越大，是不是 D 最大？不一定喔！x 是二分之一，次方越高，值反而越小。一個一個代。",
    "add": [
     {
      "t": "k",
      "h": "0<x<1 時，次方越高，xⁿ 越小。"
     }
    ]
   },
   {
    "say": "A：2 乘二分之一，等於 1。B：二分之一的平方是四分之一，乘 3 是四分之三。C：八分之一乘 4，二分之一。D：十六分之一乘 5，十六分之五。",
    "tts": "A：2 乘二分之一，等於 1。B：二分之一的平方是四分之一，乘 3 是四分之三。C：八分之一乘 4，二分之一。D：十六分之一乘 5，十六分之五。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "選項",
       "計算",
       "值"
      ],
      "rows": [
       [
        "A",
        "2×<span class=\"fr\"><span>1</span><span>2</span></span>",
        "1"
       ],
       [
        "B",
        "3×<span class=\"fr\"><span>1</span><span>4</span></span>",
        "<span class=\"fr\"><span>3</span><span>4</span></span>"
       ],
       [
        "C",
        "4×<span class=\"fr\"><span>1</span><span>8</span></span>",
        "<span class=\"fr\"><span>1</span><span>2</span></span>"
       ],
       [
        "D",
        "5×<span class=\"fr\"><span>1</span><span>16</span></span>",
        "<span class=\"fr\"><span>5</span><span>16</span></span>"
       ]
      ],
      "mk": [
       "ok",
       "",
       "",
       ""
      ],
      "hc": 2,
      "cap": "代 x=<span class=\"fr\"><span>1</span><span>2</span></span>"
     },
     {
      "t": "a",
      "h": "(A)"
     }
    ]
   },
   {
    "say": "別被大係數騙了。次方讓值變小的速度，比係數變大還快。",
    "tts": "別被大係數騙了。次方讓值變小的速度，比係數變大還快。",
    "add": [
     {
      "t": "w",
      "h": "看係數 5 最大就選 D。"
     }
    ]
   },
   {
    "say": "幫你抓重點：小於 1 的正數，次方越高越小；直接代入最保險。",
    "tts": "幫你抓重點：小於 1 的正數，次方越高越小；直接代入最保險。",
    "add": [
     {
      "t": "r",
      "h": [
       "1 > <span class=\"fr\"><span>3</span><span>4</span></span> > <span class=\"fr\"><span>1</span><span>2</span></span> > <span class=\"fr\"><span>5</span><span>16</span></span>",
       "答案 (A)"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q11",
  "tag": "第 11 題",
  "name": "表格找錯",
  "page": "Z",
  "q": "關於下表中 a、b、c、d 的值，下列敘述何者錯誤？（x＝0、−2、3、−<span class=\"fr\"><span>1</span><span>2</span></span>；表內 a 為 x−5 在 x＝0 的值，b 為 3x−1 在 x＝−2，c 為 −3x+4 在 x＝3，d 為 3x−1 在 x＝−<span class=\"fr\"><span>1</span><span>2</span></span>）<br>(A) a=-5　(B) b=-7　(C) c=-5　(D) d=-<span class=\"fr\"><span>1</span><span>2</span></span>",
  "ans": "(D)",
  "steps": [
   {
    "say": "四個空格，各自是哪個式子、哪個 x？a 在 x 減 5、x 等於 0 那格；b 在 3x 減 1、x 等於負 2；c 在負 3x 加 4、x 等於 3；d 在 3x 減 1、x 等於負二分之一。",
    "tts": "四個空格，各自是哪個式子、哪個 x？a 在 x 減 5、x 等於 0 那格；b 在 3x 減 1、x 等於負 2；c 在負 3x 加 4、x 等於 3；d 在 3x 減 1、x 等於負二分之一。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "代數式＼x",
       "0",
       "−2",
       "3",
       "−<span class=\"fr\"><span>1</span><span>2</span></span>"
      ],
      "rows": [
       [
        "x−5",
        "a",
        "−7",
        "−2",
        "−5<span class=\"fr\"><span>1</span><span>2</span></span>"
       ],
       [
        "3x−1",
        "−1",
        "b",
        "8",
        "d"
       ],
       [
        "−3x+4",
        "4",
        "10",
        "c",
        "5<span class=\"fr\"><span>1</span><span>2</span></span>"
       ]
      ],
      "cap": "找到 a、b、c、d 的位置"
     }
    ]
   },
   {
    "say": "a：0 減 5，負 5。b：3 乘負 2 減 1，負 7。c：負 9 加 4，負 5。d：3 乘負二分之一是負二分之三，再減 1，負二分之五。",
    "tts": "a：0 減 5，負 5。b：3 乘負 2 減 1，負 7。c：負 9 加 4，負 5。d：3 乘負二分之一是負二分之三，再減 1，負二分之五。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "",
       "計算",
       "值",
       "選項"
      ],
      "rows": [
       [
        "a",
        "0−5",
        "−5",
        "(A) 對"
       ],
       [
        "b",
        "3(−2)−1",
        "−7",
        "(B) 對"
       ],
       [
        "c",
        "−3(3)+4",
        "−5",
        "(C) 對"
       ],
       [
        "d",
        "3(−<span class=\"fr\"><span>1</span><span>2</span></span>)−1",
        "−<span class=\"fr\"><span>5</span><span>2</span></span>",
        "(D) 錯"
       ]
      ],
      "mk": [
       "ok",
       "ok",
       "ok",
       "no"
      ],
      "cap": "逐格計算"
     },
     {
      "t": "a",
      "h": "(D)"
     }
    ]
   },
   {
    "say": "d 很多人忘了減 1，或把 3 乘二分之一算成二分之一。d 是負二分之五，不是負二分之一。",
    "tts": "d 很多人忘了減 1，或把 3 乘二分之一算成二分之一。d 是負二分之五，不是負二分之一。",
    "add": [
     {
      "t": "w",
      "h": "d 只算 3×(−<span class=\"fr\"><span>1</span><span>2</span></span>) 或漏掉 −1。"
     }
    ]
   },
   {
    "say": "幫你抓重點：先找對格子，再代入；題目問「錯誤」選錯的。",
    "tts": "幫你抓重點：先找對格子，再代入；題目問「錯誤」選錯的。",
    "add": [
     {
      "t": "r",
      "h": [
       "d=−<span class=\"fr\"><span>3</span><span>2</span></span>−1=−<span class=\"fr\"><span>5</span><span>2</span></span>"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q12",
  "tag": "第 12 題",
  "name": "找錢",
  "page": "Z",
  "q": "語婷至麵包店購買單價 x 元的蛋塔 5 個與單價 15 元的果汁 3 瓶。若 x=25，且語婷付了 200 元，則老闆應該找給她多少元？　(A) 20　(B) 25　(C) 30　(D) 35",
  "ans": "(C)",
  "steps": [
   {
    "say": "先列總價：蛋塔 5 個是 5x，果汁 3 瓶是 45 元，總共 5x 加 45 元。",
    "tts": "先列總價：蛋塔 5 個是 5x，果汁 3 瓶是 45 元，總共 5x 加 45 元。",
    "add": [
     {
      "t": "fig",
      "k": "items",
      "g": [
       {
        "i": "cake",
        "n": 5,
        "tag": "5x",
        "c": "b"
       },
       {
        "i": "cup",
        "n": 3,
        "tag": "15×3=45",
        "c": "o"
       }
      ],
      "tot": "5x+45",
      "cap": "總價"
     },
     {
      "t": "m",
      "h": "總價＝5x+15×3=5x+45（元）"
     }
    ]
   },
   {
    "say": "x 等於 25 代入：125 加 45，170 元。付 200 元，找 30 元。",
    "tts": "x 等於 25 代入：125 加 45，170 元。付 200 元，找 30 元。",
    "add": [
     {
      "t": "m",
      "h": "x=25：5×25+45=170，200-170=30（元）"
     },
     {
      "t": "a",
      "h": "(C)"
     }
    ]
   },
   {
    "say": "題目問的是找多少，不是總價 170。",
    "tts": "題目問的是找多少，不是總價 170。",
    "add": [
     {
      "t": "w",
      "h": "停在總價 170 沒有用 200 去減。"
     }
    ]
   },
   {
    "say": "幫你抓重點：先列式、再代入、最後回答題目問的。",
    "tts": "幫你抓重點：先列式、再代入、最後回答題目問的。",
    "add": [
     {
      "t": "r",
      "h": [
       "5x+45",
       "x=25 ⇒ 170",
       "找 200−170=30"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q13",
  "tag": "第 13 題",
  "name": "非常小的 x",
  "page": "Z",
  "q": "設 x=0.00000000001，則下列代數式的值何者最大？　(A) <span class=\"fr\"><span>1</span><span>x</span></span>　(B) <span class=\"fr\"><span>1</span><span>x<sup>2</sup></span></span>　(C) 10<sup>10</sup>·x　(D) 10<sup>20</sup>·x",
  "ans": "(B)",
  "steps": [
   {
    "say": "這麼多 0，怎麼比？先把 x 寫成 10 的次方。小數點後第 11 位是 1，所以 x 是 10 的負 11 次方。",
    "tts": "這麼多 0，怎麼比？先把 x 寫成 10 的次方。小數點後第 11 位是 1，所以 x 是 10 的負 11 次方。",
    "add": [
     {
      "t": "m",
      "h": "x=10<sup>-11</sup>"
     },
     {
      "t": "k",
      "h": "0.00…01（1 在小數點後第 n 位）＝10<sup>−n</sup>。"
     }
    ]
   },
   {
    "say": "A：x 分之一，是 10 的 11 次方。B：x 平方分之一，是 10 的 22 次方。C：10 的 10 次方乘 10 的負 11 次方，10 的負 1 次方。D：10 的 20 次方乘 10 的負 11 次方，10 的 9 次方。",
    "tts": "A：x 分之一，是 10 的 11 次方。B：x 平方分之一，是 10 的 22 次方。C：10 的 10 次方乘 10 的負 11 次方，10 的負 1 次方。D：10 的 20 次方乘 10 的負 11 次方，10 的 9 次方。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "選項",
       "值"
      ],
      "rows": [
       [
        "A",
        "10<sup>11</sup>"
       ],
       [
        "B",
        "10<sup>22</sup>"
       ],
       [
        "C",
        "10<sup>−1</sup>"
       ],
       [
        "D",
        "10<sup>9</sup>"
       ]
      ],
      "mk": [
       "",
       "ok",
       "",
       ""
      ],
      "hc": 1,
      "cap": "全部寫成 10 的次方"
     },
     {
      "t": "m",
      "h": "10<sup>22</sup>>10<sup>11</sup>>10<sup>9</sup>>10<sup>-1</sup>"
     },
     {
      "t": "a",
      "h": "(B)"
     }
    ]
   },
   {
    "say": "x 很小，它的倒數就很大；平方後的倒數更大。直覺看 10 的 20 次方好像最大，但它乘了一個很小的 x。",
    "tts": "x 很小，它的倒數就很大；平方後的倒數更大。直覺看 10 的 20 次方好像最大，但它乘了一個很小的 x。",
    "add": [
     {
      "t": "w",
      "h": "看到 10<sup>20</sup> 就選 D。"
     }
    ]
   },
   {
    "say": "幫你抓重點：都化成 10 的次方，比指數就好。",
    "tts": "幫你抓重點：都化成 10 的次方，比指數就好。",
    "add": [
     {
      "t": "r",
      "h": [
       "x=10<sup>−11</sup>",
       "<span class=\"fr\"><span>1</span><span>x<sup>2</sup></span></span>=10<sup>22</sup> 最大"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "ar0",
  "tag": "四則運算(1)",
  "name": "找錯：提出公分母",
  "page": "A",
  "q": "小康化簡 <span class=\"fr\"><span>4x+5</span><span>9</span></span>-<span class=\"fr\"><span>3x-1</span><span>2</span></span> 的步驟如下：<br>步驟 1 提出 <span class=\"fr\"><span>1</span><span>18</span></span>，得 <span class=\"fr\"><span>1</span><span>18</span></span>[2(4x+5)-9(3x-1)]<br>步驟 2 去括號，得 <span class=\"fr\"><span>1</span><span>18</span></span>(8x+10-27x+9)<br>步驟 3 合併同類項，得 <span class=\"fr\"><span>1</span><span>18</span></span>(-19x+19)<br>步驟 4 去括號，得 <span class=\"fr\"><span>-19x+19</span><span>18</span></span><br>(A) 步驟 1 開始發生錯誤 (B) 步驟 2 開始發生錯誤 (C) 步驟 3 開始發生錯誤 (D) 步驟 4 開始發生錯誤 (E) 計算過程完全正確",
  "ans": "(E)",
  "steps": [
   {
    "say": "小康一開始就「提出十八分之一」——咦，這跟乘 18 去分母，一樣嗎？不一樣喔！提出十八分之一，是把式子寫成十八分之一乘上一包，值完全沒變。",
    "tts": "小康一開始就「提出十八分之一」——咦，這跟乘 18 去分母，一樣嗎？不一樣喔！提出十八分之一，是把式子寫成十八分之一乘上一包，值完全沒變。",
    "add": [
     {
      "t": "m",
      "h": "<span class=\"fr\"><span>4x+5</span><span>9</span></span>-<span class=\"fr\"><span>3x-1</span><span>2</span></span>"
     },
     {
      "t": "k",
      "h": "分數型代數式化簡：不可以同乘某數；可以通分，或提出 <span class=\"fr\"><span>1</span><span>公分母</span></span>。"
     }
    ]
   },
   {
    "say": "檢查步驟 1。9 跟 2 的公分母是 18。(4x+5)/9，等於十八分之一乘 2 乘括號 4x 加 5；(3x−1)/2，等於十八分之一乘 9 乘括號 3x 減 1。完全正確。",
    "tts": "檢查步驟 1。9 跟 2 的公分母是 18。九分之 4x 加 5，等於十八分之一乘 2 乘括號 4x 加 5；二分之 3x 減 1，等於十八分之一乘 9 乘括號 3x 減 1。完全正確。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "<span class=\"fr\"><span>4x+5</span><span>9</span></span>",
          "s": "hl"
         },
         "=",
         {
          "h": "<span class=\"fr\"><span>1</span><span>18</span></span>×2(4x+5)",
          "s": "new"
         }
        ]
       },
       {
        "c": [
         {
          "h": "<span class=\"fr\"><span>3x-1</span><span>2</span></span>",
          "s": "hl"
         },
         "=",
         {
          "h": "<span class=\"fr\"><span>1</span><span>18</span></span>×9(3x-1)",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "9×2=18、2×9=18"
     },
     {
      "t": "m",
      "h": "步驟 1：<span class=\"fr\"><span>1</span><span>18</span></span>[2(4x+5)-9(3x-1)]　✓"
     }
    ]
   },
   {
    "say": "步驟 2 去括號。2 乘進去，8x 加 10；負 9 乘進去，負 27x 加 9。括號前面是減號，負 9 乘負 1，是正 9。小康寫加 9，對。",
    "tts": "步驟 2 去括號。2 乘進去，8x 加 10；負 9 乘進去，負 27x 加 9。括號前面是減號，負 9 乘負 1，是正 9。小康寫加 9，對。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "-9",
          "c": "r",
          "to": [
           1,
           2
          ],
          "ac": "#d63a2f"
         },
         {
          "h": "(3x"
         },
         {
          "h": "-1)"
         }
        ]
       },
       {
        "c": [
         {
          "h": "-27x",
          "s": "new"
         },
         {
          "h": "+9",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "負負得正"
     },
     {
      "t": "m",
      "h": "步驟 2：<span class=\"fr\"><span>1</span><span>18</span></span>(8x+10-27x+9)　✓"
     }
    ]
   },
   {
    "say": "步驟 3 合併：8x 減 27x 是負 19x，10 加 9 是 19。步驟 4 把十八分之一乘進去，寫成(−19x+19)/18。每一步都對。",
    "tts": "步驟 3 合併：8x 減 27x 是負 19x，10 加 9 是 19。步驟 4 把十八分之一乘進去，寫成十八分之負 19x 加 19。每一步都對。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "步驟",
       "做了什麼",
       "對錯"
      ],
      "rows": [
       [
        "1",
        "提出 <span class=\"fr\"><span>1</span><span>18</span></span>",
        "對"
       ],
       [
        "2",
        "去括號",
        "對"
       ],
       [
        "3",
        "合併同類項",
        "對"
       ],
       [
        "4",
        "乘回去",
        "對"
       ]
      ],
      "mk": [
       "ok",
       "ok",
       "ok",
       "ok"
      ],
      "cap": "四步都檢查"
     },
     {
      "t": "m",
      "h": "步驟 3：<span class=\"fr\"><span>1</span><span>18</span></span>(-19x+19)　步驟 4：<span class=\"fr\"><span>-19x+19</span><span>18</span></span>　✓"
     },
     {
      "t": "a",
      "h": "(E)"
     }
    ]
   },
   {
    "say": "驗算，代 x 等於 1：原式九分之九減二分之二，1 減 1 等於 0；(−19+19)/18，也是 0。",
    "tts": "驗算，代 x 等於 1：原式九分之九減二分之二，1 減 1 等於 0；十八分之零，也是 0。",
    "add": [
     {
      "t": "c",
      "h": "x=1：<span class=\"fr\"><span>9</span><span>9</span></span>−<span class=\"fr\"><span>2</span><span>2</span></span>=0；<span class=\"fr\"><span>−19+19</span><span>18</span></span>=0　✓"
     }
    ]
   },
   {
    "say": "這題的陷阱，是以為「提出十八分之一」就是乘 18。如果最後寫成負 19x 加 19、把分母丟掉，那才是錯的。",
    "tts": "這題的陷阱，是以為「提出十八分之一」就是乘 18。如果最後寫成負 19x 加 19、把分母丟掉，那才是錯的。",
    "add": [
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "可以",
        "h": [
         "<span class=\"fr\"><span>1</span><span>18</span></span>[…]",
         "值不變"
        ],
        "c": "g",
        "mk": "ok"
       },
       {
        "t": "不行",
        "h": [
         "整個式子 ×18",
         "值變 18 倍"
        ],
        "c": "r",
        "mk": "no"
       }
      ],
      "cap": "提出 vs 同乘"
     },
     {
      "t": "w",
      "h": "化簡代數式時直接乘 18、把分母丟掉。"
     }
    ]
   },
   {
    "say": "幫你抓重點：化簡不能同乘；提出公分母分之一可以；括號前是負號，去括號要變號。",
    "tts": "幫你抓重點：化簡不能同乘；提出公分母分之一可以；括號前是負號，去括號要變號。",
    "add": [
     {
      "t": "r",
      "h": [
       "提出 <span class=\"fr\"><span>1</span><span>18</span></span>：值不變",
       "−9(3x−1)=−27x+9",
       "答案 (E) 完全正確"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "ar2-1",
  "tag": "四則運算(2) (1)",
  "name": "中括號與小括號",
  "page": "A",
  "q": "化簡　3x-2[5x-3(2x+1)]",
  "ans": "5x+6",
  "steps": [
   {
    "say": "兩層括號，先處理哪一層？由內而外：先去小括號，負 3 乘進括號 2x 加 1。",
    "tts": "兩層括號，先處理哪一層？由內而外：先去小括號，負 3 乘進括號 2x 加 1。",
    "add": [
     {
      "t": "m",
      "h": "3x-2[5x-3(2x+1)]"
     },
     {
      "t": "k",
      "h": "多層括號：先小括號，再中括號。"
     }
    ]
   },
   {
    "say": "負 3 乘 2x 是負 6x，負 3 乘 1 是負 3。中括號裡變成 5x 減 6x 減 3，合併是負 x 減 3。",
    "tts": "負 3 乘 2x 是負 6x，負 3 乘 1 是負 3。中括號裡變成 5x 減 6x 減 3，合併是負 x 減 3。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "-3",
          "c": "r",
          "to": [
           1,
           2
          ],
          "ac": "#d63a2f"
         },
         {
          "h": "(2x"
         },
         {
          "h": "+1)"
         }
        ]
       },
       {
        "c": [
         {
          "h": "-6x",
          "s": "new"
         },
         {
          "h": "-3",
          "s": "new"
         }
        ]
       },
       {
        "c": [
         "5x",
         {
          "h": "-6x",
          "s": "hl"
         },
         "-3",
         "=",
         {
          "h": "-x-3",
          "s": "new"
         }
        ],
        "lab": "合併"
       }
      ],
      "cap": "先小括號"
     },
     {
      "t": "m",
      "h": "=3x-2[5x-6x-3]"
     },
     {
      "t": "m",
      "h": "=3x-2(-x-3)"
     }
    ]
   },
   {
    "say": "再把負 2 乘進去。負 2 乘負 x 是正 2x，負 2 乘負 3 是正 6，兩項都要變號。",
    "tts": "再把負 2 乘進去。負 2 乘負 x 是正 2x，負 2 乘負 3 是正 6，兩項都要變號。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "-2",
          "c": "r",
          "to": [
           1,
           2
          ],
          "ac": "#d63a2f"
         },
         {
          "h": "(-x"
         },
         {
          "h": "-3)"
         }
        ]
       },
       {
        "c": [
         {
          "h": "+2x",
          "s": "new"
         },
         {
          "h": "+6",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "負負得正"
     },
     {
      "t": "m",
      "h": "=3x+2x+6"
     },
     {
      "t": "w",
      "h": "−2(−x−3) 寫成 +2x−6：常數項忘了變號。"
     }
    ]
   },
   {
    "say": "最後合併：3x 加 2x 是 5x，答案 5x 加 6。",
    "tts": "最後合併：3x 加 2x 是 5x，答案 5x 加 6。",
    "add": [
     {
      "t": "m",
      "h": "=5x+6"
     },
     {
      "t": "a",
      "h": "5x+6"
     }
    ]
   },
   {
    "say": "驗算，代 x 等於 1：小括號 3，乘 3 是 9；中括號 5 減 9，負 4；3 減 2 乘負 4，等於 11。5 加 6 也是 11。",
    "tts": "驗算，代 x 等於 1：小括號 3，乘 3 是 9；中括號 5 減 9，負 4；3 減 2 乘負 4，等於 11。5 加 6 也是 11。",
    "add": [
     {
      "t": "c",
      "h": "x=1：3−2[5−9]=3+8=11；5+6=11　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：由內而外；每去一層就合併；負號乘進括號，每一項都變號。",
    "tts": "幫你抓重點：由內而外；每去一層就合併；負號乘進括號，每一項都變號。",
    "add": [
     {
      "t": "r",
      "h": [
       "先小括號：−3(2x+1)=−6x−3",
       "中括號：−x−3",
       "−2(−x−3)=2x+6",
       "答案 5x+6"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "ar2-2",
  "tag": "四則運算(2) (2)",
  "name": "先約分再相減",
  "page": "A",
  "q": "化簡　<span class=\"fr\"><span>14x+21</span><span>7</span></span>-<span class=\"fr\"><span>6x-12</span><span>6</span></span>",
  "ans": "x+5",
  "steps": [
   {
    "say": "分母 7 跟 6，要通分成 42 嗎？先別急！你看分子：14x 跟 21 都是 7 的倍數，6x 跟 12 都是 6 的倍數——可以先約分。",
    "tts": "分母 7 跟 6，要通分成 42 嗎？先別急！你看分子：14x 跟 21 都是 7 的倍數，6x 跟 12 都是 6 的倍數——可以先約分。",
    "add": [
     {
      "t": "m",
      "h": "<span class=\"fr\"><span>14x+21</span><span>7</span></span>-<span class=\"fr\"><span>6x-12</span><span>6</span></span>"
     },
     {
      "t": "k",
      "h": "分子每一項都能被分母整除時，可以先拆開約分：<span class=\"fr\"><span>14x+21</span><span>7</span></span>=2x+3。"
     }
    ]
   },
   {
    "say": "(14x+21)/7：14x 除以 7 是 2x，21 除以 7 是 3，變成 2x 加 3。(6x−12)/6：變成 x 減 2。",
    "tts": "七分之 14x 加 21：14x 除以 7 是 2x，21 除以 7 是 3，變成 2x 加 3。六分之 6x 減 12：變成 x 減 2。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "<span class=\"fr\"><span>14x</span><span>7</span></span>",
          "s": "hl"
         },
         "+",
         {
          "h": "<span class=\"fr\"><span>21</span><span>7</span></span>",
          "s": "hl"
         },
         "=",
         {
          "h": "2x+3",
          "s": "new"
         }
        ]
       },
       {
        "c": [
         {
          "h": "<span class=\"fr\"><span>6x</span><span>6</span></span>",
          "s": "hl"
         },
         "-",
         {
          "h": "<span class=\"fr\"><span>12</span><span>6</span></span>",
          "s": "hl"
         },
         "=",
         {
          "h": "x-2",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "分子每一項都除以分母"
     },
     {
      "t": "m",
      "h": "=(2x+3)-(x-2)"
     }
    ]
   },
   {
    "say": "減號後面是整包 x 減 2，去括號要變號：負 x 加 2。所以是 2x 加 3 減 x 加 2，等於 x 加 5。",
    "tts": "減號後面是整包 x 減 2，去括號要變號：負 x 加 2。所以是 2x 加 3 減 x 加 2，等於 x 加 5。",
    "add": [
     {
      "t": "m",
      "h": "=2x+3-x+2=x+5"
     },
     {
      "t": "a",
      "h": "x+5"
     },
     {
      "t": "w",
      "h": "(2x+3)−(x−2) 寫成 2x+3−x−2＝x+1：−2 沒變號。"
     }
    ]
   },
   {
    "say": "驗算，代 x 等於 0：七分之二十一是 3，減六分之負 12，3 減負 2 等於 5。x 加 5 也是 5。",
    "tts": "驗算，代 x 等於 0：七分之二十一是 3，減六分之負 12，3 減負 2 等於 5。x 加 5 也是 5。",
    "add": [
     {
      "t": "c",
      "h": "x=0：<span class=\"fr\"><span>21</span><span>7</span></span>−<span class=\"fr\"><span>-12</span><span>6</span></span>=3+2=5；0+5=5　✓"
     }
    ]
   },
   {
    "say": "只約一項是常見錯誤。像寫成 2x 加 21，只除了 14x，21 沒除。分子每一項都要除以分母喔。",
    "tts": "只約一項是常見錯誤。像寫成 2x 加 21，只除了 14x，21 沒除。分子每一項都要除以分母喔。",
    "add": [
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "對",
        "h": [
         "<span class=\"fr\"><span>14x+21</span><span>7</span></span>=2x+3"
        ],
        "c": "g",
        "mk": "ok"
       },
       {
        "t": "錯",
        "h": [
         "<span class=\"fr\"><span>14x+21</span><span>7</span></span>=2x+21",
         "只約一項"
        ],
        "c": "r",
        "mk": "no"
       }
      ],
      "cap": "分子每一項都要除"
     }
    ]
   },
   {
    "say": "幫你抓重點：先看能不能約分；能約就省去通分；減一整包要變號。",
    "tts": "幫你抓重點：先看能不能約分；能約就省去通分；減一整包要變號。",
    "add": [
     {
      "t": "r",
      "h": [
       "能整除就先約分",
       "(2x+3)−(x−2)",
       "答案 x+5"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "md2-1",
  "tag": "乘除運算(2) (1)",
  "name": "帶分數相乘",
  "page": "A",
  "q": "化簡　(-2<span class=\"fr\"><span>3</span><span>4</span></span>)·(-1<span class=\"fr\"><span>1</span><span>3</span></span>x)",
  "ans": "<span class=\"fr\"><span>11</span><span>3</span></span>x",
  "steps": [
   {
    "say": "兩個負的帶分數相乘，第一步做什麼？先決定正負號：負乘負，得正。再把帶分數化成假分數。",
    "tts": "兩個負的帶分數相乘，第一步做什麼？先決定正負號：負乘負，得正。再把帶分數化成假分數。",
    "add": [
     {
      "t": "m",
      "h": "(-2<span class=\"fr\"><span>3</span><span>4</span></span>)·(-1<span class=\"fr\"><span>1</span><span>3</span></span>x)"
     },
     {
      "t": "k",
      "h": "先定號：負×負＝正；帶分數先化成假分數再乘。"
     }
    ]
   },
   {
    "say": "二又四分之三，是 4 乘 2 加 3，四分之十一；一又三分之一，是三分之四。",
    "tts": "二又四分之三，是 4 乘 2 加 3，四分之十一；一又三分之一，是三分之四。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "帶分數",
       "假分數"
      ],
      "rows": [
       [
        "2<span class=\"fr\"><span>3</span><span>4</span></span>",
        "<span class=\"fr\"><span>4×2+3</span><span>4</span></span>=<span class=\"fr\"><span>11</span><span>4</span></span>"
       ],
       [
        "1<span class=\"fr\"><span>1</span><span>3</span></span>",
        "<span class=\"fr\"><span>3×1+1</span><span>3</span></span>=<span class=\"fr\"><span>4</span><span>3</span></span>"
       ]
      ],
      "hc": 1,
      "cap": "化成假分數"
     },
     {
      "t": "m",
      "h": "=<span class=\"fr\"><span>11</span><span>4</span></span>·<span class=\"fr\"><span>4</span><span>3</span></span>·x",
      "n": "負負得正"
     }
    ]
   },
   {
    "say": "4 跟 4 約掉，剩下11/3 x。",
    "tts": "4 跟 4 約掉，剩下三分之十一 x。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "<span class=\"fr\"><span>11</span><span>4</span></span>",
         "·",
         "<span class=\"fr\"><span>4</span><span>3</span></span>",
         "x"
        ]
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>11</span><span>3</span></span>x",
          "s": "new"
         }
        ],
        "lab": "4 約掉"
       }
      ],
      "cap": "先約分"
     },
     {
      "t": "m",
      "h": "=<span class=\"fr\"><span>11</span><span>3</span></span>x"
     },
     {
      "t": "a",
      "h": "<span class=\"fr\"><span>11</span><span>3</span></span>x"
     }
    ]
   },
   {
    "say": "常錯：把帶分數拆成 2 乘四分之三，或忘了負負得正。",
    "tts": "常錯：把帶分數拆成 2 乘四分之三，或忘了負負得正。",
    "add": [
     {
      "t": "w",
      "h": "2<span class=\"fr\"><span>3</span><span>4</span></span> 當成 2×<span class=\"fr\"><span>3</span><span>4</span></span>：帶分數是加，不是乘。"
     },
     {
      "t": "w",
      "h": "答案寫成 −<span class=\"fr\"><span>11</span><span>3</span></span>x：負×負＝正。"
     }
    ]
   },
   {
    "say": "驗算，x 等於 3：負一又三分之一乘 3 是負 4；負二又四分之三乘負 4，等於 11。11/3乘 3，也是 11。",
    "tts": "驗算，x 等於 3：負一又三分之一乘 3 是負 4；負二又四分之三乘負 4，等於 11。三分之十一乘 3，也是 11。",
    "add": [
     {
      "t": "c",
      "h": "x=3：(−<span class=\"fr\"><span>11</span><span>4</span></span>)×(−4)=11；<span class=\"fr\"><span>11</span><span>3</span></span>×3=11　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：先定號、化假分數、約分再乘。",
    "tts": "幫你抓重點：先定號、化假分數、約分再乘。",
    "add": [
     {
      "t": "r",
      "h": [
       "負×負＝正",
       "2<span class=\"fr\"><span>3</span><span>4</span></span>=<span class=\"fr\"><span>11</span><span>4</span></span>，1<span class=\"fr\"><span>1</span><span>3</span></span>=<span class=\"fr\"><span>4</span><span>3</span></span>",
       "答案 <span class=\"fr\"><span>11</span><span>3</span></span>x"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "md2-2",
  "tag": "乘除運算(2) (2)",
  "name": "連除與除以 3x",
  "page": "A",
  "q": "化簡　(-4)÷8÷3x",
  "ans": "-<span class=\"fr\"><span>1</span><span>6x</span></span>",
  "steps": [
   {
    "say": "連續兩個除號，可以先算 8 除以 3x 嗎？不行喔，連除要由左而右。最穩的做法：把每個「除以」都改成「乘以倒數」。",
    "tts": "連續兩個除號，可以先算 8 除以 3x 嗎？不行喔，連除要由左而右。最穩的做法：把每個「除以」都改成「乘以倒數」。",
    "add": [
     {
      "t": "m",
      "h": "(-4)÷8÷3x"
     },
     {
      "t": "k",
      "h": "除以一個數＝乘以它的倒數；這裡「÷3x」是除以 3x 整個，倒數是 <span class=\"fr\"><span>1</span><span>3x</span></span>。"
     }
    ]
   },
   {
    "say": "除以 8，變成乘八分之一；除以 3x，變成乘1/3x。",
    "tts": "除以 8，變成乘八分之一；除以 3x，變成乘3x 分之一。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "(-4)",
         {
          "h": "÷8",
          "s": "hl"
         },
         {
          "h": "÷3x",
          "s": "hl"
         }
        ]
       },
       {
        "c": [
         "=-4",
         {
          "h": "×<span class=\"fr\"><span>1</span><span>8</span></span>",
          "s": "new"
         },
         {
          "h": "×<span class=\"fr\"><span>1</span><span>3x</span></span>",
          "s": "new"
         }
        ],
        "lab": "乘倒數"
       }
      ],
      "cap": "除號全部改乘號"
     },
     {
      "t": "m",
      "h": "=-4×<span class=\"fr\"><span>1</span><span>8</span></span>×<span class=\"fr\"><span>1</span><span>3x</span></span>"
     }
    ]
   },
   {
    "say": "4 跟 8 約分，剩下負二分之一；再乘1/3x，答案是負1/6x。",
    "tts": "4 跟 8 約分，剩下負二分之一；再乘3x 分之一，答案是負6x 分之一。",
    "add": [
     {
      "t": "m",
      "h": "=-<span class=\"fr\"><span>1</span><span>2</span></span>×<span class=\"fr\"><span>1</span><span>3x</span></span>=-<span class=\"fr\"><span>1</span><span>6x</span></span>"
     },
     {
      "t": "a",
      "h": "-<span class=\"fr\"><span>1</span><span>6x</span></span>"
     }
    ]
   },
   {
    "say": "最常見的錯：只除以 3，再乘 x，算成負六分之一 x。這題課本的意思，是除以 3x 整個，x 會跑到分母。",
    "tts": "最常見的錯：只除以 3，再乘 x，算成負六分之一 x。這題課本的意思，是除以 3x 整個，x 會跑到分母。",
    "add": [
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "對",
        "h": [
         "÷3x＝×<span class=\"fr\"><span>1</span><span>3x</span></span>",
         "答 −<span class=\"fr\"><span>1</span><span>6x</span></span>"
        ],
        "c": "g",
        "mk": "ok"
       },
       {
        "t": "錯",
        "h": [
         "÷3 再 ×x",
         "答 −<span class=\"fr\"><span>x</span><span>6</span></span>"
        ],
        "c": "r",
        "mk": "no"
       }
      ],
      "cap": "x 在分母"
     },
     {
      "t": "w",
      "h": "把 ÷3x 當成 ÷3×x，答案寫成 −<span class=\"fr\"><span>1</span><span>6</span></span>x。"
     }
    ]
   },
   {
    "say": "驗算，x 等於 1：負 4 除以 8 是負二分之一，再除以 3，等於負六分之一；答案代 1，也是負六分之一。",
    "tts": "驗算，x 等於 1：負 4 除以 8 是負二分之一，再除以 3，等於負六分之一；答案代 1，也是負六分之一。",
    "add": [
     {
      "t": "c",
      "h": "x=1：(−4)÷8÷3=−<span class=\"fr\"><span>1</span><span>6</span></span>；−<span class=\"fr\"><span>1</span><span>6</span></span>　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：除號改乘倒數；除以 3x，x 會到分母。",
    "tts": "幫你抓重點：除號改乘倒數；除以 3x，x 會到分母。",
    "add": [
     {
      "t": "r",
      "h": [
       "÷8 ＝ ×<span class=\"fr\"><span>1</span><span>8</span></span>",
       "÷3x ＝ ×<span class=\"fr\"><span>1</span><span>3x</span></span>",
       "答案 −<span class=\"fr\"><span>1</span><span>6x</span></span>"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "md2-3",
  "tag": "乘除運算(2) (3)",
  "name": "帶分數相除",
  "page": "A",
  "q": "化簡　(-3<span class=\"fr\"><span>5</span><span>7</span></span>x)÷(-3<span class=\"fr\"><span>1</span><span>4</span></span>)",
  "ans": "<span class=\"fr\"><span>8</span><span>7</span></span>x",
  "steps": [
   {
    "say": "負的除以負的，結果是正還是負？正的。接著一樣，帶分數先化成假分數。",
    "tts": "負的除以負的，結果是正還是負？正的。接著一樣，帶分數先化成假分數。",
    "add": [
     {
      "t": "m",
      "h": "(-3<span class=\"fr\"><span>5</span><span>7</span></span>x)÷(-3<span class=\"fr\"><span>1</span><span>4</span></span>)"
     },
     {
      "t": "k",
      "h": "負÷負＝正；除以分數＝乘倒數。"
     }
    ]
   },
   {
    "say": "三又七分之五，是 7 乘 3 加 5，七分之二十六；三又四分之一，是四分之十三。除以四分之十三，就是乘十三分之四。",
    "tts": "三又七分之五，是 7 乘 3 加 5，七分之二十六；三又四分之一，是四分之十三。除以四分之十三，就是乘十三分之四。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "帶分數",
       "假分數",
       "倒數"
      ],
      "rows": [
       [
        "3<span class=\"fr\"><span>5</span><span>7</span></span>",
        "<span class=\"fr\"><span>26</span><span>7</span></span>",
        ""
       ],
       [
        "3<span class=\"fr\"><span>1</span><span>4</span></span>",
        "<span class=\"fr\"><span>13</span><span>4</span></span>",
        "<span class=\"fr\"><span>4</span><span>13</span></span>"
       ]
      ],
      "hc": 2,
      "cap": "化假分數，再取倒數"
     },
     {
      "t": "m",
      "h": "=<span class=\"fr\"><span>26</span><span>7</span></span>x×<span class=\"fr\"><span>4</span><span>13</span></span>"
     }
    ]
   },
   {
    "say": "26 跟 13 約分，剩 2；2 乘 4 是 8。答案8/7 x。",
    "tts": "26 跟 13 約分，剩 2；2 乘 4 是 8。答案七分之八 x。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "<span class=\"fr\"><span>26</span><span>7</span></span>x",
         "×",
         "<span class=\"fr\"><span>4</span><span>13</span></span>"
        ]
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>2×4</span><span>7</span></span>x",
          "s": "new"
         }
        ],
        "lab": "26÷13=2"
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>8</span><span>7</span></span>x",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "先約分"
     },
     {
      "t": "m",
      "h": "=<span class=\"fr\"><span>8</span><span>7</span></span>x"
     },
     {
      "t": "a",
      "h": "<span class=\"fr\"><span>8</span><span>7</span></span>x"
     }
    ]
   },
   {
    "say": "有人除法沒有換成倒數，直接乘四分之十三，算出169/14 x。除以分數，要記得翻過來喔。",
    "tts": "有人除法沒有換成倒數，直接乘四分之十三，算出十四分之一百六十九 x。除以分數，要記得翻過來喔。",
    "add": [
     {
      "t": "w",
      "h": "÷<span class=\"fr\"><span>13</span><span>4</span></span> 直接 ×<span class=\"fr\"><span>13</span><span>4</span></span>：要乘倒數 <span class=\"fr\"><span>4</span><span>13</span></span>。"
     }
    ]
   },
   {
    "say": "驗算：8/7 x乘三又四分之一，等於26/7 x，就是三又七分之五 x。負負得正，符號也對。",
    "tts": "驗算：七分之八 x乘三又四分之一，等於七分之二十六 x，就是三又七分之五 x。負負得正，符號也對。",
    "add": [
     {
      "t": "c",
      "h": "<span class=\"fr\"><span>8</span><span>7</span></span>x×<span class=\"fr\"><span>13</span><span>4</span></span>=<span class=\"fr\"><span>26</span><span>7</span></span>x=3<span class=\"fr\"><span>5</span><span>7</span></span>x　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：先定號、化假分數、除改乘倒數、約分。",
    "tts": "幫你抓重點：先定號、化假分數、除改乘倒數、約分。",
    "add": [
     {
      "t": "r",
      "h": [
       "負÷負＝正",
       "3<span class=\"fr\"><span>5</span><span>7</span></span>=<span class=\"fr\"><span>26</span><span>7</span></span>，÷<span class=\"fr\"><span>13</span><span>4</span></span>＝×<span class=\"fr\"><span>4</span><span>13</span></span>",
       "答案 <span class=\"fr\"><span>8</span><span>7</span></span>x"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q8-1",
  "tag": "第 8 題 (1)",
  "name": "比誰小幾歲",
  "page": "B",
  "q": "將下列文字敘述改寫成代數式。<br>(1) 小恩今年 x 歲，小恩比小雨大 7 歲，則小恩今年＿＿歲。",
  "ans": "x+7（題意見說明）",
  "steps": [
   {
    "say": "這題好像怪怪的——小恩今年 x 歲，又問小恩幾歲？題目原文就是這樣寫的。課本答案是 x 加 7，所以題意應該是「小雨今年 x 歲」，問小恩幾歲。",
    "tts": "這題好像怪怪的——小恩今年 x 歲，又問小恩幾歲？題目原文就是這樣寫的。課本答案是 x 加 7，所以題意應該是「小雨今年 x 歲」，問小恩幾歲。",
    "add": [
     {
      "t": "m",
      "h": "依課本答案：小雨 x 歲，小恩比小雨大 7 歲"
     },
     {
      "t": "p",
      "h": "課本題目文字與答案對不上；依答案 x+7，題意應為「小雨今年 x 歲」。"
     }
    ]
   },
   {
    "say": "小恩比小雨大 7 歲，大就是加。所以小恩是 x 加 7 歲。",
    "tts": "小恩比小雨大 7 歲，大就是加。所以小恩是 x 加 7 歲。",
    "add": [
     {
      "t": "fig",
      "k": "seg",
      "bars": [
       {
        "l": "小雨",
        "w": 5,
        "n": 1,
        "c": "b",
        "t": "x"
       },
       {
        "l": "小恩",
        "w": 5,
        "n": 1,
        "c": "p",
        "t": "x",
        "ex": [
         {
          "a": 5,
          "b": 7,
          "l": "+7",
          "kind": "add",
          "c": "r"
         }
        ]
       }
      ],
      "max": 7,
      "cap": "小恩多 7 歲"
     },
     {
      "t": "m",
      "h": "小恩＝x+7（歲）"
     },
     {
      "t": "a",
      "h": "x+7"
     }
    ]
   },
   {
    "say": "「比…大」要分清楚誰大。小恩比小雨大，是小恩多、小雨少；寫成 x 減 7 就反了。",
    "tts": "「比…大」要分清楚誰大。小恩比小雨大，是小恩多、小雨少；寫成 x 減 7 就反了。",
    "add": [
     {
      "t": "w",
      "h": "寫成 x−7：大的那個要加。"
     }
    ]
   },
   {
    "say": "幫你抓重點：先找出誰是 x，再看誰大誰小。",
    "tts": "幫你抓重點：先找出誰是 x，再看誰大誰小。",
    "add": [
     {
      "t": "r",
      "h": [
       "小雨 x 歲",
       "小恩比小雨大 7 ⇒ x+7"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q8-2",
  "tag": "第 8 題 (2)",
  "name": "面積求長",
  "page": "B",
  "q": "將下列文字敘述改寫成代數式。<br>(2) 已知長方形紙片面積為 y 平方公分，若寬為 15 公分，則長為＿＿公分。",
  "ans": "<span class=\"fr\"><span>y</span><span>15</span></span> 公分",
  "steps": [
   {
    "say": "知道面積跟寬，長怎麼求？長方形面積等於長乘寬，所以長等於面積除以寬。",
    "tts": "知道面積跟寬，長怎麼求？長方形面積等於長乘寬，所以長等於面積除以寬。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 360 170",
      "parts": [
       {
        "s": "<path d=\"M40 30H300V130H40Z\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>",
        "t": 0,
        "a": "a-fade"
       },
       {
        "s": "<text x=\"170\" y=\"88\" text-anchor=\"middle\" class=\"b k\">面積 y</text><text x=\"22\" y=\"86\" text-anchor=\"middle\" class=\"\">15</text>",
        "t": 0.6,
        "a": "a-fade"
       },
       {
        "s": "<text x=\"170\" y=\"156\" text-anchor=\"middle\" class=\"r\">長 = y÷15 = y/15</text>",
        "t": 1.3,
        "a": "a-fade"
       }
      ],
      "cap": "長方形：長×寬＝面積",
      "ft": null
     },
     {
      "t": "k",
      "h": "長方形面積＝長×寬 ⇒ 長＝面積÷寬。"
     }
    ]
   },
   {
    "say": "y 除以 15，寫成y/15公分。",
    "tts": "y 除以 15，寫成十五分之 y公分。",
    "add": [
     {
      "t": "m",
      "h": "長＝y÷15=<span class=\"fr\"><span>y</span><span>15</span></span>（公分）"
     },
     {
      "t": "a",
      "h": "<span class=\"fr\"><span>y</span><span>15</span></span>"
     }
    ]
   },
   {
    "say": "別寫成 15y 或15/y。驗算：如果面積 150，寬 15，長就是 10；150 除以 15，對。",
    "tts": "別寫成 15y 或y 分之十五。驗算：如果面積 150，寬 15，長就是 10；150 除以 15，對。",
    "add": [
     {
      "t": "w",
      "h": "寫成 <span class=\"fr\"><span>15</span><span>y</span></span>：被除數 y 在分子。"
     },
     {
      "t": "c",
      "h": "y=150：長=<span class=\"fr\"><span>150</span><span>15</span></span>=10　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：除法寫成分數，被除數在上面。",
    "tts": "幫你抓重點：除法寫成分數，被除數在上面。",
    "add": [
     {
      "t": "r",
      "h": [
       "長＝面積÷寬",
       "y÷15＝<span class=\"fr\"><span>y</span><span>15</span></span>"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q8-3",
  "tag": "第 8 題 (3)",
  "name": "年齡和",
  "page": "B",
  "q": "將下列文字敘述改寫成代數式。<br>(3) 父子的年齡和是 54 歲，若父親的年齡是 a 歲，則兒子的年齡是＿＿歲。",
  "ans": "54-a",
  "steps": [
   {
    "say": "年齡和是 54，知道父親，兒子是多少？和減掉其中一個，就是另一個。",
    "tts": "年齡和是 54，知道父親，兒子是多少？和減掉其中一個，就是另一個。",
    "add": [
     {
      "t": "fig",
      "k": "seg",
      "bars": [
       {
        "l": "父子",
        "w": 54,
        "n": 1,
        "c": "o",
        "t": "54"
       },
       {
        "l": "",
        "w": 54,
        "n": 1,
        "c": "b",
        "t": ""
       }
      ],
      "max": 54,
      "cap": "和 54 歲"
     },
     {
      "t": "k",
      "h": "兩數和為 S，其中一數為 a ⇒ 另一數＝S−a。"
     }
    ]
   },
   {
    "say": "兒子是 54 減 a 歲。",
    "tts": "兒子是 54 減 a 歲。",
    "add": [
     {
      "t": "fig",
      "k": "seg",
      "bars": [
       {
        "l": "父＋子",
        "w": 54,
        "n": 1,
        "c": "o",
        "t": "54"
       },
       {
        "l": "拆開",
        "w": 34,
        "n": 1,
        "c": "b",
        "t": "父 a",
        "ex": [
         {
          "a": 34,
          "b": 54,
          "l": "子 54−a",
          "kind": "add",
          "c": "g"
         }
        ]
       }
      ],
      "max": 54,
      "cap": "54 拆成父親跟兒子"
     },
     {
      "t": "m",
      "h": "兒子＝54-a（歲）"
     },
     {
      "t": "a",
      "h": "54-a"
     }
    ]
   },
   {
    "say": "別寫成 a 減 54。父親比較大，a 減 54 會是負的。驗算：父親 40 歲，兒子 14 歲，加起來 54，對。",
    "tts": "別寫成 a 減 54。父親比較大，a 減 54 會是負的。驗算：父親 40 歲，兒子 14 歲，加起來 54，對。",
    "add": [
     {
      "t": "w",
      "h": "寫成 a−54：會是負數。"
     },
     {
      "t": "c",
      "h": "a=40：兒子 14，40+14=54　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：知道和、求另一個，就是和減已知。",
    "tts": "幫你抓重點：知道和、求另一個，就是和減已知。",
    "add": [
     {
      "t": "r",
      "h": [
       "兒子＝54−a"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q8-4",
  "tag": "第 8 題 (4)",
  "name": "幾倍少幾",
  "page": "B",
  "q": "將下列文字敘述改寫成代數式。<br>(4) 釋迦一斤的價錢是甜柿的 <span class=\"fr\"><span>2</span><span>3</span></span> 倍少 5 元，若甜柿一斤 b 元，則釋迦一斤＿＿元。",
  "ans": "<span class=\"fr\"><span>2</span><span>3</span></span>b-5",
  "steps": [
   {
    "say": "「甜柿的三分之二倍少 5 元」，先乘還是先減？照句子順序：先算「的三分之二倍」，再「少 5」。",
    "tts": "「甜柿的三分之二倍少 5 元」，先乘還是先減？照句子順序：先算「的三分之二倍」，再「少 5」。",
    "add": [
     {
      "t": "fig",
      "k": "chain",
      "nodes": [
       {
        "h": "甜柿",
        "c": "o",
        "sub": "b 元"
       },
       {
        "h": "<span class=\"fr\"><span>2</span><span>3</span></span>b",
        "c": "b"
       },
       {
        "h": "釋迦",
        "c": "g",
        "sub": "<span class=\"fr\"><span>2</span><span>3</span></span>b−5"
       }
      ],
      "links": [
       {
        "l": "×<span class=\"fr\"><span>2</span><span>3</span></span>",
        "dir": "r",
        "c": "r"
       },
       {
        "l": "−5",
        "dir": "r",
        "c": "r"
       }
      ],
      "cap": "先乘倍數，再減",
      "ft": null
     },
     {
      "t": "k",
      "h": "「A 的 k 倍少 m」＝kA−m；「多 m」就是 +m。"
     }
    ]
   },
   {
    "say": "甜柿的三分之二倍是2/3 b，再少 5 元，釋迦是2/3 b減 5 元。",
    "tts": "甜柿的三分之二倍是三分之二 b，再少 5 元，釋迦是三分之二 b減 5 元。",
    "add": [
     {
      "t": "m",
      "h": "釋迦＝<span class=\"fr\"><span>2</span><span>3</span></span>b-5（元）"
     },
     {
      "t": "a",
      "h": "<span class=\"fr\"><span>2</span><span>3</span></span>b-5"
     }
    ]
   },
   {
    "say": "別寫成2/3乘括號 b 減 5。那是「少 5 元以後的三分之二倍」，意思不同。驗算：甜柿 90 元，三分之二是 60，少 5 是 55。",
    "tts": "別寫成三分之二乘括號 b 減 5。那是「少 5 元以後的三分之二倍」，意思不同。驗算：甜柿 90 元，三分之二是 60，少 5 是 55。",
    "add": [
     {
      "t": "w",
      "h": "寫成 <span class=\"fr\"><span>2</span><span>3</span></span>(b−5)：順序反了。"
     },
     {
      "t": "c",
      "h": "b=90：<span class=\"fr\"><span>2</span><span>3</span></span>×90−5=55　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：照句子順序，先倍數、後加減。",
    "tts": "幫你抓重點：照句子順序，先倍數、後加減。",
    "add": [
     {
      "t": "r",
      "h": [
       "甜柿的 <span class=\"fr\"><span>2</span><span>3</span></span> 倍：<span class=\"fr\"><span>2</span><span>3</span></span>b",
       "少 5：<span class=\"fr\"><span>2</span><span>3</span></span>b−5"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q9-1",
  "tag": "第 9 題 (1)",
  "name": "加 1 之後相等",
  "page": "B",
  "q": "已知甲、乙、丙、丁四位同學原本共有 39 本書，若甲的書本數加 1，乙的書本數減 2，丙的書本數變為原來的 3 倍，丁的書本數變為原來的 <span class=\"fr\"><span>1</span><span>4</span></span> 倍，則四位同學的書本數就相等了。若丙原本有書本 x 本，請以 x 表示下列問題。<br>(1) 甲有＿＿本書。",
  "ans": "3x-1",
  "steps": [
   {
    "say": "四個人各自變化以後相等——相等的那個數，是多少？丙原本 x 本，變成 3 倍是 3x。四個人最後都一樣多，所以大家都變成 3x 本。",
    "tts": "四個人各自變化以後相等——相等的那個數，是多少？丙原本 x 本，變成 3 倍是 3x。四個人最後都一樣多，所以大家都變成 3x 本。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "",
       "變化",
       "變化後"
      ],
      "rows": [
       [
        "甲",
        "+1",
        "3x"
       ],
       [
        "乙",
        "−2",
        "3x"
       ],
       [
        "丙",
        "×3",
        "3x"
       ],
       [
        "丁",
        "×<span class=\"fr\"><span>1</span><span>4</span></span>",
        "3x"
       ]
      ],
      "mk": [
       "",
       "",
       "",
       ""
      ],
      "hc": 2,
      "cap": "變化後，四人都一樣多＝丙的 3 倍"
     },
     {
      "t": "k",
      "h": "四人變化後都相等 ⇒ 都等於丙的 3 倍，3x。"
     }
    ]
   },
   {
    "say": "甲加 1 本以後變成 3x。那甲原本有幾本？倒回去，加 1 的反方向是減 1：甲原本 3x 減 1 本。",
    "tts": "甲加 1 本以後變成 3x。那甲原本有幾本？倒回去，加 1 的反方向是減 1：甲原本 3x 減 1 本。",
    "add": [
     {
      "t": "fig",
      "k": "chain",
      "nodes": [
       {
        "h": "甲原本",
        "c": "o",
        "sub": "3x−1"
       },
       {
        "h": "3x",
        "c": "g"
       }
      ],
      "links": [
       {
        "l": "+1",
        "dir": "r",
        "c": "r"
       }
      ],
      "cap": "倒推：+1 反過來是 −1",
      "ft": null
     },
     {
      "t": "m",
      "h": "甲+1=3x ⇒ 甲=3x-1（本）"
     },
     {
      "t": "a",
      "h": "3x-1"
     }
    ]
   },
   {
    "say": "常錯：寫成 3x 加 1。是「甲加 1 才變成 3x」，所以甲原本比 3x 少 1。",
    "tts": "常錯：寫成 3x 加 1。是「甲加 1 才變成 3x」，所以甲原本比 3x 少 1。",
    "add": [
     {
      "t": "w",
      "h": "寫成 3x+1：要倒推，加 1 反過來是減 1。"
     }
    ]
   },
   {
    "say": "幫你抓重點：先找出「相等的數」3x，再倒推。",
    "tts": "幫你抓重點：先找出「相等的數」3x，再倒推。",
    "add": [
     {
      "t": "r",
      "h": [
       "相等的數＝3x",
       "甲＝3x−1"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q9-2",
  "tag": "第 9 題 (2)",
  "name": "減 2 之後相等",
  "page": "B",
  "q": "已知甲、乙、丙、丁四位同學原本共有 39 本書，若甲的書本數加 1，乙的書本數減 2，丙的書本數變為原來的 3 倍，丁的書本數變為原來的 <span class=\"fr\"><span>1</span><span>4</span></span> 倍，則四位同學的書本數就相等了。若丙原本有書本 x 本，請以 x 表示下列問題。<br>(2) 乙有＿＿本書。",
  "ans": "3x+2",
  "steps": [
   {
    "say": "一樣，變化後大家都是 3x 本。乙是「減 2 本」以後變成 3x，倒推回去要加 2：乙原本 3x 加 2 本。",
    "tts": "一樣，變化後大家都是 3x 本。乙是「減 2 本」以後變成 3x，倒推回去要加 2：乙原本 3x 加 2 本。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "",
       "變化",
       "變化後"
      ],
      "rows": [
       [
        "甲",
        "+1",
        "3x"
       ],
       [
        "乙",
        "−2",
        "3x"
       ],
       [
        "丙",
        "×3",
        "3x"
       ],
       [
        "丁",
        "×<span class=\"fr\"><span>1</span><span>4</span></span>",
        "3x"
       ]
      ],
      "mk": [
       "",
       "",
       "",
       ""
      ],
      "hc": 2,
      "cap": "變化後，四人都一樣多＝丙的 3 倍"
     },
     {
      "t": "fig",
      "k": "chain",
      "nodes": [
       {
        "h": "乙原本",
        "c": "b",
        "sub": "3x+2"
       },
       {
        "h": "3x",
        "c": "g"
       }
      ],
      "links": [
       {
        "l": "−2",
        "dir": "r",
        "c": "r"
       }
      ],
      "cap": "倒推：−2 反過來是 +2",
      "ft": null
     },
     {
      "t": "m",
      "h": "乙-2=3x ⇒ 乙=3x+2（本）"
     },
     {
      "t": "a",
      "h": "3x+2"
     }
    ]
   },
   {
    "say": "減的倒推回去是加。寫成 3x 減 2 就反了。",
    "tts": "減的倒推回去是加。寫成 3x 減 2 就反了。",
    "add": [
     {
      "t": "w",
      "h": "寫成 3x−2：減 2 才相等，原本要比 3x 多 2。"
     }
    ]
   },
   {
    "say": "幫你抓重點：倒推時，加變減、減變加。",
    "tts": "幫你抓重點：倒推時，加變減、減變加。",
    "add": [
     {
      "t": "r",
      "h": [
       "乙＝3x+2"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q9-3",
  "tag": "第 9 題 (3)",
  "name": "變成四分之一倍",
  "page": "B",
  "q": "已知甲、乙、丙、丁四位同學原本共有 39 本書，若甲的書本數加 1，乙的書本數減 2，丙的書本數變為原來的 3 倍，丁的書本數變為原來的 <span class=\"fr\"><span>1</span><span>4</span></span> 倍，則四位同學的書本數就相等了。若丙原本有書本 x 本，請以 x 表示下列問題。<br>(3) 丁有＿＿本書。",
  "ans": "12x",
  "steps": [
   {
    "say": "丁變成原來的1/4倍以後，是 3x 本。倒推回去，要做什麼？乘四分之一的反方向，是乘 4。丁原本 12x 本。",
    "tts": "丁變成原來的四分之一倍以後，是 3x 本。倒推回去，要做什麼？乘四分之一的反方向，是乘 4。丁原本 12x 本。",
    "add": [
     {
      "t": "fig",
      "k": "chain",
      "nodes": [
       {
        "h": "丁原本",
        "c": "p",
        "sub": "12x"
       },
       {
        "h": "3x",
        "c": "g"
       }
      ],
      "links": [
       {
        "l": "×<span class=\"fr\"><span>1</span><span>4</span></span>",
        "dir": "r",
        "c": "r"
       }
      ],
      "cap": "倒推：×<span class=\"fr\"><span>1</span><span>4</span></span> 反過來是 ×4",
      "ft": null
     },
     {
      "t": "m",
      "h": "<span class=\"fr\"><span>1</span><span>4</span></span>丁=3x ⇒ 丁=3x×4=12x（本）"
     },
     {
      "t": "a",
      "h": "12x"
     }
    ]
   },
   {
    "say": "全部合起來驗算：甲 3x 減 1，乙 3x 加 2，丙 x，丁 12x，總共 19x 加 1 本，等於 39，所以 x 等於 2。甲 5、乙 8、丙 2、丁 24，變化後都是 6 本，完全對！",
    "tts": "全部合起來驗算：甲 3x 減 1，乙 3x 加 2，丙 x，丁 12x，總共 19x 加 1 本，等於 39，所以 x 等於 2。甲 5、乙 8、丙 2、丁 24，變化後都是 6 本，完全對！",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "",
       "原本",
       "x=2 時",
       "變化後"
      ],
      "rows": [
       [
        "甲",
        "3x−1",
        "5",
        "6"
       ],
       [
        "乙",
        "3x+2",
        "8",
        "6"
       ],
       [
        "丙",
        "x",
        "2",
        "6"
       ],
       [
        "丁",
        "12x",
        "24",
        "6"
       ]
      ],
      "mk": [
       "ok",
       "ok",
       "ok",
       "ok"
      ],
      "cap": "總數 19x+1=39 ⇒ x=2"
     },
     {
      "t": "c",
      "h": "5+8+2+24=39，變化後都是 6　✓"
     }
    ]
   },
   {
    "say": "常錯：寫成3/4 x。乘四分之一後是 3x，原本一定比 3x 大，要乘 4。",
    "tts": "常錯：寫成四分之三 x。乘四分之一後是 3x，原本一定比 3x 大，要乘 4。",
    "add": [
     {
      "t": "w",
      "h": "寫成 <span class=\"fr\"><span>3</span><span>4</span></span>x：倒推乘法要用除，3x÷<span class=\"fr\"><span>1</span><span>4</span></span>=12x。"
     }
    ]
   },
   {
    "say": "幫你抓重點：乘幾分之一的倒推，就是乘回去。",
    "tts": "幫你抓重點：乘幾分之一的倒推，就是乘回去。",
    "add": [
     {
      "t": "r",
      "h": [
       "丁＝3x÷<span class=\"fr\"><span>1</span><span>4</span></span>=12x",
       "驗算：總和 39 ⇒ x=2"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q14",
  "tag": "第 14 題",
  "name": "哪一個化簡正確",
  "page": "B",
  "q": "下列四個算式化簡，何者正確？<br>甲：x-<span class=\"fr\"><span>2</span><span>5</span></span>x-<span class=\"fr\"><span>1</span><span>2</span></span>x=<span class=\"fr\"><span>1</span><span>10</span></span>x　乙：-4x-<span class=\"fr\"><span>1</span><span>3</span></span>=-4<span class=\"fr\"><span>1</span><span>3</span></span>x<br>丙：<span class=\"fr\"><span>5</span><span>2</span></span>÷2x=5x　丁：5x-2=3x<br>(A) 甲　(B) 乙　(C) 丙　(D) 丁",
  "ans": "(A)",
  "steps": [
   {
    "say": "四個算式，哪一個沒有偷吃步？關鍵觀念：只有同類項才能合併；除法要看清楚除的是什麼。",
    "tts": "四個算式，哪一個沒有偷吃步？關鍵觀念：只有同類項才能合併；除法要看清楚除的是什麼。",
    "add": [
     {
      "t": "k",
      "h": "同類項：文字部分相同的項才能合併；常數項跟 x 項不能合併。"
     }
    ]
   },
   {
    "say": "甲：三項都是 x 的項，可以合併。1 減五分之二減二分之一，通分成十分之十、十分之四、十分之五，剩十分之一。甲正確。",
    "tts": "甲：三項都是 x 的項，可以合併。1 減五分之二減二分之一，通分成十分之十、十分之四、十分之五，剩十分之一。甲正確。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "(",
         {
          "h": "<span class=\"fr\"><span>10</span><span>10</span></span>",
          "s": "hl"
         },
         "-",
         {
          "h": "<span class=\"fr\"><span>4</span><span>10</span></span>",
          "s": "hl"
         },
         "-",
         {
          "h": "<span class=\"fr\"><span>5</span><span>10</span></span>",
          "s": "hl"
         },
         ")x"
        ]
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>1</span><span>10</span></span>x",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "係數通分"
     },
     {
      "t": "m",
      "h": "甲：(1-<span class=\"fr\"><span>2</span><span>5</span></span>-<span class=\"fr\"><span>1</span><span>2</span></span>)x=<span class=\"fr\"><span>1</span><span>10</span></span>x　✓"
     }
    ]
   },
   {
    "say": "乙：負 4x 跟負三分之一，一個有 x、一個沒有，不是同類項，不能合併。丁也一樣，5x 跟 2 不能相減。丙：二分之五除以 2x，是5/4x，x 在分母，不是 5x。",
    "tts": "乙：負 4x 跟負三分之一，一個有 x、一個沒有，不是同類項，不能合併。丁也一樣，5x 跟 2 不能相減。丙：二分之五除以 2x，是4x 分之五，x 在分母，不是 5x。",
    "add": [
     {
      "t": "fig",
      "k": "opt",
      "opts": [
       {
        "k": "甲",
        "h": "x-<span class=\"fr\"><span>2</span><span>5</span></span>x-<span class=\"fr\"><span>1</span><span>2</span></span>x=<span class=\"fr\"><span>1</span><span>10</span></span>x",
        "ok": true,
        "why": "同類項合併"
       },
       {
        "k": "乙",
        "h": "-4x-<span class=\"fr\"><span>1</span><span>3</span></span>=-4<span class=\"fr\"><span>1</span><span>3</span></span>x",
        "ok": false,
        "why": "x 項與常數不能合併"
       },
       {
        "k": "丙",
        "h": "<span class=\"fr\"><span>5</span><span>2</span></span>÷2x=5x",
        "ok": false,
        "why": "=<span class=\"fr\"><span>5</span><span>4x</span></span>"
       },
       {
        "k": "丁",
        "h": "5x-2=3x",
        "ok": false,
        "why": "x 項與常數不能合併"
       }
      ],
      "cap": "逐一檢查"
     },
     {
      "t": "a",
      "h": "(A)"
     }
    ]
   },
   {
    "say": "丙最容易看錯。除以 2x，等於乘1/2x，所以是5/4x。",
    "tts": "丙最容易看錯。除以 2x，等於乘2x 分之一，所以是4x 分之五。",
    "add": [
     {
      "t": "w",
      "h": "÷2x 當成 ×2x 或 ÷2×x。"
     },
     {
      "t": "w",
      "h": "把常數項跟 x 項硬合併（乙、丁）。"
     }
    ]
   },
   {
    "say": "驗算丁，代 x 等於 1：5 減 2 是 3，好像對？再代 x 等於 2：10 減 2 是 8，3x 是 6，不相等。所以丁不成立。",
    "tts": "驗算丁，代 x 等於 1：5 減 2 是 3，好像對？再代 x 等於 2：10 減 2 是 8，3x 是 6，不相等。所以丁不成立。",
    "add": [
     {
      "t": "c",
      "h": "丁：x=2 時 5x−2=8，3x=6，不相等　✗"
     }
    ]
   },
   {
    "say": "幫你抓重點：只有同類項能合併；除以 2x，x 跑到分母。",
    "tts": "幫你抓重點：只有同類項能合併；除以 2x，x 跑到分母。",
    "add": [
     {
      "t": "r",
      "h": [
       "甲：係數相加減 ✓",
       "乙、丁：x 項≠常數",
       "丙：<span class=\"fr\"><span>5</span><span>2</span></span>÷2x=<span class=\"fr\"><span>5</span><span>4x</span></span>"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q15",
  "tag": "第 15 題",
  "name": "次方與同類項",
  "page": "B",
  "q": "下列哪一個算式的運算是正確的？<br>(A) 2a<sup>2</sup>+a=3a<sup>3</sup>　(B) 2a-1=<span class=\"fr\"><span>1</span><span>2a</span></span><br>(C) (-a<sup>3</sup>)·a<sup>2</sup>=-a<sup>6</sup>　(D) (-a)<sup>2</sup>÷(-a<sup>2</sup>)=-1",
  "ans": "(D)",
  "steps": [
   {
    "say": "次方、負號、除法混在一起，怎麼判斷？一個一個拆，把次方看成「幾個 a 相乘」。",
    "tts": "次方、負號、除法混在一起，怎麼判斷？一個一個拆，把次方看成「幾個 a 相乘」。",
    "add": [
     {
      "t": "k",
      "h": "a<sup>2</sup>＝a·a；(−a)<sup>2</sup>＝a<sup>2</sup>；−a<sup>2</sup>＝−(a·a)。"
     }
    ]
   },
   {
    "say": "A：2a 平方跟 a，不是同類項，不能加。B：2a 減 1，跟1/2a完全不同。C：a 三次方乘 a 平方，是 5 個 a 相乘，a 的五次方，不是六次方。",
    "tts": "A：2a 平方跟 a，不是同類項，不能加。B：2a 減 1，跟2a 分之一完全不同。C：a 三次方乘 a 平方，是 5 個 a 相乘，a 的五次方，不是六次方。",
    "add": [
     {
      "t": "fig",
      "k": "grid",
      "rows": [
       [
        "a",
        "a",
        "a",
        null,
        "a",
        "a"
       ]
      ],
      "hl": [
       {
        "at": [
         [
          0,
          0
         ],
         [
          0,
          1
         ],
         [
          0,
          2
         ]
        ],
        "c": "b",
        "l": "a³：3 個"
       },
       {
        "at": [
         [
          0,
          4
         ],
         [
          0,
          5
         ]
        ],
        "c": "g",
        "l": "a²：2 個，合起來 5 個"
       }
      ],
      "cap": "(C) 數一數有幾個 a"
     },
     {
      "t": "m",
      "h": "(C) (-a<sup>3</sup>)·a<sup>2</sup>=-a<sup>5</sup>"
     }
    ]
   },
   {
    "say": "D：負 a 的平方，負負得正，是 a 平方；負 a 平方，是負的 a 平方。a 平方除以負 a 平方，等於負 1。正確！",
    "tts": "D：負 a 的平方，負負得正，是 a 平方；負 a 平方，是負的 a 平方。a 平方除以負 a 平方，等於負 1。正確！",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "(-a)<sup>2</sup>",
          "s": "hl"
         },
         "=",
         {
          "h": "a<sup>2</sup>",
          "s": "new"
         }
        ]
       },
       {
        "c": [
         {
          "h": "-a<sup>2</sup>",
          "s": "hl"
         },
         "=",
         {
          "h": "-(a·a)",
          "s": "new"
         }
        ]
       },
       {
        "c": [
         "a<sup>2</sup>÷(-a<sup>2</sup>)=",
         {
          "h": "-1",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "括號的位置決定正負"
     },
     {
      "t": "fig",
      "k": "opt",
      "opts": [
       {
        "k": "A",
        "h": "2a²+a=3a³",
        "ok": false,
        "why": "不是同類項"
       },
       {
        "k": "B",
        "h": "2a−1=<span class=\"fr\"><span>1</span><span>2a</span></span>",
        "ok": false,
        "why": "完全不相等"
       },
       {
        "k": "C",
        "h": "(−a³)·a²=−a⁶",
        "ok": false,
        "why": "應為 −a⁵"
       },
       {
        "k": "D",
        "h": "(−a)²÷(−a²)=−1",
        "ok": true,
        "why": "a²÷(−a²)=−1"
       }
      ],
      "cap": "只有 D 對"
     },
     {
      "t": "a",
      "h": "(D)"
     }
    ]
   },
   {
    "say": "(−a)² 跟 −a²，差在括號。有括號，是負 a 整個平方；沒括號，只有 a 平方，負號留在外面。代 a 等於 2：括號版是 4，沒括號是負 4。",
    "tts": "(−a)² 跟 −a²，差在括號。有括號，是負 a 整個平方；沒括號，只有 a 平方，負號留在外面。代 a 等於 2：括號版是 4，沒括號是負 4。",
    "add": [
     {
      "t": "w",
      "h": "(−a)² 與 −a² 搞混。"
     },
     {
      "t": "w",
      "h": "次方相乘時把次方相乘：a³·a²≠a⁶。"
     },
     {
      "t": "c",
      "h": "a=2：(−2)²÷(−4)=4÷(−4)=−1　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：次方就是連乘，用數的；括號決定負號跟不跟著平方。",
    "tts": "幫你抓重點：次方就是連乘，用數的；括號決定負號跟不跟著平方。",
    "add": [
     {
      "t": "r",
      "h": [
       "a³·a²=a⁵",
       "(−a)²=a²，−a²=−(a²)",
       "答案 (D)"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q16",
  "tag": "第 16 題",
  "name": "繩子圍正方形與三角形",
  "page": "B",
  "q": "有一條繩子長 a，今將繩子摺成一個正方形和一個正三角形，且已知正方形和正三角形每邊長均相等，則此正方形和正三角形的周長相差多少？　(A) <span class=\"fr\"><span>1</span><span>7</span></span>a　(B) <span class=\"fr\"><span>1</span><span>8</span></span>a　(C) <span class=\"fr\"><span>1</span><span>9</span></span>a　(D) <span class=\"fr\"><span>1</span><span>10</span></span>a",
  "ans": "(A)",
  "steps": [
   {
    "say": "一條繩子圍兩個圖形，邊長又一樣，該怎麼想？數數看總共有幾條邊：正方形 4 條，正三角形 3 條，一共 7 條，而且每條一樣長。",
    "tts": "一條繩子圍兩個圖形，邊長又一樣，該怎麼想？數數看總共有幾條邊：正方形 4 條，正三角形 3 條，一共 7 條，而且每條一樣長。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 380 170",
      "parts": [
       {
        "s": "<path d=\"M30 40H130V140H30Z\" fill=\"#d8e6ff\" stroke=\"#1f5fd1\" stroke-width=\"3\" stroke-linejoin=\"round\"/>",
        "t": 0,
        "a": "a-fade"
       },
       {
        "s": "<path d=\"M200 140H300L250 53.4Z\" fill=\"#d9f3e2\" stroke=\"#17804a\" stroke-width=\"3\" stroke-linejoin=\"round\"/>",
        "t": 0.8,
        "a": "a-fade"
       },
       {
        "s": "<text x=\"80\" y=\"96\" text-anchor=\"middle\" class=\"b k\">4 邊</text><text x=\"250\" y=\"120\" text-anchor=\"middle\" class=\"g k\">3 邊</text>",
        "t": 1.5,
        "a": "a-fade"
       },
       {
        "s": "<text x=\"190\" y=\"165\" text-anchor=\"middle\" class=\"r\">共 7 條一樣長的邊</text>",
        "t": 2.1,
        "a": "a-fade"
       }
      ],
      "cap": "兩個圖形，每邊一樣長",
      "ft": null
     },
     {
      "t": "k",
      "h": "總長平分成 7 段 ⇒ 每邊＝<span class=\"fr\"><span>a</span><span>7</span></span>。"
     }
    ]
   },
   {
    "say": "繩子長 a，平分成 7 段，每邊就是a/7。",
    "tts": "繩子長 a，平分成 7 段，每邊就是七分之 a。",
    "add": [
     {
      "t": "fig",
      "k": "seg",
      "bars": [
       {
        "l": "繩子",
        "w": 7,
        "n": 7,
        "c": "o",
        "t": "<span class=\"fr\"><span>a</span><span>7</span></span>"
       }
      ],
      "br": [
       {
        "bar": 0,
        "a": 0,
        "b": 4,
        "l": "正方形 4 段",
        "pos": "bot",
        "c": "b"
       },
       {
        "bar": 0,
        "a": 4,
        "b": 7,
        "l": "三角形 3 段",
        "pos": "bot",
        "c": "g"
       }
      ],
      "max": 7,
      "cap": "一條繩子切成 7 段"
     },
     {
      "t": "m",
      "h": "每邊長＝<span class=\"fr\"><span>a</span><span>7</span></span>"
     }
    ]
   },
   {
    "say": "正方形周長是 4 乘a/7，正三角形周長是 3 乘a/7。相差就是 1 段，1/7 a。",
    "tts": "正方形周長是 4 乘七分之 a，正三角形周長是 3 乘七分之 a。相差就是 1 段，七分之一 a。",
    "add": [
     {
      "t": "m",
      "h": "4×<span class=\"fr\"><span>a</span><span>7</span></span>-3×<span class=\"fr\"><span>a</span><span>7</span></span>=<span class=\"fr\"><span>a</span><span>7</span></span>"
     },
     {
      "t": "a",
      "h": "(A)"
     }
    ]
   },
   {
    "say": "有人用 a 除以 4、再除以 3，各算一次邊長。可是兩個圖形「共用」同一條繩子，要一起分成 7 段喔。",
    "tts": "有人用 a 除以 4、再除以 3，各算一次邊長。可是兩個圖形「共用」同一條繩子，要一起分成 7 段喔。",
    "add": [
     {
      "t": "w",
      "h": "正方形邊長寫成 <span class=\"fr\"><span>a</span><span>4</span></span>：繩子要給兩個圖形一起用。"
     }
    ]
   },
   {
    "say": "驗算：繩子 70 公分，每邊 10。正方形 40、三角形 30，差 10，就是 70 的七分之一。",
    "tts": "驗算：繩子 70 公分，每邊 10。正方形 40、三角形 30，差 10，就是 70 的七分之一。",
    "add": [
     {
      "t": "c",
      "h": "a=70：40−30=10=<span class=\"fr\"><span>70</span><span>7</span></span>　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：先數總邊數，再求一邊，相差幾段就是幾倍邊長。",
    "tts": "幫你抓重點：先數總邊數，再求一邊，相差幾段就是幾倍邊長。",
    "add": [
     {
      "t": "r",
      "h": [
       "4+3=7 段",
       "每邊 <span class=\"fr\"><span>a</span><span>7</span></span>",
       "相差 1 段＝<span class=\"fr\"><span>a</span><span>7</span></span>"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q18",
  "tag": "第 18 題",
  "name": "命中率與得分",
  "page": "C",
  "q": "某場籃球賽中，書豪投進數顆兩分球及三分球，且沒有罰球，他整場比賽兩分球的命中率為 60%，三分球的命中率為 40%，已知他共出手 20 次，則他總共得到幾分？　(A) 15　(B) 18　(C) 20　(D) 24",
  "ans": "(D)",
  "steps": [
   {
    "say": "兩分球投幾次、三分球投幾次，題目都沒說，怎麼算總分？我們先設未知數：兩分球出手 x 次，那三分球就是 20 減 x 次。",
    "tts": "兩分球投幾次、三分球投幾次，題目都沒說，怎麼算總分？我們先設未知數：兩分球出手 x 次，那三分球就是 20 減 x 次。",
    "add": [
     {
      "t": "m",
      "h": "兩分球出手 x 次，三分球出手 (20-x) 次"
     },
     {
      "t": "k",
      "h": "命中次數＝出手次數×命中率；得分＝命中次數×每球分數。"
     }
    ]
   },
   {
    "say": "兩分球投進 x 乘百分之六十，每顆 2 分；三分球投進括號 20 減 x 乘百分之四十，每顆 3 分。",
    "tts": "兩分球投進 x 乘百分之六十，每顆 2 分；三分球投進括號 20 減 x 乘百分之四十，每顆 3 分。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "",
       "出手",
       "命中",
       "得分"
      ],
      "rows": [
       [
        "兩分球",
        "x",
        "<span class=\"fr\"><span>60</span><span>100</span></span>x",
        "<span class=\"fr\"><span>60</span><span>100</span></span>x×2"
       ],
       [
        "三分球",
        "20−x",
        "<span class=\"fr\"><span>40</span><span>100</span></span>(20−x)",
        "<span class=\"fr\"><span>40</span><span>100</span></span>(20−x)×3"
       ]
      ],
      "hc": 3,
      "cap": "出手 → 命中 → 得分"
     },
     {
      "t": "m",
      "h": "總分=<span class=\"fr\"><span>60</span><span>100</span></span>·x·2+<span class=\"fr\"><span>40</span><span>100</span></span>·(20-x)·3"
     }
    ]
   },
   {
    "say": "乘開：第一項是120/100 x；第二項是 24 減120/100 x。x 的部分會怎樣？剛好抵消！總分就是 24 分。",
    "tts": "乘開：第一項是一百分之一百二十 x；第二項是 24 減一百分之一百二十 x。x 的部分會怎樣？剛好抵消！總分就是 24 分。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "<span class=\"fr\"><span>120</span><span>100</span></span>x",
          "s": "hl"
         },
         "+24",
         {
          "h": "-<span class=\"fr\"><span>120</span><span>100</span></span>x",
          "s": "hl"
         }
        ]
       },
       {
        "c": [
         "=",
         {
          "h": "24",
          "s": "new"
         }
        ],
        "lab": "x 抵消"
       }
      ],
      "cap": "x 不見了"
     },
     {
      "t": "m",
      "h": "=<span class=\"fr\"><span>120</span><span>100</span></span>x+24-<span class=\"fr\"><span>120</span><span>100</span></span>x=24"
     },
     {
      "t": "a",
      "h": "(D)"
     }
    ]
   },
   {
    "say": "為什麼會抵消？兩分球投 1 次，平均拿 1.2 分；三分球投 1 次，平均也是 1.2 分。每次出手期望一樣，20 次就是 24 分，怎麼分配都一樣。",
    "tts": "為什麼會抵消？兩分球投 1 次，平均拿 1.2 分；三分球投 1 次，平均也是 1.2 分。每次出手期望一樣，20 次就是 24 分，怎麼分配都一樣。",
    "add": [
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "兩分球",
        "h": [
         "2×0.6=1.2",
         "每次出手平均"
        ],
        "c": "b"
       },
       {
        "t": "三分球",
        "h": [
         "3×0.4=1.2",
         "每次出手平均"
        ],
        "c": "o"
       }
      ],
      "cap": "每出手一次都拿 1.2 分",
      "ft": "1.2×20=24"
     }
    ]
   },
   {
    "say": "驗算：假設兩分球出手 10 次，進 6 顆，12 分；三分球出手 10 次，進 4 顆，12 分，總共 24 分。",
    "tts": "驗算：假設兩分球出手 10 次，進 6 顆，12 分；三分球出手 10 次，進 4 顆，12 分，總共 24 分。",
    "add": [
     {
      "t": "c",
      "h": "x=10：6×2+4×3=24　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：設出手次數為 x，算出命中再算得分；化簡後 x 消失，答案就固定了。",
    "tts": "幫你抓重點：設出手次數為 x，算出命中再算得分；化簡後 x 消失，答案就固定了。",
    "add": [
     {
      "t": "r",
      "h": [
       "命中＝出手×命中率",
       "總分=1.2x+24−1.2x=24",
       "答案與 x 無關"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q19",
  "tag": "第 19 題",
  "name": "女生比男生多幾人",
  "page": "C",
  "q": "開欣國中直笛社招收國一新成員，其中女生的人數是男生人數的 <span class=\"fr\"><span>3</span><span>2</span></span> 倍。如果女生人數為 x 人，那麼直笛社新成員中，女生人數比男生人數多幾人？　(A) <span class=\"fr\"><span>1</span><span>2</span></span>x　(B) <span class=\"fr\"><span>1</span><span>3</span></span>x　(C) <span class=\"fr\"><span>1</span><span>4</span></span>x　(D) <span class=\"fr\"><span>1</span><span>5</span></span>x",
  "ans": "(B)",
  "steps": [
   {
    "say": "女生是男生的二分之三倍——男生切成 2 份，女生就是幾份？3 份。畫成線段圖。",
    "tts": "女生是男生的二分之三倍——男生切成 2 份，女生就是幾份？3 份。畫成線段圖。",
    "add": [
     {
      "t": "fig",
      "k": "seg",
      "bars": [
       {
        "l": "女生",
        "w": 3,
        "n": 3,
        "c": "p",
        "t": ""
       },
       {
        "l": "男生",
        "w": 2,
        "n": 2,
        "c": "b",
        "t": ""
       }
      ],
      "max": 3,
      "cap": "女生 3 份、男生 2 份"
     },
     {
      "t": "m",
      "h": "女生＝男生×<span class=\"fr\"><span>3</span><span>2</span></span>"
     }
    ]
   },
   {
    "say": "女生 3 份是 x 人，1 份就是x/3。男生 2 份，是2/3 x人。",
    "tts": "女生 3 份是 x 人，1 份就是三分之 x。男生 2 份，是三分之二 x人。",
    "add": [
     {
      "t": "fig",
      "k": "seg",
      "bars": [
       {
        "l": "女生",
        "w": 3,
        "n": 3,
        "c": "p",
        "t": "<span class=\"fr\"><span>x</span><span>3</span></span>"
       },
       {
        "l": "男生",
        "w": 2,
        "n": 2,
        "c": "b",
        "t": "<span class=\"fr\"><span>x</span><span>3</span></span>",
        "ex": [
         {
          "a": 2,
          "b": 3,
          "l": "多 1 份",
          "kind": "add",
          "c": "r"
         }
        ]
       }
      ],
      "br": [
       {
        "bar": 0,
        "a": 0,
        "b": 3,
        "l": "x",
        "pos": "top",
        "c": "p"
       }
      ],
      "max": 3,
      "cap": "女生比男生多 1 份"
     },
     {
      "t": "m",
      "h": "男生＝x÷<span class=\"fr\"><span>3</span><span>2</span></span>=<span class=\"fr\"><span>2</span><span>3</span></span>x（人）"
     }
    ]
   },
   {
    "say": "女生比男生多：x 減2/3 x，等於1/3 x人，就是 1 份。",
    "tts": "女生比男生多：x 減三分之二 x，等於三分之一 x人，就是 1 份。",
    "add": [
     {
      "t": "m",
      "h": "x-<span class=\"fr\"><span>2</span><span>3</span></span>x=<span class=\"fr\"><span>1</span><span>3</span></span>x（人）"
     },
     {
      "t": "a",
      "h": "(B)"
     }
    ]
   },
   {
    "say": "有人把男生寫成3/2 x，再算出負二分之一 x，選了 A。女生是男生的幾倍，已知女生，求男生要用除的。",
    "tts": "有人把男生寫成二分之三 x，再算出負二分之一 x，選了 A。女生是男生的幾倍，已知女生，求男生要用除的。",
    "add": [
     {
      "t": "w",
      "h": "男生寫成 <span class=\"fr\"><span>3</span><span>2</span></span>x：已知「的」前面的女生，要用除。"
     }
    ]
   },
   {
    "say": "驗算：女生 30 人，男生 20 人，多 10 人；1/3乘 30，也是 10。",
    "tts": "驗算：女生 30 人，男生 20 人，多 10 人；三分之一乘 30，也是 10。",
    "add": [
     {
      "t": "c",
      "h": "x=30：男生 20，30−20=10，<span class=\"fr\"><span>1</span><span>3</span></span>×30=10　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：畫份數圖；1 份＝x/3，多 1 份。",
    "tts": "幫你抓重點：畫份數圖；1 份＝三分之 x，多 1 份。",
    "add": [
     {
      "t": "r",
      "h": [
       "女生 3 份、男生 2 份",
       "男生＝<span class=\"fr\"><span>2</span><span>3</span></span>x",
       "多 <span class=\"fr\"><span>1</span><span>3</span></span>x 人"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q21",
  "tag": "第 21 題",
  "name": "年齡：先找今年",
  "page": "C",
  "q": "小戴父親今年的年齡是小戴的 3 倍少 2 歲，5 年前小戴 a 歲，那麼 15 年後小戴父親的年齡是幾歲？　(A) 3a+15　(B) 3a+28　(C) 4a+20　(D) 4a+26",
  "ans": "(B)",
  "steps": [
   {
    "say": "5 年前、今年、15 年後，時間跳來跳去，從哪裡開始？先把小戴「今年」找出來，所有關係都是用今年講的。",
    "tts": "5 年前、今年、15 年後，時間跳來跳去，從哪裡開始？先把小戴「今年」找出來，所有關係都是用今年講的。",
    "add": [
     {
      "t": "fig",
      "k": "nl",
      "min": -5,
      "max": 15,
      "regs": [
       {
        "a": -5,
        "b": 0,
        "l": "5 年"
       },
       {
        "a": 0,
        "b": 15,
        "l": "15 年"
       }
      ],
      "lab": [
       -5,
       0,
       15
      ],
      "cap": "時間軸：5 年前 → 今年 → 15 年後"
     },
     {
      "t": "k",
      "h": "年齡題：先統一到「今年」，每個人每年都加 1 歲。"
     }
    ]
   },
   {
    "say": "5 年前小戴 a 歲，今年就是 a 加 5 歲。父親今年是小戴的 3 倍少 2：3 乘括號 a 加 5，再減 2，等於 3a 加 13 歲。",
    "tts": "5 年前小戴 a 歲，今年就是 a 加 5 歲。父親今年是小戴的 3 倍少 2：3 乘括號 a 加 5，再減 2，等於 3a 加 13 歲。",
    "add": [
     {
      "t": "fig",
      "k": "chain",
      "nodes": [
       {
        "h": "小戴 5 年前",
        "c": "b",
        "sub": "a"
       },
       {
        "h": "小戴今年",
        "c": "b",
        "sub": "a+5"
       },
       {
        "h": "父親今年",
        "c": "o",
        "sub": "3a+13"
       }
      ],
      "links": [
       {
        "l": "+5",
        "dir": "r",
        "c": "r"
       },
       {
        "l": "×3−2",
        "dir": "r",
        "c": "r"
       }
      ],
      "cap": "先求今年",
      "ft": null
     },
     {
      "t": "m",
      "h": "父親今年＝3(a+5)-2=3a+13（歲）"
     },
     {
      "t": "w",
      "h": "3 倍少 2 寫成 3a−2：要用「今年」的 a+5，而且要加括號。"
     }
    ]
   },
   {
    "say": "15 年後，父親再加 15 歲：3a 加 13 加 15，等於 3a 加 28 歲。",
    "tts": "15 年後，父親再加 15 歲：3a 加 13 加 15，等於 3a 加 28 歲。",
    "add": [
     {
      "t": "m",
      "h": "15 年後＝3a+13+15=3a+28（歲）"
     },
     {
      "t": "a",
      "h": "(B)"
     }
    ]
   },
   {
    "say": "驗算：5 年前小戴 5 歲，今年 10 歲，父親 28 歲，15 年後 43 歲。3 乘 5 加 28，也是 43。",
    "tts": "驗算：5 年前小戴 5 歲，今年 10 歲，父親 28 歲，15 年後 43 歲。3 乘 5 加 28，也是 43。",
    "add": [
     {
      "t": "c",
      "h": "a=5：父親今年 3×10−2=28，15 年後 43；3×5+28=43　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：先換成今年，再算倍數，最後加上經過的年數。",
    "tts": "幫你抓重點：先換成今年，再算倍數，最後加上經過的年數。",
    "add": [
     {
      "t": "r",
      "h": [
       "小戴今年 a+5",
       "父親今年 3(a+5)−2=3a+13",
       "15 年後 3a+28"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q22",
  "tag": "第 22 題",
  "name": "早餐店優惠",
  "page": "C",
  "q": "元氣早餐店新開幕，為了招攬客人推出兩項優惠：1. 買一個漢堡送一杯奶茶　2. 店內商品一律打 5 折。胖虎發現未打折前漢堡比火腿蛋吐司貴 5 元，火腿蛋吐司又比招牌三明治貴 10 元，且已知奶茶一杯 10 元，招牌三明治一個 x 元。若胖虎付完錢後拿了 2 個漢堡、4 個招牌三明治、2 個火腿蛋吐司和 3 杯奶茶回家，則胖虎付了多少元？<br>(A) 8x+60　(B) 8x+90　(C) 4x+30　(D) 4x+45",
  "ans": "(C)",
  "steps": [
   {
    "say": "三種食物價錢都跟 x 有關，還有買一送一、打五折——好多條件！一步一步來，先把每樣東西的價錢用 x 寫出來。",
    "tts": "三種食物價錢都跟 x 有關，還有買一送一、打五折——好多條件！一步一步來，先把每樣東西的價錢用 x 寫出來。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "品項",
       "原價"
      ],
      "rows": [
       [
        "招牌三明治",
        "x"
       ],
       [
        "火腿蛋吐司",
        "x+10"
       ],
       [
        "漢堡",
        "x+15"
       ],
       [
        "奶茶",
        "10"
       ]
      ],
      "hc": 1,
      "cap": "吐司比三明治貴 10，漢堡又比吐司貴 5"
     },
     {
      "t": "m",
      "h": "三明治 x、吐司 x+10、漢堡 x+15（元）"
     }
    ]
   },
   {
    "say": "買一個漢堡送一杯奶茶。胖虎買 2 個漢堡，送 2 杯，3 杯奶茶裡只要付 1 杯。",
    "tts": "買一個漢堡送一杯奶茶。胖虎買 2 個漢堡，送 2 杯，3 杯奶茶裡只要付 1 杯。",
    "add": [
     {
      "t": "fig",
      "k": "items",
      "g": [
       {
        "i": "cup",
        "n": 2,
        "tag": "送的",
        "c": "g"
       },
       {
        "i": "cup",
        "n": 1,
        "tag": "要付",
        "c": "r"
       }
      ],
      "tot": "只付 1 杯",
      "op": "、",
      "cap": "2 個漢堡送 2 杯奶茶"
     },
     {
      "t": "w",
      "h": "3 杯奶茶全部算錢：買 2 個漢堡已經送 2 杯。"
     }
    ]
   },
   {
    "say": "打折前合計：2 個漢堡 2 乘括號 x 加 15，4 個三明治 4x，2 個吐司 2 乘括號 x 加 10，再加 1 杯奶茶 10 元。合起來是 8x 加 60。",
    "tts": "打折前合計：2 個漢堡 2 乘括號 x 加 15，4 個三明治 4x，2 個吐司 2 乘括號 x 加 10，再加 1 杯奶茶 10 元。合起來是 8x 加 60。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "",
       "數量",
       "金額"
      ],
      "rows": [
       [
        "漢堡",
        "2",
        "2x+30"
       ],
       [
        "三明治",
        "4",
        "4x"
       ],
       [
        "吐司",
        "2",
        "2x+20"
       ],
       [
        "奶茶",
        "1",
        "10"
       ],
       [
        "合計",
        "",
        "8x+60"
       ]
      ],
      "hc": 2,
      "cap": "先算原價合計"
     },
     {
      "t": "m",
      "h": "2(x+15)+4x+2(x+10)+10=8x+60"
     }
    ]
   },
   {
    "say": "再打五折，就是乘二分之一：8x 加 60 的一半，是 4x 加 30 元。",
    "tts": "再打五折，就是乘二分之一：8x 加 60 的一半，是 4x 加 30 元。",
    "add": [
     {
      "t": "m",
      "h": "<span class=\"fr\"><span>8x+60</span><span>2</span></span>=4x+30（元）"
     },
     {
      "t": "a",
      "h": "(C)"
     },
     {
      "t": "w",
      "h": "只算 8x+60 就選 (A)：忘了打 5 折。"
     }
    ]
   },
   {
    "say": "驗算：三明治 20 元，吐司 30、漢堡 35。原價 70 加 80 加 60 加 10，220 元，打五折 110 元。4 乘 20 加 30，也是 110。",
    "tts": "驗算：三明治 20 元，吐司 30、漢堡 35。原價 70 加 80 加 60 加 10，220 元，打五折 110 元。4 乘 20 加 30，也是 110。",
    "add": [
     {
      "t": "c",
      "h": "x=20：(70+80+60+10)÷2=110；4×20+30=110　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：先列出每樣單價；贈品先扣掉；最後再打折。",
    "tts": "幫你抓重點：先列出每樣單價；贈品先扣掉；最後再打折。",
    "add": [
     {
      "t": "r",
      "h": [
       "漢堡 x+15、吐司 x+10",
       "送 2 杯，奶茶只付 1 杯",
       "(8x+60)×<span class=\"fr\"><span>1</span><span>2</span></span>=4x+30"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q23-1",
  "tag": "第 23 題 (1)",
  "name": "係數是分數的同類項",
  "page": "C",
  "q": "化簡　2y+<span class=\"fr\"><span>3</span><span>5</span></span>y",
  "ans": "2<span class=\"fr\"><span>3</span><span>5</span></span>y",
  "steps": [
   {
    "say": "2y 跟五分之三 y，可以合併嗎？可以！兩個都是 y 的項，是同類項，係數相加就好。",
    "tts": "2y 跟五分之三 y，可以合併嗎？可以！兩個都是 y 的項，是同類項，係數相加就好。",
    "add": [
     {
      "t": "k",
      "h": "同類項合併：係數相加，文字部分不變。"
     }
    ]
   },
   {
    "say": "2 加五分之三，就是二又五分之三。所以答案是二又五分之三 y，也可以寫成13/5 y。",
    "tts": "2 加五分之三，就是二又五分之三。所以答案是二又五分之三 y，也可以寫成五分之十三 y。",
    "add": [
     {
      "t": "fig",
      "k": "items",
      "g": [
       {
        "i": "y",
        "n": 2,
        "tag": "2y",
        "c": "b"
       },
       {
        "i": "y",
        "n": 1,
        "tag": "<span class=\"fr\"><span>3</span><span>5</span></span>y",
        "c": "o"
       }
      ],
      "tot": "2<span class=\"fr\"><span>3</span><span>5</span></span>y",
      "cap": "2 個 y，再加五分之三個 y"
     },
     {
      "t": "m",
      "h": "2y+<span class=\"fr\"><span>3</span><span>5</span></span>y=(2+<span class=\"fr\"><span>3</span><span>5</span></span>)y=2<span class=\"fr\"><span>3</span><span>5</span></span>y"
     },
     {
      "t": "a",
      "h": "2<span class=\"fr\"><span>3</span><span>5</span></span>y"
     }
    ]
   },
   {
    "say": "這題寫成帶分數是可以的，因為它真的是 2 加五分之三。但不能寫成 2y 乘五分之三。驗算：y 等於 5，10 加 3 是 13；五分之十三乘 5，也是 13。",
    "tts": "這題寫成帶分數是可以的，因為它真的是 2 加五分之三。但不能寫成 2y 乘五分之三。驗算：y 等於 5，10 加 3 是 13；五分之十三乘 5，也是 13。",
    "add": [
     {
      "t": "c",
      "h": "y=5：10+3=13；<span class=\"fr\"><span>13</span><span>5</span></span>×5=13　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：同類項，係數相加。",
    "tts": "幫你抓重點：同類項，係數相加。",
    "add": [
     {
      "t": "r",
      "h": [
       "(2+<span class=\"fr\"><span>3</span><span>5</span></span>)y=2<span class=\"fr\"><span>3</span><span>5</span></span>y＝<span class=\"fr\"><span>13</span><span>5</span></span>y"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q23-2",
  "tag": "第 23 題 (2)",
  "name": "x 的係數是 1",
  "page": "C",
  "q": "化簡　<span class=\"fr\"><span>2</span><span>3</span></span>x-x-2",
  "ans": "-<span class=\"fr\"><span>1</span><span>3</span></span>x-2",
  "steps": [
   {
    "say": "三分之二 x 減 x，x 前面看不到數字，係數是多少？是 1 喔。",
    "tts": "三分之二 x 減 x，x 前面看不到數字，係數是多少？是 1 喔。",
    "add": [
     {
      "t": "k",
      "h": "單獨的 x，係數是 1。"
     }
    ]
   },
   {
    "say": "三分之二減 1，等於負三分之一。常數負 2 是另一類，不能跟 x 合併。答案負三分之一 x 減 2。",
    "tts": "三分之二減 1，等於負三分之一。常數負 2 是另一類，不能跟 x 合併。答案負三分之一 x 減 2。",
    "add": [
     {
      "t": "fig",
      "k": "items",
      "g": [
       {
        "i": "x",
        "n": 2,
        "tag": "<span class=\"fr\"><span>2</span><span>3</span></span>x",
        "c": "b"
       },
       {
        "i": "x",
        "n": 3,
        "tag": "-x",
        "c": "r"
       },
       {
        "i": "2",
        "n": 1,
        "tag": "-2",
        "c": "o"
       }
      ],
      "tot": "-<span class=\"fr\"><span>1</span><span>3</span></span>x-2",
      "op": "、",
      "cap": "x 項合併，常數另外放"
     },
     {
      "t": "m",
      "h": "=(<span class=\"fr\"><span>2</span><span>3</span></span>-1)x-2=-<span class=\"fr\"><span>1</span><span>3</span></span>x-2"
     },
     {
      "t": "a",
      "h": "-<span class=\"fr\"><span>1</span><span>3</span></span>x-2"
     }
    ]
   },
   {
    "say": "有人把負 2 也合進去，寫成負7/3 x。常數項不是同類項喔。驗算：x 等於 3，2 減 3 減 2 等於負 3；負 1 減 2 也是負 3。",
    "tts": "有人把負 2 也合進去，寫成負三分之七 x。常數項不是同類項喔。驗算：x 等於 3，2 減 3 減 2 等於負 3；負 1 減 2 也是負 3。",
    "add": [
     {
      "t": "w",
      "h": "把 −2 跟 x 項合併。"
     },
     {
      "t": "c",
      "h": "x=3：2−3−2=−3；−1−2=−3　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：x 係數是 1；常數另外放。",
    "tts": "幫你抓重點：x 係數是 1；常數另外放。",
    "add": [
     {
      "t": "r",
      "h": [
       "<span class=\"fr\"><span>2</span><span>3</span></span>−1=−<span class=\"fr\"><span>1</span><span>3</span></span>",
       "答案 −<span class=\"fr\"><span>1</span><span>3</span></span>x−2"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q23-3",
  "tag": "第 23 題 (3)",
  "name": "減一個括號",
  "page": "C",
  "q": "化簡　(2a-7)-(5-a)",
  "ans": "3a-12",
  "steps": [
   {
    "say": "後面的括號前有減號，要注意什麼？括號裡每一項都要變號：5 變負 5，負 a 變正 a。",
    "tts": "後面的括號前有減號，要注意什麼？括號裡每一項都要變號：5 變負 5，負 a 變正 a。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "(2a-7)",
         {
          "h": "-",
          "c": "r"
         },
         {
          "h": "(5-a)",
          "s": "box"
         }
        ]
       },
       {
        "c": [
         "=2a-7",
         {
          "h": "-5",
          "s": "new"
         },
         {
          "h": "+a",
          "s": "new"
         }
        ],
        "lab": "去括號"
       }
      ],
      "cap": "減號後面整包變號"
     },
     {
      "t": "m",
      "h": "=2a-7-5+a"
     }
    ]
   },
   {
    "say": "合併：2a 加 a 是 3a，負 7 減 5 是負 12。答案 3a 減 12。",
    "tts": "合併：2a 加 a 是 3a，負 7 減 5 是負 12。答案 3a 減 12。",
    "add": [
     {
      "t": "m",
      "h": "=3a-12"
     },
     {
      "t": "a",
      "h": "3a-12"
     }
    ]
   },
   {
    "say": "最常見：負 a 沒變號，算成 a 減 12。驗算：a 等於 5，3 減 0 是 3；15 減 12 也是 3。",
    "tts": "最常見：負 a 沒變號，算成 a 減 12。驗算：a 等於 5，3 減 0 是 3；15 減 12 也是 3。",
    "add": [
     {
      "t": "w",
      "h": "−(5−a) 寫成 −5−a。"
     },
     {
      "t": "c",
      "h": "a=5：3−0=3；15−12=3　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：減號後面的括號，每一項都變號。",
    "tts": "幫你抓重點：減號後面的括號，每一項都變號。",
    "add": [
     {
      "t": "r",
      "h": [
       "−(5−a)=−5+a",
       "答案 3a−12"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q23-4",
  "tag": "第 23 題 (4)",
  "name": "負數乘進括號",
  "page": "C",
  "q": "化簡　-3(-4x+7)-(2+3x)",
  "ans": "9x-23",
  "steps": [
   {
    "say": "兩個括號，前面都是負的，怎麼去？負 3 乘進去，每項變號；減號後面的括號，也每項變號。",
    "tts": "兩個括號，前面都是負的，怎麼去？負 3 乘進去，每項變號；減號後面的括號，也每項變號。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "-3",
          "c": "r",
          "to": [
           1,
           2
          ],
          "ac": "#d63a2f"
         },
         {
          "h": "(-4x"
         },
         {
          "h": "+7)"
         }
        ]
       },
       {
        "c": [
         {
          "h": "12x",
          "s": "new"
         },
         {
          "h": "-21",
          "s": "new"
         }
        ]
       },
       {
        "c": [
         {
          "h": "-",
          "c": "r"
         },
         {
          "h": "(2+3x)",
          "s": "box"
         }
        ]
       },
       {
        "c": [
         {
          "h": "-2",
          "s": "new"
         },
         {
          "h": "-3x",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "兩個括號都變號"
     },
     {
      "t": "m",
      "h": "=12x-21-2-3x"
     }
    ]
   },
   {
    "say": "合併：12x 減 3x 是 9x，負 21 減 2 是負 23。答案 9x 減 23。",
    "tts": "合併：12x 減 3x 是 9x，負 21 減 2 是負 23。答案 9x 減 23。",
    "add": [
     {
      "t": "m",
      "h": "=9x-23"
     },
     {
      "t": "a",
      "h": "9x-23"
     }
    ]
   },
   {
    "say": "負 3 乘負 4x，是正 12x。驗算：x 等於 1，負 3 乘 3 是負 9，減 5，等於負 14；9 減 23，也是負 14。",
    "tts": "負 3 乘負 4x，是正 12x。驗算：x 等於 1，負 3 乘 3 是負 9，減 5，等於負 14；9 減 23，也是負 14。",
    "add": [
     {
      "t": "w",
      "h": "−3×(−4x) 寫成 −12x。"
     },
     {
      "t": "c",
      "h": "x=1：−9−5=−14；9−23=−14　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：負數乘進括號，每一項變號；負負得正。",
    "tts": "幫你抓重點：負數乘進括號，每一項變號；負負得正。",
    "add": [
     {
      "t": "r",
      "h": [
       "−3(−4x+7)=12x−21",
       "−(2+3x)=−2−3x",
       "答案 9x−23"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q23-5",
  "tag": "第 23 題 (5)",
  "name": "兩個括號相減",
  "page": "C",
  "q": "化簡　2(y-1)-5(9+3y)",
  "ans": "-13y-47",
  "steps": [
   {
    "say": "先去括號：2 乘進去是 2y 減 2；負 5 乘進去是負 45 減 15y。",
    "tts": "先去括號：2 乘進去是 2y 減 2；負 5 乘進去是負 45 減 15y。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "2",
          "to": [
           1,
           2
          ],
          "ac": "#1f5fd1"
         },
         {
          "h": "(y"
         },
         {
          "h": "-1)"
         }
        ]
       },
       {
        "c": [
         {
          "h": "2y",
          "s": "new"
         },
         {
          "h": "-2",
          "s": "new"
         }
        ]
       },
       {
        "c": [
         {
          "h": "-5",
          "c": "r",
          "to": [
           1,
           2
          ],
          "ac": "#d63a2f"
         },
         {
          "h": "(9"
         },
         {
          "h": "+3y)"
         }
        ]
       },
       {
        "c": [
         {
          "h": "-45",
          "s": "new"
         },
         {
          "h": "-15y",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "每一項都要乘到"
     },
     {
      "t": "m",
      "h": "=2y-2-45-15y"
     }
    ]
   },
   {
    "say": "合併：2y 減 15y 是負 13y；負 2 減 45 是負 47。答案負 13y 減 47。",
    "tts": "合併：2y 減 15y 是負 13y；負 2 減 45 是負 47。答案負 13y 減 47。",
    "add": [
     {
      "t": "m",
      "h": "=-13y-47"
     },
     {
      "t": "a",
      "h": "-13y-47"
     }
    ]
   },
   {
    "say": "負 5 只乘到 9，漏了 3y，是常見的錯。驗算：y 等於 1，0 減 60 是負 60；負 13 減 47 也是負 60。",
    "tts": "負 5 只乘到 9，漏了 3y，是常見的錯。驗算：y 等於 1，0 減 60 是負 60；負 13 減 47 也是負 60。",
    "add": [
     {
      "t": "w",
      "h": "−5(9+3y) 寫成 −45+3y：3y 也要乘 −5。"
     },
     {
      "t": "c",
      "h": "y=1：0−60=−60；−13−47=−60　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：括號外的數，要乘到每一項。",
    "tts": "幫你抓重點：括號外的數，要乘到每一項。",
    "add": [
     {
      "t": "r",
      "h": [
       "2(y−1)=2y−2",
       "−5(9+3y)=−45−15y",
       "答案 −13y−47"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q23-6",
  "tag": "第 23 題 (6)",
  "name": "分數乘進括號",
  "page": "C",
  "q": "化簡　-<span class=\"fr\"><span>6</span><span>5</span></span>x-<span class=\"fr\"><span>1</span><span>5</span></span>(2x-6)",
  "ans": "<span class=\"fr\"><span>-8x+6</span><span>5</span></span>",
  "steps": [
   {
    "say": "負五分之一乘進括號，會變成什麼？乘 2x 是負五分之二 x，乘負 6 是正五分之六。",
    "tts": "負五分之一乘進括號，會變成什麼？乘 2x 是負五分之二 x，乘負 6 是正五分之六。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "-<span class=\"fr\"><span>1</span><span>5</span></span>",
          "c": "r",
          "to": [
           1,
           2
          ],
          "ac": "#d63a2f"
         },
         {
          "h": "(2x"
         },
         {
          "h": "-6)"
         }
        ]
       },
       {
        "c": [
         {
          "h": "-<span class=\"fr\"><span>2</span><span>5</span></span>x",
          "s": "new"
         },
         {
          "h": "+<span class=\"fr\"><span>6</span><span>5</span></span>",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "負乘負得正"
     },
     {
      "t": "m",
      "h": "=-<span class=\"fr\"><span>6</span><span>5</span></span>x-<span class=\"fr\"><span>2</span><span>5</span></span>x+<span class=\"fr\"><span>6</span><span>5</span></span>"
     }
    ]
   },
   {
    "say": "合併 x 項：負五分之六減五分之二，是負五分之八。答案負8/5 x加6/5，寫成一個分數就是(−8x+6)/5。",
    "tts": "合併 x 項：負五分之六減五分之二，是負五分之八。答案負五分之八 x加五分之六，寫成一個分數就是五分之負 8x 加 6。",
    "add": [
     {
      "t": "m",
      "h": "=-<span class=\"fr\"><span>8</span><span>5</span></span>x+<span class=\"fr\"><span>6</span><span>5</span></span>=<span class=\"fr\"><span>-8x+6</span><span>5</span></span>"
     },
     {
      "t": "a",
      "h": "<span class=\"fr\"><span>-8x+6</span><span>5</span></span>"
     }
    ]
   },
   {
    "say": "負五分之一乘負 6，是正的。驗算：x 等於 1，負五分之六減五分之一乘負 4，等於負五分之二；(−8+6)/5，一樣。",
    "tts": "負五分之一乘負 6，是正的。驗算：x 等於 1，負五分之六減五分之一乘負 4，等於負五分之二；五分之負 2，一樣。",
    "add": [
     {
      "t": "w",
      "h": "−<span class=\"fr\"><span>1</span><span>5</span></span>×(−6) 寫成 −<span class=\"fr\"><span>6</span><span>5</span></span>。"
     },
     {
      "t": "c",
      "h": "x=1：−<span class=\"fr\"><span>6</span><span>5</span></span>+<span class=\"fr\"><span>4</span><span>5</span></span>=−<span class=\"fr\"><span>2</span><span>5</span></span>；<span class=\"fr\"><span>-2</span><span>5</span></span>　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：分數乘進括號也一樣，每項都乘、注意變號。",
    "tts": "幫你抓重點：分數乘進括號也一樣，每項都乘、注意變號。",
    "add": [
     {
      "t": "r",
      "h": [
       "−<span class=\"fr\"><span>1</span><span>5</span></span>(2x−6)=−<span class=\"fr\"><span>2</span><span>5</span></span>x+<span class=\"fr\"><span>6</span><span>5</span></span>",
       "答案 <span class=\"fr\"><span>−8x+6</span><span>5</span></span>"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q24-1",
  "tag": "第 24 題 (1)",
  "name": "成本加六成",
  "page": "C",
  "q": "超靚精品店老闆從美國帶回每頂成本為 x 元的嘻哈風帽子，並依成本加六成作為定價，則：（以 x 表示）<br>(1) 每頂帽子的定價為＿＿元。",
  "ans": "<span class=\"fr\"><span>8</span><span>5</span></span>x 元",
  "steps": [
   {
    "say": "「加六成」是加多少？六成就是十分之六，也就是百分之六十。加六成，是成本再加上成本的十分之六。",
    "tts": "「加六成」是加多少？六成就是十分之六，也就是百分之六十。加六成，是成本再加上成本的十分之六。",
    "add": [
     {
      "t": "fig",
      "k": "pct",
      "parts": [
       {
        "p": 62.5,
        "l": "成本 x",
        "c": "b"
       },
       {
        "p": 37.5,
        "l": "加 6 成",
        "c": "r"
       }
      ],
      "tot": "定價＝成本＋成本的 <span class=\"fr\"><span>6</span><span>10</span></span>",
      "cap": "成本 100%＋60%＝160%（整條是定價）"
     },
     {
      "t": "k",
      "h": "加六成：x+<span class=\"fr\"><span>6</span><span>10</span></span>x=<span class=\"fr\"><span>16</span><span>10</span></span>x；打七折：×<span class=\"fr\"><span>7</span><span>10</span></span>。"
     }
    ]
   },
   {
    "say": "x 加十分之六 x，等於十分之十六 x，約分成8/5 x元。",
    "tts": "x 加十分之六 x，等於十分之十六 x，約分成五分之八 x元。",
    "add": [
     {
      "t": "m",
      "h": "定價＝x+<span class=\"fr\"><span>6</span><span>10</span></span>x=<span class=\"fr\"><span>16</span><span>10</span></span>x=<span class=\"fr\"><span>8</span><span>5</span></span>x（元）"
     },
     {
      "t": "a",
      "h": "<span class=\"fr\"><span>8</span><span>5</span></span>x 元"
     }
    ]
   },
   {
    "say": "有人只寫6/10 x，那只是「加的部分」。驗算：成本 100 元，加 60 元，定價 160 元；五分之八乘 100，也是 160。",
    "tts": "有人只寫十分之六 x，那只是「加的部分」。驗算：成本 100 元，加 60 元，定價 160 元；五分之八乘 100，也是 160。",
    "add": [
     {
      "t": "w",
      "h": "只寫 <span class=\"fr\"><span>6</span><span>10</span></span>x：忘了加上成本本身。"
     },
     {
      "t": "c",
      "h": "x=100：160；<span class=\"fr\"><span>8</span><span>5</span></span>×100=160　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：加幾成，就是乘一點幾。",
    "tts": "幫你抓重點：加幾成，就是乘一點幾。",
    "add": [
     {
      "t": "r",
      "h": [
       "加六成＝×1.6＝×<span class=\"fr\"><span>8</span><span>5</span></span>"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q24-2",
  "tag": "第 24 題 (2)",
  "name": "打七折賺多少",
  "page": "C",
  "q": "超靚精品店老闆從美國帶回每頂成本為 x 元的嘻哈風帽子，並依成本加六成作為定價，則：（以 x 表示）<br>(2) 為了吸引顧客，老闆決定以定價的七折出售，那麼每頂帽子可賺＿＿元。",
  "ans": "<span class=\"fr\"><span>3</span><span>25</span></span>x 元",
  "steps": [
   {
    "say": "七折是多少？七折就是定價的十分之七。售價是8/5 x乘十分之七，等於28/25 x。",
    "tts": "七折是多少？七折就是定價的十分之七。售價是五分之八 x乘十分之七，等於二十五分之二十八 x。",
    "add": [
     {
      "t": "m",
      "h": "售價＝<span class=\"fr\"><span>8</span><span>5</span></span>x×<span class=\"fr\"><span>7</span><span>10</span></span>=<span class=\"fr\"><span>28</span><span>25</span></span>x（元）"
     },
     {
      "t": "k",
      "h": "打 k 折＝乘 <span class=\"fr\"><span>k</span><span>10</span></span>；賺多少＝售價−成本。"
     }
    ]
   },
   {
    "say": "賺的錢，是售價減成本：28/25 x減 x，等於3/25 x元。",
    "tts": "賺的錢，是售價減成本：二十五分之二十八 x減 x，等於二十五分之三 x元。",
    "add": [
     {
      "t": "fig",
      "k": "pct",
      "parts": [
       {
        "p": 89.3,
        "l": "成本 x",
        "c": "b"
       },
       {
        "p": 10.7,
        "l": "賺",
        "c": "g"
       }
      ],
      "tot": "售價＝成本的 112%",
      "cap": "<span class=\"fr\"><span>8</span><span>5</span></span>×<span class=\"fr\"><span>7</span><span>10</span></span>=<span class=\"fr\"><span>28</span><span>25</span></span>＝1.12 倍"
     },
     {
      "t": "m",
      "h": "賺＝<span class=\"fr\"><span>28</span><span>25</span></span>x-x=<span class=\"fr\"><span>3</span><span>25</span></span>x（元）"
     },
     {
      "t": "a",
      "h": "<span class=\"fr\"><span>3</span><span>25</span></span>x 元"
     }
    ]
   },
   {
    "say": "賺的是「售價減成本」，不是「定價減售價」。驗算：成本 100，定價 160，七折 112，賺 12；二十五分之三乘 100，也是 12。",
    "tts": "賺的是「售價減成本」，不是「定價減售價」。驗算：成本 100，定價 160，七折 112，賺 12；二十五分之三乘 100，也是 12。",
    "add": [
     {
      "t": "w",
      "h": "用定價−售價：那是「便宜了多少」，不是賺多少。"
     },
     {
      "t": "c",
      "h": "x=100：112−100=12；<span class=\"fr\"><span>3</span><span>25</span></span>×100=12　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：先算售價，再減成本。",
    "tts": "幫你抓重點：先算售價，再減成本。",
    "add": [
     {
      "t": "r",
      "h": [
       "售價＝<span class=\"fr\"><span>8</span><span>5</span></span>x×<span class=\"fr\"><span>7</span><span>10</span></span>=<span class=\"fr\"><span>28</span><span>25</span></span>x",
       "賺 <span class=\"fr\"><span>3</span><span>25</span></span>x"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q24-3",
  "tag": "第 24 題 (3)",
  "name": "打五折是賺是賠",
  "page": "C",
  "q": "超靚精品店老闆從美國帶回每頂成本為 x 元的嘻哈風帽子，並依成本加六成作為定價，則：（以 x 表示）<br>(3) 承(1)，若老闆依定價打五折出清所有剩下的帽子，那麼每賣出一頂，老闆將賺或賠多少元？（需寫出賺或賠）",
  "ans": "賠 <span class=\"fr\"><span>1</span><span>5</span></span>x 元",
  "steps": [
   {
    "say": "打五折，是定價乘二分之一：8/5 x的一半，是4/5 x元。比成本多還是少？",
    "tts": "打五折，是定價乘二分之一：五分之八 x的一半，是五分之四 x元。比成本多還是少？",
    "add": [
     {
      "t": "m",
      "h": "售價＝<span class=\"fr\"><span>8</span><span>5</span></span>x×<span class=\"fr\"><span>5</span><span>10</span></span>=<span class=\"fr\"><span>4</span><span>5</span></span>x（元）"
     }
    ]
   },
   {
    "say": "售價減成本：4/5 x減 x，是負1/5 x。結果是負的，表示賠錢，賠1/5 x元。",
    "tts": "售價減成本：五分之四 x減 x，是負五分之一 x。結果是負的，表示賠錢，賠五分之一 x元。",
    "add": [
     {
      "t": "fig",
      "k": "pct",
      "parts": [
       {
        "p": 80,
        "l": "售價 <span class=\"fr\"><span>4</span><span>5</span></span>x",
        "c": "o"
       },
       {
        "p": 20,
        "l": "賠",
        "c": "r"
       }
      ],
      "tot": "成本 x",
      "cap": "售價只有成本的 80%"
     },
     {
      "t": "m",
      "h": "<span class=\"fr\"><span>4</span><span>5</span></span>x-x=-<span class=\"fr\"><span>1</span><span>5</span></span>x，負的表示賠"
     },
     {
      "t": "a",
      "h": "賠 <span class=\"fr\"><span>1</span><span>5</span></span>x 元"
     }
    ]
   },
   {
    "say": "題目要你寫出「賺或賠」，答案寫負五分之一 x 不夠清楚。驗算：成本 100，定價 160，五折 80，賠 20。",
    "tts": "題目要你寫出「賺或賠」，答案寫負五分之一 x 不夠清楚。驗算：成本 100，定價 160，五折 80，賠 20。",
    "add": [
     {
      "t": "w",
      "h": "只寫 −<span class=\"fr\"><span>1</span><span>5</span></span>x 沒寫「賠」。"
     },
     {
      "t": "c",
      "h": "x=100：80−100=−20，賠 20　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：售價減成本，正的是賺、負的是賠。",
    "tts": "幫你抓重點：售價減成本，正的是賺、負的是賠。",
    "add": [
     {
      "t": "r",
      "h": [
       "五折：<span class=\"fr\"><span>8</span><span>5</span></span>x×<span class=\"fr\"><span>1</span><span>2</span></span>=<span class=\"fr\"><span>4</span><span>5</span></span>x",
       "賠 <span class=\"fr\"><span>1</span><span>5</span></span>x 元"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q25-1",
  "tag": "第 25 題 (1)",
  "name": "給 30 元後一樣多",
  "page": "C",
  "q": "宇晴和小安一起去戲院看電影，買完電影票後，小安對宇晴說：「如果你給我 30 元，那我們兩人身上的錢就一樣多了。」請問：（以 x、y 表示）<br>(1) 若原本小安身上有 x 元，則原本宇晴身上有＿＿元。",
  "ans": "(x+60) 元",
  "steps": [
   {
    "say": "宇晴給小安 30 元後一樣多，兩人原本差多少？不是差 30 喔！宇晴少 30、小安多 30，一來一回，原本差 60。",
    "tts": "宇晴給小安 30 元後一樣多，兩人原本差多少？不是差 30 喔！宇晴少 30、小安多 30，一來一回，原本差 60。",
    "add": [
     {
      "t": "fig",
      "k": "seg",
      "bars": [
       {
        "l": "宇晴",
        "w": 9,
        "n": 1,
        "c": "p",
        "t": "",
        "ex": [
         {
          "a": 6,
          "b": 9,
          "l": "給出 30",
          "kind": "cut",
          "c": "r"
         }
        ]
       },
       {
        "l": "小安",
        "w": 3,
        "n": 1,
        "c": "b",
        "t": "x",
        "ex": [
         {
          "a": 3,
          "b": 6,
          "l": "收到 30",
          "kind": "add",
          "c": "r"
         }
        ]
       }
      ],
      "max": 9,
      "cap": "給完以後兩條一樣長"
     },
     {
      "t": "k",
      "h": "甲給乙 m 元後一樣多 ⇒ 甲原本比乙多 2m 元。"
     }
    ]
   },
   {
    "say": "小安 x 元，宇晴減 30 會等於 x 加 30，所以宇晴原本是 x 加 60 元。",
    "tts": "小安 x 元，宇晴減 30 會等於 x 加 30，所以宇晴原本是 x 加 60 元。",
    "add": [
     {
      "t": "m",
      "h": "宇晴-30=x+30 ⇒ 宇晴=x+60（元）"
     },
     {
      "t": "a",
      "h": "(x+60) 元"
     }
    ]
   },
   {
    "say": "最常寫成 x 加 30。驗算：小安 100 元，宇晴 160 元，宇晴給 30，兩人都變 130，一樣多！",
    "tts": "最常寫成 x 加 30。驗算：小安 100 元，宇晴 160 元，宇晴給 30，兩人都變 130，一樣多！",
    "add": [
     {
      "t": "w",
      "h": "寫成 x+30：只算了一半。"
     },
     {
      "t": "c",
      "h": "x=100：160−30=130，100+30=130　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：給出去的人少、收到的人多，差距是 2 倍。",
    "tts": "幫你抓重點：給出去的人少、收到的人多，差距是 2 倍。",
    "add": [
     {
      "t": "r",
      "h": [
       "宇晴＝x+60"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q25-2",
  "tag": "第 25 題 (2)",
  "name": "反過來求小安",
  "page": "C",
  "q": "宇晴和小安一起去戲院看電影，買完電影票後，小安對宇晴說：「如果你給我 30 元，那我們兩人身上的錢就一樣多了。」請問：（以 x、y 表示）<br>(2) 若原本宇晴身上有 y 元，則原本小安身上有＿＿元。",
  "ans": "(y-60) 元",
  "steps": [
   {
    "say": "這次知道的是宇晴 y 元。宇晴原本比小安多 60 元，所以小安是 y 減 60 元。",
    "tts": "這次知道的是宇晴 y 元。宇晴原本比小安多 60 元，所以小安是 y 減 60 元。",
    "add": [
     {
      "t": "fig",
      "k": "seg",
      "bars": [
       {
        "l": "宇晴",
        "w": 9,
        "n": 1,
        "c": "p",
        "t": "y"
       },
       {
        "l": "小安",
        "w": 3,
        "n": 1,
        "c": "b",
        "t": "?",
        "ex": [
         {
          "a": 3,
          "b": 9,
          "l": "差 60",
          "kind": "add",
          "c": "r"
         }
        ]
       }
      ],
      "max": 9,
      "cap": "小安比宇晴少 60"
     },
     {
      "t": "m",
      "h": "y-30=小安+30 ⇒ 小安=y-60（元）"
     },
     {
      "t": "a",
      "h": "(y-60) 元"
     }
    ]
   },
   {
    "say": "反過來就要用減的。驗算：宇晴 160 元，小安 100 元，給完都是 130。",
    "tts": "反過來就要用減的。驗算：宇晴 160 元，小安 100 元，給完都是 130。",
    "add": [
     {
      "t": "c",
      "h": "y=160：小安 100，130＝130　✓"
     },
     {
      "t": "w",
      "h": "寫成 y−30：差距是 60，不是 30。"
     }
    ]
   },
   {
    "say": "幫你抓重點：宇晴比小安多 60，知道宇晴，小安就減 60。",
    "tts": "幫你抓重點：宇晴比小安多 60，知道宇晴，小安就減 60。",
    "add": [
     {
      "t": "r",
      "h": [
       "小安＝y−60"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q26",
  "tag": "第 26 題",
  "name": "撲滿裡的硬幣",
  "page": "C",
  "q": "大欣為了響應學校冬令救濟捐款活動，回家後將撲滿打開，發現撲滿內有硬幣 120 個，其中 5 元有 x 個，10 元的個數比 5 元個數的 2 倍多 5 個，其餘都是 50 元硬幣。若大欣將撲滿中的硬幣全部捐出，則他總共捐了＿＿元。（以 x 表示）",
  "ans": "(5800-125x) 元",
  "steps": [
   {
    "say": "三種硬幣、120 個，要怎麼算總金額？先把每一種「有幾個」寫出來，再乘上面額。",
    "tts": "三種硬幣、120 個，要怎麼算總金額？先把每一種「有幾個」寫出來，再乘上面額。",
    "add": [
     {
      "t": "fig",
      "k": "items",
      "g": [
       {
        "i": "coin",
        "n": 3,
        "tag": "5 元",
        "c": "o"
       },
       {
        "i": "coin",
        "n": 3,
        "tag": "10 元",
        "c": "o"
       },
       {
        "i": "coin",
        "n": 3,
        "tag": "50 元",
        "c": "o"
       }
      ],
      "tot": "共 120 個",
      "op": "、",
      "cap": "三種硬幣"
     },
     {
      "t": "k",
      "h": "總金額＝各面額×個數，再加起來。"
     }
    ]
   },
   {
    "say": "5 元有 x 個。10 元比 5 元的 2 倍多 5 個：2x 加 5 個。剩下的是 50 元：120 減 x 減括號 2x 加 5，等於 115 減 3x 個。",
    "tts": "5 元有 x 個。10 元比 5 元的 2 倍多 5 個：2x 加 5 個。剩下的是 50 元：120 減 x 減括號 2x 加 5，等於 115 減 3x 個。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "面額",
       "個數"
      ],
      "rows": [
       [
        "5 元",
        "x"
       ],
       [
        "10 元",
        "2x+5"
       ],
       [
        "50 元",
        "120−x−(2x+5)=115−3x"
       ]
      ],
      "hc": 1,
      "cap": "先求個數"
     },
     {
      "t": "m",
      "h": "50 元：120-x-(2x+5)=115-3x（個）"
     },
     {
      "t": "w",
      "h": "120−x−2x+5：減一整包 (2x+5)，+5 要變 −5。"
     }
    ]
   },
   {
    "say": "再乘面額：5 乘 x、10 乘括號 2x 加 5、50 乘括號 115 減 3x。",
    "tts": "再乘面額：5 乘 x、10 乘括號 2x 加 5、50 乘括號 115 減 3x。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "面額",
       "個數",
       "金額"
      ],
      "rows": [
       [
        "5 元",
        "x",
        "5x"
       ],
       [
        "10 元",
        "2x+5",
        "20x+50"
       ],
       [
        "50 元",
        "115−3x",
        "5750−150x"
       ]
      ],
      "hc": 2,
      "cap": "個數 × 面額"
     },
     {
      "t": "m",
      "h": "總金額=5·x+10·(2x+5)+50·(115-3x)"
     }
    ]
   },
   {
    "say": "合併：5x 加 20x 減 150x，是負 125x；50 加 5750 是 5800。答案是 5800 減 125x 元。",
    "tts": "合併：5x 加 20x 減 150x，是負 125x；50 加 5750 是 5800。答案是 5800 減 125x 元。",
    "add": [
     {
      "t": "m",
      "h": "=5x+20x+50+5750-150x=5800-125x（元）"
     },
     {
      "t": "a",
      "h": "(5800-125x) 元"
     }
    ]
   },
   {
    "say": "驗算：x 等於 10，5 元 10 個、10 元 25 個、50 元 85 個，合計 120 個 ✓。金額 50 加 250 加 4250，4550；5800 減 1250，也是 4550。",
    "tts": "驗算：x 等於 10，5 元 10 個、10 元 25 個、50 元 85 個，合計 120 個 ✓。金額 50 加 250 加 4250，4550；5800 減 1250，也是 4550。",
    "add": [
     {
      "t": "c",
      "h": "x=10：10+25+85=120，50+250+4250=4550；5800−1250=4550　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：先寫個數、再乘面額；「其餘」用總數減掉，減一整包要變號。",
    "tts": "幫你抓重點：先寫個數、再乘面額；「其餘」用總數減掉，減一整包要變號。",
    "add": [
     {
      "t": "r",
      "h": [
       "10 元：2x+5 個",
       "50 元：115−3x 個",
       "總額 5800−125x 元"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "ar-1",
  "tag": "四則運算 (1)",
  "name": "分數型代數式相減",
  "page": "D",
  "q": "化簡　x-<span class=\"fr\"><span>x-2</span><span>2</span></span>-<span class=\"fr\"><span>x+3</span><span>3</span></span>",
  "ans": "<span class=\"fr\"><span>x</span><span>6</span></span>",
  "steps": [
   {
    "say": "三項裡面有兩項是分數，分母還不一樣——要從哪裡下手？跟分數加減一模一樣：先通分。2 跟 3 的最小公倍數是 6，所以全部化成分母是 6。",
    "tts": "三項裡面有兩項是分數，分母還不一樣——要從哪裡下手？跟分數加減一模一樣：先通分。2 跟 3 的最小公倍數是 6，所以全部化成分母是 6。",
    "add": [
     {
      "t": "m",
      "h": "x-<span class=\"fr\"><span>x-2</span><span>2</span></span>-<span class=\"fr\"><span>x+3</span><span>3</span></span>"
     },
     {
      "t": "k",
      "h": "代數式的分數加減：先通分，再把分子合併。分母 2、3 ⇒ 公分母 6。"
     }
    ]
   },
   {
    "say": "x 看成x/1，分子分母同乘 6，變成6x/6。(x−2)/2，分子分母同乘 3；(x+3)/3，分子分母同乘 2。",
    "tts": "x 看成一分之 x，分子分母同乘 6，變成六分之六 x。二分之 x 減 2，分子分母同乘 3；三分之 x 加 3，分子分母同乘 2。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "x",
          "s": "hl",
          "b": "×6"
         },
         "-",
         {
          "h": "<span class=\"fr\"><span>x-2</span><span>2</span></span>",
          "s": "hl",
          "b": "×3"
         },
         "-",
         {
          "h": "<span class=\"fr\"><span>x+3</span><span>3</span></span>",
          "s": "hl",
          "b": "×2"
         }
        ]
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>6x</span><span>6</span></span>",
          "s": "new"
         },
         "-",
         {
          "h": "<span class=\"fr\"><span>3(x-2)</span><span>6</span></span>",
          "s": "new"
         },
         "-",
         {
          "h": "<span class=\"fr\"><span>2(x+3)</span><span>6</span></span>",
          "s": "new"
         }
        ],
        "lab": "通分"
       }
      ],
      "cap": "每一項的分子分母同乘，分母都變 6"
     },
     {
      "t": "m",
      "h": "=<span class=\"fr\"><span>6x-3(x-2)-2(x+3)</span><span>6</span></span>",
      "n": "通分後寫成一個分數"
     }
    ]
   },
   {
    "say": "這一步一定要把分子加上括號。因為前面是減號，減的是「整個」 x 減 2，不是只減 x。",
    "tts": "這一步一定要把分子加上括號。因為前面是減號，減的是「整個」 x 減 2，不是只減 x。",
    "add": [
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "對",
        "h": [
         "-3(x-2)",
         "=-3x+6"
        ],
        "c": "g",
        "mk": "ok"
       },
       {
        "t": "錯",
        "h": [
         "-3x-2",
         "後面的 2 沒被乘、也沒變號"
        ],
        "c": "r",
        "mk": "no"
       }
      ],
      "cap": "分子要整包加括號"
     },
     {
      "t": "w",
      "h": "通分時分子沒加括號：6x−3x−2，−2 既沒乘 3 也沒變號。"
     }
    ]
   },
   {
    "say": "去括號。負 3 乘進去，變負 3x 加 6；負 2 乘進去，變負 2x 減 6。每一項的符號，都有跟著變嗎？",
    "tts": "去括號。負 3 乘進去，變負 3x 加 6；負 2 乘進去，變負 2x 減 6。每一項的符號，都有跟著變嗎？",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "-3",
          "c": "r",
          "to": [
           1,
           3
          ],
          "ac": "#d63a2f"
         },
         {
          "h": "(x",
          "s": "hl"
         },
         {
          "h": "-",
          "s": "hl"
         },
         {
          "h": "2)",
          "s": "hl"
         }
        ]
       },
       {
        "c": [
         {
          "h": "=-3x",
          "s": "new"
         },
         {
          "h": "+6",
          "s": "new"
         }
        ],
        "lab": "分配律"
       },
       {
        "c": [
         {
          "h": "-2",
          "c": "r",
          "to": [
           1,
           3
          ],
          "ac": "#d63a2f"
         },
         {
          "h": "(x",
          "s": "hl"
         },
         {
          "h": "+",
          "s": "hl"
         },
         {
          "h": "3)",
          "s": "hl"
         }
        ]
       },
       {
        "c": [
         {
          "h": "=-2x",
          "s": "new"
         },
         {
          "h": "-6",
          "s": "new"
         }
        ],
        "lab": "分配律"
       }
      ],
      "cap": "負數乘進括號，每一項都變號"
     },
     {
      "t": "m",
      "h": "=<span class=\"fr\"><span>6x-3x+6-2x-6</span><span>6</span></span>",
      "n": "去括號"
     }
    ]
   },
   {
    "say": "同類項合併：6x 減 3x 減 2x，剩下 1 個 x；常數 6 減 6，剛好是 0。所以答案是x/6。",
    "tts": "同類項合併：6x 減 3x 減 2x，剩下 1 個 x；常數 6 減 6，剛好是 0。所以答案是六分之 x。",
    "add": [
     {
      "t": "fig",
      "k": "items",
      "g": [
       {
        "i": "x",
        "n": 6,
        "tag": "6x",
        "c": "b"
       },
       {
        "i": "x",
        "n": 3,
        "tag": "-3x",
        "c": "r"
       },
       {
        "i": "x",
        "n": 2,
        "tag": "-2x",
        "c": "r"
       }
      ],
      "tot": "剩 1 個 x",
      "op": "、",
      "cap": "6 個拿走 3 個、再拿走 2 個"
     },
     {
      "t": "m",
      "h": "=<span class=\"fr\"><span>x</span><span>6</span></span>",
      "n": "6x−3x−2x=x，6−6=0"
     },
     {
      "t": "a",
      "h": "<span class=\"fr\"><span>x</span><span>6</span></span>"
     }
    ]
   },
   {
    "say": "驗算一下，用 x 等於 6 代進去。原式是 6 減 2 減 3，等於 1；x/6是六分之六，也是 1。對上了！",
    "tts": "驗算一下，用 x 等於 6 代進去。原式是 6 減 2 減 3，等於 1；六分之 x是六分之六，也是 1。對上了！",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "",
       "代 x=6"
      ],
      "rows": [
       [
        "原式",
        "6−<span class=\"fr\"><span>4</span><span>2</span></span>−<span class=\"fr\"><span>9</span><span>3</span></span>=6−2−3=1"
       ],
       [
        "<span class=\"fr\"><span>x</span><span>6</span></span>",
        "<span class=\"fr\"><span>6</span><span>6</span></span>=1"
       ]
      ],
      "mk": [
       "ok",
       "ok"
      ],
      "cap": "代一個好算的數來檢查"
     },
     {
      "t": "c",
      "h": "x=6：6−2−3=1，<span class=\"fr\"><span>6</span><span>6</span></span>=1　✓"
     }
    ]
   },
   {
    "say": "先停下來想一想——如果題目改成 x 加(x−2)/2，答案會一樣嗎？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "tts": "先停下來想一想——如果題目改成 x 加二分之 x 減 2，答案會一樣嗎？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "add": [
     {
      "t": "p",
      "h": "想一想：如果題目改成 x 加«(x−2)/2§二分之 x 減 2»，答案會一樣嗎？"
     }
    ]
   },
   {
    "say": "不一樣喔。加號後面去括號不用變號，分子變成 6x 加 3x 減 6，再減 2x 減 6，合起來是 7x 減 12，答案是(7x−12)/6。前面的符號，決定括號裡變不變號。",
    "tts": "不一樣喔。加號後面去括號不用變號，分子變成 6x 加 3x 減 6，再減 2x 減 6，合起來是 7x 減 12，答案是六分之 7x 減 12。前面的符號，決定括號裡變不變號。",
    "add": [
     {
      "t": "p",
      "h": "想一想解答：x+<span class=\"fr\"><span>x-2</span><span>2</span></span>-<span class=\"fr\"><span>x+3</span><span>3</span></span>=<span class=\"fr\"><span>6x+3x-6-2x-6</span><span>6</span></span>=<span class=\"fr\"><span>7x-12</span><span>6</span></span>"
     }
    ]
   },
   {
    "say": "幫你抓重點：先通分、分子整包加括號、去括號注意變號、最後合併同類項。",
    "tts": "幫你抓重點：先通分、分子整包加括號、去括號注意變號、最後合併同類項。",
    "add": [
     {
      "t": "r",
      "h": [
       "分母不同先通分",
       "通分後分子要整包加括號",
       "負號乘進括號，每一項都變號",
       "代一個數驗算最安心"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "ar-2",
  "tag": "四則運算 (2)",
  "name": "多層括號化簡",
  "page": "D",
  "q": "化簡　3x-2{5x+3[4(2x-1)-3(2+3x)]}",
  "ans": "-x+60",
  "steps": [
   {
    "say": "大括號、中括號、小括號，一層包一層，看到就頭暈嗎？別怕，就像剝洋蔥——從最裡面那一層開始，一層一層往外剝。",
    "tts": "大括號、中括號、小括號，一層包一層，看到就頭暈嗎？別怕，就像剝洋蔥——從最裡面那一層開始，一層一層往外剝。",
    "add": [
     {
      "t": "m",
      "h": "3x-2{5x+3[4(2x-1)-3(2+3x)]}"
     },
     {
      "t": "k",
      "h": "多層括號：由內而外，先小括號、再中括號、最後大括號。"
     }
    ]
   },
   {
    "say": "最裡面是兩個小括號：4 乘以括號 2x 減 1，是 8x 減 4；負 3 乘以括號 2 加 3x，是負 6 減 9x。",
    "tts": "最裡面是兩個小括號：4 乘以括號 2x 減 1，是 8x 減 4；負 3 乘以括號 2 加 3x，是負 6 減 9x。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "4(2x-1)",
          "s": "box"
         },
         {
          "h": "-3(2+3x)",
          "s": "box"
         }
        ],
        "lab": "第 1 層"
       },
       {
        "c": [
         {
          "h": "8x-4",
          "s": "new"
         },
         {
          "h": "-6-9x",
          "s": "new"
         }
        ],
        "lab": "乘開"
       }
      ],
      "cap": "先處理最裡面的兩個小括號"
     },
     {
      "t": "m",
      "h": "=3x-2{5x+3[8x-4-6-9x]}",
      "n": "去小括號"
     }
    ]
   },
   {
    "say": "中括號裡合併：8x 減 9x 是負 x；負 4 減 6 是負 10。所以中括號變成負 x 減 10。",
    "tts": "中括號裡合併：8x 減 9x 是負 x；負 4 減 6 是負 10。所以中括號變成負 x 減 10。",
    "add": [
     {
      "t": "fig",
      "k": "items",
      "g": [
       {
        "i": "x",
        "n": 8,
        "tag": "8x",
        "c": "b"
       },
       {
        "i": "x",
        "n": 9,
        "tag": "-9x",
        "c": "r"
       }
      ],
      "tot": "-x",
      "op": "、",
      "cap": "8 個 x 減掉 9 個 x，倒欠 1 個"
     },
     {
      "t": "m",
      "h": "=3x-2{5x+3[-x-10]}",
      "n": "中括號內合併"
     }
    ]
   },
   {
    "say": "接著 3 乘進中括號：3 乘負 x 是負 3x，3 乘負 10 是負 30。大括號裡就變成 5x 減 3x 減 30，也就是 2x 減 30。",
    "tts": "接著 3 乘進中括號：3 乘負 x 是負 3x，3 乘負 10 是負 30。大括號裡就變成 5x 減 3x 減 30，也就是 2x 減 30。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "3",
          "c": "r",
          "to": [
           1,
           2
          ],
          "ac": "#d63a2f"
         },
         {
          "h": "[-x"
         },
         {
          "h": "-10]"
         }
        ],
        "lab": "第 2 層"
       },
       {
        "c": [
         {
          "h": "-3x",
          "s": "new"
         },
         {
          "h": "-30",
          "s": "new"
         }
        ]
       },
       {
        "c": [
         "5x",
         {
          "h": "-3x",
          "s": "hl"
         },
         "-30",
         "=",
         {
          "h": "2x-30",
          "s": "new"
         }
        ],
        "lab": "合併"
       }
      ],
      "cap": "去中括號，再合併"
     },
     {
      "t": "m",
      "h": "=3x-2{5x-3x-30}"
     },
     {
      "t": "m",
      "h": "=3x-2{2x-30}"
     }
    ]
   },
   {
    "say": "最外層：負 2 乘進大括號。這裡超容易踩雷喔——負 2 乘負 30，是正 60，不是負 60。所以變成 3x 減 4x 加 60。",
    "tts": "最外層：負 2 乘進大括號。這裡超容易踩雷喔——負 2 乘負 30，是正 60，不是負 60。所以變成 3x 減 4x 加 60。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "-2",
          "c": "r",
          "to": [
           1,
           2
          ],
          "ac": "#d63a2f"
         },
         {
          "h": "{2x"
         },
         {
          "h": "-30}"
         }
        ],
        "lab": "第 3 層"
       },
       {
        "c": [
         {
          "h": "-4x",
          "s": "new"
         },
         {
          "h": "+60",
          "s": "new"
         }
        ],
        "note": "(−2)×(−30)=+60"
       }
      ],
      "cap": "負乘負得正"
     },
     {
      "t": "m",
      "h": "=3x-4x+60",
      "n": "去大括號"
     },
     {
      "t": "w",
      "h": "−2 乘 −30 寫成 −60：負負得正。"
     }
    ]
   },
   {
    "say": "最後合併：3x 減 4x 是負 x，答案就是負 x 加 60。",
    "tts": "最後合併：3x 減 4x 是負 x，答案就是負 x 加 60。",
    "add": [
     {
      "t": "m",
      "h": "=-x+60"
     },
     {
      "t": "a",
      "h": "-x+60"
     }
    ]
   },
   {
    "say": "驗算，代 x 等於 1。小括號：4 乘 1 是 4，3 乘 5 是 15，中括號是負 11，再乘 3 是負 33；大括號是 5 減 33，負 28；乘負 2 是 56，再加 3，等於 59。負 1 加 60，也是 59，正確！",
    "tts": "驗算，代 x 等於 1。小括號：4 乘 1 是 4，3 乘 5 是 15，中括號是負 11，再乘 3 是負 33；大括號是 5 減 33，負 28；乘負 2 是 56，再加 3，等於 59。負 1 加 60，也是 59，正確！",
    "add": [
     {
      "t": "fig",
      "k": "grid",
      "rows": [
       [
        "4(2·1−1)=4",
        "3(2+3·1)=15"
       ],
       [
        "3[4−15]=−33",
        null
       ],
       [
        "5−33=−28",
        null
       ],
       [
        "3−2×(−28)=59",
        null
       ]
      ],
      "hl": [
       {
        "at": [
         [
          3,
          0
         ]
        ],
        "c": "g",
        "l": "−1+60=59，一樣"
       }
      ],
      "cap": "代 x=1，由內而外算"
     },
     {
      "t": "c",
      "h": "x=1：原式=59，−1+60=59　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：括號由內而外剝；每剝一層就先合併，算式才不會越寫越長；負號乘進去，每一項都要變號。",
    "tts": "幫你抓重點：括號由內而外剝；每剝一層就先合併，算式才不會越寫越長；負號乘進去，每一項都要變號。",
    "add": [
     {
      "t": "r",
      "h": [
       "小括號 → 中括號 → 大括號",
       "每去一層就先合併同類項",
       "負數乘進括號，每一項都變號",
       "代 x=1 驗算"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "md",
  "tag": "乘除運算 (3)",
  "name": "帶分數係數的意思",
  "page": "D",
  "q": "下列關於 -2<span class=\"fr\"><span>2</span><span>7</span></span>x 的描述，何者正確？<br>(A) -2<span class=\"fr\"><span>2</span><span>7</span></span>x=2×<span class=\"fr\"><span>2</span><span>7</span></span>×x　(B) -2<span class=\"fr\"><span>2</span><span>7</span></span>x=-2+<span class=\"fr\"><span>2</span><span>7</span></span>x<br>(C) -2<span class=\"fr\"><span>2</span><span>7</span></span>x=(-2+<span class=\"fr\"><span>2</span><span>7</span></span>)x　(D) -2<span class=\"fr\"><span>2</span><span>7</span></span>x=(-2-<span class=\"fr\"><span>2</span><span>7</span></span>)x",
  "ans": "(D)",
  "steps": [
   {
    "say": "負二又七分之二 x，這個係數到底是多少？關鍵在帶分數：2 又七分之二，意思是「2 加七分之二」，不是 2 乘七分之二喔。",
    "tts": "負二又七分之二 x，這個係數到底是多少？關鍵在帶分數：2 又七分之二，意思是「2 加七分之二」，不是 2 乘七分之二喔。",
    "add": [
     {
      "t": "m",
      "h": "-2<span class=\"fr\"><span>2</span><span>7</span></span>x"
     },
     {
      "t": "k",
      "h": "帶分數 2<span class=\"fr\"><span>2</span><span>7</span></span> 的意思是 2+<span class=\"fr\"><span>2</span><span>7</span></span>，中間藏的是加號。"
     }
    ]
   },
   {
    "say": "負號是掛在整個帶分數前面的。所以負二又七分之二，等於負的括號 2 加七分之二，乘開就是負 2 減七分之二。",
    "tts": "負號是掛在整個帶分數前面的。所以負二又七分之二，等於負的括號 2 加七分之二，乘開就是負 2 減七分之二。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "-2<span class=\"fr\"><span>2</span><span>7</span></span>",
         "=",
         {
          "h": "-(2+<span class=\"fr\"><span>2</span><span>7</span></span>)",
          "s": "box"
         }
        ]
       },
       {
        "c": [
         "=",
         {
          "h": "-2",
          "s": "new"
         },
         {
          "h": "-<span class=\"fr\"><span>2</span><span>7</span></span>",
          "s": "new"
         }
        ],
        "lab": "負號分給兩項"
       }
      ],
      "cap": "負號要分給 2 跟 2/7 兩個人"
     },
     {
      "t": "m",
      "h": "-2<span class=\"fr\"><span>2</span><span>7</span></span>x=-(2+<span class=\"fr\"><span>2</span><span>7</span></span>)·x=(-2-<span class=\"fr\"><span>2</span><span>7</span></span>)·x"
     }
    ]
   },
   {
    "say": "用數線看更清楚：從 0 往左走 2 格到負 2，再往左走七分之二格，才是負二又七分之二。兩段都是往左，所以是減、減。",
    "tts": "用數線看更清楚：從 0 往左走 2 格到負 2，再往左走七分之二格，才是負二又七分之二。兩段都是往左，所以是減、減。",
    "add": [
     {
      "t": "fig",
      "k": "nl",
      "min": -3,
      "max": 0,
      "lab": [
       -3,
       -2,
       -1,
       0
      ],
      "mv": [
       {
        "a": 0,
        "b": -2,
        "l": "先走 2",
        "c": "r"
       },
       {
        "a": -2,
        "b": -2.2857,
        "l": "再走 2/7",
        "c": "b"
       }
      ],
      "cap": "兩段都往左走"
     },
     {
      "t": "m",
      "h": "數值約 −2.29"
     }
    ]
   },
   {
    "say": "一個一個看選項。A 把帶分數當成乘法，2 乘七分之二，錯；B 把 x 只黏在七分之二後面，又少了負號，錯；C 寫負 2 加七分之二，等於負七分之十二，不對。只有 D 正確。",
    "tts": "一個一個看選項。A 把帶分數當成乘法，2 乘七分之二，錯；B 把 x 只黏在七分之二後面，又少了負號，錯；C 寫負 2 加七分之二，等於負七分之十二，不對。只有 D 正確。",
    "add": [
     {
      "t": "fig",
      "k": "opt",
      "opts": [
       {
        "k": "A",
        "h": "2×<span class=\"fr\"><span>2</span><span>7</span></span>×x",
        "ok": false,
        "why": "帶分數不是乘法，也少了負號"
       },
       {
        "k": "B",
        "h": "-2+<span class=\"fr\"><span>2</span><span>7</span></span>x",
        "ok": false,
        "why": "x 沒乘到 −2，加號也錯"
       },
       {
        "k": "C",
        "h": "(-2+<span class=\"fr\"><span>2</span><span>7</span></span>)x",
        "ok": false,
        "why": "=−<span class=\"fr\"><span>12</span><span>7</span></span>x，負號只給了 2"
       },
       {
        "k": "D",
        "h": "(-2-<span class=\"fr\"><span>2</span><span>7</span></span>)x",
        "ok": true,
        "why": "=−<span class=\"fr\"><span>16</span><span>7</span></span>x"
       }
      ],
      "cap": "四個選項逐一檢查"
     },
     {
      "t": "a",
      "h": "(D)"
     }
    ]
   },
   {
    "say": "最常選錯的是 C。它只把負號給了 2，忘了七分之二也要一起變號。換成假分數就看得出來：D 是負七分之十六，C 只有負七分之十二。",
    "tts": "最常選錯的是 C。它只把負號給了 2，忘了七分之二也要一起變號。換成假分數就看得出來：D 是負七分之十六，C 只有負七分之十二。",
    "add": [
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "D",
        "h": [
         "-2-<span class=\"fr\"><span>2</span><span>7</span></span>=-<span class=\"fr\"><span>16</span><span>7</span></span>"
        ],
        "c": "g",
        "mk": "ok"
       },
       {
        "t": "C",
        "h": [
         "-2+<span class=\"fr\"><span>2</span><span>7</span></span>=-<span class=\"fr\"><span>12</span><span>7</span></span>"
        ],
        "c": "r",
        "mk": "no"
       }
      ],
      "cap": "化成假分數比一比"
     },
     {
      "t": "w",
      "h": "負帶分數拆開時，負號只給整數部分：−2<span class=\"fr\"><span>2</span><span>7</span></span> 寫成 −2+<span class=\"fr\"><span>2</span><span>7</span></span>。"
     }
    ]
   },
   {
    "say": "來一題類題，練習一下手感。負三又四分之一 y，拆開要寫成什麼？先自己算算看。……",
    "tts": "來一題類題，練習一下手感。負三又四分之一 y，拆開要寫成什麼？先自己算算看。……",
    "add": [
     {
      "t": "p",
      "h": "類題：-3<span class=\"fr\"><span>1</span><span>4</span></span>y=( ? )y"
     }
    ]
   },
   {
    "say": "負號給兩個人：負 3 減四分之一，也就是負四分之十三 y。",
    "tts": "負號給兩個人：負 3 減四分之一，也就是負四分之十三 y。",
    "add": [
     {
      "t": "m",
      "h": "-3<span class=\"fr\"><span>1</span><span>4</span></span>y=(-3-<span class=\"fr\"><span>1</span><span>4</span></span>)y=-<span class=\"fr\"><span>13</span><span>4</span></span>y"
     }
    ]
   },
   {
    "say": "幫你抓重點：帶分數中間藏著加號；前面有負號，要整包變號，兩項都減。",
    "tts": "幫你抓重點：帶分數中間藏著加號；前面有負號，要整包變號，兩項都減。",
    "add": [
     {
      "t": "r",
      "h": [
       "2<span class=\"fr\"><span>2</span><span>7</span></span>=2+<span class=\"fr\"><span>2</span><span>7</span></span>",
       "−2<span class=\"fr\"><span>2</span><span>7</span></span>=−2−<span class=\"fr\"><span>2</span><span>7</span></span>=−<span class=\"fr\"><span>16</span><span>7</span></span>",
       "不確定時，換成假分數比較"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "lei-1",
  "tag": "類題 (1)",
  "name": "線段的倍數關係",
  "page": "D",
  "q": "右圖中每一小段都相等，若 CD=x 公尺，則 AB=＿＿公尺。（AB 有 7 小段，CD 有 4 小段）",
  "ans": "<span class=\"fr\"><span>7</span><span>4</span></span>x 公尺",
  "steps": [
   {
    "say": "AB 跟 CD 長度不一樣，要怎麼用 x 表示 AB？重點是「每一小段都相等」。先數小段——AB 有 7 小段，CD 有 4 小段。",
    "tts": "AB 跟 CD 長度不一樣，要怎麼用 x 表示 AB？重點是「每一小段都相等」。先數小段——AB 有 7 小段，CD 有 4 小段。",
    "add": [
     {
      "t": "fig",
      "k": "seg",
      "bars": [
       {
        "l": "AB",
        "w": 7,
        "n": 7,
        "c": "b",
        "t": ""
       },
       {
        "l": "CD",
        "w": 4,
        "n": 4,
        "c": "g",
        "t": ""
       }
      ],
      "max": 7,
      "cap": "先數有幾小段"
     },
     {
      "t": "m",
      "h": "AB：7 小段，CD：4 小段"
     }
    ]
   },
   {
    "say": "CD 是 4 小段，等於 x 公尺。那 1 小段就是 x 除以 4，也就是x/4公尺。",
    "tts": "CD 是 4 小段，等於 x 公尺。那 1 小段就是 x 除以 4，也就是四分之 x公尺。",
    "add": [
     {
      "t": "fig",
      "k": "seg",
      "bars": [
       {
        "l": "CD",
        "w": 4,
        "n": 4,
        "c": "g",
        "t": "<span class=\"fr\"><span>x</span><span>4</span></span>"
       }
      ],
      "br": [
       {
        "bar": 0,
        "a": 0,
        "b": 4,
        "l": "x",
        "pos": "bot",
        "c": "g"
       }
      ],
      "max": 7,
      "cap": "4 小段合起來是 x"
     },
     {
      "t": "m",
      "h": "1 小段=x÷4=<span class=\"fr\"><span>x</span><span>4</span></span>（公尺）"
     },
     {
      "t": "k",
      "h": "先求「1 小段」，再乘段數：單位量 × 份數。"
     }
    ]
   },
   {
    "say": "AB 有 7 小段，所以 AB 等於 7 乘x/4，就是7/4 x公尺。",
    "tts": "AB 有 7 小段，所以 AB 等於 7 乘四分之 x，就是四分之七 x公尺。",
    "add": [
     {
      "t": "fig",
      "k": "seg",
      "bars": [
       {
        "l": "AB",
        "w": 7,
        "n": 7,
        "c": "b",
        "t": "<span class=\"fr\"><span>x</span><span>4</span></span>"
       }
      ],
      "br": [
       {
        "bar": 0,
        "a": 0,
        "b": 7,
        "l": "7×<span class=\"fr\"><span>x</span><span>4</span></span>=<span class=\"fr\"><span>7</span><span>4</span></span>x",
        "pos": "bot",
        "c": "b"
       }
      ],
      "max": 7,
      "cap": "7 小段"
     },
     {
      "t": "m",
      "h": "AB=7×<span class=\"fr\"><span>x</span><span>4</span></span>=<span class=\"fr\"><span>7</span><span>4</span></span>x（公尺）"
     },
     {
      "t": "a",
      "h": "<span class=\"fr\"><span>7</span><span>4</span></span>x 公尺"
     }
    ]
   },
   {
    "say": "有人會寫成4/7 x。分子分母放反了。檢查一下：AB 比 CD 長，答案一定要比 x 大；7/4大於 1，才合理。",
    "tts": "有人會寫成七分之四 x。分子分母放反了。檢查一下：AB 比 CD 長，答案一定要比 x 大；四分之七大於 1，才合理。",
    "add": [
     {
      "t": "w",
      "h": "寫成 <span class=\"fr\"><span>4</span><span>7</span></span>x：AB 比 CD 長，倍數要大於 1。"
     },
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "對",
        "h": [
         "<span class=\"fr\"><span>7</span><span>4</span></span>x",
         "比 x 大 ✓"
        ],
        "c": "g",
        "mk": "ok"
       },
       {
        "t": "錯",
        "h": [
         "<span class=\"fr\"><span>4</span><span>7</span></span>x",
         "比 x 小，不合理"
        ],
        "c": "r",
        "mk": "no"
       }
      ],
      "cap": "用長短檢查"
     }
    ]
   },
   {
    "say": "驗算：假設 x 等於 8 公尺，1 小段就是 2 公尺，AB 是 14 公尺；7/4乘 8，也是 14。",
    "tts": "驗算：假設 x 等於 8 公尺，1 小段就是 2 公尺，AB 是 14 公尺；四分之七乘 8，也是 14。",
    "add": [
     {
      "t": "c",
      "h": "x=8：1 小段=2，AB=14；<span class=\"fr\"><span>7</span><span>4</span></span>×8=14　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：每段相等的線段圖，先求一小段，再乘段數；最後用長短檢查倍數合不合理。",
    "tts": "幫你抓重點：每段相等的線段圖，先求一小段，再乘段數；最後用長短檢查倍數合不合理。",
    "add": [
     {
      "t": "r",
      "h": [
       "先數段數：AB 7 段、CD 4 段",
       "1 段=<span class=\"fr\"><span>x</span><span>4</span></span>",
       "AB=7 段=<span class=\"fr\"><span>7</span><span>4</span></span>x",
       "長的線段，倍數要大於 1"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "lei-2",
  "tag": "類題 (2)",
  "name": "倍數再乘倍數",
  "page": "D",
  "q": "承(1)，若 EF=<span class=\"fr\"><span>7</span><span>5</span></span>AB，則 EF=＿＿公尺。",
  "ans": "<span class=\"fr\"><span>49</span><span>20</span></span>x 公尺",
  "steps": [
   {
    "say": "EF 是 AB 的五分之七倍，而 AB 又是用 x 表示的——那 EF 呢？把上一題的 AB 直接代進來就好。",
    "tts": "EF 是 AB 的五分之七倍，而 AB 又是用 x 表示的——那 EF 呢？把上一題的 AB 直接代進來就好。",
    "add": [
     {
      "t": "fig",
      "k": "chain",
      "nodes": [
       {
        "h": "CD=x",
        "c": "g"
       },
       {
        "h": "AB",
        "c": "b",
        "sub": "<span class=\"fr\"><span>7</span><span>4</span></span>x"
       },
       {
        "h": "EF",
        "c": "o",
        "sub": "?"
       }
      ],
      "links": [
       {
        "l": "×<span class=\"fr\"><span>7</span><span>4</span></span>",
        "dir": "r",
        "c": "r"
       },
       {
        "l": "×<span class=\"fr\"><span>7</span><span>5</span></span>",
        "dir": "r",
        "c": "r"
       }
      ],
      "cap": "一路乘過去",
      "ft": null
     },
     {
      "t": "m",
      "h": "AB=<span class=\"fr\"><span>7</span><span>4</span></span>x",
      "n": "第 (1) 題"
     }
    ]
   },
   {
    "say": "EF 等於7/5乘以 AB，也就是7/5乘7/4 x。",
    "tts": "EF 等於五分之七乘以 AB，也就是五分之七乘四分之七 x。",
    "add": [
     {
      "t": "m",
      "h": "EF=<span class=\"fr\"><span>7</span><span>5</span></span>×<span class=\"fr\"><span>7</span><span>4</span></span>x",
      "n": "代入 AB"
     }
    ]
   },
   {
    "say": "分數相乘，分子乘分子、分母乘分母：7 乘 7 是 49，5 乘 4 是 20。答案是49/20 x公尺。",
    "tts": "分數相乘，分子乘分子、分母乘分母：7 乘 7 是 49，5 乘 4 是 20。答案是二十分之四十九 x公尺。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "<span class=\"fr\"><span>7</span><span>5</span></span>",
          "s": "hl"
         },
         "×",
         {
          "h": "<span class=\"fr\"><span>7</span><span>4</span></span>",
          "s": "hl"
         },
         "x"
        ]
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>7×7</span><span>5×4</span></span>",
          "s": "new"
         },
         "x"
        ]
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>49</span><span>20</span></span>x",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "分子乘分子、分母乘分母"
     },
     {
      "t": "m",
      "h": "=<span class=\"fr\"><span>49</span><span>20</span></span>x"
     },
     {
      "t": "a",
      "h": "<span class=\"fr\"><span>49</span><span>20</span></span>x 公尺"
     }
    ]
   },
   {
    "say": "別寫成7/5加7/4。「幾倍」是乘法，不是加法喔。",
    "tts": "別寫成五分之七加四分之七。「幾倍」是乘法，不是加法喔。",
    "add": [
     {
      "t": "w",
      "h": "倍數用加的：<span class=\"fr\"><span>7</span><span>5</span></span>+<span class=\"fr\"><span>7</span><span>4</span></span> 是錯的，「的幾倍」要用乘。"
     }
    ]
   },
   {
    "say": "驗算：一樣假設 x 等於 8，AB 是 14，EF 是 14 的五分之七，等於 19.6；49/20乘 8，也是 19.6。",
    "tts": "驗算：一樣假設 x 等於 8，AB 是 14，EF 是 14 的五分之七，等於 19.6；二十分之四十九乘 8，也是 19.6。",
    "add": [
     {
      "t": "c",
      "h": "x=8：AB=14，EF=<span class=\"fr\"><span>7</span><span>5</span></span>×14=19.6；<span class=\"fr\"><span>49</span><span>20</span></span>×8=19.6　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：「承上題」就是把上一題的結果代進來；倍數接倍數，一路相乘。",
    "tts": "幫你抓重點：「承上題」就是把上一題的結果代進來；倍數接倍數，一路相乘。",
    "add": [
     {
      "t": "r",
      "h": [
       "EF=<span class=\"fr\"><span>7</span><span>5</span></span>AB",
       "AB=<span class=\"fr\"><span>7</span><span>4</span></span>x 代入",
       "<span class=\"fr\"><span>7</span><span>5</span></span>×<span class=\"fr\"><span>7</span><span>4</span></span>=<span class=\"fr\"><span>49</span><span>20</span></span>"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "area-1",
  "tag": "面積問題 (1)",
  "name": "切成兩個三角形",
  "page": "D",
  "q": "如右圖，試以 x 表示鋪色部分的面積。（AB=4、D 到右下角=3、上邊=2x+5、BC=5x-12）",
  "ans": "<span class=\"fr\"><span>23</span><span>2</span></span>x-8",
  "steps": [
   {
    "say": "這個鋪色的四邊形，不是長方形、也不是梯形，面積要怎麼算？解題要訣：不常見的四邊形，先把它切開，切成我們會算的三角形。",
    "tts": "這個鋪色的四邊形，不是長方形、也不是梯形，面積要怎麼算？解題要訣：不常見的四邊形，先把它切開，切成我們會算的三角形。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 430 240",
      "parts": [
       {
        "s": "<path d=\"M40 40H378V200H40\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M368 40V50H378M368 200V190H378\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M40 40L40 200L248 200L378 80Z\" fill=\"#bfe9e4\" stroke=\"#1d2330\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><text x=\"40\" y=\"30\" text-anchor=\"middle\" class=\"k\">A</text><text x=\"26\" y=\"214\" text-anchor=\"middle\" class=\"k\">B</text><text x=\"250\" y=\"222\" text-anchor=\"middle\" class=\"k\">C</text><text x=\"394\" y=\"78\" text-anchor=\"middle\" class=\"k\">D</text><text x=\"210\" y=\"30\" text-anchor=\"middle\" class=\"b\">2x+5</text><text x=\"24\" y=\"126\" text-anchor=\"middle\" class=\"\">4</text><text x=\"394\" y=\"146\" text-anchor=\"middle\" class=\"\">3</text><text x=\"144\" y=\"226\" text-anchor=\"middle\" class=\"g\">5x−12</text>",
        "t": 0,
        "a": "a-fade"
       }
      ],
      "cap": "鋪色部分是四邊形 ABCD",
      "ft": null
     },
     {
      "t": "k",
      "h": "特殊四邊形求面積：連一條對角線，切成兩個三角形，再相加。"
     }
    ]
   },
   {
    "say": "連接 B 跟 D。這條對角線，把四邊形切成三角形 ABD，跟三角形 BCD。",
    "tts": "連接 B 跟 D。這條對角線，把四邊形切成三角形 ABD，跟三角形 BCD。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 430 240",
      "parts": [
       {
        "s": "<path d=\"M40 40H378V200H40\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M368 40V50H378M368 200V190H378\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M40 40L40 200L248 200L378 80Z\" fill=\"#bfe9e4\" stroke=\"#1d2330\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><text x=\"40\" y=\"30\" text-anchor=\"middle\" class=\"k\">A</text><text x=\"26\" y=\"214\" text-anchor=\"middle\" class=\"k\">B</text><text x=\"250\" y=\"222\" text-anchor=\"middle\" class=\"k\">C</text><text x=\"394\" y=\"78\" text-anchor=\"middle\" class=\"k\">D</text><text x=\"210\" y=\"30\" text-anchor=\"middle\" class=\"b\">2x+5</text><text x=\"24\" y=\"126\" text-anchor=\"middle\" class=\"\">4</text><text x=\"394\" y=\"146\" text-anchor=\"middle\" class=\"\">3</text><text x=\"144\" y=\"226\" text-anchor=\"middle\" class=\"g\">5x−12</text>",
        "t": 0,
        "a": "a-fade"
       },
       {
        "s": "<path d=\"M40 200L378 80\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-dasharray=\"7 6\"/>",
        "t": 0.9,
        "a": "a-fade"
       },
       {
        "s": "<text x=\"230\" y=\"128\" text-anchor=\"middle\" class=\"r\">連 BD</text>",
        "t": 1.4,
        "a": "a-fade"
       }
      ],
      "cap": "連接對角線 BD",
      "ft": null
     },
     {
      "t": "m",
      "h": "連接 BD",
      "n": "切成兩個三角形"
     }
    ]
   },
   {
    "say": "先看三角形 ABD。把 AB 當底，底是 4。高是 D 到 AB 的距離——就是橫的那一段，2x 加 5。面積是二分之一，乘 2x 加 5，再乘 4。",
    "tts": "先看三角形 ABD。把 AB 當底，底是 4。高是 D 到 AB 的距離——就是橫的那一段，2x 加 5。面積是二分之一，乘 2x 加 5，再乘 4。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 430 240",
      "parts": [
       {
        "s": "<path d=\"M40 40H378V200H40\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M368 40V50H378M368 200V190H378\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M40 40L40 200L248 200L378 80Z\" fill=\"#eef3f6\" stroke=\"#9aa6b2\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><text x=\"40\" y=\"30\" text-anchor=\"middle\" class=\"k\">A</text><text x=\"26\" y=\"214\" text-anchor=\"middle\" class=\"k\">B</text><text x=\"250\" y=\"222\" text-anchor=\"middle\" class=\"k\">C</text><text x=\"394\" y=\"78\" text-anchor=\"middle\" class=\"k\">D</text><text x=\"210\" y=\"30\" text-anchor=\"middle\" class=\"b\">2x+5</text><text x=\"24\" y=\"126\" text-anchor=\"middle\" class=\"\">4</text><text x=\"394\" y=\"146\" text-anchor=\"middle\" class=\"\">3</text><text x=\"144\" y=\"226\" text-anchor=\"middle\" class=\"g\">5x−12</text>",
        "t": 0,
        "a": "a-fade"
       },
       {
        "s": "<path d=\"M40 40L40 200L378 80Z\" fill=\"#cfe0ff\" stroke=\"#1f5fd1\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/>",
        "t": 0.6,
        "a": "a-fade"
       },
       {
        "s": "<path d=\"M40 80H378\" fill=\"none\" stroke=\"#1f5fd1\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-dasharray=\"6 5\" pathLength=\"1\"/>",
        "t": 1.4,
        "a": "a-draw"
       },
       {
        "s": "<text x=\"200\" y=\"100\" text-anchor=\"middle\" class=\"b\">高 = 2x+5</text><text x=\"58\" y=\"160\" text-anchor=\"start\" class=\"b\">底 4</text>",
        "t": 2.0,
        "a": "a-fade"
       }
      ],
      "cap": "△ABD：底 AB=4，高=2x+5",
      "ft": null
     },
     {
      "t": "m",
      "h": "△ABD=<span class=\"fr\"><span>1</span><span>2</span></span>·(2x+5)·4"
     }
    ]
   },
   {
    "say": "再看三角形 BCD。底是 BC，5x 減 12。高是 D 到底邊的距離，就是右邊那段 3。面積是二分之一，乘 5x 減 12，再乘 3。",
    "tts": "再看三角形 BCD。底是 BC，5x 減 12。高是 D 到底邊的距離，就是右邊那段 3。面積是二分之一，乘 5x 減 12，再乘 3。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 430 240",
      "parts": [
       {
        "s": "<path d=\"M40 40H378V200H40\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M368 40V50H378M368 200V190H378\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M40 40L40 200L248 200L378 80Z\" fill=\"#eef3f6\" stroke=\"#9aa6b2\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><text x=\"40\" y=\"30\" text-anchor=\"middle\" class=\"k\">A</text><text x=\"26\" y=\"214\" text-anchor=\"middle\" class=\"k\">B</text><text x=\"250\" y=\"222\" text-anchor=\"middle\" class=\"k\">C</text><text x=\"394\" y=\"78\" text-anchor=\"middle\" class=\"k\">D</text><text x=\"210\" y=\"30\" text-anchor=\"middle\" class=\"b\">2x+5</text><text x=\"24\" y=\"126\" text-anchor=\"middle\" class=\"\">4</text><text x=\"394\" y=\"146\" text-anchor=\"middle\" class=\"\">3</text><text x=\"144\" y=\"226\" text-anchor=\"middle\" class=\"g\">5x−12</text>",
        "t": 0,
        "a": "a-fade"
       },
       {
        "s": "<path d=\"M40 200L248 200L378 80Z\" fill=\"#cdeed8\" stroke=\"#17804a\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/>",
        "t": 0.6,
        "a": "a-fade"
       },
       {
        "s": "<path d=\"M378 80V200\" fill=\"none\" stroke=\"#17804a\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-dasharray=\"6 5\" pathLength=\"1\"/>",
        "t": 1.4,
        "a": "a-draw"
       },
       {
        "s": "<text x=\"300\" y=\"186\" text-anchor=\"middle\" class=\"g\">高 3</text><text x=\"144\" y=\"190\" text-anchor=\"middle\" class=\"g\">底 5x−12</text>",
        "t": 2.0,
        "a": "a-fade"
       }
      ],
      "cap": "△BCD：底 BC=5x−12，高=3",
      "ft": null
     },
     {
      "t": "m",
      "h": "△BCD=<span class=\"fr\"><span>1</span><span>2</span></span>·(5x-12)·3"
     }
    ]
   },
   {
    "say": "兩塊加起來。可以先把二分之一提出來嗎？可以，提出來比較好算：括號裡是 8x 加 20，再加 15x 減 36。",
    "tts": "兩塊加起來。可以先把二分之一提出來嗎？可以，提出來比較好算：括號裡是 8x 加 20，再加 15x 減 36。",
    "add": [
     {
      "t": "m",
      "h": "鋪色面積=<span class=\"fr\"><span>1</span><span>2</span></span>·(2x+5)·4+<span class=\"fr\"><span>1</span><span>2</span></span>·(5x-12)·3"
     },
     {
      "t": "m",
      "h": "=<span class=\"fr\"><span>1</span><span>2</span></span>(8x+20+15x-36)",
      "n": "提出 <span class=\"fr\"><span>1</span><span>2</span></span>，括號乘開"
     }
    ]
   },
   {
    "say": "括號裡合併：8x 加 15x 是 23x；20 減 36 是負 16。二分之一乘進去，得到23/2 x減 8。",
    "tts": "括號裡合併：8x 加 15x 是 23x；20 減 36 是負 16。二分之一乘進去，得到二分之二十三 x減 8。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "<span class=\"fr\"><span>1</span><span>2</span></span>",
         "(",
         {
          "h": "23x",
          "s": "new"
         },
         {
          "h": "-16",
          "s": "new"
         },
         ")"
        ]
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>23</span><span>2</span></span>x",
          "s": "new"
         },
         {
          "h": "-8",
          "s": "new"
         }
        ],
        "lab": "分配律"
       }
      ],
      "cap": "16 的一半是 8"
     },
     {
      "t": "m",
      "h": "=<span class=\"fr\"><span>1</span><span>2</span></span>(23x-16)"
     },
     {
      "t": "m",
      "h": "=<span class=\"fr\"><span>23</span><span>2</span></span>x-8"
     },
     {
      "t": "a",
      "h": "<span class=\"fr\"><span>23</span><span>2</span></span>x-8"
     }
    ]
   },
   {
    "say": "最常漏掉三角形的二分之一，或只乘到第一項。二分之一乘進括號，23x 跟負 16 兩項都要乘喔。",
    "tts": "最常漏掉三角形的二分之一，或只乘到第一項。二分之一乘進括號，23x 跟負 16 兩項都要乘喔。",
    "add": [
     {
      "t": "w",
      "h": "三角形面積忘了 ×<span class=\"fr\"><span>1</span><span>2</span></span>。"
     },
     {
      "t": "w",
      "h": "<span class=\"fr\"><span>1</span><span>2</span></span>(23x−16) 只乘到 23x，寫成 <span class=\"fr\"><span>23</span><span>2</span></span>x−16。"
     }
    ]
   },
   {
    "say": "幫你抓重點：怪形狀先切塊；三角形找好「底」跟「對應的高」；最後合併同類項。",
    "tts": "幫你抓重點：怪形狀先切塊；三角形找好「底」跟「對應的高」；最後合併同類項。",
    "add": [
     {
      "t": "r",
      "h": [
       "連對角線 BD，切成兩個三角形",
       "△ABD：底 4、高 2x+5",
       "△BCD：底 5x−12、高 3",
       "面積=<span class=\"fr\"><span>23</span><span>2</span></span>x−8"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "area-2",
  "tag": "面積問題 (2)",
  "name": "代入求值",
  "page": "D",
  "q": "承(1)，若 x=4，則鋪色部分的面積為何？",
  "ans": "38",
  "steps": [
   {
    "say": "上一題算出鋪色面積是23/2 x減 8。現在 x 等於 4，直接代進去就好嗎？對，代入求值。",
    "tts": "上一題算出鋪色面積是二分之二十三 x減 8。現在 x 等於 4，直接代進去就好嗎？對，代入求值。",
    "add": [
     {
      "t": "m",
      "h": "面積=<span class=\"fr\"><span>23</span><span>2</span></span>x-8"
     },
     {
      "t": "k",
      "h": "代入求值：把 x 換成數字，記得加括號或寫乘號。"
     }
    ]
   },
   {
    "say": "23/2乘 4，先約分，4 除以 2 是 2，所以是 23 乘 2，46。再減 8，等於 38。",
    "tts": "二分之二十三乘 4，先約分，4 除以 2 是 2，所以是 23 乘 2，46。再減 8，等於 38。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "<span class=\"fr\"><span>23</span><span>2</span></span>",
          "s": "hl"
         },
         "·",
         {
          "h": "4",
          "s": "hl"
         },
         "-8"
        ]
       },
       {
        "c": [
         "=23×2-8"
        ],
        "lab": "約分"
       },
       {
        "c": [
         "=46-8"
        ]
       },
       {
        "c": [
         {
          "h": "=38",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "先約分再乘"
     },
     {
      "t": "m",
      "h": "x=4 代入：<span class=\"fr\"><span>23</span><span>2</span></span>·4-8=46-8=38"
     },
     {
      "t": "a",
      "h": "38"
     }
    ]
   },
   {
    "say": "用圖再檢查一次。x 等於 4，上邊 2x 加 5 是 13，BC 是 5x 減 12，等於 8。三角形 ABD 是二分之一乘 13 乘 4，26；三角形 BCD 是二分之一乘 8 乘 3，12。加起來 38，對了！",
    "tts": "用圖再檢查一次。x 等於 4，上邊 2x 加 5 是 13，BC 是 5x 減 12，等於 8。三角形 ABD 是二分之一乘 13 乘 4，26；三角形 BCD 是二分之一乘 8 乘 3，12。加起來 38，對了！",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 430 240",
      "parts": [
       {
        "s": "<path d=\"M40 40H378V200H40\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M368 40V50H378M368 200V190H378\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M40 40L40 200L248 200L378 80Z\" fill=\"#bfe9e4\" stroke=\"#1d2330\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><text x=\"40\" y=\"30\" text-anchor=\"middle\" class=\"k\">A</text><text x=\"26\" y=\"214\" text-anchor=\"middle\" class=\"k\">B</text><text x=\"250\" y=\"222\" text-anchor=\"middle\" class=\"k\">C</text><text x=\"394\" y=\"78\" text-anchor=\"middle\" class=\"k\">D</text><text x=\"24\" y=\"126\" text-anchor=\"middle\" class=\"\">4</text><text x=\"394\" y=\"146\" text-anchor=\"middle\" class=\"\">3</text>",
        "t": 0,
        "a": "a-fade"
       },
       {
        "s": "<text x=\"210\" y=\"30\" text-anchor=\"middle\" class=\"b\">2x+5 = 13</text>",
        "t": 0.7,
        "a": "a-fade"
       },
       {
        "s": "<text x=\"144\" y=\"226\" text-anchor=\"middle\" class=\"g\">5x−12 = 8</text>",
        "t": 1.3,
        "a": "a-fade"
       },
       {
        "s": "<path d=\"M40 200L378 80\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-dasharray=\"7 6\"/>",
        "t": 1.8,
        "a": "a-fade"
       },
       {
        "s": "<text x=\"150\" y=\"110\" text-anchor=\"middle\" class=\"b k\">26</text><text x=\"250\" y=\"175\" text-anchor=\"middle\" class=\"g k\">12</text>",
        "t": 2.4,
        "a": "a-fade"
       }
      ],
      "cap": "x=4 時的實際長度",
      "ft": "26+12=38"
     },
     {
      "t": "c",
      "h": "△ABD=<span class=\"fr\"><span>1</span><span>2</span></span>×13×4=26，△BCD=<span class=\"fr\"><span>1</span><span>2</span></span>×8×3=12，26+12=38　✓"
     }
    ]
   },
   {
    "say": "先停下來想一想——x 可以等於 2 嗎？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "tts": "先停下來想一想——x 可以等於 2 嗎？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "add": [
     {
      "t": "p",
      "h": "想一想：x 可以等於 2 嗎？"
     }
    ]
   },
   {
    "say": "不行喔。x 等於 2 的話，BC 是 5 乘 2 減 12，負 2。長度不能是負的，所以 5x 減 12 要大於 0，x 至少要大於12/5。",
    "tts": "不行喔。x 等於 2 的話，BC 是 5 乘 2 減 12，負 2。長度不能是負的，所以 5x 減 12 要大於 0，x 至少要大於五分之十二。",
    "add": [
     {
      "t": "p",
      "h": "想一想解答：x=2 時 BC=−2，長度不能是負數，所以 x 要大於 <span class=\"fr\"><span>12</span><span>5</span></span>。"
     }
    ]
   },
   {
    "say": "幫你抓重點：先化簡、再代入，計算最輕鬆；也可以把邊長算出來，用圖驗算。",
    "tts": "幫你抓重點：先化簡、再代入，計算最輕鬆；也可以把邊長算出來，用圖驗算。",
    "add": [
     {
      "t": "r",
      "h": [
       "先化簡成 <span class=\"fr\"><span>23</span><span>2</span></span>x−8 再代入",
       "x=4 ⇒ 面積 38",
       "代入的值要讓每段長度都是正的"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "app1-1",
  "tag": "應用問題(1) 第(1)題",
  "name": "倍數鏈：往前乘",
  "page": "E",
  "q": "小喬連續三天看一本書，已知第一天看的頁數是第二天的 1<span class=\"fr\"><span>2</span><span>5</span></span> 倍，第二天看的頁數是第三天的 <span class=\"fr\"><span>5</span><span>6</span></span> 倍。<br>(1) 若第三天看了 a 頁，則第一天看了多少頁？",
  "ans": "<span class=\"fr\"><span>7</span><span>6</span></span>a 頁",
  "steps": [
   {
    "say": "第一天、第二天、第三天，誰是誰的幾倍，繞來繞去好亂？先把關係畫成一條箭頭鏈，一眼就清楚。",
    "tts": "第一天、第二天、第三天，誰是誰的幾倍，繞來繞去好亂？先把關係畫成一條箭頭鏈，一眼就清楚。",
    "add": [
     {
      "t": "m",
      "h": "第一天＝第二天×1<span class=\"fr\"><span>2</span><span>5</span></span>　第二天＝第三天×<span class=\"fr\"><span>5</span><span>6</span></span>"
     },
     {
      "t": "k",
      "h": "「A 是 B 的 k 倍」⇒ A＝B×k。誰是「的」前面那個，誰就是被乘的。"
     }
    ]
   },
   {
    "say": "第一天是第二天的一又五分之二倍，所以從第二天乘一又五分之二，得到第一天；第二天是第三天的六分之五倍，從第三天乘六分之五，得到第二天。箭頭都從後面指向前面。",
    "tts": "第一天是第二天的一又五分之二倍，所以從第二天乘一又五分之二，得到第一天；第二天是第三天的六分之五倍，從第三天乘六分之五，得到第二天。箭頭都從後面指向前面。",
    "add": [
     {
      "t": "fig",
      "k": "chain",
      "nodes": [
       {
        "h": "第一天",
        "c": "o"
       },
       {
        "h": "第二天",
        "c": "b"
       },
       {
        "h": "第三天",
        "c": "g"
       }
      ],
      "links": [
       {
        "l": "×1<span class=\"fr\"><span>2</span><span>5</span></span>",
        "dir": "l",
        "c": "r"
       },
       {
        "l": "×<span class=\"fr\"><span>5</span><span>6</span></span>",
        "dir": "l",
        "c": "r"
       }
      ],
      "cap": "箭頭從「的」後面那一天，指向前面那一天",
      "ft": null
     }
    ]
   },
   {
    "say": "第三天看了 a 頁。往前一格：第二天是 a 乘5/6，也就是5/6 a頁。",
    "tts": "第三天看了 a 頁。往前一格：第二天是 a 乘六分之五，也就是六分之五 a頁。",
    "add": [
     {
      "t": "fig",
      "k": "chain",
      "nodes": [
       {
        "h": "第一天",
        "c": "o"
       },
       {
        "h": "第二天",
        "c": "b",
        "sub": "<span class=\"fr\"><span>5</span><span>6</span></span>a"
       },
       {
        "h": "第三天",
        "c": "g",
        "sub": "a 頁"
       }
      ],
      "links": [
       {
        "l": "×1<span class=\"fr\"><span>2</span><span>5</span></span>",
        "dir": "l",
        "c": "r"
       },
       {
        "l": "×<span class=\"fr\"><span>5</span><span>6</span></span>",
        "dir": "l",
        "c": "r"
       }
      ],
      "cap": "從第三天出發",
      "ft": null
     },
     {
      "t": "m",
      "h": "第二天：<span class=\"fr\"><span>5</span><span>6</span></span>a（頁）"
     }
    ]
   },
   {
    "say": "再往前一格：第一天是5/6 a，乘一又五分之二。帶分數要先化成假分數7/5，再乘。",
    "tts": "再往前一格：第一天是六分之五 a，乘一又五分之二。帶分數要先化成假分數五分之七，再乘。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "<span class=\"fr\"><span>5</span><span>6</span></span>a",
         "×",
         {
          "h": "1<span class=\"fr\"><span>2</span><span>5</span></span>",
          "s": "hl"
         }
        ]
       },
       {
        "c": [
         "=",
         "<span class=\"fr\"><span>5</span><span>6</span></span>a",
         "×",
         {
          "h": "<span class=\"fr\"><span>7</span><span>5</span></span>",
          "s": "new"
         }
        ],
        "lab": "化假分數"
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>5×7</span><span>6×5</span></span>a",
          "s": "new"
         }
        ],
        "lab": "5 約掉"
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>7</span><span>6</span></span>a",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "帶分數先變假分數"
     },
     {
      "t": "m",
      "h": "第一天：<span class=\"fr\"><span>5</span><span>6</span></span>a·1<span class=\"fr\"><span>2</span><span>5</span></span>=<span class=\"fr\"><span>5</span><span>6</span></span>a·<span class=\"fr\"><span>7</span><span>5</span></span>=<span class=\"fr\"><span>7</span><span>6</span></span>a（頁）"
     },
     {
      "t": "a",
      "h": "<span class=\"fr\"><span>7</span><span>6</span></span>a 頁"
     }
    ]
   },
   {
    "say": "驗算：假設第三天看 60 頁，第二天是 60 的六分之五，50 頁；第一天是 50 的五分之七，70 頁。7/6乘 60，也是 70。",
    "tts": "驗算：假設第三天看 60 頁，第二天是 60 的六分之五，50 頁；第一天是 50 的五分之七，70 頁。六分之七乘 60，也是 70。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "",
       "第三天",
       "第二天",
       "第一天"
      ],
      "rows": [
       [
        "a=60",
        "60",
        "50",
        "70"
       ],
       [
        "公式",
        "a",
        "<span class=\"fr\"><span>5</span><span>6</span></span>a=50",
        "<span class=\"fr\"><span>7</span><span>6</span></span>a=70"
       ]
      ],
      "mk": [
       "",
       "ok"
      ],
      "cap": "代 a=60"
     },
     {
      "t": "c",
      "h": "a=60：第一天=<span class=\"fr\"><span>7</span><span>6</span></span>×60=70　✓"
     }
    ]
   },
   {
    "say": "常見錯誤是把 1 又五分之二當成 1 乘五分之二，算出1/3 a。帶分數中間藏的是加號喔。",
    "tts": "常見錯誤是把 1 又五分之二當成 1 乘五分之二，算出三分之一 a。帶分數中間藏的是加號喔。",
    "add": [
     {
      "t": "w",
      "h": "1<span class=\"fr\"><span>2</span><span>5</span></span> 當成 1×<span class=\"fr\"><span>2</span><span>5</span></span>：要先化成 <span class=\"fr\"><span>7</span><span>5</span></span>。"
     }
    ]
   },
   {
    "say": "幫你抓重點：先畫箭頭鏈；知道後面的，往前就是乘倍數。",
    "tts": "幫你抓重點：先畫箭頭鏈；知道後面的，往前就是乘倍數。",
    "add": [
     {
      "t": "r",
      "h": [
       "A 是 B 的 k 倍 ⇒ A＝B×k",
       "第二天=<span class=\"fr\"><span>5</span><span>6</span></span>a",
       "第一天=<span class=\"fr\"><span>5</span><span>6</span></span>a×<span class=\"fr\"><span>7</span><span>5</span></span>=<span class=\"fr\"><span>7</span><span>6</span></span>a"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "app1-2",
  "tag": "應用問題(1) 第(2)題",
  "name": "倍數鏈：往回除",
  "page": "E",
  "q": "小喬連續三天看一本書，已知第一天看的頁數是第二天的 1<span class=\"fr\"><span>2</span><span>5</span></span> 倍，第二天看的頁數是第三天的 <span class=\"fr\"><span>5</span><span>6</span></span> 倍。<br>(2) 若第一天看了 b 頁，則第三天看了多少頁？",
  "ans": "<span class=\"fr\"><span>6</span><span>7</span></span>b 頁",
  "steps": [
   {
    "say": "這次反過來，知道的是第一天，b 頁。沿著箭頭往回走，要做什麼運算？乘的反方向，就是除。",
    "tts": "這次反過來，知道的是第一天，b 頁。沿著箭頭往回走，要做什麼運算？乘的反方向，就是除。",
    "add": [
     {
      "t": "fig",
      "k": "chain",
      "nodes": [
       {
        "h": "第一天",
        "c": "o",
        "sub": "b 頁"
       },
       {
        "h": "第二天",
        "c": "b"
       },
       {
        "h": "第三天",
        "c": "g"
       }
      ],
      "links": [
       {
        "l": "÷1<span class=\"fr\"><span>2</span><span>5</span></span>",
        "dir": "r",
        "c": "r"
       },
       {
        "l": "÷<span class=\"fr\"><span>5</span><span>6</span></span>",
        "dir": "r",
        "c": "r"
       }
      ],
      "cap": "反著走，乘變成除",
      "ft": null
     },
     {
      "t": "k",
      "h": "第一天＝第二天×<span class=\"fr\"><span>7</span><span>5</span></span> ⇒ 第二天＝第一天÷<span class=\"fr\"><span>7</span><span>5</span></span>。"
     }
    ]
   },
   {
    "say": "第二天等於 b 除以一又五分之二。除以7/5，就是乘它的倒數5/7，所以第二天是5/7 b頁。",
    "tts": "第二天等於 b 除以一又五分之二。除以五分之七，就是乘它的倒數七分之五，所以第二天是七分之五 b頁。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "b",
         "÷",
         {
          "h": "1<span class=\"fr\"><span>2</span><span>5</span></span>",
          "s": "hl"
         }
        ]
       },
       {
        "c": [
         "=b",
         "÷",
         {
          "h": "<span class=\"fr\"><span>7</span><span>5</span></span>",
          "s": "new"
         }
        ]
       },
       {
        "c": [
         "=b",
         "×",
         {
          "h": "<span class=\"fr\"><span>5</span><span>7</span></span>",
          "s": "new"
         }
        ],
        "lab": "乘倒數"
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>5</span><span>7</span></span>b",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "除以分數＝乘倒數"
     },
     {
      "t": "m",
      "h": "第二天：b÷1<span class=\"fr\"><span>2</span><span>5</span></span>=<span class=\"fr\"><span>5</span><span>7</span></span>b（頁）"
     }
    ]
   },
   {
    "say": "第三天等於第二天除以5/6，也就是5/7 b乘6/5。5 約掉，剩下6/7 b頁。",
    "tts": "第三天等於第二天除以六分之五，也就是七分之五 b乘五分之六。5 約掉，剩下七分之六 b頁。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "<span class=\"fr\"><span>5</span><span>7</span></span>b",
         "÷",
         {
          "h": "<span class=\"fr\"><span>5</span><span>6</span></span>",
          "s": "hl"
         }
        ]
       },
       {
        "c": [
         "=",
         "<span class=\"fr\"><span>5</span><span>7</span></span>b",
         "×",
         {
          "h": "<span class=\"fr\"><span>6</span><span>5</span></span>",
          "s": "new"
         }
        ],
        "lab": "乘倒數"
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>6</span><span>7</span></span>b",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "5 跟 5 約掉"
     },
     {
      "t": "m",
      "h": "第三天：<span class=\"fr\"><span>5</span><span>7</span></span>b÷<span class=\"fr\"><span>5</span><span>6</span></span>=<span class=\"fr\"><span>6</span><span>7</span></span>b（頁）"
     },
     {
      "t": "a",
      "h": "<span class=\"fr\"><span>6</span><span>7</span></span>b 頁"
     }
    ]
   },
   {
    "say": "很多人往回走還是用乘的，算出第二天是7/5 b。你想想看——第一天是第二天的一點四倍，第一天比較多，第二天當然要比 b 少才對。",
    "tts": "很多人往回走還是用乘的，算出第二天是五分之七 b。你想想看——第一天是第二天的一點四倍，第一天比較多，第二天當然要比 b 少才對。",
    "add": [
     {
      "t": "w",
      "h": "往回走還用乘：第二天寫成 <span class=\"fr\"><span>7</span><span>5</span></span>b，比第一天還多，不合理。"
     },
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "對",
        "h": [
         "第二天=<span class=\"fr\"><span>5</span><span>7</span></span>b",
         "比 b 少 ✓"
        ],
        "c": "g",
        "mk": "ok"
       },
       {
        "t": "錯",
        "h": [
         "第二天=<span class=\"fr\"><span>7</span><span>5</span></span>b",
         "比 b 多 ✗"
        ],
        "c": "r",
        "mk": "no"
       }
      ],
      "cap": "用大小檢查方向"
     }
    ]
   },
   {
    "say": "驗算：第一天看 70 頁，第二天 50 頁，第三天 60 頁——跟上一題的數字一模一樣。6/7乘 70，正好是 60。",
    "tts": "驗算：第一天看 70 頁，第二天 50 頁，第三天 60 頁——跟上一題的數字一模一樣。七分之六乘 70，正好是 60。",
    "add": [
     {
      "t": "c",
      "h": "b=70：第二天=50，第三天=60；<span class=\"fr\"><span>6</span><span>7</span></span>×70=60　✓"
     }
    ]
   },
   {
    "say": "先停下來想一想——三天裡面，哪一天看得最多？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "tts": "先停下來想一想——三天裡面，哪一天看得最多？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "add": [
     {
      "t": "p",
      "h": "想一想：三天裡面，哪一天看得最多？"
     }
    ]
   },
   {
    "say": "用第三天當 1 來比：第二天是六分之五，第一天是六分之七。所以第一天最多、第二天最少。",
    "tts": "用第三天當 1 來比：第二天是六分之五，第一天是六分之七。所以第一天最多、第二天最少。",
    "add": [
     {
      "t": "p",
      "h": "想一想解答：以第三天為 1，第二天 <span class=\"fr\"><span>5</span><span>6</span></span>、第一天 <span class=\"fr\"><span>7</span><span>6</span></span>，第一天最多。"
     }
    ]
   },
   {
    "say": "幫你抓重點：順著箭頭用乘，逆著箭頭用除；除以分數，就是乘倒數。",
    "tts": "幫你抓重點：順著箭頭用乘，逆著箭頭用除；除以分數，就是乘倒數。",
    "add": [
     {
      "t": "r",
      "h": [
       "逆著箭頭 ⇒ 用除",
       "第二天=b÷<span class=\"fr\"><span>7</span><span>5</span></span>=<span class=\"fr\"><span>5</span><span>7</span></span>b",
       "第三天=<span class=\"fr\"><span>5</span><span>7</span></span>b÷<span class=\"fr\"><span>5</span><span>6</span></span>=<span class=\"fr\"><span>6</span><span>7</span></span>b"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "app2-1",
  "tag": "應用問題(2) 第(1)題",
  "name": "已知女生求男生",
  "page": "E",
  "q": "健康國中招收七年級科學社成員，其中女生的人數是男生人數的 <span class=\"fr\"><span>2</span><span>5</span></span> 倍。若女生人數為 x 人，請問：（以 x 表示）<br>(1) 科學社七年級成員中，男生人數有多少人？",
  "ans": "<span class=\"fr\"><span>5</span><span>2</span></span>x 人",
  "steps": [
   {
    "say": "女生是男生的五分之二倍，女生是 x 人，男生呢？先畫線段圖：男生切成 5 份，女生就占其中 2 份。",
    "tts": "女生是男生的五分之二倍，女生是 x 人，男生呢？先畫線段圖：男生切成 5 份，女生就占其中 2 份。",
    "add": [
     {
      "t": "fig",
      "k": "seg",
      "bars": [
       {
        "l": "男生",
        "w": 5,
        "n": 5,
        "c": "b",
        "t": ""
       },
       {
        "l": "女生",
        "w": 2,
        "n": 2,
        "c": "p",
        "t": ""
       }
      ],
      "max": 5,
      "cap": "女生＝男生的 <span class=\"fr\"><span>2</span><span>5</span></span>"
     },
     {
      "t": "m",
      "h": "女生＝男生×<span class=\"fr\"><span>2</span><span>5</span></span>"
     }
    ]
   },
   {
    "say": "女生 2 份是 x 人，所以 1 份是 x 除以 2，x/2人。男生有 5 份，就是5/2 x人。",
    "tts": "女生 2 份是 x 人，所以 1 份是 x 除以 2，二分之 x人。男生有 5 份，就是二分之五 x人。",
    "add": [
     {
      "t": "fig",
      "k": "seg",
      "bars": [
       {
        "l": "男生",
        "w": 5,
        "n": 5,
        "c": "b",
        "t": "<span class=\"fr\"><span>x</span><span>2</span></span>"
       },
       {
        "l": "女生",
        "w": 2,
        "n": 2,
        "c": "p",
        "t": "<span class=\"fr\"><span>x</span><span>2</span></span>"
       }
      ],
      "br": [
       {
        "bar": 1,
        "a": 0,
        "b": 2,
        "l": "x",
        "pos": "bot",
        "c": "p"
       },
       {
        "bar": 0,
        "a": 0,
        "b": 5,
        "l": "5 份＝<span class=\"fr\"><span>5</span><span>2</span></span>x",
        "pos": "top",
        "c": "b"
       }
      ],
      "max": 5,
      "cap": "1 份＝<span class=\"fr\"><span>x</span><span>2</span></span>"
     },
     {
      "t": "m",
      "h": "1 份＝<span class=\"fr\"><span>x</span><span>2</span></span>，男生＝5 份＝<span class=\"fr\"><span>5</span><span>2</span></span>x"
     }
    ]
   },
   {
    "say": "用算式寫：男生乘2/5等於 x，所以男生等於 x 除以2/5，也就是 x 乘5/2。",
    "tts": "用算式寫：男生乘五分之二等於 x，所以男生等於 x 除以五分之二，也就是 x 乘二分之五。",
    "add": [
     {
      "t": "m",
      "h": "男生＝x÷<span class=\"fr\"><span>2</span><span>5</span></span>=x×<span class=\"fr\"><span>5</span><span>2</span></span>=<span class=\"fr\"><span>5</span><span>2</span></span>x（人）",
      "n": "除以分數＝乘倒數"
     },
     {
      "t": "a",
      "h": "<span class=\"fr\"><span>5</span><span>2</span></span>x 人"
     }
    ]
   },
   {
    "say": "最常見的錯，是直接寫 x 乘2/5。可是女生只有男生的五分之二，男生一定比女生多，答案要比 x 大才對。",
    "tts": "最常見的錯，是直接寫 x 乘五分之二。可是女生只有男生的五分之二，男生一定比女生多，答案要比 x 大才對。",
    "add": [
     {
      "t": "w",
      "h": "寫成 <span class=\"fr\"><span>2</span><span>5</span></span>x：男生比女生多，倍數要大於 1。"
     },
     {
      "t": "k",
      "h": "判斷乘或除：「已知的是誰」——已知「的」前面那個，就要用除。"
     }
    ]
   },
   {
    "say": "驗算：女生 10 人，男生就是 25 人；25 的五分之二是 10，對上了。",
    "tts": "驗算：女生 10 人，男生就是 25 人；25 的五分之二是 10，對上了。",
    "add": [
     {
      "t": "c",
      "h": "x=10：男生=<span class=\"fr\"><span>5</span><span>2</span></span>×10=25，25×<span class=\"fr\"><span>2</span><span>5</span></span>=10　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：畫線段圖分份數；先求 1 份，再乘份數。",
    "tts": "幫你抓重點：畫線段圖分份數；先求 1 份，再乘份數。",
    "add": [
     {
      "t": "r",
      "h": [
       "男生 5 份、女生 2 份",
       "1 份＝<span class=\"fr\"><span>x</span><span>2</span></span>",
       "男生＝<span class=\"fr\"><span>5</span><span>2</span></span>x"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "app2-2",
  "tag": "應用問題(2) 第(2)題",
  "name": "男生比女生多幾人",
  "page": "E",
  "q": "健康國中招收七年級科學社成員，其中女生的人數是男生人數的 <span class=\"fr\"><span>2</span><span>5</span></span> 倍。若女生人數為 x 人，請問：（以 x 表示）<br>(2) 科學社七年級成員中，男生人數比女生多幾人？",
  "ans": "<span class=\"fr\"><span>3</span><span>2</span></span>x 人",
  "steps": [
   {
    "say": "「多幾人」要用什麼算？多幾人，就是相減：男生人數減女生人數。",
    "tts": "「多幾人」要用什麼算？多幾人，就是相減：男生人數減女生人數。",
    "add": [
     {
      "t": "m",
      "h": "男生−女生",
      "n": "「多幾人」用減法"
     }
    ]
   },
   {
    "say": "男生是5/2 x，女生是 x。看線段圖，男生比女生多出 3 份，每份x/2，多3/2 x人。",
    "tts": "男生是二分之五 x，女生是 x。看線段圖，男生比女生多出 3 份，每份二分之 x，多二分之三 x人。",
    "add": [
     {
      "t": "fig",
      "k": "seg",
      "bars": [
       {
        "l": "男生",
        "w": 5,
        "n": 5,
        "c": "b",
        "t": "<span class=\"fr\"><span>x</span><span>2</span></span>"
       },
       {
        "l": "女生",
        "w": 2,
        "n": 2,
        "c": "p",
        "t": "<span class=\"fr\"><span>x</span><span>2</span></span>",
        "ex": [
         {
          "a": 2,
          "b": 5,
          "l": "多 3 份",
          "kind": "add",
          "c": "r"
         }
        ]
       }
      ],
      "max": 5,
      "cap": "男生多出 3 份"
     },
     {
      "t": "m",
      "h": "<span class=\"fr\"><span>5</span><span>2</span></span>x-x"
     }
    ]
   },
   {
    "say": "用算式合併同類項：x 的係數是 1，別忘了把 x 看成 1x。5/2減 1，等於3/2。",
    "tts": "用算式合併同類項：x 的係數是 1，別忘了把 x 看成 1x。二分之五減 1，等於二分之三。",
    "add": [
     {
      "t": "m",
      "h": "=(<span class=\"fr\"><span>5</span><span>2</span></span>-1)x=<span class=\"fr\"><span>3</span><span>2</span></span>x（人）",
      "n": "同類項合併"
     },
     {
      "t": "a",
      "h": "<span class=\"fr\"><span>3</span><span>2</span></span>x 人"
     },
     {
      "t": "w",
      "h": "<span class=\"fr\"><span>5</span><span>2</span></span>x−x 寫成 <span class=\"fr\"><span>5</span><span>2</span></span>：x 的係數是 1，減完還要留著 x。"
     }
    ]
   },
   {
    "say": "驗算：女生 10 人、男生 25 人，多 15 人；3/2乘 10，也是 15。",
    "tts": "驗算：女生 10 人、男生 25 人，多 15 人；二分之三乘 10，也是 15。",
    "add": [
     {
      "t": "c",
      "h": "x=10：25−10=15，<span class=\"fr\"><span>3</span><span>2</span></span>×10=15　✓"
     }
    ]
   },
   {
    "say": "來一題類題，練習一下手感。如果改問「女生比男生少幾人」呢？先自己算算看。……",
    "tts": "來一題類題，練習一下手感。如果改問「女生比男生少幾人」呢？先自己算算看。……",
    "add": [
     {
      "t": "p",
      "h": "類題：女生比男生少幾人？"
     }
    ]
   },
   {
    "say": "少幾人一樣是大減小，男生減女生，答案還是二分之三 x 人。",
    "tts": "少幾人一樣是大減小，男生減女生，答案還是二分之三 x 人。",
    "add": [
     {
      "t": "m",
      "h": "男生−女生=<span class=\"fr\"><span>3</span><span>2</span></span>x（人）"
     }
    ]
   },
   {
    "say": "幫你抓重點：多幾人、少幾人，都是大的減小的；x 就是 1x。",
    "tts": "幫你抓重點：多幾人、少幾人，都是大的減小的；x 就是 1x。",
    "add": [
     {
      "t": "r",
      "h": [
       "多幾人＝大−小",
       "<span class=\"fr\"><span>5</span><span>2</span></span>x−x=<span class=\"fr\"><span>3</span><span>2</span></span>x",
       "單獨的 x 係數是 1"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "app3-1",
  "tag": "應用問題(3) 第(1)題",
  "name": "總分÷平均＝人數",
  "page": "E",
  "q": "七年一班學生數學段考平均成績為 70 分，七年二班學生數學段考平均成績為 60 分。若將七年一班所有學生的數學段考分數加總，全班總分為 y 分，同樣將七年二班所有學生的數學段考分數加總，全班總分也為 y 分，請問：<br>(1) 七年一班有多少位學生？（以 y 表示）",
  "ans": "<span class=\"fr\"><span>y</span><span>70</span></span> 位",
  "steps": [
   {
    "say": "只知道總分跟平均，怎麼求人數？先記住平均的意思：平均分數，等於總分除以人數。",
    "tts": "只知道總分跟平均，怎麼求人數？先記住平均的意思：平均分數，等於總分除以人數。",
    "add": [
     {
      "t": "k",
      "h": "平均＝總分÷人數　⇒　人數＝總分÷平均。"
     },
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "總分",
       "人數",
       "平均"
      ],
      "rows": [
       [
        "700",
        "10",
        "70"
       ],
       [
        "y",
        "?",
        "70"
       ]
      ],
      "hc": 1,
      "cap": "三個量，知道兩個就能求第三個"
     }
    ]
   },
   {
    "say": "舉個數字感受一下：總分 700 分、平均 70 分，人數就是 700 除以 70，10 個人。換成 y，人數就是 y 除以 70。",
    "tts": "舉個數字感受一下：總分 700 分、平均 70 分，人數就是 700 除以 70，10 個人。換成 y，人數就是 y 除以 70。",
    "add": [
     {
      "t": "m",
      "h": "一班人數＝y÷70=<span class=\"fr\"><span>y</span><span>70</span></span>（位）"
     },
     {
      "t": "a",
      "h": "<span class=\"fr\"><span>y</span><span>70</span></span> 位"
     }
    ]
   },
   {
    "say": "別寫成 70y。70y 是「70 個人、每人 y 分」的總分，意思完全不一樣。",
    "tts": "別寫成 70y。70y 是「70 個人、每人 y 分」的總分，意思完全不一樣。",
    "add": [
     {
      "t": "w",
      "h": "寫成 70y 或 <span class=\"fr\"><span>70</span><span>y</span></span>：人數＝總分÷平均，y 在分子。"
     },
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "對",
        "h": [
         "人數=<span class=\"fr\"><span>y</span><span>70</span></span>"
        ],
        "c": "g",
        "mk": "ok"
       },
       {
        "t": "錯",
        "h": [
         "70y",
         "那是總分的算法"
        ],
        "c": "r",
        "mk": "no"
       },
       {
        "t": "錯",
        "h": [
         "<span class=\"fr\"><span>70</span><span>y</span></span>",
         "分子分母放反"
        ],
        "c": "r",
        "mk": "no"
       }
      ],
      "cap": "三種寫法比一比"
     }
    ]
   },
   {
    "say": "幫你抓重點：人數等於總分除以平均。",
    "tts": "幫你抓重點：人數等於總分除以平均。",
    "add": [
     {
      "t": "r",
      "h": [
       "平均＝總分÷人數",
       "人數＝總分÷平均＝<span class=\"fr\"><span>y</span><span>70</span></span>"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "app3-2",
  "tag": "應用問題(3) 第(2)題",
  "name": "合併後的平均",
  "page": "E",
  "q": "七年一班學生數學段考平均成績為 70 分，七年二班學生數學段考平均成績為 60 分。若將七年一班所有學生的數學段考分數加總，全班總分為 y 分，同樣將七年二班所有學生的數學段考分數加總，全班總分也為 y 分，請問：<br>(2) 將兩班的數學成績合併計算後，兩班數學段考的平均成績為多少分？",
  "ans": "<span class=\"fr\"><span>840</span><span>13</span></span> 分",
  "steps": [
   {
    "say": "一班平均 70、二班平均 60，合起來平均是 65 嗎？先別急著說是喔。合併平均，要用「全部總分」除以「全部人數」。",
    "tts": "一班平均 70、二班平均 60，合起來平均是 65 嗎？先別急著說是喔。合併平均，要用「全部總分」除以「全部人數」。",
    "add": [
     {
      "t": "k",
      "h": "合併平均＝（總分合計）÷（人數合計），不能直接把兩個平均相加除以 2。"
     },
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "",
       "總分",
       "平均",
       "人數"
      ],
      "rows": [
       [
        "一班",
        "y",
        "70",
        "<span class=\"fr\"><span>y</span><span>70</span></span>"
       ],
       [
        "二班",
        "y",
        "60",
        "<span class=\"fr\"><span>y</span><span>60</span></span>"
       ],
       [
        "合計",
        "2y",
        "?",
        "<span class=\"fr\"><span>y</span><span>70</span></span>+<span class=\"fr\"><span>y</span><span>60</span></span>"
       ]
      ],
      "hc": 3,
      "cap": "把兩班的總分、人數都加起來"
     }
    ]
   },
   {
    "say": "總分合計是 y 加 y，2y。人數合計是y/70加y/60。",
    "tts": "總分合計是 y 加 y，2y。人數合計是七十分之 y加六十分之 y。",
    "add": [
     {
      "t": "m",
      "h": "(y+y)÷(<span class=\"fr\"><span>y</span><span>70</span></span>+<span class=\"fr\"><span>y</span><span>60</span></span>)"
     }
    ]
   },
   {
    "say": "人數相加要通分。70 跟 60 的最小公倍數是 420，y/70變6y/420，y/60變7y/420，加起來是13y/420。",
    "tts": "人數相加要通分。70 跟 60 的最小公倍數是 420，七十分之 y變四百二十分之 6y，六十分之 y變四百二十分之 7y，加起來是四百二十分之 13y。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "<span class=\"fr\"><span>y</span><span>70</span></span>",
          "b": "×6"
         },
         "+",
         {
          "h": "<span class=\"fr\"><span>y</span><span>60</span></span>",
          "b": "×7"
         }
        ]
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>6y</span><span>420</span></span>",
          "s": "new"
         },
         "+",
         {
          "h": "<span class=\"fr\"><span>7y</span><span>420</span></span>",
          "s": "new"
         }
        ],
        "lab": "通分"
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>13y</span><span>420</span></span>",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "70=7×10、60=6×10，公倍數 420"
     },
     {
      "t": "m",
      "h": "=2y÷(<span class=\"fr\"><span>6y</span><span>420</span></span>+<span class=\"fr\"><span>7y</span><span>420</span></span>)=2y÷<span class=\"fr\"><span>13y</span><span>420</span></span>"
     }
    ]
   },
   {
    "say": "2y 除以13y/420，就是 2y 乘420/13y。y 跟 y 約掉，2 乘 420 是 840，答案是840/13分。",
    "tts": "2y 除以四百二十分之 13y，就是 2y 乘13y 分之 420。y 跟 y 約掉，2 乘 420 是 840，答案是十三分之八百四十分。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "2y",
         "×",
         {
          "h": "<span class=\"fr\"><span>420</span><span>13y</span></span>",
          "s": "new"
         }
        ],
        "lab": "乘倒數"
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>2×420</span><span>13</span></span>",
          "s": "new"
         }
        ],
        "lab": "y 約掉"
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>840</span><span>13</span></span>",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "y 會被約掉"
     },
     {
      "t": "m",
      "h": "=2y×<span class=\"fr\"><span>420</span><span>13y</span></span>=<span class=\"fr\"><span>840</span><span>13</span></span>（分）"
     },
     {
      "t": "a",
      "h": "<span class=\"fr\"><span>840</span><span>13</span></span> 分"
     }
    ]
   },
   {
    "say": "840/13大約是 64.6 分，比 65 少一點。為什麼不是剛好 65？因為總分一樣時，平均低的二班人比較多，把平均往下拉了。",
    "tts": "十三分之八百四十大約是 64.6 分，比 65 少一點。為什麼不是剛好 65？因為總分一樣時，平均低的二班人比較多，把平均往下拉了。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "",
       "人數比"
      ],
      "rows": [
       [
        "一班",
        "<span class=\"fr\"><span>y</span><span>70</span></span>→ 6 份"
       ],
       [
        "二班",
        "<span class=\"fr\"><span>y</span><span>60</span></span>→ 7 份"
       ]
      ],
      "mk": [
       "",
       "ok"
      ],
      "cap": "二班人比較多"
     },
     {
      "t": "w",
      "h": "直接算 (70+60)÷2=65：兩班人數不同，不能這樣平均。"
     }
    ]
   },
   {
    "say": "驗算：假設 y 等於 4200，一班 60 人、二班 70 人，總分 8400 除以 130 人，等於840/13。",
    "tts": "驗算：假設 y 等於 4200，一班 60 人、二班 70 人，總分 8400 除以 130 人，等於十三分之八百四十。",
    "add": [
     {
      "t": "c",
      "h": "y=4200：8400÷(60+70)=<span class=\"fr\"><span>8400</span><span>130</span></span>=<span class=\"fr\"><span>840</span><span>13</span></span>　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：合併平均，一律用總分合計除以人數合計。",
    "tts": "幫你抓重點：合併平均，一律用總分合計除以人數合計。",
    "add": [
     {
      "t": "r",
      "h": [
       "人數＝總分÷平均",
       "合併平均＝2y÷<span class=\"fr\"><span>13y</span><span>420</span></span>",
       "答案 <span class=\"fr\"><span>840</span><span>13</span></span> 分，約 64.6",
       "人數不同，不能直接平均兩個平均"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "dig-1",
  "tag": "數值表示法 (1)",
  "name": "二位數怎麼寫",
  "page": "E",
  "q": "有一個二位數，其十位數字是個位數字的 2 倍少 1，若個位數字為 a，則：（以 a 表示）<br>(1) 此二位數如何表示？",
  "ans": "21a-10",
  "steps": [
   {
    "say": "十位是 2a 減 1、個位是 a，這個二位數可以直接寫成「2a 減 1、a」並排嗎？不行喔！並排寫，會變成乘法。要用位值來表示。",
    "tts": "十位是 2a 減 1、個位是 a，這個二位數可以直接寫成「2a 減 1、a」並排嗎？不行喔！並排寫，會變成乘法。要用位值來表示。",
    "add": [
     {
      "t": "k",
      "h": "二位數＝10×十位數字＋個位數字。例：53＝10×5＋3。"
     }
    ]
   },
   {
    "say": "先寫十位數字。「是個位數字的 2 倍少 1」——2 倍是 2a，少 1 是減 1，十位數字是 2a 減 1。",
    "tts": "先寫十位數字。「是個位數字的 2 倍少 1」——2 倍是 2a，少 1 是減 1，十位數字是 2a 減 1。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "",
       "十位",
       "個位"
      ],
      "rows": [
       [
        "數字",
        "2a−1",
        "a"
       ],
       [
        "位值",
        "×10",
        "×1"
       ]
      ],
      "hc": 1,
      "cap": "位值表"
     },
     {
      "t": "m",
      "h": "個位數字：a　十位數字：2a-1"
     }
    ]
   },
   {
    "say": "十位數字乘 10，再加個位數字：10 乘括號 2a 減 1，再加 a，等於 20a 減 10 加 a，合併是 21a 減 10。",
    "tts": "十位數字乘 10，再加個位數字：10 乘括號 2a 減 1，再加 a，等於 20a 減 10 加 a，合併是 21a 減 10。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "10",
          "c": "r",
          "to": [
           1,
           2
          ],
          "ac": "#d63a2f"
         },
         {
          "h": "(2a"
         },
         {
          "h": "-1)"
         },
         "+a"
        ]
       },
       {
        "c": [
         "=",
         {
          "h": "20a",
          "s": "new"
         },
         {
          "h": "-10",
          "s": "new"
         },
         "+a"
        ]
       },
       {
        "c": [
         "=",
         {
          "h": "21a-10",
          "s": "new"
         }
        ]
       }
      ],
      "cap": "十位要乘 10"
     },
     {
      "t": "m",
      "h": "此二位數＝10(2a-1)+a=21a-10"
     },
     {
      "t": "a",
      "h": "21a-10"
     }
    ]
   },
   {
    "say": "最常見的錯是忘了乘 10，寫成 2a 減 1 加 a。那只是兩個數字加起來，不是這個二位數。",
    "tts": "最常見的錯是忘了乘 10，寫成 2a 減 1 加 a。那只是兩個數字加起來，不是這個二位數。",
    "add": [
     {
      "t": "w",
      "h": "寫成 (2a−1)+a：忘了十位要 ×10。"
     }
    ]
   },
   {
    "say": "驗算：a 等於 3，十位是 5，這個數是 53；21 乘 3 減 10，也是 53。",
    "tts": "驗算：a 等於 3，十位是 5，這個數是 53；21 乘 3 減 10，也是 53。",
    "add": [
     {
      "t": "c",
      "h": "a=3：十位 5，二位數 53；21×3−10=53　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：二位數等於 10 乘十位加個位；十位數字是一包，要加括號。",
    "tts": "幫你抓重點：二位數等於 10 乘十位加個位；十位數字是一包，要加括號。",
    "add": [
     {
      "t": "r",
      "h": [
       "二位數＝10×十位＋個位",
       "十位＝2a−1，個位＝a",
       "10(2a−1)+a=21a−10"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "dig-2",
  "tag": "數值表示法 (2)",
  "name": "對調十位與個位",
  "page": "E",
  "q": "有一個二位數，其十位數字是個位數字的 2 倍少 1，若個位數字為 a，則：（以 a 表示）<br>(2) 將十位數字與個位數字對調後，所得的新數如何表示？",
  "ans": "12a-1",
  "steps": [
   {
    "say": "十位跟個位對調，新的數字要怎麼寫？先把位值表重新排好：新的十位變成 a，新的個位變成 2a 減 1。",
    "tts": "十位跟個位對調，新的數字要怎麼寫？先把位值表重新排好：新的十位變成 a，新的個位變成 2a 減 1。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "",
       "十位",
       "個位"
      ],
      "rows": [
       [
        "原數",
        "2a−1",
        "a"
       ],
       [
        "新數",
        "a",
        "2a−1"
       ]
      ],
      "hc": 0,
      "cap": "兩個數字交換位置"
     },
     {
      "t": "m",
      "h": "新十位數字：a　新個位數字：2a-1"
     }
    ]
   },
   {
    "say": "一樣用位值：10 乘 a，加上 2a 減 1，等於 12a 減 1。",
    "tts": "一樣用位值：10 乘 a，加上 2a 減 1，等於 12a 減 1。",
    "add": [
     {
      "t": "m",
      "h": "新數＝10a+(2a-1)=12a-1"
     },
     {
      "t": "a",
      "h": "12a-1"
     }
    ]
   },
   {
    "say": "別把 10 乘到錯的數字上。對調後，乘 10 的是 a，不是 2a 減 1 喔。",
    "tts": "別把 10 乘到錯的數字上。對調後，乘 10 的是 a，不是 2a 減 1 喔。",
    "add": [
     {
      "t": "w",
      "h": "對調後還是寫 10(2a−1)：要乘 10 的是新的十位 a。"
     }
    ]
   },
   {
    "say": "驗算：a 等於 3，原數 53，對調變 35；12 乘 3 減 1，正好 35。",
    "tts": "驗算：a 等於 3，原數 53，對調變 35；12 乘 3 減 1，正好 35。",
    "add": [
     {
      "t": "c",
      "h": "a=3：53 對調成 35；12×3−1=35　✓"
     }
    ]
   },
   {
    "say": "先停下來想一想——a 可以是哪些數？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "tts": "先停下來想一想——a 可以是哪些數？……想好了嗎？需要多一點時間的話，可以先按暫停喔。",
    "add": [
     {
      "t": "p",
      "h": "想一想：a 可以是哪些數？"
     }
    ]
   },
   {
    "say": "十位數字 2a 減 1 要在 1 到 9 之間，所以 a 只能是 1 到 5。新數的十位是 a，也不能是 0。",
    "tts": "十位數字 2a 減 1 要在 1 到 9 之間，所以 a 只能是 1 到 5。新數的十位是 a，也不能是 0。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "a",
       "1",
       "2",
       "3",
       "4",
       "5"
      ],
      "rows": [
       [
        "原數",
        "11",
        "32",
        "53",
        "74",
        "95"
       ],
       [
        "新數",
        "11",
        "23",
        "35",
        "47",
        "59"
       ]
      ],
      "cap": "a＝1～5 都可以"
     },
     {
      "t": "p",
      "h": "想一想解答：2a−1≤9 ⇒ a≤5，所以 a＝1、2、3、4、5。"
     }
    ]
   },
   {
    "say": "幫你抓重點：對調後，重新看清楚誰在十位，再用 10 乘十位加個位。",
    "tts": "幫你抓重點：對調後，重新看清楚誰在十位，再用 10 乘十位加個位。",
    "add": [
     {
      "t": "r",
      "h": [
       "新數：十位 a、個位 2a−1",
       "10a+(2a−1)=12a−1"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "dig-3",
  "tag": "數值表示法 (3)",
  "name": "原數減新數",
  "page": "E",
  "q": "有一個二位數，其十位數字是個位數字的 2 倍少 1，若個位數字為 a，則：（以 a 表示）<br>(3) 若原數比新數大，則兩數的差為多少？",
  "ans": "9a-9",
  "steps": [
   {
    "say": "原數比新數大，差要怎麼寫？大的減小的：原數減新數。原數是 21a 減 10，新數是 12a 減 1。",
    "tts": "原數比新數大，差要怎麼寫？大的減小的：原數減新數。原數是 21a 減 10，新數是 12a 減 1。",
    "add": [
     {
      "t": "m",
      "h": "(21a-10)-(12a-1)",
      "n": "原數−新數"
     }
    ]
   },
   {
    "say": "減號後面是整個新數，要加括號，去括號時每一項都變號。負 12a 減 1 的括號拿掉，變成負 12a 加 1。",
    "tts": "減號後面是整個新數，要加括號，去括號時每一項都變號。負 12a 減 1 的括號拿掉，變成負 12a 加 1。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         "(21a-10)",
         {
          "h": "-",
          "c": "r"
         },
         {
          "h": "(12a-1)",
          "s": "box"
         }
        ]
       },
       {
        "c": [
         "=21a-10",
         {
          "h": "-12a",
          "s": "new"
         },
         {
          "h": "+1",
          "s": "new"
         }
        ],
        "lab": "去括號"
       },
       {
        "c": [
         "=",
         {
          "h": "9a-9",
          "s": "new"
         }
        ],
        "lab": "合併"
       }
      ],
      "cap": "減號後面整包變號"
     },
     {
      "t": "m",
      "h": "=21a-10-12a+1=9a-9"
     },
     {
      "t": "a",
      "h": "9a-9"
     }
    ]
   },
   {
    "say": "常錯：只變第一項，寫成 21a 減 10 減 12a 減 1，得到 9a 減 11。",
    "tts": "常錯：只變第一項，寫成 21a 減 10 減 12a 減 1，得到 9a 減 11。",
    "add": [
     {
      "t": "w",
      "h": "−(12a−1) 寫成 −12a−1：括號裡的 −1 也要變號。"
     }
    ]
   },
   {
    "say": "驗算：a 等於 3，原數 53、新數 35，差 18；9 乘 3 減 9，也是 18。",
    "tts": "驗算：a 等於 3，原數 53、新數 35，差 18；9 乘 3 減 9，也是 18。",
    "add": [
     {
      "t": "c",
      "h": "a=3：53−35=18；9×3−9=18　✓"
     }
    ]
   },
   {
    "say": "有個小發現：二位數跟它對調後的數，差一定是 9 的倍數。這題的差 9a 減 9，可以寫成 9 乘括號 a 減 1。",
    "tts": "有個小發現：二位數跟它對調後的數，差一定是 9 的倍數。這題的差 9a 減 9，可以寫成 9 乘括號 a 減 1。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "a",
       "2",
       "3",
       "4",
       "5"
      ],
      "rows": [
       [
        "原數−新數",
        "32−23=9",
        "53−35=18",
        "74−47=27",
        "95−59=36"
       ]
      ],
      "cap": "差都是 9 的倍數"
     },
     {
      "t": "p",
      "h": "9a−9=9(a−1)，一定是 9 的倍數。"
     }
    ]
   },
   {
    "say": "幫你抓重點：大減小；減一整包要加括號、每一項變號。",
    "tts": "幫你抓重點：大減小；減一整包要加括號、每一項變號。",
    "add": [
     {
      "t": "r",
      "h": [
       "差＝原數−新數",
       "(21a−10)−(12a−1)=9a−9",
       "減號後面的括號，每一項都變號"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q17",
  "tag": "第 17 題",
  "name": "找出化簡的錯誤步驟",
  "page": "F",
  "q": "阿鋒化簡 <span class=\"fr\"><span>2a-1</span><span>3</span></span>-<span class=\"fr\"><span>3-a</span><span>2</span></span> 的過程如下：<br><span class=\"fr\"><span>2a-1</span><span>3</span></span>-<span class=\"fr\"><span>3-a</span><span>2</span></span>=2(2a-1)-3(3-a)……步驟一<br>=4a-2-9-3a……步驟二<br>=a-11……步驟三<br>(A) 步驟一開始發生錯誤　(B) 步驟二開始發生錯誤　(C) 步驟三發生錯誤　(D) 計算過程完全無誤",
  "ans": "(A)",
  "steps": [
   {
    "say": "步驟一，阿鋒直接把分母去掉了——這樣可以嗎？先想清楚：這是「化簡代數式」，不是「解方程式」喔。",
    "tts": "步驟一，阿鋒直接把分母去掉了——這樣可以嗎？先想清楚：這是「化簡代數式」，不是「解方程式」喔。",
    "add": [
     {
      "t": "m",
      "h": "<span class=\"fr\"><span>2a-1</span><span>3</span></span>-<span class=\"fr\"><span>3-a</span><span>2</span></span>=2(2a-1)-3(3-a)",
      "n": "步驟一"
     },
     {
      "t": "k",
      "h": "解方程式可以兩邊同乘公分母；化簡代數式不能乘，只能通分，分母要留著。"
     }
    ]
   },
   {
    "say": "方程式有等號，兩邊同乘 6，天平還是平衡。可是代數式只有一邊，你把它乘 6，整個值就變成原來的 6 倍了。",
    "tts": "方程式有等號，兩邊同乘 6，天平還是平衡。可是代數式只有一邊，你把它乘 6，整個值就變成原來的 6 倍了。",
    "add": [
     {
      "t": "fig",
      "k": "cmp",
      "cards": [
       {
        "t": "方程式",
        "h": [
         "兩邊同乘 6",
         "等號仍成立"
        ],
        "c": "g",
        "mk": "ok"
       },
       {
        "t": "代數式",
        "h": [
         "自己乘 6",
         "值變成 6 倍"
        ],
        "c": "r",
        "mk": "no"
       }
      ],
      "cap": "有等號才能兩邊同乘"
     },
     {
      "t": "w",
      "h": "化簡代數式時乘公分母去分母：值會變。"
     }
    ]
   },
   {
    "say": "正確做法是通分：分子寫成 2 乘括號 2a 減 1，減 3 乘括號 3 減 a，分母 6 要留著。所以步驟一就錯了。",
    "tts": "正確做法是通分：分子寫成 2 乘括號 2a 減 1，減 3 乘括號 3 減 a，分母 6 要留著。所以步驟一就錯了。",
    "add": [
     {
      "t": "fig",
      "k": "eq",
      "rows": [
       {
        "c": [
         {
          "h": "<span class=\"fr\"><span>2a-1</span><span>3</span></span>",
          "b": "×2"
         },
         "-",
         {
          "h": "<span class=\"fr\"><span>3-a</span><span>2</span></span>",
          "b": "×3"
         }
        ]
       },
       {
        "c": [
         "=",
         {
          "h": "<span class=\"fr\"><span>2(2a-1)-3(3-a)</span><span>6</span></span>",
          "s": "new"
         }
        ],
        "lab": "通分"
       }
      ],
      "cap": "分母 6 留著"
     },
     {
      "t": "m",
      "h": "正確：=<span class=\"fr\"><span>2(2a-1)-3(3-a)</span><span>6</span></span>"
     }
    ]
   },
   {
    "say": "而且步驟二也有問題：負 3 乘負 a，應該是正 3a，阿鋒寫成負 3a。不過題目問「從哪一步開始」出錯——第一個錯在步驟一。",
    "tts": "而且步驟二也有問題：負 3 乘負 a，應該是正 3a，阿鋒寫成負 3a。不過題目問「從哪一步開始」出錯——第一個錯在步驟一。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "步驟",
       "做了什麼",
       "對錯"
      ],
      "rows": [
       [
        "一",
        "乘 6 去分母",
        "錯"
       ],
       [
        "二",
        "−3×(−a) 寫成 −3a",
        "也錯"
       ],
       [
        "三",
        "合併",
        "照錯的算"
       ]
      ],
      "mk": [
       "no",
       "no",
       ""
      ],
      "cap": "最早出錯的是步驟一"
     },
     {
      "t": "a",
      "h": "(A)"
     }
    ]
   },
   {
    "say": "正確答案應該是：分子 4a 減 2 減 9 加 3a，等於 7a 減 11，答案是(7a−11)/6。",
    "tts": "正確答案應該是：分子 4a 減 2 減 9 加 3a，等於 7a 減 11，答案是六分之 7a 減 11。",
    "add": [
     {
      "t": "m",
      "h": "=<span class=\"fr\"><span>4a-2-9+3a</span><span>6</span></span>=<span class=\"fr\"><span>7a-11</span><span>6</span></span>"
     },
     {
      "t": "c",
      "h": "代 a=1：<span class=\"fr\"><span>1</span><span>3</span></span>−1=−<span class=\"fr\"><span>2</span><span>3</span></span>；<span class=\"fr\"><span>-4</span><span>6</span></span>=−<span class=\"fr\"><span>2</span><span>3</span></span>　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：看到「化簡」就不能乘公分母；去括號時負負得正。",
    "tts": "幫你抓重點：看到「化簡」就不能乘公分母；去括號時負負得正。",
    "add": [
     {
      "t": "r",
      "h": [
       "化簡：通分，分母留著",
       "解方程式：才可以兩邊同乘",
       "−3(3−a)=−9+3a",
       "正解 <span class=\"fr\"><span>7a-11</span><span>6</span></span>"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "q20",
  "tag": "第 20 題",
  "name": "直角圖形的周長",
  "page": "F",
  "q": "已知右圖中所有的角都是直角，則下列何者可表示此圖形的周長？（圖中標示 2x+3、30−3x、12−x、3x−6）<br>(A) x+39　(B) 2x+18　(C) 2x+78　(D) 3x+39",
  "ans": "(C)",
  "steps": [
   {
    "say": "這個階梯形，右邊跟下面的長度都沒標，周長怎麼算？所有角都是直角時，有一個超好用的技巧——把邊「推出去」，補成一個長方形。",
    "tts": "這個階梯形，右邊跟下面的長度都沒標，周長怎麼算？所有角都是直角時，有一個超好用的技巧——把邊「推出去」，補成一個長方形。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 360 290",
      "parts": [
       {
        "s": "<path d=\"M60 260V200H150V40H290V260Z\" fill=\"#fff3d6\" stroke=\"#1d2330\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><text x=\"220\" y=\"30\" text-anchor=\"middle\" class=\"b\">2x+3</text><text x=\"144\" y=\"125\" text-anchor=\"end\" class=\"g\">30−3x</text><text x=\"105\" y=\"192\" text-anchor=\"middle\" class=\"b\">12−x</text><text x=\"54\" y=\"236\" text-anchor=\"end\" class=\"g\">3x−6</text>",
        "t": 0,
        "a": "a-fade"
       }
      ],
      "cap": "所有角都是直角",
      "ft": null
     },
     {
      "t": "k",
      "h": "全部是直角的圖形：周長＝補成的長方形周長＝2×(長＋寬)。"
     }
    ]
   },
   {
    "say": "把橫的邊往上推：12 減 x 推上去，跟 2x 加 3 接起來，就是整個寬，等於底下那條長邊。寬是 x 加 15。",
    "tts": "把橫的邊往上推：12 減 x 推上去，跟 2x 加 3 接起來，就是整個寬，等於底下那條長邊。寬是 x 加 15。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 360 290",
      "parts": [
       {
        "s": "<path d=\"M60 260V200H150V40H290V260Z\" fill=\"#fff3d6\" stroke=\"#9aa6b2\" stroke-width=\"2\" stroke-linejoin=\"round\"/><text x=\"220\" y=\"30\" text-anchor=\"middle\" class=\"b\">2x+3</text><text x=\"144\" y=\"125\" text-anchor=\"end\" class=\"g\">30−3x</text><text x=\"105\" y=\"192\" text-anchor=\"middle\" class=\"b\">12−x</text><text x=\"54\" y=\"236\" text-anchor=\"end\" class=\"g\">3x−6</text>",
        "t": 0,
        "a": "a-fade"
       },
       {
        "s": "<path d=\"M60 200H150\" fill=\"none\" stroke=\"#1f5fd1\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M150 40H290\" fill=\"none\" stroke=\"#1f5fd1\" stroke-width=\"5\" stroke-linejoin=\"round\"/>",
        "t": 0.6,
        "a": "a-fade"
       },
       {
        "s": "<path d=\"M60 40H150\" fill=\"none\" stroke=\"#1f5fd1\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-dasharray=\"6 5\" pathLength=\"1\"/>",
        "t": 1.2,
        "a": "a-draw"
       },
       {
        "s": "<path d=\"M60 260H290\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"5\" stroke-linejoin=\"round\"/>",
        "t": 2.0,
        "a": "a-fade"
       },
       {
        "s": "<text x=\"175\" y=\"284\" text-anchor=\"middle\" class=\"r\">寬 =(12−x)+(2x+3)= x+15</text>",
        "t": 2.4,
        "a": "a-fade"
       }
      ],
      "cap": "上面兩段橫邊，合起來等於底邊",
      "ft": null
     },
     {
      "t": "m",
      "h": "寬＝(12-x)+(2x+3)=x+15"
     }
    ]
   },
   {
    "say": "直的邊也一樣：30 減 3x 跟 3x 減 6 疊起來，就是右邊整條。高是 24，x 剛好消掉。",
    "tts": "直的邊也一樣：30 減 3x 跟 3x 減 6 疊起來，就是右邊整條。高是 24，x 剛好消掉。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 360 290",
      "parts": [
       {
        "s": "<path d=\"M60 260V200H150V40H290V260Z\" fill=\"#fff3d6\" stroke=\"#9aa6b2\" stroke-width=\"2\" stroke-linejoin=\"round\"/><text x=\"220\" y=\"30\" text-anchor=\"middle\" class=\"b\">2x+3</text><text x=\"144\" y=\"125\" text-anchor=\"end\" class=\"g\">30−3x</text><text x=\"105\" y=\"192\" text-anchor=\"middle\" class=\"b\">12−x</text><text x=\"54\" y=\"236\" text-anchor=\"end\" class=\"g\">3x−6</text>",
        "t": 0,
        "a": "a-fade"
       },
       {
        "s": "<path d=\"M60 260V200\" fill=\"none\" stroke=\"#17804a\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M150 200V40\" fill=\"none\" stroke=\"#17804a\" stroke-width=\"5\" stroke-linejoin=\"round\"/>",
        "t": 0.6,
        "a": "a-fade"
       },
       {
        "s": "<path d=\"M290 40V260\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"5\" stroke-linejoin=\"round\"/>",
        "t": 1.4,
        "a": "a-fade"
       },
       {
        "s": "<text x=\"298\" y=\"150\" text-anchor=\"start\" class=\"r\">高 = 24</text>",
        "t": 1.9,
        "a": "a-fade"
       }
      ],
      "cap": "左邊兩段直邊，合起來等於右邊",
      "ft": null
     },
     {
      "t": "m",
      "h": "高＝(30-3x)+(3x-6)=24"
     }
    ]
   },
   {
    "say": "所以周長就等於這個長方形的周長：2 乘 24，加 2 乘括號 x 加 15，等於 48 加 2x 加 30，也就是 2x 加 78。",
    "tts": "所以周長就等於這個長方形的周長：2 乘 24，加 2 乘括號 x 加 15，等於 48 加 2x 加 30，也就是 2x 加 78。",
    "add": [
     {
      "t": "fig",
      "k": "svg",
      "vb": "0 0 360 290",
      "parts": [
       {
        "s": "<path d=\"M60 260V200H150V40H290V260Z\" fill=\"#fff3d6\" stroke=\"#1d2330\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>",
        "t": 0,
        "a": "a-fade"
       },
       {
        "s": "<path d=\"M60 40H290V260H60Z\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-dasharray=\"8 6\" pathLength=\"1\"/>",
        "t": 0.6,
        "a": "a-draw"
       },
       {
        "s": "<text x=\"175\" y=\"284\" text-anchor=\"middle\" class=\"r\">x+15</text><text x=\"298\" y=\"150\" text-anchor=\"start\" class=\"r\">24</text>",
        "t": 1.5,
        "a": "a-fade"
       }
      ],
      "cap": "周長＝補成的長方形周長",
      "ft": null
     },
     {
      "t": "m",
      "h": "周長=2(30-3x+3x-6)+2(12-x+2x+3)"
     },
     {
      "t": "m",
      "h": "=2×24+2(x+15)=2x+78"
     },
     {
      "t": "a",
      "h": "(C)"
     }
    ]
   },
   {
    "say": "最常見的錯，是只把看得到的四個數字加起來。那樣右邊跟底邊都沒算到，周長會少一大截。",
    "tts": "最常見的錯，是只把看得到的四個數字加起來。那樣右邊跟底邊都沒算到，周長會少一大截。",
    "add": [
     {
      "t": "w",
      "h": "只加圖上標的 4 段：漏掉右邊與底邊。"
     }
    ]
   },
   {
    "say": "驗算：x 等於 6，四段是 15、12、6、12。寬 21、高 24，周長 2 乘 45，90；2 乘 6 加 78，也是 90。",
    "tts": "驗算：x 等於 6，四段是 15、12、6、12。寬 21、高 24，周長 2 乘 45，90；2 乘 6 加 78，也是 90。",
    "add": [
     {
      "t": "c",
      "h": "x=6：寬 6+15=21，高 24，周長 2×(21+24)=90；2×6+78=90　✓"
     }
    ]
   },
   {
    "say": "幫你抓重點：全是直角的階梯形，邊推出去補成長方形；周長＝2 乘括號長加寬。",
    "tts": "幫你抓重點：全是直角的階梯形，邊推出去補成長方形；周長＝2 乘括號長加寬。",
    "add": [
     {
      "t": "r",
      "h": [
       "橫邊推上去：寬＝x+15",
       "直邊推出去：高＝24",
       "周長＝2(24+x+15)=2x+78"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "jj1",
  "tag": "精熟提升區 第 1 題",
  "name": "奇數與偶數",
  "page": "F",
  "q": "若 a 為奇數，那麼下列何者是偶數？　(A) a+3　(B) a<sup>3</sup>　(C) 4a-5　(D) 5a+6",
  "ans": "(A)",
  "steps": [
   {
    "say": "a 是奇數，哪一個會變成偶數？記住三條規則就好：奇加奇是偶，奇乘奇還是奇，偶數乘任何整數都是偶。",
    "tts": "a 是奇數，哪一個會變成偶數？記住三條規則就好：奇加奇是偶，奇乘奇還是奇，偶數乘任何整數都是偶。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "運算",
       "結果"
      ],
      "rows": [
       [
        "奇＋奇",
        "偶"
       ],
       [
        "奇＋偶",
        "奇"
       ],
       [
        "奇×奇",
        "奇"
       ],
       [
        "偶×任何整數",
        "偶"
       ]
      ],
      "cap": "奇偶規則"
     },
     {
      "t": "k",
      "h": "奇數＋奇數＝偶數；奇數＋偶數＝奇數；奇數×奇數＝奇數。"
     }
    ]
   },
   {
    "say": "A：a 加 3，奇數加奇數，是偶數。B：a 的三次方，奇乘奇乘奇，還是奇數。C：4a 是偶數，減 5 變奇數。D：5a 是奇數，加 6 還是奇數。",
    "tts": "A：a 加 3，奇數加奇數，是偶數。B：a 的三次方，奇乘奇乘奇，還是奇數。C：4a 是偶數，減 5 變奇數。D：5a 是奇數，加 6 還是奇數。",
    "add": [
     {
      "t": "fig",
      "k": "opt",
      "opts": [
       {
        "k": "A",
        "h": "a+3",
        "ok": true,
        "why": "奇＋奇＝偶"
       },
       {
        "k": "B",
        "h": "a<sup>3</sup>",
        "ok": false,
        "why": "奇×奇×奇＝奇"
       },
       {
        "k": "C",
        "h": "4a-5",
        "ok": false,
        "why": "偶−奇＝奇"
       },
       {
        "k": "D",
        "h": "5a+6",
        "ok": false,
        "why": "奇＋偶＝奇"
       }
      ],
      "cap": "逐一判斷"
     },
     {
      "t": "a",
      "h": "(A)"
     }
    ]
   },
   {
    "say": "不放心的話，直接代一個奇數，例如 a 等於 1：A 是 4，偶數；B 是 1、C 是負 1、D 是 11，都是奇數。",
    "tts": "不放心的話，直接代一個奇數，例如 a 等於 1：A 是 4，偶數；B 是 1、C 是負 1、D 是 11，都是奇數。",
    "add": [
     {
      "t": "fig",
      "k": "tbl",
      "head": [
       "a",
       "a+3",
       "a³",
       "4a−5",
       "5a+6"
      ],
      "rows": [
       [
        "1",
        "4",
        "1",
        "−1",
        "11"
       ],
       [
        "3",
        "6",
        "27",
        "7",
        "21"
       ]
      ],
      "cap": "代奇數檢查"
     },
     {
      "t": "c",
      "h": "a=1、3 代入，只有 a+3 是偶數　✓"
     }
    ]
   },
   {
    "say": "有人覺得 4a 減 5 有 4，就是偶數。4a 是偶數沒錯，但減 5 以後就變奇數了。",
    "tts": "有人覺得 4a 減 5 有 4，就是偶數。4a 是偶數沒錯，但減 5 以後就變奇數了。",
    "add": [
     {
      "t": "w",
      "h": "看到 4a 就選 C：4a−5＝偶−奇＝奇。"
     }
    ]
   },
   {
    "say": "幫你抓重點：奇加奇得偶；代一兩個奇數驗證最保險。",
    "tts": "幫你抓重點：奇加奇得偶；代一兩個奇數驗證最保險。",
    "add": [
     {
      "t": "r",
      "h": [
       "奇＋奇＝偶",
       "奇×奇＝奇",
       "偶±奇＝奇",
       "代數字驗證"
      ]
     }
    ]
   }
  ]
 }
];
