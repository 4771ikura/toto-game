
// ==============================
// HTMLの要素を取得する
// ==============================

const todoInput = document.getElementById("todoInput");
const addButton = document.getElementById("addButton");
const todoList = document.getElementById("todoList");
const count = document.getElementById("count");
const emptyMessage = document.getElementById("emptyMessage");
const message = document.getElementById("message");
const clearMessage = document.getElementById("clearMessage");
const pointsDisplay = document.getElementById("points");

const homeButton = document.getElementById("homeButton");
const shopButton = document.getElementById("shopButton");
const collectionButton = document.getElementById("collectionButton");
const profileButton = document.getElementById("profileButton");

const homeScreen = document.getElementById("homeScreen");
const shopScreen = document.getElementById("shopScreen");
const collectionScreen = document.getElementById("collectionScreen");
const profileScreen = document.getElementById("profileScreen");

const shopItems = document.getElementById("shopItems");
const shopMessage = document.getElementById("shopMessage");

const collectionItems = document.getElementById("collectionItems");
const collectionMessage = document.getElementById("collectionMessage");


// ==============================
// プレイヤー情報のHTML要素
// ==============================

const levelDisplay = document.getElementById("level");
const expFill = document.getElementById("expFill");
const expText = document.getElementById("expText");

const homePlayerName = document.getElementById("homePlayerName");

const profilePlayerName =
    document.getElementById("profilePlayerName");

const profileLevel = document.getElementById("profileLevel");
const profileHP = document.getElementById("profileHP");
const profileAttack = document.getElementById("profileAttack");
const profileExp = document.getElementById("profileExp");
const profilePoints = document.getElementById("profilePoints");

const editNameButton = document.getElementById("editNameButton");
const nameEditArea = document.getElementById("nameEditArea");
const nameInput = document.getElementById("nameInput");
const saveNameButton = document.getElementById("saveNameButton");
const cancelNameButton = document.getElementById("cancelNameButton");
const nameMessage = document.getElementById("nameMessage");


// ==============================
// ポイントと経験値の設定
// ==============================

const POINTS_PER_CLEAR = 10;
const EXP_PER_CLEAR = 10;

const FIRST_LEVEL_EXP = 100;
const LEVEL_EXP_INCREASE = 50;


// ==============================
// プレイヤーの初期ステータス
// ==============================

const MAX_HP = 100;
const INITIAL_ATTACK = 10;


// ==============================
// アイテムの効果設定
// ==============================

const POTION_HEAL_AMOUNT = 30;

const GOLD_SWORD_ATTACK_UP = 5;

const FIRE_SWORD_ATTACK_UP = 10;


// ==============================
// 宝箱の当選確率
// ==============================

const TREASURE_DIAMOND_CHANCE = 1;
const TREASURE_POTION_CHANCE = 26;
const TREASURE_NOTHING_CHANCE = 70;
const TREASURE_POINTS_CHANCE = 3;


// 宝箱の演出中かどうか
let treasureAnimationPlaying = false;


// ==============================
// 商品の情報
// ==============================

const products = [
    {
        id: 1,
        name: "回復ポーション",
        icon: "🧪",
        price: 50,
        unlockLevel: 1
    },
    {
        id: 2,
        name: "宝箱",
        icon: "🎁",
        price: 100,
        unlockLevel: 1
    },
    {
        id: 3,
        name: "ゴールドソード",
        icon: "⚔️",
        price: 200,
        unlockLevel: 1
    },
    {
        id: 4,
        name: "ダイヤモンド",
        icon: "💎",
        price: 300,
        unlockLevel: 1
    },
    {
        id: 5,
        name: "ミスリルアーマー",
        icon: "🛡️",
        price: 400,
        unlockLevel: 2
    },
    {
        id: 6,
        name: "炎の剣",
        icon: "🔥",
        price: 600,
        unlockLevel: 3
    },
    {
        id: 7,
        name: "王者の冠",
        icon: "👑",
        price: 1000,
        unlockLevel: 5
    },
    {
        id: 8,
        name: "ドラゴンの宝玉",
        icon: "🐉",
        price: 1500,
        unlockLevel: 10
    }
];


// ==============================
// 保存されているデータを読み込む
// ==============================

let todos = JSON.parse(localStorage.getItem("todos")) || [];

let points = Number(localStorage.getItem("points")) || 0;

let exp = Number(localStorage.getItem("exp")) || 0;

let collection = JSON.parse(localStorage.getItem("collection")) || {};

let playerName = localStorage.getItem("playerName") || "冒険者";


// HPを読み込む
let hpData = localStorage.getItem("hp");

let hp = hpData === null
    ? MAX_HP
    : Number(hpData);


// 攻撃力を読み込む
let attackData = localStorage.getItem("attack");

let attack = attackData === null
    ? INITIAL_ATTACK
    : Number(attackData);


// ==============================
// データを保存する関数
// ==============================

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function savePoints() {
    localStorage.setItem("points", points);
}

function saveExp() {
    localStorage.setItem("exp", exp);
}

function saveCollection() {
    localStorage.setItem("collection", JSON.stringify(collection));
}

function savePlayerName() {
    localStorage.setItem("playerName", playerName);
}

function saveHP() {
    localStorage.setItem("hp", hp);
}

function saveAttack() {
    localStorage.setItem("attack", attack);
}


// ==============================
// ポイントを表示する関数
// ==============================

function displayPoints() {

    pointsDisplay.textContent =
        `⭐ 所持ポイント：${points} pt`;
}


// ==============================
// レベルと経験値
// ==============================

function getRequiredExp(level) {

    // Lv.1～29
    if (level < 30) {

        return FIRST_LEVEL_EXP + (level - 1) * LEVEL_EXP_INCREASE;
    }

    // Lv.30～64
    if (level < 65) {

        return 2000 + (level - 30) * 100;
    }

    // Lv.65以降
    return 7000 + (level - 65) * 200;
}


// 現在のレベルを計算する関数
function getCurrentLevel() {

    let level = 1;

    let remainingExp = exp;

    while (remainingExp >= getRequiredExp(level)) {

        remainingExp -= getRequiredExp(level);

        level++;
    }

    return level;
}


// 現在のレベルでの残り経験値を計算する関数
function getRemainingExp() {

    let level = 1;

    let remainingExp = exp;

    while (remainingExp >= getRequiredExp(level)) {

        remainingExp -= getRequiredExp(level);

        level++;
    }

    return remainingExp;
}


// ==============================
// プレイヤー情報を表示する関数
// ==============================

function displayPlayerStatus() {

    const level = getCurrentLevel();

    const remainingExp = getRemainingExp();

    homePlayerName.textContent = playerName;

    levelDisplay.textContent = `LEVEL ${level}`;

    const requiredExp = getRequiredExp(level);

    const expPercentage =
        (remainingExp / requiredExp) * 100;

    expFill.style.width = `${expPercentage}%`;

    expText.textContent =
        `${remainingExp} / ${requiredExp} EXP`;
}


// ==============================
// プロフィールを表示する関数
// ==============================

function displayProfile() {

    const currentLevel = getCurrentLevel();

    const remainingExp = getRemainingExp();

    profilePlayerName.textContent = playerName;

    profileLevel.textContent = `LEVEL ${currentLevel}`;

    profileHP.textContent = `${hp} / ${MAX_HP}`;

    profileAttack.textContent = attack;

    profileExp.textContent = `${remainingExp} EXP`;

    profilePoints.textContent = `${points} pt`;
}


// ==============================
// プレイヤー名を変更する関数
// ==============================

function openNameEdit() {

    nameEditArea.style.display = "block";

    editNameButton.style.display = "none";

    nameInput.value = playerName;

    nameMessage.textContent = "";

    nameInput.focus();
}


function cancelNameEdit() {

    nameEditArea.style.display = "none";

    editNameButton.style.display = "inline-block";

    nameInput.value = "";

    nameMessage.textContent = "";
}


function changePlayerName() {

    const newName = nameInput.value.trim();

    if (newName === "") {

        nameMessage.textContent =
            "名前を入力してください！";

        return;
    }

    playerName = newName;

    savePlayerName();

    displayPlayerStatus();

    displayProfile();

    nameEditArea.style.display = "none";

    editNameButton.style.display = "inline-block";

    nameMessage.textContent =
        "✨ プレイヤー名を変更しました！";
}


// ==============================
// メッセージを表示する関数
// ==============================

function showMessage() {

    message.textContent = "✨ クエスト追加！ ✨";

    message.classList.remove("show-message");

    void message.offsetWidth;

    message.classList.add("show-message");

    setTimeout(() => {

        message.textContent = "";

        message.classList.remove("show-message");

    }, 2000);
}


function showClearMessage() {

    clearMessage.textContent =
        "🎉 Clear!! 🎉 ＋10ポイント！ ＋10 EXP！";

    clearMessage.classList.remove("clear-animation");

    void clearMessage.offsetWidth;

    clearMessage.classList.add("clear-animation");

    setTimeout(() => {

        clearMessage.textContent = "";

        clearMessage.classList.remove("clear-animation");

    }, 2000);
}


function showLevelUpMessage() {

    clearMessage.textContent =
        "🎊 LEVEL UP!! 新商品が解放された！ 🎊";

    clearMessage.classList.remove("clear-animation");

    void clearMessage.offsetWidth;

    clearMessage.classList.add("clear-animation");

    setTimeout(() => {

        clearMessage.textContent = "";

        clearMessage.classList.remove("clear-animation");

    }, 2500);
}


// ==============================
// 画面を切り替える関数
// ==============================

function changeScreen(screen) {

    homeScreen.style.display = "none";

    shopScreen.style.display = "none";

    collectionScreen.style.display = "none";

    profileScreen.style.display = "none";

    homeButton.disabled = false;

    shopButton.disabled = false;

    collectionButton.disabled = false;

    profileButton.disabled = false;


    if (screen === "home") {

        homeScreen.style.display = "block";

        homeButton.disabled = true;
    }

    else if (screen === "shop") {

        shopScreen.style.display = "block";

        shopButton.disabled = true;

        displayShop();
    }

    else if (screen === "collection") {

        collectionScreen.style.display = "block";

        collectionButton.disabled = true;

        displayCollection();
    }

    else if (screen === "profile") {

        profileScreen.style.display = "block";

        profileButton.disabled = true;

        displayProfile();
    }
}


// ==============================
// ショップの商品を表示する関数
// ==============================

function displayShop() {

    shopItems.innerHTML = "";

    const currentLevel = getCurrentLevel();

    products.forEach(product => {

        const item = document.createElement("div");

        item.className = "shop-item";


        // 商品アイコン
        const icon = document.createElement("div");

        icon.className = "item-icon";

        icon.textContent = product.icon;


        // 商品名
        const name = document.createElement("p");

        name.className = "item-name";

        name.textContent = product.name;


        // 商品の値段
        const price = document.createElement("p");

        price.className = "item-price";

        price.textContent = `${product.price} pt`;


        // 購入ボタン
        const buyButton = document.createElement("button");

        buyButton.className = "buy-button";


        const isUnlocked =
            currentLevel >= product.unlockLevel;


        if (!isUnlocked) {

            buyButton.textContent =
                `🔒 Lv.${product.unlockLevel}で解放`;

            buyButton.disabled = true;

        } else {

            buyButton.textContent = "交換する";

            buyButton.disabled = points < product.price;
        }


        buyButton.addEventListener("click", () => {

            buyProduct(product);

        });


        item.appendChild(icon);

        item.appendChild(name);

        item.appendChild(price);

        item.appendChild(buyButton);

        shopItems.appendChild(item);

    });
}


// ==============================
// 商品を購入する関数
// ==============================

function buyProduct(product) {

    const currentLevel = getCurrentLevel();

    if (currentLevel < product.unlockLevel) {

        shopMessage.textContent =
            `レベルが足りません！ Lv.${product.unlockLevel}で解放！`;

        return;
    }

    if (points < product.price) {

        shopMessage.textContent =
            "ポイントが足りません！";

        return;
    }


    // ポイントを消費する
    points -= product.price;


    // コレクションにアイテムを追加する
    if (collection[product.id]) {

        collection[product.id]++;

    } else {

        collection[product.id] = 1;
    }


    savePoints();

    saveCollection();

    displayPoints();

    displayShop();

    displayProfile();

    shopMessage.textContent =
        `🎉 ${product.name}をコレクションに追加！`;
}


// ==============================
// 宝箱の抽選結果を決める関数
// ==============================

function openTreasureBox() {

    const randomNumber = Math.random() * 100;


    // ① ダイヤモンド：1%
    if (randomNumber < TREASURE_DIAMOND_CHANCE) {

        return "diamond";
    }


    // ② 回復ポーション：26%
    if (
        randomNumber <
        TREASURE_DIAMOND_CHANCE + TREASURE_POTION_CHANCE
    ) {

        return "potion";
    }


    // ③ 何もない：70%
    if (
        randomNumber <
        TREASURE_DIAMOND_CHANCE +
        TREASURE_POTION_CHANCE +
        TREASURE_NOTHING_CHANCE
    ) {

        return "nothing";
    }


    // ④ 所持ポイント10倍：3%
    return "points";
}


// ==============================
// 宝箱の結果を反映する関数
// ==============================

function applyTreasureResult(result) {

    // ダイヤモンド
    if (result === "diamond") {

        collection[4] = (collection[4] || 0) + 1;

        saveCollection();

        return {
            message: "💎 大当たり！！ダイヤモンドを1個獲得！",
            rare: true
        };
    }


    // 回復ポーション
    if (result === "potion") {

        collection[1] = (collection[1] || 0) + 3;

        saveCollection();

        return {
            message: "🧪 回復ポーションを3個獲得！",
            rare: false
        };
    }


    // 何もない
    if (result === "nothing") {

        return {
            message: "😢 残念！何も入っていなかった……",
            rare: false
        };
    }


    // 所持ポイント10倍
    if (result === "points") {

        points *= 10;

        savePoints();

        displayPoints();

        displayProfile();

        return {
            message: `💰 大当たり！所持ポイントが10倍に！ ${points} pt`,
            rare: false
        };
    }
}


// ==============================
// 宝箱の開封演出
// ==============================

function playTreasureAnimation() {

    // すでに演出中なら何もしない
    if (treasureAnimationPlaying) {

        return;
    }

    treasureAnimationPlaying = true;


    // 抽選結果を先に決めておく
    const result = openTreasureBox();


    // 演出画面を作成
    const overlay = document.createElement("div");

    overlay.className = "treasure-overlay";


    // 演出ウィンドウ
    const windowBox = document.createElement("div");

    windowBox.className = "treasure-window";


    // タイトル
    const title = document.createElement("h2");

    title.textContent = "🎁 宝箱を開けよう！";


    // 宝箱アイコン
    const icon = document.createElement("span");

    icon.className = "treasure-icon";

    icon.textContent = "🎁";


    // 結果表示
    const resultText = document.createElement("p");

    resultText.className = "treasure-result";

    resultText.textContent = "何が出るかな……？";


    // 閉じるボタン
    const closeButton = document.createElement("button");

    closeButton.className = "treasure-close-button";

    closeButton.textContent = "閉じる";

    closeButton.style.display = "none";


    // 要素を組み立てる
    windowBox.appendChild(title);

    windowBox.appendChild(icon);

    windowBox.appendChild(resultText);

    windowBox.appendChild(closeButton);

    overlay.appendChild(windowBox);

    document.body.appendChild(overlay);


    // 宝箱を揺らす
    icon.classList.add("treasure-shaking");


    // 約1.2秒後に宝箱を開ける
    setTimeout(() => {

        icon.classList.remove("treasure-shaking");

        icon.classList.add("treasure-light");

        icon.textContent = "✨";


        // 光の演出後に結果を表示
        setTimeout(() => {

            const reward = applyTreasureResult(result);


            // 光の演出を終了
            icon.classList.remove("treasure-light");


            // 結果に合わせたアイコン
            if (result === "diamond") {

                icon.textContent = "💎";

                windowBox.classList.add("treasure-rare");

            } else if (result === "potion") {

                icon.textContent = "🧪";

            } else if (result === "points") {

                icon.textContent = "💰";

            } else {

                icon.textContent = "📦";
            }


            // 結果を表示
            title.textContent = "🎉 抽選結果！";

            resultText.textContent = reward.message;


            // ダイヤモンド専用演出
            if (reward.rare) {

                title.textContent = "🌈 LEGENDARY!! 🌈";
            }


            // コレクションとポイントを更新
            displayCollection();

            displayPoints();

            displayProfile();


            // ショップ画面も更新
            if (shopScreen.style.display === "block") {

                displayShop();
            }


            // 閉じるボタンを表示
            closeButton.style.display = "inline-block";


            // 閉じるボタンを押したとき
            closeButton.addEventListener("click", () => {

                overlay.remove();

                treasureAnimationPlaying = false;

                collectionMessage.textContent = reward.message;

            });

        }, 600);

    }, 1200);
}


// ==============================
// アイテムの効果を実行する関数
// ==============================

function useItem(product) {

    // 演出中はアイテムを使えない
    if (treasureAnimationPlaying) {

        return;
    }


    // アイテムを所持しているか確認
    if (
        !collection[product.id] ||
        collection[product.id] <= 0
    ) {

        collectionMessage.textContent =
            "このアイテムは持っていません！";

        return;
    }


    // ==============================
    // 回復ポーション
    // ==============================

    if (product.id === 1) {

        if (hp >= MAX_HP) {

            collectionMessage.textContent =
                "❤️ HPが満タンなので使えません！";

            return;
        }

        const oldHP = hp;

        hp += POTION_HEAL_AMOUNT;

        if (hp > MAX_HP) {

            hp = MAX_HP;
        }

        const healedAmount = hp - oldHP;

        saveHP();

        collection[product.id]--;

        saveCollection();

        displayProfile();

        displayCollection();

        collectionMessage.textContent =
            `🧪 HPが${healedAmount}回復した！`;

        return;
    }


    // ==============================
    // 宝箱
    // ==============================

    if (product.id === 2) {

        // 宝箱を1個消費する
        collection[product.id]--;

        saveCollection();

        // コレクション表示を更新
        displayCollection();

        // 開封演出を開始
        playTreasureAnimation();

        return;
    }


    // ==============================
    // ゴールドソード
    // ==============================

    if (product.id === 3) {

        attack += GOLD_SWORD_ATTACK_UP;

        saveAttack();

        collection[product.id]--;

        saveCollection();

        displayProfile();

        displayCollection();

        collectionMessage.textContent =
            `⚔️ 攻撃力が${GOLD_SWORD_ATTACK_UP}上がった！`;

        return;
    }


    // ==============================
    // 炎の剣
    // ==============================

    if (product.id === 6) {

        attack += FIRE_SWORD_ATTACK_UP;

        saveAttack();

        collection[product.id]--;

        saveCollection();

        displayProfile();

        displayCollection();

        collectionMessage.textContent =
            `🔥 攻撃力が${FIRE_SWORD_ATTACK_UP}上がった！`;

        return;
    }


    // ==============================
    // まだ効果が設定されていないアイテム
    // ==============================

    collection[product.id]--;

    saveCollection();

    displayCollection();

    collectionMessage.textContent =
        `${product.icon} ${product.name}を使った！`;
}


// ==============================
// コレクションを表示する関数
// ==============================

function displayCollection() {

    collectionItems.innerHTML = "";

    products.forEach(product => {

        const item = document.createElement("div");

        item.className = "collection-item";

        const itemCount = collection[product.id] || 0;


        // アイテムアイコン
        const icon = document.createElement("div");

        icon.className = "collection-icon";


        // アイテム名
        const name = document.createElement("p");

        name.className = "collection-name";


        // 所持数表示
        const countText = document.createElement("p");

        countText.className = "collection-count";


        if (itemCount > 0) {

            icon.textContent = product.icon;

            name.textContent = product.name;

            countText.textContent = `所持数：${itemCount}`;


            // 使うボタン
            const useButton = document.createElement("button");

            useButton.className = "use-button";

            useButton.textContent = "使う";


            // 宝箱の演出中はボタンを無効にする
            if (treasureAnimationPlaying) {

                useButton.disabled = true;
            }


            useButton.addEventListener("click", () => {

                useItem(product);

            });


            item.appendChild(useButton);

        } else {

            icon.textContent = "❔";

            name.textContent = "？？？";

            countText.textContent = "未入手";

            item.classList.add("collection-unknown");
        }


        item.appendChild(icon);

        item.appendChild(name);

        item.appendChild(countText);

        collectionItems.appendChild(item);

    });
}


// ==============================
// ToDoリストを表示する関数
// ==============================

function displayTodos() {

    todoList.innerHTML = "";

    count.textContent = `残り ${todos.length} 件`;

    emptyMessage.style.display =
        todos.length === 0 ? "block" : "none";


    todos.forEach(todo => {

        const li = document.createElement("li");


        // チェックボックス
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = false;


        // チェックされたとき
        checkbox.addEventListener("change", () => {

            // ToDoを削除する
            todos = todos.filter(item => item.id !== todo.id);

            saveTodos();


            // クリア前のレベルを記録
            const oldLevel = getCurrentLevel();


            // ポイントを増やす
            points += POINTS_PER_CLEAR;


            // 経験値を増やす
            exp += EXP_PER_CLEAR;


            savePoints();

            saveExp();


            // クリア後のレベルを確認
            const newLevel = getCurrentLevel();


            // 表示を更新
            displayPoints();

            displayPlayerStatus();

            displayProfile();

            displayTodos();


            // レベルアップしたか確認
            if (newLevel > oldLevel) {

                showLevelUpMessage();

                if (shopScreen.style.display === "block") {

                    displayShop();
                }

            } else {

                showClearMessage();
            }

        });


        // クエストの文字
        const text = document.createElement("span");

        text.textContent = todo.text;

        text.className = "todo-text";


        // 削除ボタン
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "削除";

        deleteButton.className = "delete-button";


        deleteButton.addEventListener("click", () => {

            todos = todos.filter(item => item.id !== todo.id);

            saveTodos();

            displayTodos();

        });


        li.appendChild(checkbox);

        li.appendChild(text);

        li.appendChild(deleteButton);

        todoList.appendChild(li);

    });
}


// ==============================
// ToDoを追加する関数
// ==============================

function addTodo() {

    const text = todoInput.value.trim();

    if (text === "") {

        return;
    }


    const newTodo = {

        id: Date.now(),

        text: text,

        completed: false
    };


    todos.push(newTodo);

    saveTodos();

    displayTodos();

    showMessage();

    todoInput.value = "";
}


// ==============================
// ボタンの動き
// ==============================

// ホームボタン
homeButton.addEventListener("click", () => {

    changeScreen("home");

});


// ショップボタン
shopButton.addEventListener("click", () => {

    changeScreen("shop");

});


// コレクションボタン
collectionButton.addEventListener("click", () => {

    changeScreen("collection");

});


// プロフィールボタン
profileButton.addEventListener("click", () => {

    changeScreen("profile");

});


// 名前変更ボタン
editNameButton.addEventListener("click", () => {

    openNameEdit();

});


// 名前保存ボタン
saveNameButton.addEventListener("click", () => {

    changePlayerName();

});


// 名前変更キャンセルボタン
cancelNameButton.addEventListener("click", () => {

    cancelNameEdit();

});


// 名前入力欄でEnterキー
nameInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        changePlayerName();
    }

});


// 追加ボタン
addButton.addEventListener("click", addTodo);


// ToDo入力欄でEnterキー
todoInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        addTodo();
    }

});


// ==============================
// 最初に画面を表示する
// ==============================

// ToDoを表示
displayTodos();


// ポイントを表示
displayPoints();


// プレイヤー情報を表示
displayPlayerStatus();


// プロフィールを表示
displayProfile();


// 最初はホーム画面
changeScreen("home");
