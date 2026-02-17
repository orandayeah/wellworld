const areas = [
  { name: "ウェルネスパーク", concept: "パーク中央・マスコット噴水", mascot: "レイニー" },
  { name: "プリッシュサーキット", concept: "ぬいぐるみ", mascot: "オランちゃん" },
  { name: "クッカーランド", concept: "料理", mascot: "クック" },
  { name: "デンジャラススピリット", concept: "恐怖", mascot: "スピリットボーイ" },
  { name: "ユニバースコメット", concept: "近未来", mascot: "スター" },
  { name: "ハッピーコースト", concept: "水とたのしい感情", mascot: "ハッピー" },
];

const attractions = [
  { area: "プリッシュサーキット", name: "オランズ・ドリーム", type: "ride", age: "なし", height: "C", desc: "バナナに乗って夢を探検。" },
  { area: "プリッシュサーキット", name: "A&Bのカーチェイス", type: "ride", age: "なし", height: "B", desc: "AとBのレースに参加。" },
  { area: "プリッシュサーキット", name: "P2＆KのBABYフライト", type: "ride", age: "なし", height: "なし", desc: "赤ちゃんも乗車可能。" },
  { area: "プリッシュサーキット", name: "POKOTA'S PLAYgraund", type: "experience", age: "なし", height: "なし", desc: "楽しく遊べるドッグラン。" },
  { area: "プリッシュサーキット", name: "プリッシュ・ビックボート", type: "ride", age: "なし", height: "なし", desc: "時間で登場キャラが変化。" },
  { area: "プリッシュサーキット", name: "バディー・プリッシュ！", type: "ride", age: "なし", height: "なし", desc: "ハートを当てるシューティング。" },
  { area: "クッカーランド", name: "クッキング・トライ！", type: "ride", age: "なし", height: "C", desc: "料理器具に飛び乗る。" },
  { area: "クッカーランド", name: "クッカー・アドベンチャー", type: "ride", age: "なし", height: "なし", desc: "鍋に乗って冒険へ。" },
  { area: "クッカーランド", name: "キッズビレッジ", type: "experience", age: "〜5", height: "なし", desc: "野菜型オブジェで遊べる。" },
  { area: "クッカーランド", name: "スイーツキャッスル", type: "experience", age: "なし", height: "なし", desc: "入れる・食べれるお菓子の城。" },
  { area: "クッカーランド", name: "ポットチャレンジ", type: "experience", age: "なし", height: "なし", desc: "巨大鍋の迷宮に挑戦。" },
  { area: "クッカーランド", name: "デリシャスハンター", type: "ride", age: "なし", height: "C", desc: "調味料を狙う高得点アトラクション。" },
  { area: "デンジャラススピリット", name: "スピリットコースター", type: "ride", age: "12〜", height: "A", desc: "絶叫コースター。" },
  { area: "デンジャラススピリット", name: "スピードイーグル", type: "ride", age: "12〜", height: "A", desc: "超速スーパーヴィークル。" },
  { area: "デンジャラススピリット", name: "ゴーズドン", type: "ride", age: "10〜", height: "A", desc: "100m級急降下体験。" },
  { area: "デンジャラススピリット", name: "Y's Labo adventure", type: "ride", age: "6〜", height: "なし", desc: "呪いの木を調査。" },
  { area: "デンジャラススピリット", name: "テラーフィギュアズ", type: "ride", age: "15〜", height: "なし", desc: "ホラー・スリリングライド。" },
  { area: "ウェルネスパーク", name: "レイニーズ・デリバリサービス", type: "ride", age: "なし", height: "なし", desc: "パーク周遊ライド。" },
  { area: "ウェルネスパーク", name: "world theater", type: "show", age: "なし", height: "なし", desc: "チュートリアル体験。" },
  { area: "ユニバースコメット", name: "dreamer’s ship cop.", type: "ride", age: "なし", height: "C", desc: "夢へ没入する映像ライド。" },
  { area: "ユニバースコメット", name: "R’s dungeon", type: "ride", age: "なし", height: "B", desc: "廃工場を駆け巡る。" },
  { area: "ユニバースコメット", name: "シューター・ラボ", type: "experience", age: "5〜", height: "なし", desc: "シューティングバトル。" },
  { area: "ユニバースコメット", name: "バグクラッシュ・ファイター", type: "ride", age: "なし", height: "なし", desc: "スターとデバッグ冒険。" },
  { area: "ハッピーコースト", name: "フライング・ホワイトホース", type: "ride", age: "8〜", height: "B", desc: "高く上昇するラウンド型。" },
  { area: "ハッピーコースト", name: "モンキー・ビック・アドベンチャー", type: "ride", age: "なし", height: "B", desc: "急流下りボート。" },
  { area: "ハッピーコースト", name: "world'sミュージックシアター", type: "show", age: "なし", height: "なし", desc: "刺激的なコンサート体験。" },
  { area: "ハッピーコースト", name: "ウォーターパニック！", type: "ride", age: "なし", height: "なし", desc: "水上滑走アドベンチャー。" },
  { area: "ハッピーコースト", name: "ハッピーコースター", type: "ride", age: "なし", height: "C", desc: "小型スリリングコースター。" },
  { area: "ウェルネスパーク", name: "INTOTHEDREAM", type: "ride", age: "7〜70", height: "B", desc: "全エリア横断の大型コースター。" },
];

const shows = [
  { name: "oran&prin banana party!", time: "11:00 / 14:00 / 17:00", place: "メインストリート・ショーエリア", lucky: true },
  { name: "Miller do magical", time: "13:00 / 19:00", place: "ショーエリア", lucky: true },
  { name: "wellworld beautiful know", time: "20:45", place: "パーク全体", lucky: true },
];

const passPrices = {
  "ノーマルパス": 6200,
  "ノーマルパス＋": 7600,
  "woo!パス": 6800,
  "アフタヌーンパス": 4700,
  "アフタヌーンパスライト": 3900,
  "プラチナパス(年パス)": 42000,
};

const miniApps = ["混雑マップ", "Letpass", "lucky show", "モバイルオーダー", "station pass", "ころんのゆ", "ホテル予約", "camp予約"];

const restaurants = [
  "レイニー wellworld dining", "オットセイシーサイドレストラン", "カフェrela", "食亭『徒然草』", "プリッシュ・ダイナー", "プリッシュアイス", "ジャングルバナナ", "P2＆Kストア",
  "Pのおれさますたんど", "スイーツ・ダイニング", "キッチンぱんぱん", "クックのユニバーサルダイニング", "クックズ・シチューハウス", "ガウガウちゃんのハングリル", "ガンコおやじの焼ソバ屋",
  "グリル・スピリット", "スターズ・エナジー", "コズミック・ラウンジ", "ころん茶屋", "KING POP",
];

const shops = [
  "ストリート・ウェアハウス", "メインストリート・ポータル", "プリッシュストア", "POKOTA’S DOG-STORE", "ショップリン", "Pの魚釣り", "O’sテーブル", "プリッシュ・アパレル",
  "クックズ・マジカルキッチン", "クックローズ", "アンリイッシュスピリット", "スピリット・シークレットベース", "カメラエントランス", "ミステリ・キャンプ", "デンジャーアウトフィット",
  "スターズ・ラボ", "コズミック・エネルギー", "ユニバ・カタログ", "アパレル☆スター", "Wellworld Store – Whorl Side",
];

const rainyLines = {
  before: "やあ！楽しんでね！",
  during: "楽しめてる？？",
  after: "楽しい思い出、作れた？今日はゆっくり休んでね",
};

const areaList = document.getElementById("areaList");
const miniAppGrid = document.getElementById("miniAppGrid");
const attractionList = document.getElementById("attractionList");
const areaFilter = document.getElementById("areaFilter");
const typeFilter = document.getElementById("typeFilter");
const keywordFilter = document.getElementById("keywordFilter");
const showList = document.getElementById("showList");
const passType = document.getElementById("passType");
const ticketResult = document.getElementById("ticketResult");
const restaurantList = document.getElementById("restaurantList");
const shopList = document.getElementById("shopList");
const rainyMessage = document.getElementById("rainyMessage");
const checkInResult = document.getElementById("checkInResult");

function renderAreas() {
  areaList.innerHTML = "";
  areas.forEach((area) => {
    const li = document.createElement("li");
    li.className = "item";
    li.innerHTML = `<h3>${area.name}</h3><p>コンセプト：${area.concept}</p><p>エリアキャラ：${area.mascot}</p>`;
    areaList.append(li);
  });
}

function initFilters() {
  areaFilter.innerHTML = '<option value="all">エリア（すべて）</option>';
  [...new Set(attractions.map((a) => a.area))].forEach((area) => {
    const option = document.createElement("option");
    option.value = area;
    option.textContent = area;
    areaFilter.append(option);
  });
}

function renderAttractions() {
  const area = areaFilter.value;
  const type = typeFilter.value;
  const keyword = keywordFilter.value.trim().toLowerCase();

  const filtered = attractions.filter((a) => {
    const okArea = area === "all" || a.area === area;
    const okType = type === "all" || a.type === type;
    const okKeyword = keyword === "" || a.name.toLowerCase().includes(keyword);
    return okArea && okType && okKeyword;
  });

  attractionList.innerHTML = "";
  filtered.forEach((a) => {
    const li = document.createElement("li");
    li.className = "item";
    li.innerHTML = `<h3>${a.name}</h3><p>${a.area} / ${a.type}</p><p>年齢:${a.age} 身長:${a.height}</p><p>${a.desc}</p>`;
    attractionList.append(li);
  });
}

function renderMiniApps() {
  miniAppGrid.innerHTML = "";
  miniApps.forEach((app) => {
    const article = document.createElement("article");
    article.className = "mini-app";
    article.textContent = app;
    miniAppGrid.append(article);
  });
}

function renderShows() {
  showList.innerHTML = "";
  shows.forEach((s) => {
    const li = document.createElement("li");
    li.className = "item";
    li.innerHTML = `<h3>${s.name}</h3><p>${s.time} / ${s.place}</p><p>${s.lucky ? "Lucky Show対応（先着/抽選）" : ""}</p>`;
    showList.append(li);
  });
}

function initPassTypes() {
  passType.innerHTML = "";
  Object.keys(passPrices).forEach((name) => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    passType.append(option);
  });
}

function sanitizeCount(value) {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return 0;
  return Math.floor(num);
}

function calculateTicket(event) {
  event.preventDefault();
  const adultInput = document.getElementById("adultCount");
  const childInput = document.getElementById("childCount");
  const adults = sanitizeCount(adultInput.value);
  const children = sanitizeCount(childInput.value);
  adultInput.value = adults;
  childInput.value = children;

  if (adults + children === 0) {
    ticketResult.textContent = "人数を入力してください。";
    return;
  }

  const selected = passType.value;
  const unit = passPrices[selected] || 0;
  const total = unit * adults + Math.floor(unit * 0.65) * children;
  ticketResult.textContent = `${selected} | 合計: ¥${total.toLocaleString("ja-JP")}`;
}

function renderSimpleList(target, items) {
  target.innerHTML = "";
  items.forEach((name) => {
    const li = document.createElement("li");
    li.className = "item";
    li.textContent = name;
    target.append(li);
  });
}

document.getElementById("beforeEntryBtn").addEventListener("click", () => (rainyMessage.textContent = rainyLines.before));
document.getElementById("duringStayBtn").addEventListener("click", () => (rainyMessage.textContent = rainyLines.during));
document.getElementById("afterExitBtn").addEventListener("click", () => (rainyMessage.textContent = rainyLines.after));

document.getElementById("simpleThemeBtn").addEventListener("click", () => {
  document.body.dataset.theme = "simple";
});

document.getElementById("calmThemeBtn").addEventListener("click", () => {
  document.body.dataset.theme = "calm";
});

document.getElementById("checkInForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const code = document.getElementById("reservationCode").value.trim();
  const name = document.getElementById("guestName").value.trim();
  if (!code || !name) {
    checkInResult.textContent = "予約番号と代表者名を入力してください。";
    return;
  }
  checkInResult.textContent = `チェックイン完了！ ${name}さん（${code}）`;
});

document.getElementById("ticketForm").addEventListener("submit", calculateTicket);
areaFilter.addEventListener("change", renderAttractions);
typeFilter.addEventListener("change", renderAttractions);
keywordFilter.addEventListener("input", renderAttractions);

renderAreas();
renderMiniApps();
initFilters();
renderAttractions();
renderShows();
initPassTypes();
renderSimpleList(restaurantList, restaurants);
renderSimpleList(shopList, shops);
