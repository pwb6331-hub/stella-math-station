/* 面積問題・練習 家教模式內容（由 tutor.py 產生）：say 字幕、seg 語音分段（t 文字、r 語速、p 音調、b 段後停頓 ms）、draw 白板筆畫、write 筆記、quiz 關卡 */
window.TUTOR = {
"title": "面積問題・練習",
"q": "(1) 如右圖，試以 <i>x</i> 表示鋪色部分的面積。　(2) 承(1)，若 <i>x</i>＝4，則鋪色部分的面積為何？",
"stages": [
"問題分析",
"切割",
"上三角形",
"下三角形",
"合併",
"代值驗算",
"類題挑戰",
"重點回顧"
],
"steps": [
{
"stage": "問題分析",
"scene": "main",
"say": "這個鋪色四邊形歪歪的，面積要怎麼算？先別急著動筆——我們先把題目分析清楚，再一筆一筆畫出來。看，老師先把圖描一遍。",
"seg": [
{
"t": "這個鋪色四邊形歪歪的，面積要怎麼算？",
"r": 1,
"p": 1.12,
"b": 200
},
{
"t": "先別急著動筆",
"r": 1,
"p": 1.06,
"b": 180
},
{
"t": "我們先把題目分析清楚，再一筆一筆畫出來。看，老師先把圖描一遍。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "這個鋪色四邊形歪歪的，面積要怎麼算？先別急著動筆——我們先把題目分析清楚，再一筆一筆畫出來。看，老師先把圖描一遍。",
"draw": [
{
"id": "out",
"svg": "<path d=\"M120.0 42.0L90.0 258.0\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.4\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.60s\"/><path d=\"M120.0 42.0L461.71983424632435 89.46108808976727\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.4\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.15s\"/><path d=\"M461.71983424632435 89.46108808976727L461.71983424632435 258.0\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.4\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.70s\"/><path d=\"M90.0 258.0L461.71983424632435 258.0\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.4\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:2.25s\"/><path d=\"M90.0 258.0L161.60067547346557 47.77787159353689\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.4\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:3.10s\"/><path d=\"M461.71983424632435 89.46108808976727L275.0 258.0\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.4\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:3.65s\"/><path d=\"M90.0 258.0L161.6 47.8L461.7 89.5L275.0 258.0Z\" fill=\"#bfe6e8\" stroke=\"#1d2330\" stroke-width=\"0\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:4.40s\"/>"
},
{
"id": "lab",
"svg": "<text x=\"83.0\" y=\"156.0\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1d2330;--d:5.20s\">4</text><text x=\"311.66025485989496\" y=\"54.61947984165208\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1d2330;--d:5.70s\">2<tspan font-style=\"italic\">x</tspan>+5</text><text x=\"479.71983424632435\" y=\"179.73054404488363\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1d2330;--d:6.20s\">3</text><text x=\"182.5\" y=\"286.0\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1d2330;--d:6.70s\">5<tspan font-style=\"italic\">x</tspan>−12</text>"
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
"say": "第一步，看已知。左上角跟右下角，各有一個直角——這兩個直角超重要，等一下會用到喔。左邊長 4，右邊長 3；上面鋪色那段是2x+5，下面鋪色那段是5x−12。我幫每個點取名字：鋪色四邊形叫 ABCD，兩個直角叫 E 跟 F。",
"seg": [
{
"t": "第一步，看已知。左上角跟右下角，各有一個直角",
"r": 1,
"p": 1.06,
"b": 180
},
{
"t": "這兩個直角超重要，等一下會用到喔。左邊長 4，右邊長 3；上面鋪色那段是2x 加 5，下面鋪色那段是5x 減 12。我幫每個點取名字：鋪色四邊形叫 ABCD，兩個直角叫 E 跟 F。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "第一步，看已知。左上角跟右下角，各有一個直角——這兩個直角超重要，等一下會用到喔。左邊長 4，右邊長 3；上面鋪色那段是2x 加 5，下面鋪色那段是5x 減 12。我幫每個點取名字：鋪色四邊形叫 ABCD，兩個直角叫 E 跟 F。",
"draw": [
{
"id": "ra",
"svg": "<path d=\"M118.2 54.9L131.1 56.7L132.9 43.8\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:0.80s\"/><path d=\"M448.71983424632435 258.0L448.71983424632435 245.0L461.71983424632435 245.0\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:1.40s\"/>"
},
{
"id": "raF",
"svg": "<g class=\"fx a-blink\" style=\"--d:2.0s\"><path d=\"M118.2 54.9L131.1 56.7L132.9 43.8\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M448.71983424632435 258.0L448.71983424632435 245.0L461.71983424632435 245.0\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g>"
},
{
"id": "let",
"svg": "<text x=\"76.0\" y=\"266.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#6b7686;--d:13.50s\">A</text><text x=\"165.60067547346557\" y=\"36.77787159353689\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#6b7686;--d:13.75s\">B</text><text x=\"475.71983424632435\" y=\"85.46108808976727\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#6b7686;--d:14.00s\">C</text><text x=\"277.0\" y=\"280.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#6b7686;--d:14.25s\">D</text><text x=\"108.0\" y=\"36.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#6b7686;--d:14.50s\">E</text><text x=\"475.71983424632435\" y=\"276.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#6b7686;--d:14.75s\">F</text>"
}
],
"write": [
{
"t": "m",
"h": "已知：∠E＝90°，∠F＝90°"
},
{
"t": "m",
"h": "AE＝4，CF＝3"
},
{
"t": "m",
"h": "BC＝2x+5，AD＝5x-12"
}
],
"hide": []
},
{
"stage": "問題分析",
"scene": "main",
"say": "第二步，看要求。第一小題，用 x 表示鋪色面積——所以答案會是一個含 x 的式子。第二小題，x 等於 4 的時候，面積是多少，答案是一個數字。",
"seg": [
{
"t": "第二步，看要求。第一小題，用 x 表示鋪色面積",
"r": 1,
"p": 1.06,
"b": 180
},
{
"t": "所以答案會是一個含 x 的式子。第二小題，x 等於 4 的時候，面積是多少，答案是一個數字。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "第二步，看要求。第一小題，用 x 表示鋪色面積——所以答案會是一個含 x 的式子。第二小題，x 等於 4 的時候，面積是多少，答案是一個數字。",
"draw": [
{
"id": "hl",
"svg": "<path d=\"M90.0 258.0L161.6 47.8L461.7 89.5L275.0 258.0Z\" pathLength=\"1\" fill=\"none\" stroke=\"#e0a800\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-draw\" style=\"--d:0.40s\"/>"
}
],
"write": [
{
"t": "m",
"h": "要求：(1) 以 x 表示鋪色面積　(2) x＝4 時的面積"
}
],
"hide": []
},
{
"stage": "問題分析",
"scene": "main",
"say": "第三步，找特別的地方。這個四邊形是長方形嗎？梯形嗎？都不是——上下兩條邊不平行，左右兩條也不平行，所以沒有現成的面積公式可以套。",
"seg": [
{
"t": "第三步，找特別的地方。",
"r": 1,
"p": 1.06,
"b": 0
},
{
"t": "這個四邊形是長方形嗎？梯形嗎？",
"r": 1,
"p": 1.12,
"b": 200
},
{
"t": "都不是",
"r": 1,
"p": 1.06,
"b": 180
},
{
"t": "上下兩條邊不平行，左右兩條也不平行，所以沒有現成的面積公式可以套。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "第三步，找特別的地方。這個四邊形是長方形嗎？梯形嗎？都不是——上下兩條邊不平行，左右兩條也不平行，所以沒有現成的面積公式可以套。",
"draw": [
{
"id": "qm",
"svg": "<g class=\"fx a-wob\" style=\"--d:1.00s\"><text x=\"300\" y=\"170\" text-anchor=\"middle\" font-size=\"64\" font-weight=\"700\" style=\"fill:#d63a2f\">?</text></g>"
}
],
"write": [
{
"t": "k",
"h": "特別：不規則四邊形，沒有現成公式"
}
],
"hide": [
"hl"
]
},
{
"stage": "問題分析",
"scene": "main",
"say": "遇到沒有公式的四邊形，你會怎麼做？選一個答案，答對了我們再往下走。",
"seg": [
{
"t": "遇到沒有公式的四邊形，你會怎麼做？",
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
"tts": "遇到沒有公式的四邊形，你會怎麼做？選一個答案，答對了我們再往下走。",
"draw": [],
"write": [],
"hide": [
"qm"
],
"quiz": {
"ask": "遇到沒有公式的四邊形，你會怎麼做？",
"opts": [
{
"h": "把四個邊長加起來",
"ok": false,
"hint": {
"say": "四個邊長加起來是周長，量的是外面一圈有多長——可是面積要算的是塗色的範圍，是裡面有多大喔。",
"seg": [
{
"t": "四個邊長加起來是周長，量的是外面一圈有多長",
"r": 1,
"p": 1.06,
"b": 180
},
{
"t": "可是面積要算的是塗色的範圍，是裡面有多大喔。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "四個邊長加起來是周長，量的是外面一圈有多長——可是面積要算的是塗色的範圍，是裡面有多大喔。"
}
},
{
"h": "切成兩個三角形，再相加",
"ok": true
},
{
"h": "直接用長乘寬",
"ok": false,
"hint": {
"say": "長乘寬是長方形的公式。這個四邊形的角不是直角，長乘寬會算錯。想想看，哪一種圖形不管長怎樣，都有面積公式？",
"seg": [
{
"t": "長乘寬是長方形的公式。這個四邊形的角不是直角，長乘寬會算錯。",
"r": 1,
"p": 1.06,
"b": 0
},
{
"t": "想想看，哪一種圖形不管長怎樣，都有面積公式？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "長乘寬是長方形的公式。這個四邊形的角不是直角，長乘寬會算錯。想想看，哪一種圖形不管長怎樣，都有面積公式？"
}
}
],
"ok": {
"say": "沒錯！三角形不管長什麼樣子，都能用底乘高除以 2。所以把怪四邊形切成兩個三角形，就能算了——這就是課本說的：先切割，再計算。",
"seg": [
{
"t": "沒錯！三角形不管長什麼樣子，都能用底乘高除以 2。所以把怪四邊形切成兩個三角形，就能算了",
"r": 1,
"p": 1.06,
"b": 180
},
{
"t": "這就是課本說的：先切割，再計算。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "沒錯！三角形不管長什麼樣子，都能用底乘高除以 2。所以把怪四邊形切成兩個三角形，就能算了——這就是課本說的：先切割，再計算。"
},
"again": {
"say": "換個說法：任何四邊形，畫一條對角線，就會變成兩個三角形。三角形我們都會算，所以只要切一刀，問題就變簡單了。",
"seg": [
{
"t": "換個說法：任何四邊形，畫一條對角線，就會變成兩個三角形。三角形我們都會算，所以只要切一刀，問題就變簡單了。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：任何四邊形，畫一條對角線，就會變成兩個三角形。三角形我們都會算，所以只要切一刀，問題就變簡單了。"
},
"okdraw": [],
"okwrite": [
{
"t": "k",
"h": "解題要訣：先切割成兩個三角形，再相加"
}
]
}
},
{
"stage": "切割",
"scene": "main",
"say": "可是對角線有兩條：AC 跟 BD。我先用虛線都畫出來。切完要算三角形面積，就要知道底跟高……所以要挑切完以後，底跟高都是已知長度的那一條。",
"seg": [
{
"t": "可是對角線有兩條：AC 跟 BD。我先用虛線都畫出來。切完要算三角形面積，就要知道底跟高",
"r": 1,
"p": 1.06,
"b": 300
},
{
"t": "所以要挑切完以後，底跟高都是已知長度的那一條。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "可是對角線有兩條：AC 跟 BD。我先用虛線都畫出來。切完要算三角形面積，就要知道底跟高……所以要挑切完以後，底跟高都是已知長度的那一條。",
"draw": [
{
"id": "dg",
"svg": "<path d=\"M90.0 258.0L461.71983424632435 89.46108808976727\" fill=\"none\" stroke=\"#1f5fd1\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-dasharray=\"8 6\" class=\"fx a-fade\" style=\"--d:1.40s\"/><text x=\"330\" y=\"150\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1f5fd1;--d:1.80s\">AC</text><path d=\"M161.60067547346557 47.77787159353689L275.0 258.0\" fill=\"none\" stroke=\"#6b7686\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-dasharray=\"8 6\" class=\"fx a-fade\" style=\"--d:2.60s\"/><text x=\"206\" y=\"120\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#6b7686;--d:3.00s\">BD</text>"
}
],
"write": [
{
"t": "k",
"h": "選對角線：切完後，底和高都要是已知長度"
}
],
"hide": []
},
{
"stage": "切割",
"scene": "main",
"say": "你覺得要切 AC，還是 BD？",
"seg": [
{
"t": "你覺得要切 AC，還是 BD？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "你覺得要切 AC，還是 BD？",
"draw": [],
"write": [],
"hide": [],
"quiz": {
"ask": "要沿哪一條對角線切？",
"opts": [
{
"h": "沿 BD 切",
"ok": false,
"hint": {
"say": "切 BD 的話，會得到三角形 ABD 跟 BCD。三角形 ABD 的高，是 B 到底邊的距離；三角形 BCD 的高，是 D 到上面那條線的距離——這兩個長度，圖上都沒有給，算不出來喔。",
"seg": [
{
"t": "切 BD 的話，會得到三角形 ABD 跟 BCD。三角形 ABD 的高，是 B 到底邊的距離；三角形 BCD 的高，是 D 到上面那條線的距離",
"r": 1,
"p": 1.06,
"b": 180
},
{
"t": "這兩個長度，圖上都沒有給，算不出來喔。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "切 BD 的話，會得到三角形 ABD 跟 BCD。三角形 ABD 的高，是 B 到底邊的距離；三角形 BCD 的高，是 D 到上面那條線的距離——這兩個長度，圖上都沒有給，算不出來喔。"
}
},
{
"h": "沿 AC 切",
"ok": true
}
],
"ok": {
"say": "答對了！切 AC 以後，上面三角形的底是2x+5，下面三角形的底是5x−12，兩個底都已知，高也剛好跟那兩個直角有關。",
"seg": [
{
"t": "答對了！切 AC 以後，上面三角形的底是2x 加 5，下面三角形的底是5x 減 12，兩個底都已知，高也剛好跟那兩個直角有關。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "答對了！切 AC 以後，上面三角形的底是2x 加 5，下面三角形的底是5x 減 12，兩個底都已知，高也剛好跟那兩個直角有關。"
},
"again": {
"say": "換個說法：看哪條線切完，題目給的四個長度都用得上。切 AC，四個長度全用得到；切 BD，左邊的 4 跟右邊的 3 就用不上了。",
"seg": [
{
"t": "換個說法：看哪條線切完，題目給的四個長度都用得上。切 AC，四個長度全用得到；切 BD，左邊的 4 跟右邊的 3 就用不上了。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：看哪條線切完，題目給的四個長度都用得上。切 AC，四個長度全用得到；切 BD，左邊的 4 跟右邊的 3 就用不上了。"
},
"okdraw": [],
"okwrite": []
}
},
{
"stage": "切割",
"scene": "main",
"say": "好，沿著 AC 切下去！鋪色面積，就等於上面的△ABC，加上下面的△ACD。",
"seg": [
{
"t": "好，沿著 AC 切下去！鋪色面積，就等於上面的三角形 ABC，加上下面的三角形 ACD。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "好，沿著 AC 切下去！鋪色面積，就等於上面的三角形 ABC，加上下面的三角形 ACD。",
"draw": [
{
"id": "cut",
"svg": "<path d=\"M90.0 258.0L461.71983424632435 89.46108808976727\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"3.4\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.50s\"/><text x=\"355\" y=\"158\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#d63a2f;--d:2.00s\">切!</text>"
},
{
"id": "sci",
"svg": "<g class=\"fx a-slide spk\" style=\"--d:0.30s;--du:1.6s;--tx:372px;--ty:-169px\"><g transform=\"translate(90.0 258.0) rotate(-24)\"><circle cx=\"-10\" cy=\"-6\" r=\"5\" fill=\"#fff\" stroke=\"#d63a2f\" stroke-width=\"2.4\"/><circle cx=\"-10\" cy=\"6\" r=\"5\" fill=\"#fff\" stroke=\"#d63a2f\" stroke-width=\"2.4\"/><path d=\"M-6 -4L14 5M-6 4L14 -5\" stroke=\"#1d2330\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g></g>"
}
],
"write": [
{
"t": "m",
"h": "連 AC：鋪色面積＝△ABC＋△ACD"
}
],
"hide": [
"dg"
]
},
{
"stage": "切割",
"scene": "main",
"say": "來，像剪紙一樣，把兩塊三角形剪下來、拉開看看！上面藍色這塊是△ABC，下面綠色這塊是△ACD。等一下再拼回去——面積一點都不會少喔。",
"seg": [
{
"t": "來，像剪紙一樣，把兩塊三角形剪下來、拉開看看！上面藍色這塊是三角形 ABC，下面綠色這塊是三角形 ACD。等一下再拼回去",
"r": 1,
"p": 1.06,
"b": 180
},
{
"t": "面積一點都不會少喔。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "來，像剪紙一樣，把兩塊三角形剪下來、拉開看看！上面藍色這塊是三角形 ABC，下面綠色這塊是三角形 ACD。等一下再拼回去——面積一點都不會少喔。",
"draw": [
{
"id": "split",
"svg": "<g class=\"fx a-split\" style=\"--d:0.60s;--du:4.6s;--tx:-26px;--ty:-34px;--rot:-6deg\"><path d=\"M90.0 258.0L161.6 47.8L461.7 89.5Z\" fill=\"#9cc0ff\" stroke=\"#1f5fd1\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"250\" y=\"125\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" style=\"fill:#1f5fd1\">拼塊 1</text></g><g class=\"fx a-split\" style=\"--d:0.90s;--du:4.6s;--tx:34px;--ty:30px;--rot:7deg\"><path d=\"M90.0 258.0L461.7 89.5L275.0 258.0Z\" fill=\"#a8e2b7\" stroke=\"#17804a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"222\" y=\"236\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" style=\"fill:#17804a\">拼塊 2</text></g><g class=\"fx a-spark spk\" style=\"--d:2.40s;--x:44px;--y:11px\"><path transform=\"translate(250 110)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.46s;--x:21px;--y:33px\"><path transform=\"translate(250 110)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.52s;--x:-14px;--y:35px\"><path transform=\"translate(250 110)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.40s;--x:-41px;--y:17px\"><path transform=\"translate(250 110)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.46s;--x:-44px;--y:-11px\"><path transform=\"translate(250 110)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.52s;--x:-21px;--y:-33px\"><path transform=\"translate(250 110)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.40s;--x:14px;--y:-35px\"><path transform=\"translate(250 110)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.46s;--x:41px;--y:-17px\"><path transform=\"translate(250 110)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.60s;--x:44px;--y:11px\"><path transform=\"translate(222 225)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.66s;--x:21px;--y:33px\"><path transform=\"translate(222 225)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.72s;--x:-14px;--y:35px\"><path transform=\"translate(222 225)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.60s;--x:-41px;--y:17px\"><path transform=\"translate(222 225)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.66s;--x:-44px;--y:-11px\"><path transform=\"translate(222 225)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.72s;--x:-21px;--y:-33px\"><path transform=\"translate(222 225)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.60s;--x:14px;--y:-35px\"><path transform=\"translate(222 225)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:2.66s;--x:41px;--y:-17px\"><path transform=\"translate(222 225)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><text x=\"470\" y=\"34\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#7b4bc4;--d:0.40s\">剪開 → 拼回</text>"
}
],
"write": [
{
"t": "k",
"h": "兩塊拼回去＝原來的鋪色四邊形：面積相加就對了"
}
],
"hide": []
},
{
"stage": "上三角形",
"scene": "main",
"say": "先看上面的△ABC。拿 BC 當底，底就是2x+5。",
"seg": [
{
"t": "先看上面的三角形 ABC。拿 BC 當底，底就是2x 加 5。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "先看上面的三角形 ABC。拿 BC 當底，底就是2x 加 5。",
"draw": [
{
"id": "t1",
"svg": "<g class=\"fx a-fade\" style=\"--d:0.30s\"><path d=\"M90.0 258.0L161.6 47.8L461.7 89.5Z\" fill=\"#9cc0ff\" fill-opacity=\"0.55\" stroke=\"#1f5fd1\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/></g><path d=\"M161.60067547346557 47.77787159353689L461.71983424632435 89.46108808976727\" pathLength=\"1\" fill=\"none\" stroke=\"#1f5fd1\" stroke-width=\"6\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.20s\"/><g class=\"fx a-blink\" style=\"--d:2.00s\"><path d=\"M161.60067547346557 47.77787159353689L461.71983424632435 89.46108808976727\" fill=\"none\" stroke=\"#1f5fd1\" stroke-width=\"6\" stroke-linecap=\"round\"/></g>"
}
],
"write": [
{
"t": "m",
"h": "△ABC：底 BC＝2x+5"
}
],
"hide": [
"split",
"sci"
]
},
{
"stage": "上三角形",
"scene": "main",
"say": "那以 BC 為底，這個三角形的高是多少？",
"seg": [
{
"t": "那以 BC 為底，這個三角形的高是多少？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "那以 BC 為底，這個三角形的高是多少？",
"draw": [],
"write": [],
"hide": [],
"quiz": {
"ask": "以 BC 為底，△ABC 的高是多少？",
"opts": [
{
"h": "AB 的長",
"ok": false,
"hint": {
"say": "高一定要跟底垂直。AB 跟 BC 斜斜的，沒有垂直，所以 AB 不是高。看看左上角那個直角記號喔。",
"seg": [
{
"t": "高一定要跟底垂直。AB 跟 BC 斜斜的，沒有垂直，所以 AB 不是高。看看左上角那個直角記號喔。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "高一定要跟底垂直。AB 跟 BC 斜斜的，沒有垂直，所以 AB 不是高。看看左上角那個直角記號喔。"
}
},
{
"h": "2x+5",
"ok": false,
"hint": {
"say": "2x+5 是底，不是高。高是從頂點 A，垂直走到底邊那條直線的距離。",
"seg": [
{
"t": "2x 加 5 是底，不是高。高是從頂點 A，垂直走到底邊那條直線的距離。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "2x 加 5 是底，不是高。高是從頂點 A，垂直走到底邊那條直線的距離。"
}
},
{
"h": "4（AE 的長）",
"ok": true
},
{
"h": "3",
"ok": false,
"hint": {
"say": "3 是右邊 CF 的長，它根本沒碰到上面這個三角形。我們要找的，是從 A 出發的垂直距離。",
"seg": [
{
"t": "3 是右邊 CF 的長，它根本沒碰到上面這個三角形。我們要找的，是從 A 出發的垂直距離。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "3 是右邊 CF 的長，它根本沒碰到上面這個三角形。我們要找的，是從 A 出發的垂直距離。"
}
}
],
"ok": {
"say": "對！E 是直角，所以 AE 跟 BC 那條直線垂直，AE 就是高，長度 4。",
"seg": [
{
"t": "對！E 是直角，所以 AE 跟 BC 那條直線垂直，AE 就是高，長度 4。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "對！E 是直角，所以 AE 跟 BC 那條直線垂直，AE 就是高，長度 4。"
},
"again": {
"say": "換個說法：把 BC 往左延長，會碰到 E。A 垂直走到這條線，剛好落在 E——所以 A 到底邊的距離，就是 AE，等於 4。",
"seg": [
{
"t": "換個說法：把 BC 往左延長，會碰到 E。A 垂直走到這條線，剛好落在 E",
"r": 1,
"p": 1.06,
"b": 180
},
{
"t": "所以 A 到底邊的距離，就是 AE，等於 4。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：把 BC 往左延長，會碰到 E。A 垂直走到這條線，剛好落在 E——所以 A 到底邊的距離，就是 AE，等於 4。"
},
"okdraw": [],
"okwrite": []
}
},
{
"stage": "上三角形",
"scene": "main",
"say": "這裡超容易卡住：高跑到三角形外面了。E 在 BC 的延長線上，可是沒關係——只要垂直，就是高。",
"seg": [
{
"t": "這裡超容易卡住：高跑到三角形外面了。",
"r": 0.92,
"p": 1.06,
"b": 0
},
{
"t": "E 在 BC 的延長線上，可是沒關係",
"r": 1,
"p": 1.06,
"b": 180
},
{
"t": "只要垂直，就是高。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "這裡超容易卡住：高跑到三角形外面了。E 在 BC 的延長線上，可是沒關係——只要垂直，就是高。",
"draw": [
{
"id": "h1",
"svg": "<path d=\"M120.0 42.0L161.60067547346557 47.77787159353689\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\" class=\"fx a-fade\" style=\"--d:0.30s\"/><path d=\"M90.0 258.0L120.0 42.0\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"5\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.80s\"/><g class=\"fx a-blink\" style=\"--d:1.60s\"><path d=\"M90.0 258.0L120.0 42.0\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"5\" stroke-linecap=\"round\"/></g><text x=\"72.0\" y=\"90.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#d63a2f;--d:1.60s\">高 4</text>"
}
],
"write": [
{
"t": "m",
"h": "高 AE＝4",
"n": "落在 BC 的延長線上"
},
{
"t": "w",
"h": "高不一定在三角形裡面：鈍角三角形的高可以落在底邊的延長線上，只要垂直就是高。"
}
],
"hide": []
},
{
"stage": "上三角形",
"scene": "main",
"say": "三角形面積，底乘高除以 2。(2x+5)×4÷2——4 除以 2 先變 2，再用分配律：2 乘 2x 是 4x，2 乘 5 是 10。所以△ABC的面積，是4x+10。",
"seg": [
{
"t": "三角形面積，底乘高除以 2。括號 2x 加 5，乘 4，再除以 2",
"r": 1,
"p": 1.06,
"b": 180
},
{
"t": "4 除以 2 先變 2，再用分配律：2 乘 2x 是 4x，2 乘 5 是 10。所以三角形 ABC的面積，是4x 加 10。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "三角形面積，底乘高除以 2。括號 2x 加 5，乘 4，再除以 2——4 除以 2 先變 2，再用分配律：2 乘 2x 是 4x，2 乘 5 是 10。所以三角形 ABC的面積，是4x 加 10。",
"draw": [
{
"id": "v1",
"svg": "<g class=\"fx a-bounce\" style=\"--d:6.00s\"><text x=\"258\" y=\"118\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" style=\"fill:#1f5fd1\">4<tspan font-style=\"italic\">x</tspan>+10</text></g><g class=\"fx a-spark spk\" style=\"--d:6.35s;--x:44px;--y:11px\"><path transform=\"translate(258 111.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:6.41s;--x:21px;--y:33px\"><path transform=\"translate(258 111.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:6.47s;--x:-14px;--y:35px\"><path transform=\"translate(258 111.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:6.35s;--x:-41px;--y:17px\"><path transform=\"translate(258 111.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:6.41s;--x:-44px;--y:-11px\"><path transform=\"translate(258 111.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:6.47s;--x:-21px;--y:-33px\"><path transform=\"translate(258 111.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:6.35s;--x:14px;--y:-35px\"><path transform=\"translate(258 111.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:6.41s;--x:41px;--y:-17px\"><path transform=\"translate(258 111.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g>"
}
],
"write": [
{
"t": "m",
"h": "△ABC＝<span class=\"fr\"><span>1</span><span>2</span></span>×(2x+5)×4"
},
{
"t": "m",
"h": "＝2(2x+5)＝4x+10",
"n": "分配律"
}
],
"hide": []
},
{
"stage": "下三角形",
"scene": "main",
"say": "再看下面的△ACD。拿 AD 當底，底是5x−12。",
"seg": [
{
"t": "再看下面的三角形 ACD。拿 AD 當底，底是5x 減 12。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "再看下面的三角形 ACD。拿 AD 當底，底是5x 減 12。",
"draw": [
{
"id": "t2",
"svg": "<g class=\"fx a-fade\" style=\"--d:0.30s\"><path d=\"M90.0 258.0L461.7 89.5L275.0 258.0Z\" fill=\"#a8e2b7\" fill-opacity=\"0.55\" stroke=\"#17804a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/></g><path d=\"M90.0 258.0L275.0 258.0\" pathLength=\"1\" fill=\"none\" stroke=\"#17804a\" stroke-width=\"6\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.20s\"/><g class=\"fx a-blink\" style=\"--d:2.00s\"><path d=\"M90.0 258.0L275.0 258.0\" fill=\"none\" stroke=\"#17804a\" stroke-width=\"6\" stroke-linecap=\"round\"/></g>"
}
],
"write": [
{
"t": "m",
"h": "△ACD：底 AD＝5x-12"
}
],
"hide": []
},
{
"stage": "下三角形",
"scene": "main",
"say": "以 AD 為底，這個三角形的高是多少？",
"seg": [
{
"t": "以 AD 為底，這個三角形的高是多少？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "以 AD 為底，這個三角形的高是多少？",
"draw": [],
"write": [],
"hide": [],
"quiz": {
"ask": "以 AD 為底，△ACD 的高是多少？",
"opts": [
{
"h": "4",
"ok": false,
"hint": {
"say": "4 是左邊的 AE，那是上面三角形的高。下面這個三角形的頂點是 C，要從 C 往下找。",
"seg": [
{
"t": "4 是左邊的 AE，那是上面三角形的高。下面這個三角形的頂點是 C，要從 C 往下找。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "4 是左邊的 AE，那是上面三角形的高。下面這個三角形的頂點是 C，要從 C 往下找。"
}
},
{
"h": "3（CF 的長）",
"ok": true
},
{
"h": "CD 的長",
"ok": false,
"hint": {
"say": "CD 是斜的，跟 AD 沒有垂直，所以不是高。找找看右下角的直角記號。",
"seg": [
{
"t": "CD 是斜的，跟 AD 沒有垂直，所以不是高。找找看右下角的直角記號。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "CD 是斜的，跟 AD 沒有垂直，所以不是高。找找看右下角的直角記號。"
}
}
],
"ok": {
"say": "沒錯！F 是直角，CF 跟 AD 那條直線垂直，高就是 3。這次的高，一樣落在底邊的延長線上喔。",
"seg": [
{
"t": "沒錯！F 是直角，CF 跟 AD 那條直線垂直，高就是 3。這次的高，一樣落在底邊的延長線上喔。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "沒錯！F 是直角，CF 跟 AD 那條直線垂直，高就是 3。這次的高，一樣落在底邊的延長線上喔。"
},
"again": {
"say": "換個說法：從 C 筆直往下畫，會碰到底邊延長線上的 F。CF 長 3，就是 C 到底邊的距離。",
"seg": [
{
"t": "換個說法：從 C 筆直往下畫，會碰到底邊延長線上的 F。CF 長 3，就是 C 到底邊的距離。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：從 C 筆直往下畫，會碰到底邊延長線上的 F。CF 長 3，就是 C 到底邊的距離。"
},
"okdraw": [],
"okwrite": []
}
},
{
"stage": "下三角形",
"scene": "main",
"say": "所以下面這個三角形：底5x−12，高 3。",
"seg": [
{
"t": "所以下面這個三角形：底5x 減 12，高 3。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "所以下面這個三角形：底5x 減 12，高 3。",
"draw": [
{
"id": "h2",
"svg": "<path d=\"M275.0 258.0L461.71983424632435 258.0\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\" class=\"fx a-fade\" style=\"--d:0.20s\"/><path d=\"M461.71983424632435 89.46108808976727L461.71983424632435 258.0\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"5\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.60s\"/><g class=\"fx a-blink\" style=\"--d:1.40s\"><path d=\"M461.71983424632435 89.46108808976727L461.71983424632435 258.0\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"5\" stroke-linecap=\"round\"/></g><text x=\"507.71983424632435\" y=\"222.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#d63a2f;--d:1.40s\">高 3</text>"
}
],
"write": [
{
"t": "m",
"h": "高 CF＝3",
"n": "落在 AD 的延長線上"
}
],
"hide": []
},
{
"stage": "下三角形",
"scene": "main",
"say": "面積是二分之一，乘(5x−12)，再乘 3。先算 3 乘(5x−12)，等於多少？",
"seg": [
{
"t": "面積是二分之一，乘括號 5x 減 12，再乘 3。",
"r": 1,
"p": 1.06,
"b": 0
},
{
"t": "先算 3 乘括號 5x 減 12，等於多少？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "面積是二分之一，乘括號 5x 減 12，再乘 3。先算 3 乘括號 5x 減 12，等於多少？",
"draw": [],
"write": [],
"hide": [],
"quiz": {
"ask": "3×(5x-12)＝？",
"opts": [
{
"h": "15x-12",
"ok": false,
"hint": {
"say": "分配律要分給括號裡的每一項。3 乘 5x 是 15x，3 也要乘負 12 喔。",
"seg": [
{
"t": "分配律要分給括號裡的每一項。3 乘 5x 是 15x，3 也要乘負 12 喔。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "分配律要分給括號裡的每一項。3 乘 5x 是 15x，3 也要乘負 12 喔。"
}
},
{
"h": "15x+36",
"ok": false,
"hint": {
"say": "3 乘負 12，正乘負得負，是負 36，不是正 36。",
"seg": [
{
"t": "3 乘負 12，正乘負得負，是負 36，不是正 36。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "3 乘負 12，正乘負得負，是負 36，不是正 36。"
}
},
{
"h": "15x-36",
"ok": true
}
],
"ok": {
"say": "對！3 乘 5x 是 15x，3 乘負 12 是負 36。",
"seg": [
{
"t": "對！3 乘 5x 是 15x，3 乘負 12 是負 36。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "對！3 乘 5x 是 15x，3 乘負 12 是負 36。"
},
"again": {
"say": "換個說法：3 個(5x−12)加在一起，x 的部分有 3 個 5x，是 15x；常數有 3 個負 12，是負 36。",
"seg": [
{
"t": "換個說法：3 個括號 5x 減 12加在一起，x 的部分有 3 個 5x，是 15x；常數有 3 個負 12，是負 36。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：3 個括號 5x 減 12加在一起，x 的部分有 3 個 5x，是 15x；常數有 3 個負 12，是負 36。"
},
"okdraw": [],
"okwrite": [
{
"t": "w",
"h": "3×(5x-12) 的 3 要乘到 -12：得 -36。"
}
]
}
},
{
"stage": "下三角形",
"scene": "main",
"say": "所以△ACD的面積，是(15x−36)/2。",
"seg": [
{
"t": "所以三角形 ACD的面積，是二分之 15x 減 36。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "所以三角形 ACD的面積，是二分之 15x 減 36。",
"draw": [
{
"id": "v2",
"svg": "<g class=\"fx a-bounce\" style=\"--d:1.40s\"><text x=\"222\" y=\"240\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" style=\"fill:#17804a\">(15<tspan font-style=\"italic\">x</tspan>−36)/2</text></g><g class=\"fx a-spark spk\" style=\"--d:1.75s;--x:44px;--y:11px\"><path transform=\"translate(222 234.75)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.81s;--x:21px;--y:33px\"><path transform=\"translate(222 234.75)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.87s;--x:-14px;--y:35px\"><path transform=\"translate(222 234.75)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.75s;--x:-41px;--y:17px\"><path transform=\"translate(222 234.75)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.81s;--x:-44px;--y:-11px\"><path transform=\"translate(222 234.75)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.87s;--x:-21px;--y:-33px\"><path transform=\"translate(222 234.75)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.75s;--x:14px;--y:-35px\"><path transform=\"translate(222 234.75)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.81s;--x:41px;--y:-17px\"><path transform=\"translate(222 234.75)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g>"
}
],
"write": [
{
"t": "m",
"h": "△ACD＝<span class=\"fr\"><span>1</span><span>2</span></span>×(5x-12)×3＝<span class=\"fr\"><span>15x-36</span><span>2</span></span>"
}
],
"hide": []
},
{
"stage": "合併",
"scene": "main",
"say": "最後兩塊加起來：4x+10，加上(15x−36)/2。分母不一樣，要先通分。",
"seg": [
{
"t": "最後兩塊加起來：4x 加 10，加上二分之 15x 減 36。分母不一樣，要先通分。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "最後兩塊加起來：4x 加 10，加上二分之 15x 減 36。分母不一樣，要先通分。",
"draw": [
{
"id": "sum",
"svg": "<g class=\"fx a-pulse\" style=\"--d:0.6s;transform-origin:250px 120px\"><text x=\"258\" y=\"118\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" style=\"fill:#1f5fd1\">4<tspan font-style=\"italic\">x</tspan>+10</text></g>"
}
],
"write": [
{
"t": "m",
"h": "鋪色面積＝(4x+10)＋<span class=\"fr\"><span>15x-36</span><span>2</span></span>"
}
],
"hide": []
},
{
"stage": "合併",
"scene": "main",
"say": "4x+10通分成分母 2，要寫成什麼？",
"seg": [
{
"t": "4x 加 10通分成分母 2，要寫成什麼？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "4x 加 10通分成分母 2，要寫成什麼？",
"draw": [],
"write": [],
"hide": [],
"quiz": {
"ask": "4x+10 通分成分母 2，要寫成？",
"opts": [
{
"h": "<span class=\"fr\"><span>8x+10</span><span>2</span></span>",
"ok": false,
"hint": {
"say": "分子分母同乘 2 的時候，4x 跟 10 都要乘 2，不能只乘 4x 喔。",
"seg": [
{
"t": "分子分母同乘 2 的時候，4x 跟 10 都要乘 2，不能只乘 4x 喔。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "分子分母同乘 2 的時候，4x 跟 10 都要乘 2，不能只乘 4x 喔。"
}
},
{
"h": "<span class=\"fr\"><span>8x+20</span><span>2</span></span>",
"ok": true
},
{
"h": "<span class=\"fr\"><span>4x+10</span><span>2</span></span>",
"ok": false,
"hint": {
"say": "直接把分母寫 2，值就變成一半了。要上下同乘 2，大小才不會變。",
"seg": [
{
"t": "直接把分母寫 2，值就變成一半了。要上下同乘 2，大小才不會變。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "直接把分母寫 2，值就變成一半了。要上下同乘 2，大小才不會變。"
}
}
],
"ok": {
"say": "答對！上下同乘 2，變成(8x+20)/2。",
"seg": [
{
"t": "答對！上下同乘 2，變成二分之 8x 加 20。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "答對！上下同乘 2，變成二分之 8x 加 20。"
},
"again": {
"say": "換個說法：4x+10等於二分之二倍的(4x+10)，2 乘進去，分子就是 8x 加 20。",
"seg": [
{
"t": "換個說法：4x 加 10等於二分之二倍的括號 4x 加 10，2 乘進去，分子就是 8x 加 20。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：4x 加 10等於二分之二倍的括號 4x 加 10，2 乘進去，分子就是 8x 加 20。"
},
"okdraw": [],
"okwrite": [
{
"t": "w",
"h": "通分時 4x+10 要整個乘 2：8x+20，不能只把 4x 乘 2。"
}
]
}
},
{
"stage": "合併",
"scene": "main",
"say": "分子合併同類項：8x 加 15x 是 23x，20 減 36 是負 16。第一小題答案：(23x−16)/2，也可以寫成23/2 x − 8。",
"seg": [
{
"t": "分子合併同類項：8x 加 15x 是 23x，20 減 36 是負 16。第一小題答案：二分之 23x 減 16，也可以寫成二分之 23 x 減 8。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "分子合併同類項：8x 加 15x 是 23x，20 減 36 是負 16。第一小題答案：二分之 23x 減 16，也可以寫成二分之 23 x 減 8。",
"draw": [
{
"id": "tot",
"svg": "<g class=\"fx a-bounce\" style=\"--d:6.50s\"><rect x=\"150\" y=\"143\" width=\"200\" height=\"40\" rx=\"12\" fill=\"#ffffff\" stroke=\"#d63a2f\" stroke-width=\"3\"/><text x=\"250\" y=\"172\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"700\" style=\"fill:#d63a2f\">(23<tspan font-style=\"italic\">x</tspan>−16)/2</text></g><g class=\"fx a-spark spk\" style=\"--d:7.00s;--x:67px;--y:17px\"><path transform=\"translate(250 160)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.06s;--x:42px;--y:45px\"><path transform=\"translate(250 160)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.12s;--x:1px;--y:56px\"><path transform=\"translate(250 160)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.00s;--x:-40px;--y:46px\"><path transform=\"translate(250 160)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.06s;--x:-66px;--y:18px\"><path transform=\"translate(250 160)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.12s;--x:-67px;--y:-17px\"><path transform=\"translate(250 160)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.00s;--x:-42px;--y:-45px\"><path transform=\"translate(250 160)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.06s;--x:-1px;--y:-56px\"><path transform=\"translate(250 160)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.12s;--x:40px;--y:-46px\"><path transform=\"translate(250 160)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.00s;--x:66px;--y:-18px\"><path transform=\"translate(250 160)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-fade\" style=\"--d:6.20s\"><path d=\"M150 118L210 150M300 228L262 186\" stroke=\"#d63a2f\" stroke-width=\"3\" stroke-dasharray=\"6 5\" fill=\"none\"/></g>"
}
],
"write": [
{
"t": "m",
"h": "＝<span class=\"fr\"><span>8x+20</span><span>2</span></span>＋<span class=\"fr\"><span>15x-36</span><span>2</span></span>",
"n": "通分"
},
{
"t": "m",
"h": "＝<span class=\"fr\"><span>23x-16</span><span>2</span></span>",
"n": "合併同類項"
},
{
"t": "a",
"h": "(1) 鋪色面積＝<span class=\"fr\"><span>23x-16</span><span>2</span></span>（或 <span class=\"fr\"><span>23</span><span>2</span></span>x-8）"
}
],
"hide": [
"v1",
"v2",
"sum"
]
},
{
"stage": "代值驗算",
"scene": "main",
"say": "第二小題，x 等於 4，代進(23x−16)/2，面積是多少？",
"seg": [
{
"t": "第二小題，x 等於 4，代進二分之 23x 減 16，面積是多少？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "第二小題，x 等於 4，代進二分之 23x 減 16，面積是多少？",
"draw": [],
"write": [],
"hide": [],
"quiz": {
"ask": "x＝4 時，<span class=\"fr\"><span>23x-16</span><span>2</span></span>＝？",
"opts": [
{
"h": "76",
"ok": false,
"hint": {
"say": "23 乘 4 減 16 是 76 沒錯，但別忘了還要除以 2 喔。",
"seg": [
{
"t": "23 乘 4 減 16 是 76 沒錯，但別忘了還要除以 2 喔。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "23 乘 4 減 16 是 76 沒錯，但別忘了還要除以 2 喔。"
}
},
{
"h": "46",
"ok": false,
"hint": {
"say": "23 乘 4 是 92，92 除以 2 是 46——可是 16 還沒減掉。要先把分子 92 減 16 算完。",
"seg": [
{
"t": "23 乘 4 是 92，92 除以 2 是 46",
"r": 1,
"p": 1.06,
"b": 180
},
{
"t": "可是 16 還沒減掉。要先把分子 92 減 16 算完。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "23 乘 4 是 92，92 除以 2 是 46——可是 16 還沒減掉。要先把分子 92 減 16 算完。"
}
},
{
"h": "38",
"ok": true
}
],
"ok": {
"say": "完全正確！23 乘 4 是 92，減 16 是 76，再除以 2，等於 38。",
"seg": [
{
"t": "完全正確！23 乘 4 是 92，減 16 是 76，再除以 2，等於 38。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "完全正確！23 乘 4 是 92，減 16 是 76，再除以 2，等於 38。"
},
"again": {
"say": "換個說法：先算分子，再除以分母。分子 23 乘 4 減 16，是 76；76 除以 2，是 38。",
"seg": [
{
"t": "換個說法：先算分子，再除以分母。分子 23 乘 4 減 16，是 76；76 除以 2，是 38。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：先算分子，再除以分母。分子 23 乘 4 減 16，是 76；76 除以 2，是 38。"
},
"okdraw": [],
"okwrite": [
{
"t": "m",
"h": "x＝4：<span class=\"fr\"><span>23×4-16</span><span>2</span></span>＝<span class=\"fr\"><span>76</span><span>2</span></span>＝38",
"n": "代入"
}
]
}
},
{
"stage": "代值驗算",
"scene": "main",
"say": "答案對不對？回到圖上驗算。x 等於 4 時，BC 是 13，AD 是 8，兩個都是正數，圖形合理。上面三角形，13 乘 4 除以 2，是 26；下面三角形，8 乘 3 除以 2，是 12。26 加 12，剛好38 ✓。",
"seg": [
{
"t": "答案對不對？回到圖上驗算。",
"r": 1,
"p": 1.12,
"b": 200
},
{
"t": "x 等於 4 時，BC 是 13，AD 是 8，兩個都是正數，圖形合理。上面三角形，13 乘 4 除以 2，是 26；下面三角形，8 乘 3 除以 2，是 12。26 加 12，剛好38，完全正確。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "答案對不對？回到圖上驗算。x 等於 4 時，BC 是 13，AD 是 8，兩個都是正數，圖形合理。上面三角形，13 乘 4 除以 2，是 26；下面三角形，8 乘 3 除以 2，是 12。26 加 12，剛好38，完全正確。",
"draw": [
{
"id": "num",
"svg": "<text x=\"83.0\" y=\"156.0\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1d2330;--d:0.40s\">4</text><text x=\"311.66025485989496\" y=\"54.61947984165208\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1f5fd1;--d:0.90s\">13</text><text x=\"479.71983424632435\" y=\"179.73054404488363\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1d2330;--d:1.40s\">3</text><text x=\"182.5\" y=\"286.0\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#17804a;--d:1.90s\">8</text><g class=\"fx a-bounce\" style=\"--d:7.50s\"><text x=\"258\" y=\"118\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" style=\"fill:#1f5fd1\">26</text></g><g class=\"fx a-spark spk\" style=\"--d:7.85s;--x:44px;--y:11px\"><path transform=\"translate(258 108.9)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.91s;--x:21px;--y:33px\"><path transform=\"translate(258 108.9)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.97s;--x:-14px;--y:35px\"><path transform=\"translate(258 108.9)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.85s;--x:-41px;--y:17px\"><path transform=\"translate(258 108.9)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.91s;--x:-44px;--y:-11px\"><path transform=\"translate(258 108.9)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.97s;--x:-21px;--y:-33px\"><path transform=\"translate(258 108.9)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.85s;--x:14px;--y:-35px\"><path transform=\"translate(258 108.9)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:7.91s;--x:41px;--y:-17px\"><path transform=\"translate(258 108.9)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-bounce\" style=\"--d:9.50s\"><text x=\"222\" y=\"242\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" style=\"fill:#17804a\">12</text></g><g class=\"fx a-spark spk\" style=\"--d:9.85s;--x:44px;--y:11px\"><path transform=\"translate(222 232.9)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:9.91s;--x:21px;--y:33px\"><path transform=\"translate(222 232.9)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:9.97s;--x:-14px;--y:35px\"><path transform=\"translate(222 232.9)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:9.85s;--x:-41px;--y:17px\"><path transform=\"translate(222 232.9)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:9.91s;--x:-44px;--y:-11px\"><path transform=\"translate(222 232.9)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:9.97s;--x:-21px;--y:-33px\"><path transform=\"translate(222 232.9)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:9.85s;--x:14px;--y:-35px\"><path transform=\"translate(222 232.9)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:9.91s;--x:41px;--y:-17px\"><path transform=\"translate(222 232.9)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><text x=\"470\" y=\"34\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#d63a2f;--d:11.50s\">26+12=38</text><g class=\"fx a-spark spk\" style=\"--d:11.80s;--x:57px;--y:14px\"><path transform=\"translate(470 28)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:11.86s;--x:36px;--y:38px\"><path transform=\"translate(470 28)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:11.92s;--x:1px;--y:48px\"><path transform=\"translate(470 28)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:11.80s;--x:-35px;--y:39px\"><path transform=\"translate(470 28)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:11.86s;--x:-57px;--y:15px\"><path transform=\"translate(470 28)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:11.92s;--x:-57px;--y:-14px\"><path transform=\"translate(470 28)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:11.80s;--x:-36px;--y:-38px\"><path transform=\"translate(470 28)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:11.86s;--x:-1px;--y:-48px\"><path transform=\"translate(470 28)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:11.92s;--x:35px;--y:-39px\"><path transform=\"translate(470 28)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:11.80s;--x:57px;--y:-15px\"><path transform=\"translate(470 28)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g>"
}
],
"write": [
{
"t": "c",
"h": "BC＝2×4+5＝13，AD＝5×4-12＝8，都是正數 ✓"
},
{
"t": "c",
"h": "13×4÷2＋8×3÷2＝26＋12＝38 ✓"
},
{
"t": "a",
"h": "(2) 鋪色面積＝38"
}
],
"hide": [
"lab",
"v1",
"v2",
"sum",
"tot"
]
},
{
"stage": "類題挑戰",
"scene": "lei",
"say": "換你自己試試看！同樣的圖形，數字換了：左邊 6，上面鋪色段3x+2，右邊 4，下面鋪色段2x+1。一樣沿 AC 切開，這次每一步都由你來回答。",
"seg": [
{
"t": "換你自己試試看！同樣的圖形，數字換了：左邊 6，上面鋪色段3x 加 2，右邊 4，下面鋪色段2x 加 1。一樣沿 AC 切開，這次每一步都由你來回答。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換你自己試試看！同樣的圖形，數字換了：左邊 6，上面鋪色段3x 加 2，右邊 4，下面鋪色段2x 加 1。一樣沿 AC 切開，這次每一步都由你來回答。",
"draw": [
{
"id": "lo",
"svg": "<path d=\"M120.0 42.0L90.0 258.0\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.4\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.30s\"/><path d=\"M120.0 42.0L461.71983424632435 89.46108808976727\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.4\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:0.65s\"/><path d=\"M461.71983424632435 89.46108808976727L461.71983424632435 258.0\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.4\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.00s\"/><path d=\"M90.0 258.0L461.71983424632435 258.0\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.4\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:1.35s\"/><path d=\"M90.0 258.0L161.60067547346557 47.77787159353689\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.4\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:2.00s\"/><path d=\"M461.71983424632435 89.46108808976727L275.0 258.0\" pathLength=\"1\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"2.4\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:2.35s\"/><path d=\"M90.0 258.0L161.6 47.8L461.7 89.5L275.0 258.0Z\" fill=\"#bfe6e8\" stroke=\"#1d2330\" stroke-width=\"0\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:2.90s\"/>"
},
{
"id": "ll",
"svg": "<text x=\"83.0\" y=\"156.0\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1d2330;--d:3.00s\">6</text><text x=\"311.66025485989496\" y=\"54.61947984165208\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1d2330;--d:3.60s\">3<tspan font-style=\"italic\">x</tspan>+2</text><text x=\"479.71983424632435\" y=\"179.73054404488363\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1d2330;--d:4.20s\">4</text><text x=\"182.5\" y=\"286.0\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#1d2330;--d:4.80s\">2<tspan font-style=\"italic\">x</tspan>+1</text><text x=\"76.0\" y=\"266.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#6b7686;--d:5.40s\">A</text><text x=\"165.60067547346557\" y=\"36.77787159353689\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#6b7686;--d:5.55s\">B</text><text x=\"475.71983424632435\" y=\"85.46108808976727\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#6b7686;--d:5.70s\">C</text><text x=\"277.0\" y=\"280.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#6b7686;--d:5.85s\">D</text><text x=\"108.0\" y=\"36.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#6b7686;--d:6.00s\">E</text><text x=\"475.71983424632435\" y=\"276.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" class=\"fx a-pop\" style=\"fill:#6b7686;--d:6.15s\">F</text>"
},
{
"id": "lr",
"svg": "<path d=\"M118.2 54.9L131.1 56.7L132.9 43.8\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:2.60s\"/><path d=\"M448.71983424632435 258.0L448.71983424632435 245.0L461.71983424632435 245.0\" fill=\"none\" stroke=\"#1d2330\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"fx a-fade\" style=\"--d:2.60s\"/>"
},
{
"id": "lc",
"svg": "<path d=\"M90.0 258.0L461.71983424632435 89.46108808976727\" pathLength=\"1\" fill=\"none\" stroke=\"#d63a2f\" stroke-width=\"3\" stroke-linecap=\"round\" class=\"fx a-draw\" style=\"--d:7.00s\"/>"
}
],
"write": [
{
"t": "p",
"h": "類題：左邊 AE＝6、右邊 CF＝4、BC＝3x+2、AD＝2x+1。(1) 以 x 表示鋪色面積　(2) x＝3 時面積為何？"
}
],
"hide": []
},
{
"stage": "類題挑戰",
"scene": "lei",
"say": "上面的三角形 ABC，面積是多少？",
"seg": [
{
"t": "上面的三角形 ABC，面積是多少？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "上面的三角形 ABC，面積是多少？",
"draw": [],
"write": [],
"hide": [],
"quiz": {
"ask": "△ABC（底 3x+2，高 6）的面積＝？",
"opts": [
{
"h": "18x+12",
"ok": false,
"hint": {
"say": "底乘高之後，別忘了還要除以 2 喔。",
"seg": [
{
"t": "底乘高之後，別忘了還要除以 2 喔。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "底乘高之後，別忘了還要除以 2 喔。"
}
},
{
"h": "3x+8",
"ok": false,
"hint": {
"say": "底跟高要用乘的，不是加：二分之一，乘(3x+2)，再乘 6。",
"seg": [
{
"t": "底跟高要用乘的，不是加：二分之一，乘括號 3x 加 2，再乘 6。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "底跟高要用乘的，不是加：二分之一，乘括號 3x 加 2，再乘 6。"
}
},
{
"h": "9x+6",
"ok": true
}
],
"ok": {
"say": "很好！6 除以 2 是 3，3 乘(3x+2)，等於9x+6。",
"seg": [
{
"t": "很好！6 除以 2 是 3，3 乘括號 3x 加 2，等於9x 加 6。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "很好！6 除以 2 是 3，3 乘括號 3x 加 2，等於9x 加 6。"
},
"again": {
"say": "換個說法：先把 6 除以 2 變成 3，再用分配律：3 乘 3x 是 9x，3 乘 2 是 6。",
"seg": [
{
"t": "換個說法：先把 6 除以 2 變成 3，再用分配律：3 乘 3x 是 9x，3 乘 2 是 6。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：先把 6 除以 2 變成 3，再用分配律：3 乘 3x 是 9x，3 乘 2 是 6。"
},
"okdraw": [
{
"id": "lv1",
"svg": "<g class=\"fx a-fade\" style=\"--d:0.10s\"><path d=\"M90.0 258.0L161.6 47.8L461.7 89.5Z\" fill=\"#9cc0ff\" fill-opacity=\"0.55\" stroke=\"#1f5fd1\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/></g><g class=\"fx a-bounce\" style=\"--d:0.40s\"><text x=\"258\" y=\"118\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" style=\"fill:#1f5fd1\">9<tspan font-style=\"italic\">x</tspan>+6</text></g><g class=\"fx a-spark spk\" style=\"--d:0.75s;--x:44px;--y:11px\"><path transform=\"translate(258 111.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.81s;--x:21px;--y:33px\"><path transform=\"translate(258 111.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.87s;--x:-14px;--y:35px\"><path transform=\"translate(258 111.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.75s;--x:-41px;--y:17px\"><path transform=\"translate(258 111.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.81s;--x:-44px;--y:-11px\"><path transform=\"translate(258 111.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.87s;--x:-21px;--y:-33px\"><path transform=\"translate(258 111.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.75s;--x:14px;--y:-35px\"><path transform=\"translate(258 111.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.81s;--x:41px;--y:-17px\"><path transform=\"translate(258 111.0)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g>"
}
],
"okwrite": [
{
"t": "m",
"h": "△ABC＝<span class=\"fr\"><span>1</span><span>2</span></span>×(3x+2)×6＝9x+6"
}
]
}
},
{
"stage": "類題挑戰",
"scene": "lei",
"say": "下面的三角形 ACD 呢？面積是多少？",
"seg": [
{
"t": "下面的三角形 ACD 呢？面積是多少？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "下面的三角形 ACD 呢？面積是多少？",
"draw": [],
"write": [],
"hide": [],
"quiz": {
"ask": "△ACD（底 2x+1，高 4）的面積＝？",
"opts": [
{
"h": "4x+2",
"ok": true
},
{
"h": "8x+4",
"ok": false,
"hint": {
"say": "底乘高之後，還要除以 2 喔。",
"seg": [
{
"t": "底乘高之後，還要除以 2 喔。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "底乘高之後，還要除以 2 喔。"
}
},
{
"h": "2x+5",
"ok": false,
"hint": {
"say": "高 4 要用乘的：二分之一，乘(2x+1)，再乘 4。",
"seg": [
{
"t": "高 4 要用乘的：二分之一，乘括號 2x 加 1，再乘 4。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "高 4 要用乘的：二分之一，乘括號 2x 加 1，再乘 4。"
}
}
],
"ok": {
"say": "對！4 除以 2 是 2，2 乘(2x+1)，是4x+2。",
"seg": [
{
"t": "對！4 除以 2 是 2，2 乘括號 2x 加 1，是4x 加 2。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "對！4 除以 2 是 2，2 乘括號 2x 加 1，是4x 加 2。"
},
"again": {
"say": "換個說法：二分之一乘 4 是 2；2 乘 2x 是 4x，2 乘 1 是 2。",
"seg": [
{
"t": "換個說法：二分之一乘 4 是 2；2 乘 2x 是 4x，2 乘 1 是 2。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：二分之一乘 4 是 2；2 乘 2x 是 4x，2 乘 1 是 2。"
},
"okdraw": [
{
"id": "lv2",
"svg": "<g class=\"fx a-fade\" style=\"--d:0.10s\"><path d=\"M90.0 258.0L461.7 89.5L275.0 258.0Z\" fill=\"#a8e2b7\" fill-opacity=\"0.55\" stroke=\"#17804a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/></g><g class=\"fx a-bounce\" style=\"--d:0.40s\"><text x=\"222\" y=\"240\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" style=\"fill:#17804a\">4<tspan font-style=\"italic\">x</tspan>+2</text></g><g class=\"fx a-spark spk\" style=\"--d:0.75s;--x:44px;--y:11px\"><path transform=\"translate(222 233.35)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.81s;--x:21px;--y:33px\"><path transform=\"translate(222 233.35)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.87s;--x:-14px;--y:35px\"><path transform=\"translate(222 233.35)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.75s;--x:-41px;--y:17px\"><path transform=\"translate(222 233.35)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.81s;--x:-44px;--y:-11px\"><path transform=\"translate(222 233.35)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.87s;--x:-21px;--y:-33px\"><path transform=\"translate(222 233.35)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.75s;--x:14px;--y:-35px\"><path transform=\"translate(222 233.35)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:0.81s;--x:41px;--y:-17px\"><path transform=\"translate(222 233.35)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g>"
}
],
"okwrite": [
{
"t": "m",
"h": "△ACD＝<span class=\"fr\"><span>1</span><span>2</span></span>×(2x+1)×4＝4x+2"
}
]
}
},
{
"stage": "類題挑戰",
"scene": "lei",
"say": "兩塊加起來，鋪色面積是多少？",
"seg": [
{
"t": "兩塊加起來，鋪色面積是多少？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "兩塊加起來，鋪色面積是多少？",
"draw": [],
"write": [],
"hide": [],
"quiz": {
"ask": "(9x+6)＋(4x+2)＝？",
"opts": [
{
"h": "36x+12",
"ok": false,
"hint": {
"say": "9x 加 4x 是合併同類項，係數相加，不是相乘喔。",
"seg": [
{
"t": "9x 加 4x 是合併同類項，係數相加，不是相乘喔。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "9x 加 4x 是合併同類項，係數相加，不是相乘喔。"
}
},
{
"h": "13x+8",
"ok": true
},
{
"h": "13x+6",
"ok": false,
"hint": {
"say": "常數也要相加：6 加 2 是 8。",
"seg": [
{
"t": "常數也要相加：6 加 2 是 8。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "常數也要相加：6 加 2 是 8。"
}
}
],
"ok": {
"say": "沒錯！9x 加 4x 是 13x，6 加 2 是 8。這次沒有分數，所以不用通分。",
"seg": [
{
"t": "沒錯！9x 加 4x 是 13x，6 加 2 是 8。這次沒有分數，所以不用通分。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "沒錯！9x 加 4x 是 13x，6 加 2 是 8。這次沒有分數，所以不用通分。"
},
"again": {
"say": "換個說法：x 跟 x 放一起，9 個 x 加 4 個 x 是 13 個 x；數字跟數字放一起，6 加 2 是 8。",
"seg": [
{
"t": "換個說法：x 跟 x 放一起，9 個 x 加 4 個 x 是 13 個 x；數字跟數字放一起，6 加 2 是 8。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：x 跟 x 放一起，9 個 x 加 4 個 x 是 13 個 x；數字跟數字放一起，6 加 2 是 8。"
},
"okdraw": [],
"okwrite": [
{
"t": "a",
"h": "(1) 鋪色面積＝13x+8"
}
]
}
},
{
"stage": "類題挑戰",
"scene": "lei",
"say": "最後一題：x 等於 3 的時候，面積是多少？",
"seg": [
{
"t": "最後一題：x 等於 3 的時候，面積是多少？",
"r": 1,
"p": 1.12,
"b": 0
}
],
"tts": "最後一題：x 等於 3 的時候，面積是多少？",
"draw": [],
"write": [],
"hide": [],
"quiz": {
"ask": "x＝3 時，13x+8＝？",
"opts": [
{
"h": "39",
"ok": false,
"hint": {
"say": "13 乘 3 是 39，還要再加 8 喔。",
"seg": [
{
"t": "13 乘 3 是 39，還要再加 8 喔。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "13 乘 3 是 39，還要再加 8 喔。"
}
},
{
"h": "47",
"ok": true
},
{
"h": "94",
"ok": false,
"hint": {
"say": "這次的式子沒有分母，不用乘 2 也不用除以 2，直接 13 乘 3 再加 8。",
"seg": [
{
"t": "這次的式子沒有分母，不用乘 2 也不用除以 2，直接 13 乘 3 再加 8。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "這次的式子沒有分母，不用乘 2 也不用除以 2，直接 13 乘 3 再加 8。"
}
}
],
"ok": {
"say": "全對！13 乘 3 是 39，加 8 是 47。驗算一下：上段 11、下段 7；11 乘 6 除以 2 是 33，7 乘 4 除以 2 是 14，33 加 14，剛好 47。",
"seg": [
{
"t": "全對！13 乘 3 是 39，加 8 是 47。驗算一下：上段 11、下段 7；11 乘 6 除以 2 是 33，7 乘 4 除以 2 是 14，33 加 14，剛好 47。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "全對！13 乘 3 是 39，加 8 是 47。驗算一下：上段 11、下段 7；11 乘 6 除以 2 是 33，7 乘 4 除以 2 是 14，33 加 14，剛好 47。"
},
"again": {
"say": "換個說法：把 3 放進 x 的位置：13 乘 3 是 39，39 加 8 是 47。",
"seg": [
{
"t": "換個說法：把 3 放進 x 的位置：13 乘 3 是 39，39 加 8 是 47。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "換個說法：把 3 放進 x 的位置：13 乘 3 是 39，39 加 8 是 47。"
},
"okdraw": [
{
"id": "lv3",
"svg": "<text x=\"470\" y=\"34\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" class=\"fx a-stamp\" style=\"fill:#d63a2f;--d:0.60s\">33+14=47</text><g class=\"fx a-fall spk\" style=\"--d:0.80s;--du:1.8s;--x:-30px;--y:180px\"><rect x=\"20\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ffd84a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.92s;--du:2.0s;--x:7px;--y:233px\"><rect x=\"23\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ff8a3d\"/></g><g class=\"fx a-fall spk\" style=\"--d:1.04s;--du:2.2s;--x:-16px;--y:196px\"><rect x=\"26\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#1f5fd1\"/></g><g class=\"fx a-fall spk\" style=\"--d:1.16s;--du:2.4000000000000004s;--x:21px;--y:249px\"><rect x=\"29\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#17804a\"/></g><g class=\"fx a-fall spk\" style=\"--d:1.28s;--du:1.8s;--x:-2px;--y:212px\"><rect x=\"32\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#d63a2f\"/></g><g class=\"fx a-fall spk\" style=\"--d:1.40s;--du:2.0s;--x:-25px;--y:265px\"><rect x=\"35\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#7b4bc4\"/></g><g class=\"fx a-fall spk\" style=\"--d:1.52s;--du:2.2s;--x:12px;--y:228px\"><rect x=\"38\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ffd84a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.80s;--du:2.4000000000000004s;--x:-11px;--y:191px\"><rect x=\"41\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ff8a3d\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.92s;--du:1.8s;--x:26px;--y:244px\"><rect x=\"44\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#1f5fd1\"/></g><g class=\"fx a-fall spk\" style=\"--d:1.04s;--du:2.0s;--x:3px;--y:207px\"><rect x=\"47\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#17804a\"/></g><g class=\"fx a-fall spk\" style=\"--d:1.16s;--du:2.2s;--x:-20px;--y:260px\"><rect x=\"50\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#d63a2f\"/></g><g class=\"fx a-fall spk\" style=\"--d:1.28s;--du:2.4000000000000004s;--x:17px;--y:223px\"><rect x=\"53\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#7b4bc4\"/></g><g class=\"fx a-fall spk\" style=\"--d:1.40s;--du:1.8s;--x:-6px;--y:186px\"><rect x=\"56\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ffd84a\"/></g><g class=\"fx a-fall spk\" style=\"--d:1.52s;--du:2.0s;--x:-29px;--y:239px\"><rect x=\"59\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ff8a3d\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.80s;--du:2.2s;--x:8px;--y:202px\"><rect x=\"62\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#1f5fd1\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.92s;--du:2.4000000000000004s;--x:-15px;--y:255px\"><rect x=\"65\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#17804a\"/></g><g class=\"fx a-fall spk\" style=\"--d:1.04s;--du:1.8s;--x:22px;--y:218px\"><rect x=\"68\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#d63a2f\"/></g><g class=\"fx a-fall spk\" style=\"--d:1.16s;--du:2.0s;--x:-1px;--y:181px\"><rect x=\"71\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#7b4bc4\"/></g><g class=\"fx a-fall spk\" style=\"--d:1.28s;--du:2.2s;--x:-24px;--y:234px\"><rect x=\"74\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ffd84a\"/></g><g class=\"fx a-fall spk\" style=\"--d:1.40s;--du:2.4000000000000004s;--x:13px;--y:197px\"><rect x=\"77\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ff8a3d\"/></g><g class=\"fx a-fall spk\" style=\"--d:1.52s;--du:1.8s;--x:-10px;--y:250px\"><rect x=\"80\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#1f5fd1\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.80s;--du:2.0s;--x:27px;--y:213px\"><rect x=\"83\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#17804a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.92s;--du:2.2s;--x:4px;--y:266px\"><rect x=\"86\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#d63a2f\"/></g><g class=\"fx a-fall spk\" style=\"--d:1.04s;--du:2.4000000000000004s;--x:-19px;--y:229px\"><rect x=\"89\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#7b4bc4\"/></g><g class=\"fx a-fall spk\" style=\"--d:1.16s;--du:1.8s;--x:18px;--y:192px\"><rect x=\"92\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ffd84a\"/></g><g class=\"fx a-fall spk\" style=\"--d:1.28s;--du:2.0s;--x:-5px;--y:245px\"><rect x=\"95\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ff8a3d\"/></g>"
}
],
"okwrite": [
{
"t": "c",
"h": "x＝3：BC＝11，AD＝7；11×6÷2＋7×4÷2＝33＋14＝47 ✓"
},
{
"t": "a",
"h": "(2) 鋪色面積＝47"
}
]
}
},
{
"stage": "重點回顧",
"scene": "lei",
"say": "你真的會了！幫你抓一下重點：先分析已知、要求、特別的地方；怪四邊形切成兩個三角形；選底跟高都已知的那條對角線；高只要垂直，可以落在外面；最後分配律、通分、合併，再代值驗算。",
"seg": [
{
"t": "你真的會了！幫你抓一下重點：先分析已知、要求、特別的地方；怪四邊形切成兩個三角形；選底跟高都已知的那條對角線；高只要垂直，可以落在外面；最後分配律、通分、合併，再代值驗算。",
"r": 1,
"p": 1.06,
"b": 0
}
],
"tts": "你真的會了！幫你抓一下重點：先分析已知、要求、特別的地方；怪四邊形切成兩個三角形；選底跟高都已知的那條對角線；高只要垂直，可以落在外面；最後分配律、通分、合併，再代值驗算。",
"draw": [
{
"id": "fin",
"svg": "<g class=\"fx a-fall spk\" style=\"--d:0.20s;--du:1.8s;--x:-30px;--y:180px\"><rect x=\"20\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ffd84a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.32s;--du:2.0s;--x:7px;--y:233px\"><rect x=\"23\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ff8a3d\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.44s;--du:2.2s;--x:-16px;--y:196px\"><rect x=\"26\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#1f5fd1\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.56s;--du:2.4000000000000004s;--x:21px;--y:249px\"><rect x=\"29\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#17804a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.68s;--du:1.8s;--x:-2px;--y:212px\"><rect x=\"32\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#d63a2f\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.80s;--du:2.0s;--x:-25px;--y:265px\"><rect x=\"35\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#7b4bc4\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.92s;--du:2.2s;--x:12px;--y:228px\"><rect x=\"38\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ffd84a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.20s;--du:2.4000000000000004s;--x:-11px;--y:191px\"><rect x=\"41\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ff8a3d\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.32s;--du:1.8s;--x:26px;--y:244px\"><rect x=\"44\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#1f5fd1\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.44s;--du:2.0s;--x:3px;--y:207px\"><rect x=\"47\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#17804a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.56s;--du:2.2s;--x:-20px;--y:260px\"><rect x=\"50\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#d63a2f\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.68s;--du:2.4000000000000004s;--x:17px;--y:223px\"><rect x=\"53\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#7b4bc4\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.80s;--du:1.8s;--x:-6px;--y:186px\"><rect x=\"56\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ffd84a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.92s;--du:2.0s;--x:-29px;--y:239px\"><rect x=\"59\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ff8a3d\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.20s;--du:2.2s;--x:8px;--y:202px\"><rect x=\"62\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#1f5fd1\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.32s;--du:2.4000000000000004s;--x:-15px;--y:255px\"><rect x=\"65\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#17804a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.44s;--du:1.8s;--x:22px;--y:218px\"><rect x=\"68\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#d63a2f\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.56s;--du:2.0s;--x:-1px;--y:181px\"><rect x=\"71\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#7b4bc4\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.68s;--du:2.2s;--x:-24px;--y:234px\"><rect x=\"74\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ffd84a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.80s;--du:2.4000000000000004s;--x:13px;--y:197px\"><rect x=\"77\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ff8a3d\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.92s;--du:1.8s;--x:-10px;--y:250px\"><rect x=\"80\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#1f5fd1\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.20s;--du:2.0s;--x:27px;--y:213px\"><rect x=\"83\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#17804a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.32s;--du:2.2s;--x:4px;--y:266px\"><rect x=\"86\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#d63a2f\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.44s;--du:2.4000000000000004s;--x:-19px;--y:229px\"><rect x=\"89\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#7b4bc4\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.56s;--du:1.8s;--x:18px;--y:192px\"><rect x=\"92\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ffd84a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.68s;--du:2.0s;--x:-5px;--y:245px\"><rect x=\"95\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ff8a3d\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.80s;--du:2.2s;--x:-28px;--y:208px\"><rect x=\"98\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#1f5fd1\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.92s;--du:2.4000000000000004s;--x:9px;--y:261px\"><rect x=\"101\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#17804a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.20s;--du:1.8s;--x:-14px;--y:224px\"><rect x=\"104\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#d63a2f\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.32s;--du:2.0s;--x:23px;--y:187px\"><rect x=\"107\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#7b4bc4\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.44s;--du:2.2s;--x:0px;--y:240px\"><rect x=\"110\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ffd84a\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.56s;--du:2.4000000000000004s;--x:-23px;--y:203px\"><rect x=\"113\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#ff8a3d\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.68s;--du:1.8s;--x:14px;--y:256px\"><rect x=\"116\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#1f5fd1\"/></g><g class=\"fx a-fall spk\" style=\"--d:0.80s;--du:2.0s;--x:-9px;--y:219px\"><rect x=\"119\" y=\"10\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#17804a\"/></g><g class=\"fx a-wob\" style=\"--d:0.60s\"><path transform=\"translate(330 128) scale(5)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\" stroke=\"#e0a800\" stroke-width=\".6\"/></g><g class=\"fx a-bounce\" style=\"--d:1.20s\"><rect x=\"272\" y=\"172\" width=\"116\" height=\"42\" rx=\"12\" fill=\"#ffffff\" stroke=\"#d63a2f\" stroke-width=\"3\"/><text x=\"330\" y=\"202\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" style=\"fill:#d63a2f\">過關！</text></g><g class=\"fx a-spark spk\" style=\"--d:1.00s;--x:86px;--y:21px\"><path transform=\"translate(330 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.06s;--x:61px;--y:53px\"><path transform=\"translate(330 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.12s;--x:20px;--y:70px\"><path transform=\"translate(330 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.00s;--x:-27px;--y:69px\"><path transform=\"translate(330 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.06s;--x:-66px;--y:49px\"><path transform=\"translate(330 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.12s;--x:-88px;--y:16px\"><path transform=\"translate(330 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.00s;--x:-86px;--y:-21px\"><path transform=\"translate(330 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.06s;--x:-61px;--y:-53px\"><path transform=\"translate(330 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#1f5fd1\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.12s;--x:-20px;--y:-70px\"><path transform=\"translate(330 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#17804a\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.00s;--x:27px;--y:-69px\"><path transform=\"translate(330 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#d63a2f\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.06s;--x:66px;--y:-49px\"><path transform=\"translate(330 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ffd84a\"/></g><g class=\"fx a-spark spk\" style=\"--d:1.12s;--x:88px;--y:-16px\"><path transform=\"translate(330 128)\" d=\"M0 -7L2 -2L7 -2L3 1L4.6 6.5L0 3.3L-4.6 6.5L-3 1L-7 -2L-2 -2Z\" fill=\"#ff8a3d\"/></g>"
}
],
"write": [
{
"t": "r",
"h": [
"先分析：已知、要求、哪裡特別",
"不規則四邊形 ⇒ 切成兩個三角形",
"選對角線：切完後底、高都已知",
"高只要垂直，可以落在延長線上",
"分配律 → 通分 → 合併 → 代值驗算"
]
}
],
"hide": []
}
]
};
