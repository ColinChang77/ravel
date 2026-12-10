export type Note = { id: string; title: string; topic: string; source: string; summary: string; original: string; tags: string[]; createdAt?: string };
export const seedNotes: Note[] = [
['ETF 入門：一籃子投資的起點','ETF 入門','截圖','ETF 將多種資產放進一個投資組合，可分散個別公司的風險；仍須留意市場波動與持有成本。','ETF 懶人包：指數型基金追蹤一組標的，買進一檔就能持有多家公司。分散投資不代表保證獲利。','ETF,分散風險,內扣費用'],
['內扣費用，如何影響長期報酬？','ETF 入門','Threads 連結','經理費與保管費會由基金資產扣除，反映在淨值中；比較 ETF 時應觀察總費用率。','同樣追蹤指數的 ETF，長期成本也值得比較。內扣費用不是每次交易另外收取，而是反映在基金淨值。','內扣費用,長期投資'],
['定期定額：把投資變成習慣','投資方法','文字','固定時間投入固定金額，有助分散買入時點，但無法消除市場風險。','每月固定投入，不需猜測最低點。價格低時買入較多單位，價格高時較少。','定期定額,紀律'],
['高股息，不等於高報酬','ETF 入門','網址','配息是資產分配的一部分，評估成果應同時看價格變化與配息的總報酬。','除息後淨值會調整。高配息率不能直接當成投資報酬率。','配息,總報酬'],
['先準備緊急預備金','理財基礎','文字','投資前先預留生活所需的緊急資金，避免急需用錢時被迫賣出。','以數月必要生活支出作為起點，依收入穩定度調整。','現金流,預備金'],
['複利：時間也是本金的一部分','理財基礎','截圖','讓收益持續參與累積，時間越長，累積差異可能越明顯；實際報酬並不固定。','複利是收益再投入後繼續產生收益的過程。','複利,長期投資'],
['股票與債券的資產配置','投資方法','網址','不同資產有不同風險，配置比例應配合資金用途與承受波動的能力。','股票與債券都可能下跌，分散配置也不能保證不虧損。','資產配置,分散風險'],
['追蹤誤差：指數與基金的距離','ETF 入門','文字','基金表現可能因費用、持股調整與交易成本而偏離指數。','比較 ETF 時，除了費用，也觀察追蹤指數的穩定程度。','追蹤誤差,內扣費用'],
['風險承受度，先問自己','理財基礎','網址','先想清楚多久後用錢，以及下跌時能否維持計畫，再決定投資比例。','短期要用的資金不宜承擔過大波動。','風險,資產配置'],
['再平衡：回到原本的計畫','投資方法','文字','定期檢查資產比例，必要時調整回目標配置，同時考慮交易成本。','當不同資產漲跌後，原本比例會改變。再平衡讓風險回到計畫範圍。','再平衡,紀律'],
["債券價格與利率的蹺蹺板", "理財基礎", "截圖", "市場利率上升時，既有固定利率債券的價格通常承壓；到期時間也影響波動。", "新債利息更高，舊債就需要調整價格才有吸引力。債券仍有利率與信用風險。", "債券,風險,資產配置"],
["用生活費估算預備金", "理財基礎", "網址", "先列房租、飲食與交通等必要支出，再估算預留月數，與投資帳戶分開管理。", "小陳練習：每月必要支出一萬五，先以四個月六萬元作為虛構試算。", "預備金,現金流"],
["配息再投入的複利練習", "投資方法", "Threads 連結", "把暫時不用的收益再投入，可讓未來收益參與累積；結果取決於市場與成本。", "不要把假設年報酬當成承諾。練習比較領出收益與再投入的長期差異。", "複利,總報酬,長期投資"],
["定期定額也要檢查預算", "投資方法", "截圖", "投入金額先配合穩定現金流，保留生活費與預備金，才較容易持續執行。", "每月先記帳，再設定可承受的扣款額。臨時收入不一定適合直接加碼。", "定期定額,現金流,紀律"],
["高股息的產業集中問題", "ETF 入門", "文字", "高股息策略可能集中在特定產業，應檢查持股分布，避免把檔數多當成充分分散。", "同時買兩檔 ETF，也可能持有很多相同股票。先比較成分股，再討論分散。", "高股息,分散風險,風險"],
["資產配置先寫下用錢時間", "投資方法", "Threads 連結", "把短期學費與長期資金分開規劃，資產比例才能對應真正的用途。", "小陳把下學期學費保留為現金，長期不用的部分才納入配置練習。", "資產配置,預備金,風險"],
["費用率的十年試算", "ETF 入門", "網址", "費用差距會逐年累積，比較時須使用相同的期間與假設，並留意追蹤差異。", "用相同本金、相同假設報酬比較兩種費用率，只用來理解成本，不預測績效。", "內扣費用,複利,追蹤誤差"],
["每月檢查，半年再平衡", "投資方法", "截圖", "以固定頻率檢查比例，偏離目標時可先用新投入資金調整，並衡量交易成本。", "避免每次市場波動都交易。先寫好規則，再用紀錄檢查是否有照計畫。", "再平衡,紀律,資產配置"],
["英文單字放回句子裡", "英文學習", "文字", "把單字與自己理解的句子一起記，回想時練習用法，比只背中文翻譯更有線索。", "今日練習：把 allocate 放進分配讀書時間的句子，再隔天自行造句。", "主動回想,英文單字"],
["間隔複習的三次回想", "英文學習", "截圖", "先遮住答案回想，再拉開複習間隔；不熟的單字應縮短間隔並補上例句。", "今天、兩天後、一週後各練一次。忘記時先找線索，再看答案。", "主動回想,間隔複習,紀律"],
["閱讀時只挑五個生字", "英文學習", "網址", "先讀懂段落，再挑影響理解的生字記錄，讓學習量維持在可複習的範圍。", "每篇文章只收五個常見詞。不是每個陌生單字都需要立刻查字典。", "英文單字,專注"],
["番茄鐘先留一個小目標", "時間管理", "Threads 連結", "開始前寫下一個可完成的小目標，專注一段時間後休息，並依疲勞調整長度。", "今天的二十五分鐘只做一件事：整理內扣費用筆記，手機先放遠。", "專注,時間規劃"],
["每週回顧收藏與待辦", "時間管理", "文字", "固定留一小段時間檢查收藏與待辦，刪去不需要的項目，替重要內容安排回想。", "週日晚間整理十分鐘：本週學到什麼、哪裡還不懂、下週何時複習。", "間隔複習,時間規劃,紀律"],
["把複習放進行事曆", "時間管理", "截圖", "把複習安排在明確時段，先從五分鐘開始，比等有空再做更容易持續。", "晚飯後五分鐘回想三個概念。完成後留下紀錄，隔天就知道接著做什麼。", "時間規劃,主動回想,紀律"]
].map((n,i)=>({ id:`note-${i}`,title:n[0],topic:n[1],source:n[2],summary:n[3],original:n[4],tags:n[5].split(','),createdAt:new Date(Date.now()-(20-Math.floor(i*20/23))*86400000).toISOString() }));
// 虛構情境；測驗與閃卡共用這 30 道投資基礎題。
export const questions = [
{question:'ETF 的「內扣費用」如何收取？',options:['每次下單時另外付給券商','從基金資產扣除，反映在淨值','領到配息時由銀行扣款'],answer:1,explanation:'經理費與保管費由基金資產扣除，反映在淨值；券商交易手續費是另一項成本。',note:1},
{question:'小陳每月固定投入 3,000 元。價格下跌時，同樣金額通常能買到多少單位？',options:['較少單位','和上個月相同的單位','較多單位'],answer:2,explanation:'不考慮交易成本，單位價格越低，同樣金額能買到越多單位；這不代表後續一定獲利。',note:2},
{question:'一筆投資期初值 100 元，期末值 96 元，期間領息 6 元。忽略成本，總報酬率是多少？',options:['2%','6%','−4%'],answer:0,explanation:'總報酬率為（96 − 100 ＋ 6）÷ 100 ＝ 2%，要一起計算價格變化與配息。',note:3},
{question:'甲 ETF 配息率較高，乙 ETF 價格漲幅較大。要比較投資成果，還缺哪一步？',options:['改用最近一次配息率排名','只比較除息前的價格','用相同期間計算含息總報酬'],answer:2,explanation:'必須在相同期間比較價格變化加配息的總報酬，並留意成本；配息率本身不等於報酬率。',note:3},
{question:'小陳剛開始工作，手上只有下個月的生活費。第一步較適合做什麼？',options:['先準備可隨時動用的緊急預備金','先把生活費投入股票型 ETF','用信用卡額度取代預備金'],answer:0,explanation:'先保留生活與突發支出所需的資金，可減少急用錢時被迫賣出投資的機會。',note:4},
{question:'小陳把投資收益再投入。這個動作為什麼有助於複利累積？',options:['再投入後的市場報酬會變固定','收益也有機會繼續產生收益','基金會因此免收內扣費用'],answer:1,explanation:'複利來自收益再參與累積；市場報酬仍會波動，費用也仍然存在。',note:5},
{question:'明年要用的學費，和十年後才用的資金，配置方式應如何考量？',options:['兩筆資金都依近期漲幅配置','兩筆資金都採相同股票比例','依用錢時間與可承受波動分別規劃'],answer:2,explanation:'短期用途較難承受價格波動；資產配置應配合資金用途與風險承受能力。',note:6},
{question:'某 ETF 與追蹤指數的表現出現差距，哪一項可能是原因？',options:['基金費用與持股調整的交易成本','投資人自行支付給券商的下單手續費','投資人領到配息後再投入的時間'],answer:0,explanation:'費用、交易成本及持股調整等因素，都可能使基金報酬偏離追蹤指數。',note:7},
{question:'帳面下跌時，小陳發現自己連生活開支都受影響。重新規劃前，最該先確認什麼？',options:['哪一檔最近反彈最快','資金用途、預備金與可承受損失','朋友持有最多的股票'],answer:1,explanation:'承受風險不只看心理感受，也包括資金多久後要用、生活是否有緩衝。',note:8},
{question:'原訂股票六成、債券四成，漲跌後變成八成與兩成。再平衡的目的是什麼？',options:['把所有債券換成近期強勢股票','每天追著價格恢復相同比例','讓配置風險回到原先設定的範圍'],answer:2,explanation:'再平衡是依事先規則調回目標配置，執行時也需考慮交易成本，並非追逐近期績效。',note:9},
{question:'市場利率上升，其他條件相同時，既有固定利率債券的價格通常如何變化？',options:['承受下跌壓力','跟著票面利率一起上升','維持原價直到到期'],answer:0,explanation:'新發行債券的利息較有吸引力，舊債通常須調低價格；實際波動也受存續期間與信用等因素影響。',note:10},
{question:'小陳每月必要支出 15,000 元，想預留四個月。這筆預備金應是多少？',options:['45,000 元','60,000 元','75,000 元'],answer:1,explanation:'15,000 × 4 ＝ 60,000 元。這只是虛構試算，實際預留月數應依收入穩定度等條件調整。',note:11},
{question:'暫時不需要領出配息的小陳，想比較領出與再投入。哪種試算方式較公平？',options:['兩方案採不同本金，選結果較高的','把假設報酬當成未來固定利息','使用相同本金、期間與報酬假設'],answer:2,explanation:'固定比較條件，才能看出收益再投入的影響；試算用的報酬假設不是未來績效承諾。',note:12},
{question:'小陳的收入不固定，設定每月投資扣款前，應先做哪件事？',options:['扣除必要支出，檢查預備金與可投入金額','用最高收入月份決定固定扣款額','先設定扣款，再用借款補生活費'],answer:0,explanation:'定期定額也需要可持續的預算，先確保生活支出與預備金，較能維持投入紀律。',note:13},
{question:'小陳持有兩檔高股息 ETF，卻發現前十大持股很像。這代表什麼？',options:['兩檔基金的價格波動會互相抵銷','持股可能重疊，分散程度未必增加很多','兩檔的總報酬必定相同'],answer:1,explanation:'基金檔數多不代表底層資產分散，應檢查持股重疊與產業集中情形。',note:14},
{question:'下學期學費和長期投資金混在同一帳戶，小陳可以如何改善規劃？',options:['先等股市上漲再分開','依帳戶餘額平均買入各種資產','先把近期要用的學費獨立保留'],answer:2,explanation:'先依用錢時間區分資金，近期必要支出保留為適合動用的資金，再規劃長期配置。',note:15},
{question:'兩檔 ETF 追蹤相同指數，想了解費用差距的長期影響，試算時應固定哪些條件？',options:['本金、期間與費用前報酬假設','基金的名稱與每次成交價格','每年的配息金額與買入單位數'],answer:0,explanation:'用相同本金、期間與費用前報酬假設，才較能單獨觀察費用差異；也要留意追蹤表現。',note:16},
{question:'配置偏離目標，但小陳下個月仍有新資金投入。較能減少賣出交易的做法是？',options:['先賣光所有資產再重新買入','優先把新資金投入比例不足的資產','把新資金全投入近期漲最多的資產'],answer:1,explanation:'以新投入資金補足比例不足的資產，是再平衡的一種方法；仍需檢查調整幅度與成本。',note:17},
{question:'買進一檔持有多家公司股票的 ETF，主要分散的是哪種風險？',options:['整體股市一起下跌的風險','交易時需要支付費用的風險','單一公司表現不佳的風險'],answer:2,explanation:'一籃子持股可降低單一公司對組合的影響，但市場整體下跌仍可能造成虧損。',note:0},
{question:'基金除息時，若其他條件不變，淨值通常如何調整？',options:['扣除配息金額','加上配息金額','維持不變，因配息是額外獲利'],answer:0,explanation:'配息是基金資產的一部分，除息時淨值相應調整；領息不能單獨視為額外賺到的報酬。',note:3},
{question:'比較兩檔 ETF 的長期持有成本，哪項資料比只看經理費更完整？',options:['基金成立時的發行價格','包含其他基金支出的總費用率','最近一次的配息金額'],answer:1,explanation:'總費用率涵蓋比經理費更廣的基金費用；投資人自身的交易成本也要另外評估。',note:1},
{question:'投資組合同時持有股票與債券，遇到市場變動時可能發生什麼事？',options:['債券會精確抵銷股票的損失','只要各占一半就不會出現虧損','兩類資產也可能同時下跌'],answer:2,explanation:'不同資產分散配置有助管理風險，並不能保證不虧損，股票與債券也可能同跌。',note:6},
{question:'定期定額進行半年後，市場持續下跌。哪個解讀較合理？',options:['分散進場時點仍可能產生帳面虧損','買入單位較多就已經賺錢','投入滿半年就能排除市場風險'],answer:0,explanation:'定期定額改變投入方式，無法排除市場風險；單位數增加也不等於投資總值增加。',note:2},
{question:'小陳的工作收入變得不穩定，預備金規劃需要怎麼處理？',options:['沿用原金額，因為投資計畫已開始','重新檢查必要支出與需預留的月數','改放進波動較大的投資以增加收益'],answer:1,explanation:'預備金應隨必要支出、收入穩定度與生活責任調整，並考慮能否及時動用。',note:4},
{question:'不考慮費用，10,000 元在假設每年報酬 5% 且收益再投入的情況下，兩年後是多少？',options:['10,500 元','11,000 元','11,025 元'],answer:2,explanation:'10,000 × 1.05 × 1.05 ＝ 11,025 元，第二年收益也包含首年收益所產生的部分；5% 僅為試算假設。',note:5},
{question:'若只比較基金與指數某一天的報酬差距，能充分判斷追蹤是否穩定嗎？',options:['還需要觀察一段期間的追蹤表現','可以，一天就能代表長期情形','只需再確認基金的配息頻率'],answer:0,explanation:'單日差距不能充分反映長期追蹤的穩定程度，還應觀察較長期間及造成差距的原因。',note:7},
{question:'小陳看到高配息廣告，準備買進前，哪個檢查最能補足「只看配息率」的盲點？',options:['確認配息日期是否接近發薪日','檢查持股集中程度與含息總報酬','挑選每單位配息金額最高的一檔'],answer:1,explanation:'配息率沒有完整描述風險與成果；持股產業分布及含息總報酬都值得一起檢查。',note:14},
{question:'小陳規劃十年投資，試算表每年都填相同報酬率。應如何閱讀結果？',options:['視為每年可領到的固定收入','把試算終值當作可保證的金額','當成理解假設的工具，實際報酬會波動'],answer:2,explanation:'固定報酬只是簡化試算的條件，市場報酬、成本與投入狀況改變時，結果也會不同。',note:12},
{question:'再平衡日前市場大漲，小陳想臨時提高股票目標比例。較有紀律的下一步是？',options:['先檢查用途與風險是否改變，再決定要不要修訂計畫','以這次漲幅直接決定新的目標比例','把目標比例改成和目前持有比例相同'],answer:0,explanation:'再平衡依既定規則管理風險；目標可以檢討，但應由資金用途與承受能力支持，避免只因近期漲幅追價。',note:9},
{question:'緊急支出突然增加，小陳發現原訂扣款會擠壓生活費。較適合怎麼調整？',options:['維持扣款，改以循環信用支付日常支出','先調整投入金額，重新確認生活費與預備金','把預備金全部拿去補足原定扣款'],answer:1,explanation:'投入紀律也要建立在可承受的預算上，資金狀況改變時，應先保障必要支出再調整計畫。',note:13}
];
export type Attempt = { q: number; correct: boolean; due: string; at: string };
// Calendar dates, rather than elapsed 24-hour blocks, keep streaks stable across DST.
export function calendarDay(value: string | number | Date) {
 const date = new Date(value);
 return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
}
export function createSeedHistory(now = Date.now()): Attempt[] {
 const result: Attempt[] = [];
 // Three completed weeks before today: 23 reviews each, 52% → 65% → 78%.
 [12,15,18].forEach((right, week) => {
  for (let i=0;i<23;i++) {
   const at=new Date(now);
   at.setDate(at.getDate()-(21-week*7-Math.floor(i*7/23)));
   at.setHours(8+i%4,10,0,0);
   const correct=(i*7)%23<right;
   const due=new Date(at);
   due.setDate(due.getDate()+(correct?7:2));
   result.push({q:(week*23+i)%questions.length,correct,at:at.toISOString(),due:due.toISOString()});
  }
 });
 return result;
}

// v2 stored the old build-time seed together with user answers. Replace only its
// recognizable 69-row prefix; keep every user answer and its calendar date.
export function migrateSeedHistory(attempts: Attempt[], now = Date.now()): Attempt[] {
 const expected=createSeedHistory(now);
 const hasSeed=attempts.length>=69 && expected.every((a,i)=>attempts[i].q===a.q && attempts[i].correct===a.correct);
 if (hasSeed) {
  const answers=attempts.slice(69);
  // Legacy seeds covered creation day −20 through creation day itself. The
  // replacement covers anchor −21 through anchor −1, so advance one calendar
  // day to preserve those dates. An untouched demo starts its 21 days afresh.
  const anchor=new Date(Math.max(...attempts.slice(0,69).map(a=>new Date(a.at).getTime())));
  anchor.setDate(anchor.getDate()+1);
  return [...createSeedHistory(answers.length?anchor.getTime():now), ...answers];
 }
 const anchor=attempts.length ? Math.min(now,...attempts.map(a=>new Date(a.at).getTime())) : now;
 return [...createSeedHistory(anchor),...attempts];
}

export function learningProgress(attempts: Attempt[], now = Date.now()) {
 const today=calendarDay(now);
 const days=new Set(attempts.map(a=>calendarDay(a.at)));
 let day=days.has(today)?today:today-1;
 let streak=0;
 while(days.has(day)){streak++;day--;}
 const latest=Object.values(attempts.reduce<Record<number,Attempt>>((acc,a)=>{
  if(!acc[a.q] || a.at>=acc[a.q].at) acc[a.q]=a;
  return acc;
 },{}));
 const weeks=[2,1,0].map(offset=>{
  const entries=attempts.filter(a=>{
   const age=today-calendarDay(a.at);
   return age>=(offset===0?0:offset*7+1) && age<=(offset+1)*7;
  });
  return {label:offset===0?'近 7 天＋今天':offset===1?'再前一週':'前三週',count:entries.length,
   rate:entries.length?Math.round(entries.filter(a=>a.correct).length/entries.length*100):0};
 });
 return {streak,latest,weeks,dueCount:latest.filter(a=>new Date(a.due).getTime()<=now).length};
}
export function createSeedVotes(): Record<string, number> {
 return Object.fromEntries(seedNotes.slice(0,20).map((n,i)=>[n.id,i===7||i===16?-1:1]));
}

// Deterministic, local keyword suggestions; unknown content stays unclassified.
export function classifyContent(content:string): {topic:string;tags:string[]} {
 const rules:[string,RegExp][]=[['ETF',/\betf\b|指數基金/i],['內扣費用',/內扣|費用率/],['英文單字',/英文|單字|vocabulary|english/i],['間隔複習',/間隔|複習/],['專注',/專注|番茄鐘/],['時間規劃',/時間管理|行事曆|時間規劃/],['資產配置',/資產配置|股票|債券/],['複利',/複利/],['預備金',/預備金/]];
 const tags=rules.filter(([,pattern])=>pattern.test(content)).map(([tag])=>tag);
 return {tags,topic:tags.includes('英文單字')?'英文學習':tags.some(t=>['專注','時間規劃'].includes(t))?'時間管理':tags.includes('ETF')||tags.includes('內扣費用')?'ETF 入門':tags.some(t=>['資產配置','複利','預備金'].includes(t))?'理財基礎':tags[0]||'未分類'};
}
