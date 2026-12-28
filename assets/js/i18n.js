/*
 * Lightweight i18n. English lives in the HTML itself; this file holds Korean and Japanese.
 *   data-i18n="key"                → replaces the element's innerHTML
 *   data-i18n-attr="attr:key|..."  → replaces attributes (alt, content, aria-label …)
 *   data-lang-only="ko"            → long blocks (e.g. the privacy policy) shown only in that language
 */
(function () {
  var LANGS = ["en", "ko", "ja"];

  var DICT = {
    ko: {
      "f9.d": "무료 게임이며 배너 광고와 전면 광고가 없습니다. 광고는 원할 때만 보는 보상형 광고뿐입니다. Android에서는 Google Play 게임즈로, 아이폰과 아이패드에서는 Game Center로 진행 상황을 클라우드에 백업할 수 있습니다.",
      "f9.t": "공정하고 편안하게",
      "f8.d": "새우 한 마리를 새우 카드 그림으로 저장하고 공유해 보세요. 친구와 새우 코드를 주고받으면 친구의 새우가 30분 동안 내 어항에 놀러 옵니다.",
      "f8.t": "새우 공유",
      "f7.d": "어항을 7개까지 가질 수 있습니다. 코인과 등급 도감은 모든 어항이 함께 쓰고, 새우를 다른 어항으로 옮길 수도 있습니다.",
      "f7.t": "여러 개의 어항",
      "product.storeName": "CS Tank: 크리스탈 새우 키우기 어항",
      "meta.title": "Praxium Hub — 관찰을 위해 빚어낸 살아있는 세계",
      "meta.desc": "Praxium Hub는 생명 관찰 시뮬레이션을 만드는 스튜디오입니다. 살아있는 생물을 바라보고, 돌보고, 배울 수 있는 차분한 앱을 만듭니다. 첫 작품은 CS Tank: 크리스탈 새우 키우기 어항입니다.",
      "skip": "본문으로 건너뛰기",
      "menu.open": "메뉴 열기",
      "menu.close": "메뉴 닫기",

      "nav.about": "소개",
      "nav.approach": "철학",
      "nav.journey": "앞으로",
      "nav.contact": "문의",
      "nav.home": "홈",

      "hero.eyebrow": "생명 관찰 시뮬레이션",
      "hero.title": "관찰을 위해 빚어낸<br><em>살아있는 세계.</em>",
      "hero.lede": "Praxium Hub는 살아있는 생물과 그들이 사는 생태계를 바라보고, 돌보고, 배울 수 있는 차분하고 정성스러운 애플리케이션을 만듭니다.",
      "hero.cta": "CS Tank 보기",
      "hero.story": "우리의 이야기",

      "about.eyebrow": "이름의 의미",
      "about.title": "실천과 배움이 만나는 곳.",
      "about.eqLabel": "praxis 더하기 curriculum은 Praxium",
      "about.g1": "실천",
      "about.g2": "배움의 과정",
      "about.g3": "실천을 통한 배움",
      "about.p1": "Praxium Hub라는 이름은 <em>praxis</em>(실천)와 <em>curriculum</em>(배움의 과정)에서 왔습니다. 진정한 이해는 이론과 직접 해 보는 경험이 이어질 때 생긴다는 우리의 믿음을 담았습니다.",
      "about.p2": "실용적인 교육을 위한 틀로 시작한 Praxium Hub는 이제 생명 관찰 시뮬레이션을 만드는 스튜디오로 자랐습니다. 매일의 꾸준한 실천을 통해 호기심을 지식으로 바꾸는 앱을 만듭니다.",

      "approach.eyebrow": "우리의 방식",
      "approach.title": "이기기 위한 게임이 아니라,<br><em>바라보기 위한 세계를 만듭니다.</em>",
      "approach.p1.t": "바라보기",
      "approach.p1.d": "모든 생물은 저마다의 행동과 성장, 리듬을 따릅니다. 보여주기 위해 꾸며진 것은 없습니다. 그저 주의 깊게 바라보고 알아차리면 됩니다.",
      "approach.p2.t": "돌보기",
      "approach.p2.d": "살아있는 세계는 돌보는 방식에 반응합니다. 속도나 점수보다 작지만 꾸준한 돌봄이 더 중요합니다.",
      "approach.p3.t": "배우기",
      "approach.p3.d": "실제 생태계가 움직이는 원리를 바탕으로, 호기심이 이해로 이어지도록 합니다. 직접 해 보며 얻는 지식입니다.",

      "product.eyebrow": "첫 번째 작품",
      "product.status": "Google Play와 App Store에서 만나보세요",
      "play.get": "Google Play에서 받기",
      "product.lede": "크리스탈 레드와 크리스탈 블랙 새우, 일곱 가지 색의 체리새우, 줄무늬 타이거 새우, 아마노 새우를 키우는 고요한 3D 수조입니다. 물을 건강하게 관리하고, 수조를 꾸미고, 세대가 이어지는 모습을 지켜보세요. 새우 한 마리 한 마리가 지닌 유전자가 무늬와 등급, 그리고 언젠가 태어날 새끼의 모습을 결정합니다.",
      "product.shotAlt": "CS Tank의 수초 수조. 크리스탈 레드와 크리스탈 블랙 새우들이 청룡석, 헤어그라스, 이끼 덮인 유목 사이의 어두운 바닥재에 모여 있고, 뒤로 타이거 로터스 잎이 보입니다.",

      "f1.t": "유전과 등급",
      "f1.d": "유전자 기반의 유전이 모든 무늬를 결정합니다. 유전자 검사로 새우의 숨은 유전자를 확인하고, 번식 상자에서 암컷의 다음 짝을 골라 C등급부터 SSS등급까지 개량하거나 숨겨진 희귀 변이를 찾아보세요.",
      "f2.t": "살아있는 생애",
      "f2.d": "새우는 자라고, 탈피하고, 짝을 찾고, 번식합니다. 구애의 춤을 지켜보고, 알을 돌보고, 갓 태어난 새끼를 맞이하세요. 실제 새우 키우기 이야기를 담은 도감 카드도 하나씩 열립니다.",
      "f3.t": "살아있는 물",
      "f3.d": "암모니아, 미네랄, 수온, pH는 시간에 따라 계속 변합니다. 수초는 도움이 되고, 소홀함은 금방 드러납니다. 균형을 맞추는 것이 실력입니다.",
      "f4.t": "수조 꾸미기",
      "f4.d": "아누비아스, 미크로소리움, 모스, 로터스에 바닥을 덮는 헤어그라스와 물에 뜨는 프로그빗까지 심어 보세요. 유목과 돌에 이끼를 붙여 키우고, 청룡석으로 나만의 이와구미를 꾸미고, 공기방울이 나오는 잠수 헬멧, 열리는 대왕조개, 돌아가는 물레방아를 놓고, 장식 크기와 조명, 배경도 기분에 맞게 바꿀 수 있습니다.",
      "f5.t": "물멍을 위한 설계",
      "f5.d": "정면, 위, 관찰, 수조 안 시점의 카메라에, 버튼이 숨고 카메라가 어항 앞을 천천히 오가는 감상 모드까지 있습니다. 잔잔한 음악과 물소리, 적은 관리 부담으로, 그저 곁에 두고 바라볼 수 있는 수조입니다.",
      "f6.t": "사진 모드",
      "f6.d": "마음에 드는 순간을 담아 갤러리에 저장하고, 직접 가꾼 수조를 공유해 보세요.",

      "meta.platform": "플랫폼",
      "meta.languages": "지원 언어",
      "meta.status": "상태",
      "meta.statusValue": "출시됨",

      "detail.alt": "어두운 배경 앞, 이끼 덮인 유목 위를 오르는 크리스탈 레드와 크리스탈 블랙 새우들의 근접 화면",
      "detail.caption": "제 속도로 먹이를 찾는 크리스탈 레드와 크리스탈 블랙 새우들.",

      "journey.eyebrow": "앞으로의 여정",
      "journey.title": "수조 하나는 시작일 뿐입니다.",
      "journey.lede": "CS Tank는 더 큰 여정의 출발점입니다. 저마다의 행동과 성장, 리듬을 지닌 다양한 생명으로 이 여정을 넓혀 갈 것입니다.",
      "journey.t1.tag": "지금",
      "journey.t1.d": "민물새우와 그 유전, 그리고 새우가 기대어 사는 작은 생태계.",
      "journey.t2.tag": "다음",
      "journey.t2.t": "더 많은 생명",
      "journey.t2.d": "새로운 생물과 서식지를, 각자가 실제로 살아가고 자라는 방식 그대로 담아냅니다.",
      "journey.t3.tag": "언제나",
      "journey.t3.t": "실천으로서의 관찰",
      "journey.t3.d": "인내가 이해로 보답받는 살아있는 세계들을 계속 늘려 갑니다.",

      "contact.title": "편하게 연락 주세요.",
      "contact.text": "질문, 의견, 협업 제안 등 무엇이든 환영합니다.",

      "footer.privacy": "개인정보처리방침",
      "footer.odds": "확률 정보",
      "odds.link": "상점 등급 확률 보기 →",
      "odds.title": "등급 확률 — CS Tank: 크리스탈 새우 키우기 어항",
      "aqua.odds.title": "색 확률 — Aqua Tank: 물고기 키우기 어항",
      "aqua.odds.desc": "Aqua Tank: 물고기 키우기 어항 상점에서 판매하는 물고기의 색별 확률입니다.",
      "odds.desc": "CS Tank: 크리스탈 새우 키우기 어항 상점에서 판매하는 새우의 등급별 확률입니다.",

      "privacy.title": "개인정보처리방침 — Praxium Hub",
      "privacy.desc": "Praxium Hub 및 CS Tank의 개인정보처리방침입니다.",

      "nf.title": "페이지를 찾을 수 없습니다 — Praxium Hub",
      "nf.heading": "수조의 이 자리는 비어 있어요.",
      "nf.text": "찾으시는 페이지가 어디론가 흘러가 버렸습니다.",
      "nf.back": "Praxium Hub로 돌아가기"
    },

    ja: {
      "f9.d": "基本無料で、バナー広告やインタースティシャル広告はありません。広告は見たいときだけ見るリワード広告のみ。Android では Google Play ゲーム、iPhone・iPad では Game Center で進行状況をクラウドにバックアップできます。",
      "f9.t": "フェアで穏やかに",
      "f8.d": "お気に入りのシュリンプをシュリンプカードとして保存・シェアできます。フレンドとシュリンプコードを交換すると、フレンドのシュリンプが30分間あなたの水槽に遊びに来ます。",
      "f8.t": "シュリンプをシェア",
      "f7.d": "水槽は最大7つまで持てます。コインと等級図鑑はすべての水槽で共通で、シュリンプを別の水槽へ移すこともできます。",
      "f7.t": "複数の水槽",
      "product.storeName": "CS Tank: エビ育成アクアリウム 水槽ゲーム",
      "meta.title": "Praxium Hub — 観察するために生まれた、生きている世界",
      "meta.desc": "Praxium Hubは、生き物を観察するシミュレーションをつくるスタジオです。生き物を眺め、世話をし、学ぶための穏やかなアプリを届けます。第一作は CS Tank: エビ育成アクアリウム 水槽ゲーム です。",
      "skip": "本文へスキップ",
      "menu.open": "メニューを開く",
      "menu.close": "メニューを閉じる",

      "nav.about": "私たちについて",
      "nav.approach": "理念",
      "nav.journey": "これから",
      "nav.contact": "お問い合わせ",
      "nav.home": "ホーム",

      "hero.eyebrow": "生命観察シミュレーション",
      "hero.title": "観察するために生まれた、<br><em>生きている世界。</em>",
      "hero.lede": "Praxium Hubは、生き物とその暮らす生態系を眺め、世話をし、学ぶことができる、穏やかで丁寧につくられたアプリケーションを開発しています。",
      "hero.cta": "CS Tank を見る",
      "hero.story": "私たちの物語",

      "about.eyebrow": "名前の由来",
      "about.title": "実践と学びが出会う場所。",
      "about.eqLabel": "praxis と curriculum で Praxium",
      "about.g1": "実践",
      "about.g2": "学びの課程",
      "about.g3": "実践を通じた学び",
      "about.p1": "Praxium Hubという名前は、<em>praxis</em>(実践)と<em>curriculum</em>(学びの課程)に由来します。本当の理解は、理論と実際の体験が結びついたときに生まれる——そんな私たちの信念を込めました。",
      "about.p2": "実践的な教育のためのフレームワークとして始まったPraxium Hubは、いま生命観察シミュレーションに取り組むスタジオへと成長しました。日々の根気強い実践を通じて、好奇心を知識へと変えるアプリをつくっています。",

      "approach.eyebrow": "私たちの考え方",
      "approach.title": "勝つためのゲームではなく、<br><em>観察するための世界をつくる。</em>",
      "approach.p1.t": "観る",
      "approach.p1.d": "どの生き物も、それぞれの行動・成長・リズムに従って生きています。見せるための演出はありません。ただ注意を向け、気づくだけです。",
      "approach.p2.t": "世話をする",
      "approach.p2.d": "生きた世界は、世話の仕方にこたえて変わっていきます。スピードやスコアよりも、小さく続けるケアが大切です。",
      "approach.p3.t": "学ぶ",
      "approach.p3.d": "実際の生態系の仕組みにもとづき、好奇心を理解へとつなげます。実践を通じて身につく知識です。",

      "product.eyebrow": "第一作",
      "product.status": "Google Play と App Store で配信中",
      "play.get": "Google Play で手に入れよう",
      "product.lede": "クリスタルレッドとクリスタルブラック、7色のチェリーシュリンプ、しま模様のタイガーシュリンプ、ヤマトヌマエビを育てる、静かな3D水槽です。水質を健やかに保ち、水槽をレイアウトし、世代が受け継がれていく様子を見守りましょう。一匹一匹がもつ遺伝子が、模様やグレード、そしていつか生まれる子どもの姿を決めていきます。",
      "product.shotAlt": "CS Tank の水草水槽。クリスタルレッドとクリスタルブラックのシュリンプが、青龍石、ヘアーグラス、コケに覆われた流木のあいだの黒いソイルに集まり、奥にはタイガーロータスの葉が見える。",

      "f1.t": "遺伝とグレード",
      "f1.d": "遺伝子にもとづく遺伝が、すべての模様を決めます。遺伝子検査でシュリンプの隠れた遺伝子を確かめ、繁殖ボックスでメスの次のパートナーを選んで、グレードCからSSSまで改良したり、隠れたレア個体を探したりしましょう。",
      "f2.t": "リアルなライフサイクル",
      "f2.d": "シュリンプは成長し、脱皮し、求愛し、繁殖します。求愛のダンスを見守り、卵を見届け、生まれた稚エビを迎えましょう。本物のエビ飼育の話をもとにした図鑑カードも少しずつ開いていきます。",
      "f3.t": "生きている水",
      "f3.d": "アンモニア、ミネラル、水温、pHは時間とともに変化します。水草は助けになり、手を抜けばすぐに表れます。バランスこそが腕の見せどころです。",
      "f4.t": "水槽レイアウト",
      "f4.d": "アヌビアス、ミクロソリウム、モス、ロータスに加え、底を覆うヘアーグラスや水面に浮かぶフロッグビットも植えられます。流木や石にコケを付けて育て、青龍石で自分だけの石組みを作り、泡の出る潜水ヘルメット、開くオオシャコガイ、回る水車を置き、装飾のサイズや照明、背景も気分に合わせて変えましょう。",
      "f5.t": "眺めるための設計",
      "f5.d": "正面・真上・観察・水槽内の各カメラに加え、ボタンが消えてカメラが水槽の前をゆっくり行き来する鑑賞モードも。穏やかな音楽と水の音、少ない手間で、ただそばに置いて眺めていられる水槽です。",
      "f6.t": "フォトモード",
      "f6.d": "お気に入りの瞬間を撮影してギャラリーに保存し、育てた水槽をシェアしましょう。",

      "meta.platform": "プラットフォーム",
      "meta.languages": "対応言語",
      "meta.status": "ステータス",
      "meta.statusValue": "配信中",

      "detail.alt": "暗い背景の前で、コケに覆われた流木を登るクリスタルレッドとクリスタルブラックのクローズアップ",
      "detail.caption": "マイペースにエサを探す、クリスタルレッドとクリスタルブラックたち。",

      "journey.eyebrow": "これからの旅",
      "journey.title": "ひとつの水槽は、はじまりにすぎません。",
      "journey.lede": "CS Tankは、より大きな旅の出発点です。それぞれの行動・成長・リズムをもつ、さまざまな生き物へとこの旅を広げていきます。",
      "journey.t1.tag": "現在",
      "journey.t1.d": "淡水シュリンプとその遺伝、そしてシュリンプが暮らす小さな生態系。",
      "journey.t2.tag": "次に",
      "journey.t2.t": "さらなる生き物たち",
      "journey.t2.d": "新たな生き物と生息環境を、それぞれが実際に暮らし成長する姿にもとづいて描きます。",
      "journey.t3.tag": "いつも",
      "journey.t3.t": "実践としての観察",
      "journey.t3.d": "根気が理解として報われる、生きた世界を増やし続けます。",

      "contact.title": "お気軽にご連絡ください。",
      "contact.text": "ご質問、ご意見、協業のご提案など、何でもお寄せください。",

      "footer.privacy": "プライバシーポリシー",
      "footer.odds": "確率表示",
      "odds.link": "ショップのグレード確率を見る →",
      "odds.title": "グレード確率 — CS Tank: エビ育成アクアリウム 水槽ゲーム",
      "aqua.odds.title": "色の確率 — Aqua Tank: Fish Aquarium Game",
      "aqua.odds.desc": "Aqua Tank: Fish Aquarium Game のショップで販売する魚の色別確率です。",
      "odds.desc": "CS Tank: エビ育成アクアリウム 水槽ゲーム のショップで販売するシュリンプのグレード別確率です。",

      "privacy.title": "プライバシーポリシー — Praxium Hub",
      "privacy.desc": "Praxium Hub および CS Tank のプライバシーポリシーです。",

      "nf.title": "ページが見つかりません — Praxium Hub",
      "nf.heading": "水槽のこの場所は、からっぽです。",
      "nf.text": "お探しのページは、どこかへ流れていってしまったようです。",
      "nf.back": "Praxium Hub に戻る"
    }
  };

  var root = document.documentElement;

  function t(key, fallback) {
    var d = DICT[root.lang];
    return (d && d[key] != null) ? d[key] : fallback;
  }

  function apply(lang) {
    if (LANGS.indexOf(lang) < 0) lang = "en";
    root.lang = lang;
    var d = DICT[lang] || {};

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (el.dataset.i18nSrc === undefined) el.dataset.i18nSrc = el.innerHTML;
      var v = d[el.dataset.i18n];
      el.innerHTML = v != null ? v : el.dataset.i18nSrc;
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.dataset.i18nAttr.split("|").forEach(function (pair) {
        var p = pair.split(":"), attr = p[0], key = p[1];
        var store = "i18nOrig" + attr.replace(/(^|-)(\w)/g, function (_, __, c) { return c.toUpperCase(); });
        if (el.dataset[store] === undefined) el.dataset[store] = el.getAttribute(attr) || "";
        var v = d[key];
        el.setAttribute(attr, v != null ? v : el.dataset[store]);
      });
    });

    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.setLang === lang));
    });

    root.classList.remove("i18n-wait");
    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  }

  function setLang(lang) {
    try { localStorage.setItem("lang", lang); } catch (e) {}
    try {
      var url = new URL(location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.set("lang", lang);
        history.replaceState(null, "", url);
      }
    } catch (e) {}
    apply(lang);
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-set-lang]");
    if (b) setLang(b.dataset.setLang);
  });

  window.i18n = { t: t, setLang: setLang };
  apply(root.lang);
})();
