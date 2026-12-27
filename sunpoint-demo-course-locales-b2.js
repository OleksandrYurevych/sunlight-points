/* Demo Trading course locale pack B2: 5 complete languages. */
(function(){'use strict';
const copyRows={
  "zh": {
    "name": "模拟交易",
    "desc": "使用模拟价格和虚拟余额练习，逐步学习交易终端。",
    "study": "学习课程",
    "resume": "继续课程",
    "review": "复习课程",
    "progress": "课程进度",
    "lesson": "课",
    "of": "/",
    "completed": "已完成",
    "locked": "完成上一课以解锁",
    "risk": "仅限模拟 • 不涉及真实资金，不保证收益",
    "theory": "理解原理",
    "practice": "在模拟终端中练习",
    "check": "快速测验",
    "correct": "正确！本课已完成。",
    "wrong": "不完全正确。请复习说明后再试。",
    "previous": "上一课",
    "next": "下一课",
    "finish": "课程已完成！",
    "finishText": "您已完成引导练习。请记录交易日志，复盘错误后再进行模拟。本课程不属于专业认证。",
    "local": "进度按个人资料保存在此浏览器中。",
    "close": "关闭课程",
    "total": "8 课",
    "practical": "实践学习",
    "terminal": "打开模拟终端",
    "share": "分享",
    "copyLink": "复制链接",
    "copied": "链接已复制"
  },
  "ja": {
    "name": "デモ取引",
    "desc": "シミュレーション価格と仮想残高で練習し、取引端末を段階的に学びましょう。",
    "study": "コースを学ぶ",
    "resume": "コースを続ける",
    "review": "レッスンを復習",
    "progress": "コースの進捗",
    "lesson": "レッスン",
    "of": "/",
    "completed": "完了",
    "locked": "前のレッスンを完了すると解放されます",
    "risk": "シミュレーション専用 • 実際の資金は使用せず、利益は保証されません",
    "theory": "仕組みを理解する",
    "practice": "デモ端末で試す",
    "check": "確認テスト",
    "correct": "正解！レッスン完了。",
    "wrong": "もう一歩です。説明を読み直して再挑戦してください。",
    "previous": "前へ",
    "next": "次のレッスン",
    "finish": "コース完了！",
    "finishText": "ガイド付き練習が完了しました。取引日誌をつけ、ミスを振り返ってからシミュレーションを繰り返しましょう。これは専門資格の認定ではありません。",
    "local": "進捗はプロフィールごとにこのブラウザに保存されます。",
    "close": "コースを閉じる",
    "total": "全8レッスン",
    "practical": "実践学習",
    "terminal": "デモ端末を開く",
    "share": "共有",
    "copyLink": "リンクをコピー",
    "copied": "リンクをコピーしました"
  },
  "ko": {
    "name": "모의 거래",
    "desc": "모의 가격과 가상 잔액으로 연습하세요. 거래 단말기를 단계별로 배웁니다.",
    "study": "과정 학습",
    "resume": "과정 이어서 학습",
    "review": "수업 복습",
    "progress": "과정 진행률",
    "lesson": "수업",
    "of": "/",
    "completed": "완료",
    "locked": "이전 수업을 완료하면 열립니다",
    "risk": "시뮬레이션 전용 • 실제 자금이나 수익 보장 없음",
    "theory": "개념 이해",
    "practice": "모의 거래 단말기에서 실습",
    "check": "빠른 확인 문제",
    "correct": "정답입니다! 수업 완료.",
    "wrong": "아쉽습니다. 설명을 다시 읽고 재도전하세요.",
    "previous": "이전",
    "next": "다음 수업",
    "finish": "과정 완료!",
    "finishText": "안내 실습을 완료했습니다. 거래 일지를 작성하고 실수를 검토한 뒤 시뮬레이션을 반복하세요. 이 과정은 전문 자격 인증이 아닙니다.",
    "local": "진행 상황은 프로필별로 이 브라우저에 저장됩니다.",
    "close": "과정 닫기",
    "total": "총 8개 수업",
    "practical": "실습 학습",
    "terminal": "모의 거래 단말기 열기",
    "share": "공유",
    "copyLink": "링크 복사",
    "copied": "링크를 복사했습니다"
  },
  "hi": {
    "name": "डेमो ट्रेडिंग",
    "desc": "सिमुलेटेड कीमतों और आभासी शेष राशि के साथ अभ्यास करें। टर्मिनल को चरण-दर-चरण सीखें।",
    "study": "पाठ्यक्रम पढ़ें",
    "resume": "पाठ्यक्रम जारी रखें",
    "review": "पाठ दोहराएँ",
    "progress": "पाठ्यक्रम की प्रगति",
    "lesson": "पाठ",
    "of": "में से",
    "completed": "पूरा",
    "locked": "खोलने के लिए पिछला पाठ पूरा करें",
    "risk": "केवल सिमुलेशन • वास्तविक धन या लाभ की गारंटी नहीं",
    "theory": "समझें",
    "practice": "डेमो टर्मिनल में आज़माएँ",
    "check": "त्वरित जाँच",
    "correct": "सही! पाठ पूरा हुआ।",
    "wrong": "पूरी तरह सही नहीं। व्याख्या दोबारा पढ़ें और फिर प्रयास करें।",
    "previous": "पिछला",
    "next": "अगला पाठ",
    "finish": "पाठ्यक्रम पूरा हुआ!",
    "finishText": "आपने निर्देशित अभ्यास पूरा कर लिया है। सिमुलेशन फिर करने से पहले ट्रेडिंग डायरी रखें और गलतियों की समीक्षा करें। यह पेशेवर प्रमाणन नहीं है।",
    "local": "आपकी प्रोफ़ाइल की प्रगति इस ब्राउज़र में सहेजी जाती है।",
    "close": "पाठ्यक्रम बंद करें",
    "total": "8 पाठ",
    "practical": "व्यावहारिक शिक्षण",
    "terminal": "डेमो टर्मिनल खोलें",
    "share": "साझा करें",
    "copyLink": "लिंक कॉपी करें",
    "copied": "लिंक कॉपी हुआ"
  },
  "id": {
    "name": "Trading demo",
    "desc": "Berlatih dengan harga simulasi dan saldo virtual. Pelajari terminal langkah demi langkah.",
    "study": "Pelajari kursus",
    "resume": "Lanjutkan kursus",
    "review": "Tinjau ulang pelajaran",
    "progress": "Kemajuan kursus",
    "lesson": "Pelajaran",
    "of": "dari",
    "completed": "Selesai",
    "locked": "Selesaikan pelajaran sebelumnya untuk membuka",
    "risk": "Hanya simulasi • Tanpa dana nyata atau jaminan keuntungan",
    "theory": "Pahami konsep",
    "practice": "Coba di terminal demo",
    "check": "Kuis singkat",
    "correct": "Benar! Pelajaran selesai.",
    "wrong": "Belum tepat. Baca kembali penjelasan dan coba lagi.",
    "previous": "Sebelumnya",
    "next": "Pelajaran berikutnya",
    "finish": "Kursus selesai!",
    "finishText": "Anda telah menyelesaikan latihan terpandu. Simpan jurnal trading dan tinjau kesalahan sebelum mengulangi simulasi. Ini bukan sertifikasi profesional.",
    "local": "Kemajuan disimpan di peramban ini untuk profil Anda.",
    "close": "Tutup kursus",
    "total": "8 pelajaran",
    "practical": "Pembelajaran praktis",
    "terminal": "Buka terminal demo",
    "share": "Bagikan",
    "copyLink": "Salin tautan",
    "copied": "Tautan disalin"
  }
};
const lessonRows={
  "zh": [
    [
      "模拟市场",
      "模拟机器人数据流为练习生成价格和蜡烛图。这些数值是合成数据，并非真实交易所报价。订单、余额和结果均为虚拟；良好的模拟结果不能预测真实收益。",
      "观察两根已收盘的蜡烛，记下开盘价、最高价、最低价、收盘价和成交量。比较当前价格与最近的收盘价。",
      "模拟交易盈利是否能保证真实盈利？",
      [
        "能",
        "不能"
      ],
      1
    ],
    [
      "做多与做空",
      "多头仓位从价格上涨中获益，空头仓位从价格下跌中获益。当价格反向变动时，两者都可能亏损。仓位大小代表风险敞口，而不是预期赚取的金额。",
      "假设入场价为100，数量为2，收盘价为95，计算多头和空头的毛盈亏。",
      "价格从100跌至95时，哪种仓位在扣费前盈利？",
      [
        "多头",
        "空头"
      ],
      1
    ],
    [
      "市价单与限价单",
      "市价单按可用价格成交，可能与显示报价不同。限价单设定价格限制，可能一直未成交。买入限价单以指定价格或更低价格成交，卖出限价单以指定价格或更高价格成交。模拟成交可能简化流动性和滑点。",
      "比较市价单和低于当前价格的限价单。观察订单状态，不要假定已经成交。",
      "限价单是否可能一直未成交？",
      [
        "是",
        "否"
      ],
      0
    ],
    [
      "保证金与杠杆",
      "保证金是为仓位投入的抵押资金。杠杆提高相对于保证金的风险敞口，放大相对于抵押资金的盈亏。例如100个模拟单位使用5×杠杆，名义敞口为500单位，并不是免费获得500单位。",
      "比较100单位与500单位风险敞口在价格反向变动2%时的理论亏损。本计算不计手续费。",
      "500单位风险敞口在价格反向变动2%后，毛亏损是多少？",
      [
        "2单位",
        "10单位",
        "100单位"
      ],
      1
    ],
    [
      "盈利、亏损与手续费",
      "多头毛P&L = 数量 ×（出场价 − 入场价）；空头的价格差方向相反。已实现P&L来自已平仓仓位，而未实现P&L随标记价格变化。交易手续费会降低净结果。",
      "假设多头数量为2，入场价100，平仓价105，计算毛P&L，再减去假设的1单位总手续费。",
      "本例中的净结果是多少？",
      [
        "9单位",
        "10单位",
        "11单位"
      ],
      0
    ],
    [
      "风险与强制平仓",
      "如果亏损消耗太多抵押资金，杠杆仓位可能被强制平仓。具体阈值取决于模拟器的保证金规则和手续费。强制平仓并非风险管理方案。设定较小的敞口上限，不要认为止损能保证出场价格，并查看可用保证金。",
      "在同样的不利价格变动下，比较假设的5×杠杆仓位与1×敞口，观察抵押资金缓冲减少的速度。",
      "更高的杠杆通常会使抵押资金对价格变化更加敏感吗？",
      [
        "是",
        "否"
      ],
      0
    ],
    [
      "止盈与止损",
      "止盈（TP）和止损（SL）是帮助制定交易计划的退出条件。多头通常将TP设在入场价上方、SL设在下方，空头通常相反。在快速变动的市场中，实际成交可能因手续费和价格跳空而不同。",
      "假设多头入场价为100，选择106作为可能的TP、97作为SL。比较扣费前计划的盈利和亏损。",
      "对于这个多头仓位，哪个价格是止损价？",
      [
        "106",
        "97"
      ],
      1
    ],
    [
      "可重复的练习流程",
      "从一个假设和风险预算开始。记录入场、订单类型、仓位大小、计划出场、成交情况和净结果。平仓后复盘交易理由和是否遵循计划，而不只看P&L。模拟无法消除真实市场的不确定性。",
      "完成一条模拟交易日志。写下下一次练习的一项改进，不要仅因短期盈利而改变计划。",
      "模拟交易后应该评估什么？",
      [
        "只看是否盈利",
        "成交、风险、交易理由和计划执行情况"
      ],
      1
    ]
  ],
  "ja": [
    [
      "模擬市場",
      "デモボットのデータ配信は練習用の価格とローソク足を生成します。これらは合成データで、実際の取引所の気配値ではありません。注文、残高、結果は仮想のものであり、デモでの好成績は実際の収益を予測するものではありません。",
      "確定したローソク足を2本観察し、始値、高値、安値、終値、出来高を記録しましょう。現在価格と直近の終値を比較してください。",
      "シミュレーションで利益が出れば実際の利益も保証されますか？",
      [
        "はい",
        "いいえ"
      ],
      1
    ],
    [
      "ロングとショート",
      "ロングポジションは価格上昇で利益を得やすく、ショートは価格下落で利益を得やすくなります。価格が逆方向に動けば、どちらも損失が生じます。ポジションサイズはエクスポージャーの大きさであり、期待収益額ではありません。",
      "仮に100で数量2を建て、95で決済した場合のロングとショートの手数料控除前の損益を計算してください。",
      "価格が100から95に下がったとき、手数料控除前に利益が出るのはどちらですか？",
      [
        "ロング",
        "ショート"
      ],
      1
    ],
    [
      "成行注文と指値注文",
      "成行注文は利用可能な価格で約定し、表示された気配値と異なる場合があります。指値注文には価格条件があり、未約定のまま残ることがあります。買い指値は指定価格以下、売り指値は指定価格以上で約定します。デモでは流動性やスリッページが簡略化される場合があります。",
      "成行注文と現在価格より低い指値注文を比較しましょう。約定したと決めつけず、注文状況を確認してください。",
      "指値注文が未約定のまま残ることはありますか？",
      [
        "はい",
        "いいえ"
      ],
      0
    ],
    [
      "証拠金とレバレッジ",
      "証拠金はポジションに充てる担保です。レバレッジは証拠金に対するエクスポージャーを増やし、担保に対する利益と損失の両方を拡大します。例えば、デモ資金100単位で5×のレバレッジを使うと、想定元本は500単位になりますが、500単位が無料で得られるわけではありません。",
      "100単位と500単位のエクスポージャーで、価格が不利に2%動いた場合の理論上の損失を比較しましょう。手数料は考慮しません。",
      "500単位のエクスポージャーで価格が不利に2%動いた場合、手数料控除前の損失はいくらですか？",
      [
        "2単位",
        "10単位",
        "100単位"
      ],
      1
    ],
    [
      "利益・損失・手数料",
      "ロングの手数料控除前P&Lは、数量 ×（決済価格 − 建値）です。ショートでは価格差が逆になります。実現P&Lは決済済みポジションから生じ、未実現P&Lはマーク価格とともに変動します。取引手数料は純損益を減少させます。",
      "数量2のロングを100で建て105で決済した場合の手数料控除前P&Lを計算し、仮の合計手数料1単位を差し引きましょう。",
      "この例での純損益はいくらですか？",
      [
        "9単位",
        "10単位",
        "11単位"
      ],
      0
    ],
    [
      "リスクと強制清算",
      "損失が担保を大きく消費すると、レバレッジ付きポジションが強制清算される場合があります。正確な基準はシミュレーターの証拠金ルールと手数料によります。強制清算はリスク管理計画ではありません。エクスポージャーを小さく制限し、逆指値が決済価格を保証すると考えず、利用可能な証拠金を確認しましょう。",
      "同じ不利な値動きに対し、仮の5×ポジションと1×のエクスポージャーを比較し、担保の余裕が減る速さを観察しましょう。",
      "一般的にレバレッジが高いほど、担保は価格変動の影響を受けやすくなりますか？",
      [
        "はい",
        "いいえ"
      ],
      0
    ],
    [
      "利確と損切り",
      "利確（TP）と損切り（SL）は取引計画に役立つ決済条件です。ロングでは通常TPを建値より上、SLを下に設定し、ショートでは逆になります。急変する市場では手数料や価格の飛びにより、実際の約定が異なる場合があります。",
      "仮に100で建てたロングについて、TPを106、SLを97に設定する例を考え、手数料控除前の予定利益と損失を比較しましょう。",
      "このロングの損切り価格はどちらですか？",
      [
        "106",
        "97"
      ],
      1
    ],
    [
      "繰り返せる練習習慣",
      "仮説とリスク予算から始めましょう。建値、注文種別、ポジションサイズ、予定決済条件、執行状況、純損益を記録します。決済後はP&Lだけではなく、取引の根拠と計画に従ったかどうかを振り返りましょう。シミュレーションで実際の市場の不確実性をなくすことはできません。",
      "模擬取引の日誌を1件完成させましょう。次の練習で改善する点を1つ記し、短期的な利益だけを理由に計画を変えないようにしましょう。",
      "デモ取引後に何を評価するべきですか？",
      [
        "利益が出たかどうかだけ",
        "執行状況、リスク、根拠、計画の遵守"
      ],
      1
    ]
  ],
  "ko": [
    [
      "모의 시장",
      "데모 봇 데이터는 연습용 가격과 캔들을 생성합니다. 값은 합성 데이터이며 실제 거래소 시세가 아닙니다. 주문, 잔액 및 결과는 가상이며 좋은 모의 거래 결과가 실제 수익을 예측하지는 않습니다.",
      "마감된 캔들 두 개를 관찰하고 시가, 고가, 저가, 종가 및 거래량을 기록하세요. 현재 가격과 마지막 종가를 비교하세요.",
      "수익이 난 모의 거래가 실제 수익을 보장하나요?",
      [
        "예",
        "아니요"
      ],
      1
    ],
    [
      "롱과 숏",
      "롱 포지션은 가격 상승으로, 숏 포지션은 가격 하락으로 이익을 얻습니다. 가격이 반대 방향으로 움직이면 둘 다 손실이 발생할 수 있습니다. 포지션 규모는 위험 노출액이며 기대 수익액이 아닙니다.",
      "가상의 진입가 100, 수량 2에서 청산 가격이 95라면 롱과 숏의 수수료 차감 전 손익을 계산하세요.",
      "가격이 100에서 95로 떨어졌을 때 수수료 차감 전 이익을 내는 포지션은 무엇인가요?",
      [
        "롱",
        "숏"
      ],
      1
    ],
    [
      "시장가 주문과 지정가 주문",
      "시장가 주문은 체결 가능한 가격으로 실행되며 표시된 시세와 다를 수 있습니다. 지정가 주문은 가격 조건을 정하며 미체결 상태로 남을 수 있습니다. 매수 지정가는 지정 가격 이하, 매도 지정가는 지정 가격 이상에서 체결됩니다. 모의 체결은 유동성과 슬리피지를 단순화할 수 있습니다.",
      "시장가 주문과 현재 가격보다 낮은 지정가 주문을 비교하세요. 체결되었다고 가정하지 말고 주문 상태를 관찰하세요.",
      "지정가 주문이 미체결 상태로 남을 수 있나요?",
      [
        "예",
        "아니요"
      ],
      0
    ],
    [
      "증거금과 레버리지",
      "증거금은 포지션에 투입한 담보입니다. 레버리지는 증거금 대비 위험 노출액을 늘려 담보 대비 이익과 손실을 확대합니다. 예를 들어 모의 자금 100단위에 5× 레버리지를 적용하면 명목 노출액은 500단위가 되며, 500단위를 공짜로 받는 것이 아닙니다.",
      "노출액 100단위와 500단위에서 불리한 가격 변동이 2% 발생하는 경우 이론적 손실을 비교하세요. 수수료는 계산에서 제외합니다.",
      "노출액 500단위에서 가격이 불리하게 2% 변동하면 수수료 차감 전 손실은 얼마인가요?",
      [
        "2단위",
        "10단위",
        "100단위"
      ],
      1
    ],
    [
      "이익, 손실 및 수수료",
      "롱의 수수료 차감 전 P&L은 수량 × (청산가 − 진입가)이며 숏은 가격 차이가 반대입니다. 실현 P&L은 종료된 포지션에서 발생하고 미실현 P&L은 마크 가격에 따라 변동합니다. 거래 수수료는 순손익을 줄입니다.",
      "수량 2의 롱을 100에 진입하고 105에 종료한 경우 수수료 차감 전 P&L을 계산한 뒤 가상의 총수수료 1단위를 빼세요.",
      "이 예시에서 순손익은 얼마인가요?",
      [
        "9단위",
        "10단위",
        "11단위"
      ],
      0
    ],
    [
      "위험과 강제 청산",
      "손실이 담보를 지나치게 소모하면 레버리지 포지션이 강제 청산될 수 있습니다. 정확한 기준은 시뮬레이터의 증거금 규칙과 수수료에 따라 달라집니다. 강제 청산은 위험 관리 계획이 아닙니다. 노출 한도를 작게 설정하고 손절 주문이 청산 가격을 보장한다고 가정하지 말며 가용 증거금을 확인하세요.",
      "동일한 불리한 가격 변동에서 가상의 5× 포지션과 1× 노출을 비교하고 담보 여유분이 얼마나 빨리 감소하는지 확인하세요.",
      "일반적으로 레버리지가 높을수록 담보가 가격 변동에 더 민감해지나요?",
      [
        "예",
        "아니요"
      ],
      0
    ],
    [
      "익절과 손절",
      "익절(TP)과 손절(SL)은 거래 계획을 세우는 데 도움이 되는 종료 조건입니다. 롱은 일반적으로 진입가 위에 TP, 아래에 SL을 설정하고 숏은 반대입니다. 급변하는 시장에서는 수수료와 가격 갭 등으로 실제 체결이 달라질 수 있습니다.",
      "가상의 롱 진입가를 100으로 놓고 가능한 TP는 106, SL은 97로 정하세요. 수수료 차감 전 계획된 이익과 손실을 비교하세요.",
      "이 롱의 손절 가격은 어느 것인가요?",
      [
        "106",
        "97"
      ],
      1
    ],
    [
      "반복 가능한 연습 습관",
      "가설과 위험 예산으로 시작하세요. 진입가, 주문 유형, 포지션 규모, 계획된 종료 조건, 체결 및 순손익을 기록하세요. 종료 후에는 P&L뿐 아니라 거래 근거와 계획 준수 여부를 검토하세요. 시뮬레이션은 실제 시장의 불확실성을 없앨 수 없습니다.",
      "모의 거래 일지를 한 건 작성하세요. 다음 실습의 개선 사항을 한 가지 적고 단기 수익만으로 계획을 바꾸지 마세요.",
      "모의 거래 후 무엇을 평가해야 하나요?",
      [
        "수익 여부만",
        "체결, 위험, 거래 근거 및 계획 준수"
      ],
      1
    ]
  ],
  "hi": [
    [
      "सिमुलेटेड बाज़ार",
      "डेमो बॉट अभ्यास के लिए कीमतें और कैंडल बनाता है। ये सिंथेटिक आँकड़े हैं, वास्तविक एक्सचेंज के भाव नहीं। ऑर्डर, शेष राशि और परिणाम आभासी हैं; अच्छा डेमो परिणाम वास्तविक रिटर्न का अनुमान नहीं है।",
      "दो बंद कैंडल देखें और खुलने की कीमत, उच्चतम, न्यूनतम, बंद होने की कीमत और वॉल्यूम नोट करें। वर्तमान कीमत की अंतिम बंद कीमत से तुलना करें।",
      "क्या लाभदायक सिमुलेशन वास्तविक लाभ की गारंटी देता है?",
      [
        "हाँ",
        "नहीं"
      ],
      1
    ],
    [
      "लॉन्ग और शॉर्ट",
      "लॉन्ग पोज़िशन को कीमत बढ़ने से लाभ होता है; शॉर्ट को कीमत गिरने से। कीमत विपरीत दिशा में जाए तो दोनों को नुकसान हो सकता है। पोज़िशन का आकार जोखिम में लगी राशि है, अपेक्षित कमाई नहीं।",
      "काल्पनिक प्रवेश कीमत 100 और मात्रा 2 के लिए, यदि बंद कीमत 95 हो, तो लॉन्ग और शॉर्ट के सकल परिणाम की गणना करें।",
      "कीमत 100 से 95 तक गिरने पर शुल्क से पहले किस पोज़िशन को लाभ होगा?",
      [
        "लॉन्ग",
        "शॉर्ट"
      ],
      1
    ],
    [
      "मार्केट और लिमिट ऑर्डर",
      "मार्केट ऑर्डर उपलब्ध कीमत पर निष्पादित होता है, जो प्रदर्शित भाव से अलग हो सकती है। लिमिट ऑर्डर कीमत की सीमा निर्धारित करता है और अधूरा रह सकता है। खरीद लिमिट निर्दिष्ट कीमत या उससे कम पर और बिक्री लिमिट निर्दिष्ट कीमत या उससे अधिक पर होती है। डेमो निष्पादन में तरलता और स्लिपेज का सरलीकरण हो सकता है।",
      "मार्केट ऑर्डर की तुलना वर्तमान कीमत से नीचे के लिमिट ऑर्डर से करें। यह मानने के बजाय कि ऑर्डर पूरा हो गया है, उसकी स्थिति देखें।",
      "क्या लिमिट ऑर्डर बिना निष्पादन के रह सकता है?",
      [
        "हाँ",
        "नहीं"
      ],
      0
    ],
    [
      "मार्जिन और लीवरेज",
      "मार्जिन किसी पोज़िशन के लिए रखी गई जमानत है। लीवरेज मार्जिन के मुकाबले जोखिम में लगी राशि बढ़ाता है, जिससे जमानत के अनुपात में लाभ और हानि दोनों बढ़ते हैं। उदाहरण के लिए, 100 डेमो इकाइयों पर 5× लीवरेज से 500 इकाइयों की नाममात्र एक्सपोज़र मिलती है, 500 मुफ्त इकाइयाँ नहीं।",
      "100 और 500 इकाइयों की एक्सपोज़र पर कीमत के 2% प्रतिकूल बदलाव से होने वाली सैद्धांतिक हानि की तुलना करें। इस गणना में शुल्क शामिल न करें।",
      "500 इकाइयों की एक्सपोज़र पर 2% प्रतिकूल बदलाव के बाद सकल हानि कितनी है?",
      [
        "2 इकाइयाँ",
        "10 इकाइयाँ",
        "100 इकाइयाँ"
      ],
      1
    ],
    [
      "लाभ, हानि और शुल्क",
      "लॉन्ग का सकल P&L = मात्रा × (निकास कीमत − प्रवेश कीमत); शॉर्ट के लिए कीमत का अंतर उलट जाता है। साकार P&L बंद पोज़िशन से आता है, जबकि असाकार P&L मार्क कीमत के साथ बदलता है। ट्रेडिंग शुल्क शुद्ध परिणाम को घटाते हैं।",
      "100 पर खोली और 105 पर बंद की गई 2 इकाइयों की लॉन्ग का सकल P&L निकालें, फिर कुल काल्पनिक शुल्क 1 इकाई घटाएँ।",
      "इस उदाहरण में शुद्ध परिणाम क्या है?",
      [
        "9 इकाइयाँ",
        "10 इकाइयाँ",
        "11 इकाइयाँ"
      ],
      0
    ],
    [
      "जोखिम और परिसमापन",
      "यदि नुकसान बहुत अधिक जमानत खा जाए तो लीवरेज वाली पोज़िशन का परिसमापन हो सकता है। सही सीमा सिमुलेटर के मार्जिन नियमों और शुल्क पर निर्भर करती है। परिसमापन जोखिम प्रबंधन की योजना नहीं है। एक्सपोज़र की छोटी सीमा तय करें, यह न मानें कि स्टॉप निकास कीमत की गारंटी देता है, और उपलब्ध मार्जिन की समीक्षा करें।",
      "समान प्रतिकूल कीमत बदलाव के लिए काल्पनिक 5× पोज़िशन और 1× एक्सपोज़र की तुलना करें; देखें कि जमानत का सुरक्षा अंतर कितनी जल्दी घटता है।",
      "क्या अधिक लीवरेज आम तौर पर जमानत को कीमत में बदलाव के प्रति अधिक संवेदनशील बनाता है?",
      [
        "हाँ",
        "नहीं"
      ],
      0
    ],
    [
      "टेक-प्रॉफिट और स्टॉप-लॉस",
      "टेक-प्रॉफिट (TP) और स्टॉप-लॉस (SL) निकास की शर्तें हैं जो ट्रेड की योजना बनाने में मदद करती हैं। लॉन्ग में आम तौर पर TP प्रवेश कीमत से ऊपर और SL नीचे होता है; शॉर्ट में इसका उलटा। तेज़ बाज़ार, शुल्क और कीमत में अंतराल के कारण वास्तविक निष्पादन अलग हो सकता है।",
      "100 पर प्रवेश वाली काल्पनिक लॉन्ग के लिए 106 पर संभावित TP और 97 पर SL पहचानें। शुल्क से पहले नियोजित लाभ और हानि की तुलना करें।",
      "इस लॉन्ग में कौन-सी कीमत स्टॉप-लॉस है?",
      [
        "106",
        "97"
      ],
      1
    ],
    [
      "दोहराया जा सकने वाला अभ्यास क्रम",
      "परिकल्पना और जोखिम बजट से शुरू करें। प्रवेश, ऑर्डर प्रकार, पोज़िशन का आकार, नियोजित निकास, निष्पादन और शुद्ध परिणाम दर्ज करें। बंद करने के बाद सिर्फ P&L नहीं, तर्क और योजना के पालन की भी समीक्षा करें। सिमुलेशन वास्तविक बाज़ार की अनिश्चितता खत्म नहीं कर सकता।",
      "पेपर ट्रेड की डायरी में एक प्रविष्टि पूरी करें। अगले अभ्यास में एक सुधार लिखें और केवल अल्पकालिक लाभ के कारण योजना न बदलें।",
      "डेमो ट्रेड के बाद क्या मूल्यांकन करना चाहिए?",
      [
        "केवल यह कि लाभ हुआ या नहीं",
        "निष्पादन, जोखिम, तर्क और योजना का पालन"
      ],
      1
    ]
  ],
  "id": [
    [
      "Pasar simulasi",
      "Umpan data bot demo menghasilkan harga dan candlestick untuk latihan. Nilainya sintetis, bukan kuotasi bursa nyata. Order, saldo, dan hasil bersifat virtual; hasil demo yang baik tidak memprediksi keuntungan nyata.",
      "Amati dua candlestick yang telah ditutup dan catat harga pembukaan, tertinggi, terendah, penutupan, dan volume. Bandingkan harga saat ini dengan penutupan terakhir.",
      "Apakah simulasi yang menguntungkan menjamin keuntungan nyata?",
      [
        "Ya",
        "Tidak"
      ],
      1
    ],
    [
      "Long dan short",
      "Posisi long memperoleh keuntungan saat harga naik; posisi short saat harga turun. Keduanya dapat merugi jika harga bergerak berlawanan dengan posisi. Ukuran posisi adalah eksposur, bukan jumlah keuntungan yang Anda harapkan.",
      "Dengan harga masuk hipotetis 100 dan kuantitas 2, hitung hasil kotor posisi long dan short jika harga penutupan 95.",
      "Posisi mana yang untung sebelum biaya ketika harga turun dari 100 ke 95?",
      [
        "Long",
        "Short"
      ],
      1
    ],
    [
      "Order pasar dan order limit",
      "Order pasar dieksekusi pada harga yang tersedia, yang dapat berbeda dari kuotasi yang ditampilkan. Order limit menetapkan batas harga dan mungkin tidak terisi. Limit beli pada harga yang ditetapkan atau lebih rendah; limit jual pada harga tersebut atau lebih tinggi. Eksekusi demo dapat menyederhanakan likuiditas dan slippage.",
      "Bandingkan order pasar dengan order limit di bawah harga saat ini. Amati status order, jangan menganggap order sudah terisi.",
      "Apakah order limit bisa tetap tidak terisi?",
      [
        "Ya",
        "Tidak"
      ],
      0
    ],
    [
      "Margin dan leverage",
      "Margin adalah agunan yang dialokasikan untuk posisi. Leverage meningkatkan eksposur relatif terhadap margin, sehingga memperbesar keuntungan dan kerugian relatif terhadap agunan tersebut. Misalnya, 100 unit demo dengan leverage 5× memberi eksposur nosional 500 unit, bukan 500 unit gratis.",
      "Bandingkan kerugian teoretis akibat pergerakan harga merugikan 2% pada eksposur 100 dan 500 unit. Abaikan biaya dalam perhitungan ini.",
      "Berapa kerugian kotor pada eksposur 500 unit setelah pergerakan harga merugikan 2%?",
      [
        "2 unit",
        "10 unit",
        "100 unit"
      ],
      1
    ],
    [
      "Laba, rugi, dan biaya",
      "P&L kotor untuk long adalah kuantitas × (harga keluar − harga masuk); short membalik selisih harga tersebut. P&L terealisasi berasal dari posisi yang ditutup, sedangkan P&L belum terealisasi berubah sesuai harga penanda. Biaya trading mengurangi hasil bersih.",
      "Untuk posisi long 2 unit yang dibuka pada 100 dan ditutup pada 105, hitung P&L kotor, lalu kurangi total biaya hipotetis sebesar 1 unit.",
      "Berapa hasil bersih pada contoh tersebut?",
      [
        "9 unit",
        "10 unit",
        "11 unit"
      ],
      0
    ],
    [
      "Risiko dan likuidasi",
      "Jika kerugian menghabiskan terlalu banyak agunan, posisi berleverage dapat dilikuidasi. Ambang pastinya bergantung pada aturan margin dan biaya simulator. Likuidasi bukanlah rencana pengelolaan risiko. Tetapkan batas eksposur kecil, jangan menganggap stop menjamin harga keluar, dan tinjau margin tersedia.",
      "Bandingkan posisi hipotetis 5× dengan eksposur 1× pada pergerakan harga merugikan yang sama; perhatikan seberapa cepat cadangan agunan menyusut.",
      "Apakah leverage lebih tinggi umumnya membuat agunan lebih sensitif terhadap perubahan harga?",
      [
        "Ya",
        "Tidak"
      ],
      0
    ],
    [
      "Take-profit dan stop-loss",
      "Take-profit (TP) dan stop-loss (SL) adalah kondisi keluar yang dirancang untuk membantu merencanakan transaksi. Posisi long biasanya memiliki TP di atas harga masuk dan SL di bawahnya; posisi short biasanya sebaliknya. Eksekusi aktual dapat berbeda dalam pasar yang bergerak cepat, dengan biaya dan celah harga.",
      "Untuk posisi long hipotetis pada 100, tentukan contoh TP pada 106 dan SL pada 97. Bandingkan keuntungan dan kerugian yang direncanakan sebelum biaya.",
      "Untuk posisi long ini, berapa harga stop-loss?",
      [
        "106",
        "97"
      ],
      1
    ],
    [
      "Rutinitas latihan yang dapat diulang",
      "Mulailah dengan hipotesis dan anggaran risiko. Catat harga masuk, jenis order, ukuran posisi, rencana keluar, eksekusi, dan hasil bersih. Setelah menutup posisi, tinjau penalaran dan apakah Anda mengikuti rencana, bukan hanya P&L. Simulasi tidak dapat menghilangkan ketidakpastian pasar nyata.",
      "Lengkapi satu catatan jurnal transaksi simulasi. Tulis satu perbaikan untuk sesi latihan berikutnya dan jangan ubah rencana hanya karena keuntungan jangka pendek.",
      "Apa yang sebaiknya dievaluasi setelah transaksi demo?",
      [
        "Hanya apakah transaksi menguntungkan",
        "Eksekusi, risiko, penalaran, dan kepatuhan terhadap rencana"
      ],
      1
    ]
  ]
};
window.SunDemoCourseCopy=Object.assign(window.SunDemoCourseCopy||{},copyRows);
window.SunDemoCourseLessons=Object.assign(window.SunDemoCourseLessons||{},lessonRows);
})();
