// Mock Data
const mediaData = [
    {
        id: 1,
        title: "ネオ・トウキョウ 2077 ドローン視点",
        type: "video",
        genre: "cyberpunk",
        url: "https://picsum.photos/seed/neo/600/400",
        date: "2026-03-05",
        views: 1542000
    },
    {
        id: 2,
        title: "星降る遺跡の守護神 - コンセプトアート",
        type: "image",
        genre: "fantasy",
        url: "https://picsum.photos/seed/ruins/600/400",
        date: "2026-03-01",
        views: 320500
    },
    {
        id: 3,
        title: "量子AIの思考回路の視覚化",
        type: "image",
        genre: "scifi",
        url: "https://picsum.photos/seed/quantum/600/400",
        date: "2026-03-06",
        views: 89000
    },
    {
        id: 4,
        title: "メカニカル・エンジェル 覚醒",
        type: "video",
        genre: "anime",
        url: "https://picsum.photos/seed/mech/600/400",
        date: "2026-02-28",
        views: 412000
    },
    {
        id: 5,
        title: "火星テラフォーミング計画: 第3フェーズ",
        type: "video",
        genre: "scifi",
        url: "https://picsum.photos/seed/mars/600/400",
        date: "2026-03-02",
        views: 215600
    },
    {
        id: 6,
        title: "電脳世界のハッカー少女",
        type: "image",
        genre: "cyberpunk",
        url: "https://picsum.photos/seed/hacker/600/400",
        date: "2026-03-04",
        views: 187000
    },
    {
        id: 7,
        title: "失われた魔法都市の全貌",
        type: "image",
        genre: "fantasy",
        url: "https://picsum.photos/seed/magic/600/400",
        date: "2026-02-25",
        views: 560000
    },
    {
        id: 8,
        title: "AI探偵の日常",
        type: "video",
        genre: "anime",
        url: "https://picsum.photos/seed/detective/600/400",
        date: "2026-03-03",
        views: 298000
    },
    {
        id: 9,
        title: "空飛ぶ柴犬の散歩",
        type: "image",
        genre: "animal",
        url: "https://picsum.photos/seed/shiba/600/400",
        date: "2026-03-06",
        views: 845000
    },
    {
        id: 10,
        title: "超リアルUE6RPGトレーラー",
        type: "video",
        genre: "game",
        url: "https://picsum.photos/seed/rpg/600/400",
        date: "2026-03-05",
        views: 1200000
    },
    {
        id: 11,
        title: "星屑のステージ - バーチャルアイドル",
        type: "image",
        genre: "bishojo",
        url: "https://picsum.photos/seed/idol/600/400",
        date: "2026-03-04",
        views: 960000
    }
];

// Elements
const grid = document.getElementById('media-grid');
const sortSelect = document.getElementById('sort-select');
const genreFilter = document.getElementById('genre-filter');

// Genre labels mapping
const genreLabels = {
    cyberpunk: 'サイバーパンク',
    fantasy: 'ファンタジー',
    scifi: 'Sci-Fi',
    anime: 'アニメ調',
    animal: '動物',
    game: 'ゲーム',
    bishojo: '美少女'
};

// Format large numbers
const formatNumber = (num) => {
    return new Intl.NumberFormat('ja-JP').format(num);
};

// Format Date
const formatDate = (dateString) => {
    const dates = dateString.split('-');
    return `${dates[0]}/${dates[1]}/${dates[2]}`;
};

// Render Cards with fade-in animation
const renderGallery = (data) => {
    // Opacity transition for smooth render
    grid.style.opacity = 0;

    setTimeout(() => {
        grid.innerHTML = '';

        if (data.length === 0) {
            grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 3rem;">該当するメディアが見つかりません。</p>';
            grid.style.opacity = 1;
            return;
        }

        data.forEach(item => {
            const card = document.createElement('div');
            card.className = 'media-card';

            let mediaHtml = `
                <div class="card-image-wrapper">
                    <img src="${item.url}" alt="${item.title}" class="card-image" loading="lazy">
                </div>
            `;
            if (item.type === 'video') {
                mediaHtml = `
                    <div class="card-image-wrapper">
                        <img src="${item.url}" alt="${item.title}" class="card-image" loading="lazy">
                        <div class="video-icon"></div>
                    </div>
                `;
            }

            card.innerHTML = `
                ${mediaHtml}
                <div class="card-content">
                    <span class="card-genre">${genreLabels[item.genre]}</span>
                    <h3 class="card-title">${item.title}</h3>
                    <div class="card-meta">
                        <span class="date">${formatDate(item.date)}</span>
                        <span class="views">${formatNumber(item.views)}</span>
                    </div>
                </div>
            `;

            grid.appendChild(card);
        });

        grid.style.transition = 'opacity 0.5s ease';
        grid.style.opacity = 1;

    }, 200);
};

// Handle sorting and filtering
const updateGallery = () => {
    const sortVal = sortSelect.value;
    const filterVal = genreFilter.value;

    // Filter
    let filteredData = mediaData.filter(item => {
        if (filterVal === 'all') return true;
        return item.genre === filterVal;
    });

    // Sort
    filteredData.sort((a, b) => {
        switch (sortVal) {
            case 'newest':
                return new Date(b.date) - new Date(a.date);
            case 'oldest':
                return new Date(a.date) - new Date(b.date);
            case 'views-desc':
                return b.views - a.views;
            case 'views-asc':
                return a.views - b.views;
            default:
                return 0;
        }
    });

    renderGallery(filteredData);
};

// Event Listeners
sortSelect.addEventListener('change', updateGallery);
genreFilter.addEventListener('change', updateGallery);

// ==========================================
// ニュースティッカー自動取得・更新機能
// ==========================================
const newsContent = document.getElementById('news-content');
const RSS_URL = 'https://news.yahoo.co.jp/rss/topics/it.xml';
const API_URL = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(RSS_URL)}&api_key=`;

// 万が一API取得に失敗した場合（CORSブロックや上限警告時）のフォールバック用ニュースデータ
const fallbackNews = [
    { title: "次世代量子AIモデル、推論速度を従来の100倍に向上", link: "#", pubDate: new Date() },
    { title: "世界初、AIのみで脚本・監督された映画が映画祭で大賞を受賞", link: "#", pubDate: new Date(Date.now() - 3600000) },
    { title: "ブレイン・マシン・インターフェースの小型化に成功、スマホ連携へ", link: "#", pubDate: new Date(Date.now() - 7200000) },
    { title: "VR空間内のAIエージェント、自我に似た自発的行動を観測", link: "#", pubDate: new Date(Date.now() - 10800000) },
    { title: "完全自律走行車のシェアリングサービス、都内でテスト開始", link: "#", pubDate: new Date(Date.now() - 14400000) }
];

const renderNewsTicker = (articles) => {
    newsContent.innerHTML = '';

    articles.forEach(article => {
        const date = new Date(article.pubDate);
        const timeString = isNaN(date.getTime())
            ? '最新'
            : `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;

        const itemHtml = `
            <span class="ticker-item">
                <span class="ticker-time">[${timeString}]</span>
                <a href="${article.link}" target="_blank" rel="noopener noreferrer">${article.title}</a>
            </span>
        `;
        newsContent.innerHTML += itemHtml;
    });

    newsContent.style.animation = 'none';
    newsContent.offsetHeight; /* trigger reflow */
    newsContent.style.animation = null;
};

const fetchNews = async () => {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (data.status === 'ok' && data.items.length > 0) {
            let targetArticles = data.items.filter(item =>
                item.title.toUpperCase().includes('AI') ||
                item.title.includes('人工知能') ||
                item.description.toUpperCase().includes('AI')
            );

            if (targetArticles.length < 5) {
                targetArticles = data.items.slice(0, 10);
            } else {
                targetArticles = targetArticles.slice(0, 10);
            }

            renderNewsTicker(targetArticles);
        } else {
            throw new Error('API request failed or no items found.');
        }
    } catch (error) {
        console.warn('Error fetching real news, falling back to mock data:', error);
        // API取得エラーやCORSブロック時には、デザインを壊さないようフォールバックニュースを表示する
        renderNewsTicker(fallbackNews);
    }
};

// Initial Render
updateGallery();
fetchNews();

// 10分おき（600000ミリ秒）にニュースを自動更新
setInterval(fetchNews, 600000);

