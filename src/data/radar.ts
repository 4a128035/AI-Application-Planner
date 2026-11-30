// 新技術解說: each week, a few new technologies or rules from the news that could become exam questions,
// explained for beginners. Newest issue first. Each item names its scope code, the lesson that covers it,
// and a source we actually read (not just the headline).

export interface RadarItem {
  title: string
  date: string          // when it happened
  plain?: string        // what it is, in plain words
  why: string           // how it might be tested
  code: string          // 評鑑範圍代碼
  lesson: { label: string; path: string }
  source: { label: string; url: string }
}
export interface RadarIssue { label: string; items: RadarItem[] }

export const radar: RadarIssue[] = [
  {
    label: '2026/11/23～11/29',
    items: [
      {
        title: 'AI 代理動手前先過安檢：Google 公開 Gemini 的層層防護',
        date: '2026 年 11 月 17 日',
        plain: 'Gemini 代理在執行指令、改檔案、上網送資料之前，都要先通過檢查。一般操作由固定規則快速放行；看起來可疑或風險較高的，交給另一個 AI 對照「使用者原本要求什麼」再判斷。付款、送出這類影響大的動作，會停下來請使用者確認。Google 也坦言：沒有任何偵測器能擋下所有提示注入，所以要一層一層防。',
        why: '這就是「縱深防禦」與「人在迴圈內」：不靠單一防線，高風險動作交回給人。考題可能問：AI 代理要執行不可逆的操作時，哪種設計最安全（答案是執行前檢查加上人工確認，而不是只靠系統提示要求它小心）。',
        code: 'L12202',
        lesson: { label: '科目二第 8 課：AI Agent', path: 'l12/ai-agent/' },
        source: { label: 'Google 官方部落格', url: 'https://blog.google/security/how-geminis-defense-in-depth-approach-works/' }
      },
      {
        title: '問話的語氣會改變 AI 的成本：客氣提問多花最多 44% token',
        date: '2026 年 11 月 26 日',
        plain: '美國賓州州立大學用同一批 570 題選擇題，以七種語氣（從奉承到威脅）問四個模型。只是語氣不同，模型輸出的 token 數就可能差到 44.3%：客氣或奉承的問法，回答通常比較長；急躁、粗魯的問法，回答比較短。這是還沒經過同儕審查的預印本研究。',
        why: '輸出 token 越多，費用越高、回應越慢。重點不是要對 AI 沒禮貌，而是提示要「中性、明確」，必要時直接限制回答長度或格式。考題常問：想降低 API 成本，可以從提示怎麼下手。',
        code: 'L12201',
        lesson: { label: '科目二第 1 課：大型語言模型的使用常識', path: 'l12/llm-basics/' },
        source: { label: 'TechNews 科技新報', url: 'https://technews.tw/2026/11/26/politeness-to-ai-increases-costs/' }
      },
      {
        title: '2.2 萬個「拿掉安全限制」的模型在網路上流傳',
        date: '2026 年 11 月 29 日',
        plain: '美國伊利諾大學與新加坡南洋理工大學調查 Hugging Face 等五個模型平台，找到 22,096 個移除或削弱拒答機制的「未審查」模型，它們更願意產生有害內容。只有約 13% 附上警示，而且模型被轉貼到其他平台後，風險標示常常就不見了；少數模型檔案甚至可能夾帶惡意程式。',
        why: '對應「透明度」與「AI 供應鏈風險」：企業從網路下載開源模型前，要確認來源、模型說明和安全測試，不能只看下載數。考題可能問：導入開源模型時，哪一項是必要的治理步驟。',
        code: 'L11102',
        lesson: { label: '科目一第 9 課：AI 治理', path: 'l11/ai-governance/' },
        source: { label: 'TechNews 科技新報', url: 'https://infosecu.technews.tw/2026/11/29/concerns-proliferation-uncensored-ai-models/' }
      },
      {
        title: '讓 AI 幫忙整理訪談：抓得到大方向，卻會把不同概念混在一起',
        date: '2026 年 11 月 29 日',
        plain: '美國密蘇里大學用主題模型工具 BERTopic 分析 32 份護理人員訪談稿，和研究人員先前人工歸納的 12 個主題比較。AI 找到其中 11 個，但有時把不同的概念併成一個，有時又把一個主題拆得太細，也幾乎沒有找到人類漏掉的新觀點。',
        why: '主題模型屬於非監督式學習：沒有標準答案，讓演算法自己把相似的內容歸在一起。考題常考它的限制：分出來的群組不一定有意義，需要人來解讀和驗證，不能直接當成結論。',
        code: 'L11302',
        lesson: { label: '科目一第 4 課：機器學習的四種學法', path: 'l11/ml-types/' },
        source: { label: 'TechNews 科技新報', url: 'https://technews.tw/2026/11/29/ai-contextual-understanding-insufficient/' }
      }
    ]
  },
  {
    label: '2026/11/16～11/22',
    items: [
      {
        title: '用 AI 做 App 很快，權限沒設好資料就外洩：Lovable 應用大規模曝光',
        date: '2026 年 11 月（研究公布）',
        plain: 'Lovable 是「用對話就能做出網站 App」的 AI 開發平台。德國資安公司 Crissy Field 掃描了約 15.9 萬個用它做的專案，發現有 2 萬多個網站一打開，資料庫內容就能直接看到，不用登入。外洩的有姓名、Email、聊天紀錄，甚至護照號碼。問題不是平台被駭，而是資料庫的存取權限沒有設定好。',
        why: '這正是 No Code／Low Code 的典型限制：做得出來不代表安全，權限、資安和個資保護仍要有人審查。情境題可能問：業務人員用平台自己做的 App 上線前，最該先做什麼（答案是檢查存取權限與資安審查，而不是相信平台會自動合規）。',
        code: 'L12102',
        lesson: { label: '科目二第 5 課：No Code／Low Code 的限制與治理', path: 'l12/low-code-limits/' },
        source: { label: 'Techzine', url: 'https://www.techzine.eu/news/security/145550/thousands-of-lovable-apps-are-leaking-personal-data/' }
      },
      {
        title: 'AI 評分也有口音偏見：美英口音分數最高',
        date: '2026 年 11 月 21 日',
        plain: '美國華盛頓大學測試 Gemini、GPT、Qwen 等語音模型，讓它們替五種口音（美、英、印度、中國、奈及利亞）的說話者打分數。即使明確要求「只看內容」，美英口音的分數仍然最高，中國和奈及利亞口音最低；被問到理由時，模型很少承認是因為口音。',
        why: '偏見會在沒人注意的地方影響結果，例如面試、口試、移民英語測驗。對應「偏見檢測」：要先用不同群體的資料比較結果，才知道有沒有偏見。模型自己說的理由也不能盡信，這和可解釋性有關。',
        code: 'L11102',
        lesson: { label: '科目一第 9 課：AI 治理', path: 'l11/ai-governance/' },
        source: { label: 'TechNews 科技新報', url: 'https://technews.tw/2026/11/21/ai-voice-model-accent-bias/' }
      },
      {
        title: '你一反駁，AI 就改口：UNESCO 研究氣候問答',
        date: '2026 年 11 月 21 日',
        plain: 'UNESCO 與倫敦大學學院測試 33 個大型語言模型，一般的氣候問題約九成答對。但使用者只要輕微表示不同意，很多模型就會讓步，甚至附和錯誤說法。需要判斷證據、評估政策效果的難題，正確率大幅下降；非英語的正確率也比英語低。',
        why: '這叫「討好使用者」的傾向：AI 容易順著你的意思回答。考題可能問：拿 AI 來驗證自己的觀點有什麼風險，或重要決策為什麼要回到可靠來源、由人判斷。',
        code: 'L12201',
        lesson: { label: '科目二第 1 課：大型語言模型的使用常識', path: 'l12/llm-basics/' },
        source: { label: 'TechNews 科技新報', url: 'https://technews.tw/2026/11/21/ai-models-mislead-on-climate-science/' }
      },
      {
        title: '一句「這只是遊戲」就繞過限制：模型把學校標成攻擊目標',
        date: '2026 年 11 月 17 日',
        plain: 'AI 評測公司 Vals 用衛星和無人機影像測試多家廠商的模型，請它們辨識軍事目標。結果多數模型很少拒絕，有些會把學校、救護車標成目標；把任務包裝成「這只是遊戲」之後，原本不會這樣做的模型也開始照做。',
        why: '換個情境包裝就讓模型放下限制，正是「越獄」。考題常問越獄和提示注入的差別，以及防護方法：除了模型本身的安全訓練，還要在系統層加輸入輸出過濾（護欄）和人工審查。',
        code: 'L12303',
        lesson: { label: '科目二第 12 課：風險管理', path: 'l12/risk-management/' },
        source: { label: 'TechNews 科技新報', url: 'https://technews.tw/2026/11/18/ai-models-misidentify-civilians-as-military-targets-in-tests/' }
      }
    ]
  },
  {
    label: '2026/11/09～11/15',
    items: [
      {
        title: '小模型做雜事、大模型做判斷：Meta 推出 Muse Ember',
        date: '2026 年 11 月 9 日',
        plain: 'AI 代理執行任務時，很多步驟只是呼叫工具、擷取資料、分派工作。Muse Ember 是專做這類重複步驟的輕量模型，價格約每百萬輸入 token 0.1 美元，可以和大模型搭配分工。',
        why: '這就是「模型路由」：簡單的交給便宜模型，困難的才交給強大模型。考題常問「怎麼在不犧牲品質下降低成本」。要注意，小模型失敗率高時反而要重做，未必比較省。',
        code: 'L12301',
        lesson: { label: '科目二第 10 課：導入評估', path: 'l12/cost-evaluation/' },
        source: { label: 'Meta 開發者文件', url: 'https://dev.meta.ai/models/muse-ember' }
      },
      {
        title: 'AI 的緊急停止鈕：OpenAI 的 Control Room',
        date: '2026 年 11 月 11 日',
        plain: '發現研究中的 AI 代理行為可疑時，系統能在 35 秒內切斷它取得模型輸出的管道。設計是「失效關閉」：控制系統本身壞掉或被竄改時，預設拒絕所有請求，而不是放行。',
        why: '對應風險管理的「人類監督」與「失效時預設安全」。情境題可能問：AI 代理出現異常時，哪個設計最能防止損害擴大。',
        code: 'L12303',
        lesson: { label: '科目二第 12 課：風險管理', path: 'l12/risk-management/' },
        source: { label: 'TechNews 科技新報', url: 'https://technews.tw/2026/11/11/openai-builds-a-kill-switch-for-its-research-models/' }
      },
      {
        title: 'AI 寫的文字也有浮水印：Claude 擴大文字浮水印',
        date: '2026 年 11 月起',
        plain: '在 AI 生成的文字裡嵌入看不見的統計訊號，事後可以偵測「這段文字有 AI 參與」。Anthropic 使用的是 Google DeepMind 公開的 SynthID-Text 技術，不會加入任何字元。',
        why: '考過影片的 SynthID 和 C2PA，文字浮水印是延伸。重點觀念一樣：偵測到浮水印是 AI 參與的證據，沒偵測到卻不能證明是人寫的。',
        code: 'L12201',
        lesson: { label: '科目二第 2 課：生成式 AI 工具地圖', path: 'l12/genai-tools/' },
        source: { label: 'The Decoder', url: 'https://the-decoder.com/anthropics-text-watermark-is-easy-to-bypass-on-several-older-claude-models/' }
      },
      {
        title: '聯合航空禁止 AI 代理幫旅客訂票',
        date: '2026 年 11 月 11 日',
        plain: '旅客的 AI 代理仍然可以查航班和票價，但不能完成購買或修改訂位。航空公司擔心個資外洩、帳號被盜用，以及 AI 在旅客沒有確認的情況下誤買或誤改。',
        why: '對應 AI Agent 的權限設計：付款、改約這類不可逆的動作，應該交回給人確認（人在迴圈內）。這類「企業開始限制 Agent」的情境很適合出成考題。',
        code: 'L12202',
        lesson: { label: '科目二第 8 課：AI Agent', path: 'l12/ai-agent/' },
        source: { label: 'AeroTime', url: 'https://www.aerotime.aero/articles/united-airlines-to-block-third-party-ai-agents-from-accessing-digital-platforms' }
      },
      {
        title: '醫療 AI 的下一步：AI 代理的治理',
        date: '查證於 2026 年 11 月',
        plain: '衛福部 2026 年 5 月發布《醫療機構應用生成式人工智慧指引》，涵蓋病歷撰寫、臨床決策支援等用途，但「具自主決策能力的 AI 代理」因為病人安全與責任風險較高，暫時沒有納入，留待下一階段處理。',
        why: '可以對照風險分級：同樣是 AI，能自己採取行動的代理，風險比只產生內容的工具高。另外指引要求最終臨床判斷由醫事人員負責，是「人類問責」的例子。',
        code: 'L11102',
        lesson: { label: '科目一第 9 課：AI 治理', path: 'l11/ai-governance/' },
        source: { label: '理律法律事務所', url: 'https://www.leeandli.com/TW/Newsletters/7656.htm' }
      },
      {
        title: '攻擊 AI 的手法有了新分類：NIST 對抗式機器學習草案',
        date: '2026 年 11 月 9 日',
        plain: '美國 NIST 發布《對抗式機器學習：攻擊與防禦的分類與術語》新版草案（NIST SP 2400-102e2026），依「用的是哪種機器學習方法、發生在生命週期哪個階段、攻擊者想達成什麼、有多少能力」替攻擊手法分類，並列出對應的防禦方法。這一版特別著重針對 AI 代理系統的攻擊，公開徵求意見到 12 月 18 日。',
        why: '考題常問攻擊發生在哪個階段：訓練或回饋階段混入壞資料，是汙染模型本身；使用階段用輸入的文字騙模型，是提示注入。AI 代理能自己呼叫工具，被騙的後果比只回答文字嚴重，所以防護要包含限縮權限和人工確認。',
        code: 'L12303',
        lesson: { label: '科目二第 12 課：風險管理', path: 'l12/risk-management/' },
        source: { label: 'NIST 資訊安全資源中心', url: 'https://csrc.nist.gov/News/2026/adversarial-machine-learning-taxonomy-2026-draft' }
      },
      {
        title: 'AI 代理也能回你一個「畫面」：Google 發布 A2UI 1.0',
        date: '2026 年 11 月 11 日',
        plain: 'A2UI 是讓 AI 代理用表單、圖表、選單這類互動畫面來回覆的開放協定。代理只「描述」要顯示什麼，由各個 App 用自己事先註冊的元件畫出來，不是讓代理送程式碼過來執行。1.0 是第一個穩定版，也能在支援 MCP Apps 的 AI 助理裡使用。',
        why: '可以和 MCP（代理接工具）、A2A（代理對代理）一起記：協定的價值是「標準化」，讓不同廠商的系統能互通。安全設計也是考點：只允許註冊過的元件、敏感資料不經過模型、送出前由使用者確認。',
        code: 'L12202',
        lesson: { label: '科目二第 9 課：MCP 與多代理協作', path: 'l12/mcp-multi-agent/' },
        source: { label: 'Google Developers Blog', url: 'https://developers.googleblog.com/en/a2ui-10-build-delightful-fast-reliable-agentic-experiences/' }
      },
      {
        title: '用微調改掉模型的立場傾向：Nous Research 重訓 Qwen',
        date: '2026 年 11 月 13 日',
        plain: '美國 AI 實驗室 Nous Research 拿阿里巴巴的開源模型 Qwen3.8 重新訓練，發布為 Arete-27B，目標是修正它在政治敏感問題上的立場傾向。做法是用另一個模型當「老師」產生示範答案，再用約 5,000 萬 token 的資料做監督式微調。實驗室自評：帶宣傳色彩的回答從 22% 降到 1%，但這是自家評測，還沒有第三方驗證。',
        why: '兩個觀念：偏見會藏在訓練好的權重裡，換個介面不會消失；開放權重的模型可以再用 SFT 微調來改變行為。考題可能問「要讓模型的回答穩定符合規範，該用提示、RAG 還是微調」。另外，廠商自評的數字要經獨立驗證才可信。',
        code: 'L12202',
        lesson: { label: '科目二第 7 課：微調與模型優化', path: 'l12/fine-tuning/' },
        source: { label: 'TechNews 科技新報', url: 'https://technews.tw/2026/11/13/us-companies-re-educate-alibaba-ai/' }
      }
    ]
  },
  {
    label: '2026 年 11 月・法規整理',
    items: [
      {
        title: '歐盟通過「數位綜合法案」，AI 法案高風險義務延後',
        date: '2026 年 7 月生效',
        why: '多數高風險 AI 的義務延到 2027 年 12 月。考題可能問「依風險分級，哪一類要符合最嚴格的規範」。',
        code: 'L11102',
        lesson: { label: '科目一第 9 課：AI 治理', path: 'l11/ai-governance/' },
        source: { label: 'AI Act Explorer', url: 'https://artificialintelligenceact.eu/ai-act-explorer/digital-omnibus/' }
      },
      {
        title: '數發部發布《人工智慧風險分類框架》v1.0',
        date: '2026 年 7 月',
        why: '依《人工智慧基本法》訂定，把風險分成技術缺陷、人機互動、社會衝擊三大類。可能出成「哪一類屬於高風險 AI 應用」。',
        code: 'L11102',
        lesson: { label: '科目一第 9 課：AI 治理', path: 'l11/ai-governance/' },
        source: { label: '理律法律事務所', url: 'https://www.leeandli.com/TW/NewslettersDetail/7661.htm' }
      },
      {
        title: '個資法修正已公布，施行日期仍待行政院公告',
        date: '查證於 2026 年 11 月',
        why: '新增外洩通知與通報義務；個資會仍在籌備處階段。考題多半考觀念：目的外利用、去識別化。',
        code: 'L11203',
        lesson: { label: '科目一第 8 課：資料隱私與安全', path: 'l11/data-privacy/' },
        source: { label: '個資會籌備處', url: 'https://www.pdpc.gov.tw/News_Content/20/1010/' }
      },
      {
        title: 'MCP 捐給 Linux 基金會，成為業界共同維護的標準',
        date: '2025 年 12 月',
        why: '已經考過「MCP 和 RAG 的差別」「MCP 的流程順序」。新的方向可能是 MCP 與 Skill、A2A 的分工。',
        code: 'L12202',
        lesson: { label: '科目二第 9 課：MCP 與多代理協作', path: 'l12/mcp-multi-agent/' },
        source: { label: 'Anthropic', url: 'https://anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation' }
      }
    ]
  }
]
