const plans = [
    // --- ヨーロッパ ---
    {
        id: 1,
        title: "中東欧 ゴールデンルート",
        desc: "まるで絵本の世界。中欧の美しい街並みと温泉はSNSでも大人気。陸路で安く移動できる学生旅行の超定番！",
        itinerary: ["🏰 プラハ (チェコ)", "🎻 ウィーン (オーストリア)", "🛁 ブダペスト (ハンガリー)"],
        image: "https://images.unsplash.com/photo-1541375326514-4191eb70549c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        badge: "📸 🎵 トレンド",
        badgeClass: "insta",
        flightPrice: "約16万円",
        hotelPrice: "約4,000円/泊",
        category: ["insta", "tiktok", "budget", "europe"],
        airbnbLink: "https://www.airbnb.jp/s/Prague--Czechia/homes",
        flightLink: "https://www.skyscanner.jp/transport/flights/tyoa/prg"
    },
    {
        id: 2,
        title: "憧れの西欧 ロマンチックルート",
        desc: "エッフェル塔から、ゴンドラ揺れる水の都へ。TikTokで常にバズる王道のヨーロッパ周遊プラン。",
        itinerary: ["🥐 パリ (フランス)", "🛶 ヴェネツィア (イタリア)", "🏛️ ローマ (イタリア)"],
        image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        badge: "🎵 王道トレンド",
        badgeClass: "tiktok",
        flightPrice: "約19万円",
        hotelPrice: "約8,000円/泊",
        category: ["tiktok", "europe"],
        airbnbLink: "https://www.airbnb.jp/s/Paris--France/homes",
        flightLink: "https://www.skyscanner.jp/transport/flights/tyoa/par"
    },
    {
        id: 3,
        title: "絶景リゾート＆気球ルート",
        desc: "サントリーニの青と白の絶景、そしてカッパドキアの気球。インスタ映えを極める夢のような周遊。",
        itinerary: ["🌅 サントリーニ島 (ギリシャ)", "🕌 イスタンブール (トルコ)", "🎈 カッパドキア (トルコ)"],
        image: "https://images.unsplash.com/photo-1629865324484-9b26569eb210?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        badge: "📸 Insta-Famous",
        badgeClass: "insta",
        flightPrice: "約17万円",
        hotelPrice: "約6,000円/泊",
        category: ["insta", "europe", "asia"],
        airbnbLink: "https://www.airbnb.jp/s/Cappadocia--Turkey/homes",
        flightLink: "https://www.skyscanner.jp/transport/flights/tyoa/ist"
    },
    {
        id: 4,
        title: "太陽のイベリア半島ルート",
        desc: "サグラダファミリアから、レトロな路面電車が走るリスボンへ。陽気で安ウマな南欧満喫プラン！",
        itinerary: ["🎨 バルセロナ (スペイン)", "💃 マドリード (スペイン)", "🚋 リスボン (ポルトガル)"],
        image: "https://images.unsplash.com/photo-1539037116277-4db20d5a28d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        badge: "🥘 高コスパ",
        badgeClass: "tiktok",
        flightPrice: "約18万円",
        hotelPrice: "約5,000円/泊",
        category: ["budget", "europe"],
        airbnbLink: "https://www.airbnb.jp/s/Barcelona--Spain/homes",
        flightLink: "https://www.skyscanner.jp/transport/flights/tyoa/bcn"
    },
    // --- アジア ---
    {
        id: 5,
        title: "東南アジア バックパッカー周遊",
        desc: "活気あふれる屋台から巨大遺跡へ。物価が安いため、予算を抑えつつ長期間遊べる大人気ルート！",
        itinerary: ["🇹🇭 バンコク (タイ)", "🇰🇭 シェムリアップ (カンボジア)", "🇻🇳 ホーチミン (ベトナム)"],
        image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        badge: "🎒 超・格安",
        badgeClass: "tiktok",
        flightPrice: "約5万円",
        hotelPrice: "約2,000円/泊",
        category: ["budget", "asia"],
        airbnbLink: "https://www.airbnb.jp/s/Bangkok--Thailand/homes",
        flightLink: "https://www.skyscanner.jp/transport/flights/tyoa/bkk"
    },
    {
        id: 6,
        title: "アジア最先端 トレンドシティ巡り",
        desc: "K-POPから近未来植物園まで！映えカフェや最新コスメショッピングを満喫する女子旅の王道。",
        itinerary: ["🇰🇷 ソウル (韓国)", "🇹🇼 台北 (台湾)", "🇸🇬 シンガポール"],
        image: "https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        badge: "🎵 Insta & TikTok",
        badgeClass: "insta",
        flightPrice: "約4万円",
        hotelPrice: "約6,000円/泊",
        category: ["insta", "tiktok", "asia"],
        airbnbLink: "https://www.airbnb.jp/s/Seoul--South-Korea/homes",
        flightLink: "https://www.skyscanner.jp/transport/flights/tyoa/sel"
    },
    {
        id: 7,
        title: "南国アイランドホッピング",
        desc: "透明度抜群の海と、大自然のブランコ。TikTokでバズり中の南国リゾートを贅沢に遊び尽くす！",
        itinerary: ["🇵🇭 セブ島 (フィリピン)", "🇮🇩 バリ島 (インドネシア)", "🇹🇭 プーケット (タイ)"],
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        badge: "📸 リゾート絶景",
        badgeClass: "insta",
        flightPrice: "約8万円",
        hotelPrice: "約4,000円/泊",
        category: ["insta", "asia"],
        airbnbLink: "https://www.airbnb.jp/s/Bali--Indonesia/homes",
        flightLink: "https://www.skyscanner.jp/transport/flights/tyoa/dps"
    },
    // --- アメリカ ---
    {
        id: 8,
        title: "北米 グランドサークル大自然",
        desc: "眠らない街ベガスから、息を呑む大峡谷へ。どこを切り取ってもダイナミックすぎるアメリカ横断！",
        itinerary: ["🎰 ラスベガス (アメリカ)", "🏜️ グランドキャニオン", "🎬 ロサンゼルス (アメリカ)"],
        image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        badge: "🎵 圧倒的スケール",
        badgeClass: "tiktok",
        flightPrice: "約15万円",
        hotelPrice: "約12,000円/泊",
        category: ["tiktok", "americas"],
        airbnbLink: "https://www.airbnb.jp/s/Las-Vegas--NV/homes",
        flightLink: "https://www.skyscanner.jp/transport/flights/tyoa/las"
    }
];

const grid = document.getElementById('plan-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

// Chat UI Elements
const aiChatOverlay = document.getElementById('aiChatOverlay');
const aiChatPanel = document.getElementById('aiChatPanel');
const closeChatBtn = document.getElementById('closeChat');
const chatMessages = document.getElementById('chatMessages');

function renderCards(filter = 'all') {
    grid.innerHTML = '';
    
    const filteredPlans = filter === 'all' 
        ? plans 
        : plans.filter(plan => plan.category.includes(filter));

    filteredPlans.forEach(plan => {
        const card = document.createElement('div');
        card.className = 'card';
        
        // Build the itinerary list HTML
        const itineraryHtml = plan.itinerary.map(stop => `<li class="route-item">${stop}</li>`).join('');

        card.innerHTML = `
            <div class="card-img-container">
                <img src="${plan.image}" alt="${plan.title}" class="card-img">
                <span class="badge ${plan.badgeClass}">${plan.badge}</span>
            </div>
            <div class="card-content">
                <h2 class="card-title">${plan.title}</h2>
                <p class="card-desc">${plan.desc}</p>
                
                <ul class="route-list">
                    ${itineraryHtml}
                </ul>
                
                <div class="price-box">
                    <div class="price-item">
                        <div class="price-label">✈️ 航空券目安</div>
                        <div class="price-value">${plan.flightPrice}</div>
                    </div>
                    <div class="price-item">
                        <div class="price-label">🏨 ホテル目安</div>
                        <div class="price-value">${plan.hotelPrice}</div>
                    </div>
                </div>

                <div class="action-btns">
                    <button class="btn btn-ai" onclick="openAIChat(${plan.id})">
                        🤖 AIで具体的な行程を作成
                    </button>
                    <a href="${plan.airbnbLink}" target="_blank" class="btn btn-airbnb">
                        Airbnbで宿を探す
                    </a>
                    <a href="${plan.flightLink}" target="_blank" class="btn btn-primary">航空券をチェック</a>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Initial render
renderCards();

// Filter logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active class
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Filter cards
        const filterValue = btn.getAttribute('data-filter');
        renderCards(filterValue);
    });
});

// --- AI Chat Logic ---

closeChatBtn.addEventListener('click', () => {
    aiChatOverlay.classList.remove('active');
    aiChatPanel.classList.remove('active');
});

aiChatOverlay.addEventListener('click', () => {
    aiChatOverlay.classList.remove('active');
    aiChatPanel.classList.remove('active');
});

function generateAIPlanText(plan) {
    return `✨ **${plan.title} のおすすめ行動プランを作成しました！** ✨\n\n` +
           `【Day 1】${plan.itinerary[0]}に到着🛫\n` +
           `ホテルにチェックイン後、まずは周辺の歴史ある市街地へ。夕暮れ時は絶好のフォトチャンス！現地の名物料理で乾杯しましょう。\n\n` +
           `【Day 2】${plan.itinerary[0]}満喫📸\n` +
           `朝早く起きて人気スポットへ。混雑を避けてSNS用の動画や写真を撮影します。午後はゆったりトレンドのカフェ巡りを。\n\n` +
           (plan.itinerary.length > 1 ? `【Day 3】${plan.itinerary[1]}へ移動🚆\n景色を楽しみながら次の都市へ。到着後は新しい街の空気を楽しみながら、ナイトマーケットや夜景スポットへ繰り出します。\n\n` : '') +
           (plan.itinerary.length > 2 ? `【Day 4】${plan.itinerary[2]}を探索🗺️\n旅のハイライト！ここだけの絶景やマリンスポーツ、特別なアクティビティを体験します。\n\n` : '') +
           `【Day 5】お土産探し＆帰国準備🎁\n` +
           `地元のスーパーや路地裏のショップでお土産をゲット。最高の思い出とともに帰路につきます。\n\n` +
           `💡ワンポイント：移動日は余裕を持ったスケジュールにし、スリなどのトラブルには十分注意してくださいね！`;
}

function typeWriter(element, text, i = 0) {
    if (i === 0) {
        element.textContent = '';
    }
    if (i < text.length) {
        element.textContent += text.charAt(i);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        setTimeout(() => typeWriter(element, text, i + 1), 15);
    } else {
        // Done typing
    }
}

// Made global to be accessible from inline onclick in HTML
window.openAIChat = function(planId) {
    const plan = plans.find(p => p.id === planId);
    if (!plan) return;

    aiChatOverlay.classList.add('active');
    aiChatPanel.classList.add('active');

    // Add user message
    const userMsg = document.createElement('div');
    userMsg.className = 'message user';
    userMsg.innerHTML = `<div class="avatar">You</div><div class="text">「${plan.title}」の具体的な行動プランを考えて！</div>`;
    chatMessages.appendChild(userMsg);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Simulate AI thinking and then typing
    setTimeout(() => {
        const aiMsg = document.createElement('div');
        aiMsg.className = 'message ai';
        // Unique ID for the typing container
        const typingId = 'typing-' + Date.now();
        aiMsg.innerHTML = `<div class="avatar">AI</div><div class="text" id="${typingId}">考え中...</div>`;
        chatMessages.appendChild(aiMsg);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        const textOutput = generateAIPlanText(plan);
        const typingElement = document.getElementById(typingId);
        
        // Start typing after 1 second of "thinking"
        setTimeout(() => {
            typeWriter(typingElement, textOutput);
        }, 800);

    }, 500);
}
