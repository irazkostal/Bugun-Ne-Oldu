let currentUser = null;
let selectedIndex = null;

function showScreen(id) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

/* AUTH */
function register() {
    if (localStorage[username.value]) {
        alert("Bu kullanıcı zaten var");
        return;
    }
    localStorage[username.value] = btoa(password.value);
    currentUser = username.value;
    showScreen("diary");
}

function login() {
    if (!localStorage[username.value]) {
        alert("Önce kayıt olmalısın");
        return;
    }
    if (localStorage[username.value] !== btoa(password.value)) {
        alert("Şifre yanlış");
        return;
    }
    currentUser = username.value;
    showScreen("diary");
}

function logout() {
    currentUser = null;
    showScreen("auth");
}

/* GÜNLÜK */
function saveEntry() {
    const file = media.files[0];
    const reader = new FileReader();

    reader.onload = function () {
        const data = JSON.parse(localStorage[currentUser + "_entries"] || "[]");

        data.push({
            title: title.value,
            text: text.value,
            media: reader.result,
            type: file ? file.type : null
        });

        localStorage[currentUser + "_entries"] = JSON.stringify(data);
        title.value = text.value = "";
        media.value = "";
        alert("Kaydedildi");
    };

    if (file) reader.readAsDataURL(file);
    else reader.onload();
}

/* KAYITLAR */
function openRecords() {
    loadRecords();
    showScreen("records");
}

function openDiary() {
    showScreen("diary");
}

function loadRecords() {
    const list = document.getElementById("recordList");
    const detail = document.getElementById("recordDetail");
    const data = JSON.parse(localStorage[currentUser + "_entries"] || "[]");

    list.innerHTML = "";
    clearDetail();

    if (data.length === 0) {
        noRecord.style.display = "block";
        return;
    }

    noRecord.style.display = "none";

    data.forEach((e, i) => {
        const li = document.createElement("li");
        li.textContent = e.title;
        li.onclick = () => showDetail(i);
        list.appendChild(li);
    });
}

function showDetail(i) {
    const data = JSON.parse(localStorage[currentUser + "_entries"]);
    const entry = data[i];
    selectedIndex = i;

    noRecord.style.display = "none";
    detailTitle.textContent = entry.title;
    detailText.textContent = entry.text;

    detailMedia.innerHTML = "";
    if (entry.media) {
        if (entry.type.startsWith("image")) {
            const img = document.createElement("img");
            img.src = entry.media;
            detailMedia.appendChild(img);
        } else if (entry.type.startsWith("video")) {
            const video = document.createElement("video");
            video.src = entry.media;
            video.controls = true;
            detailMedia.appendChild(video);
        }
    }
}

function deleteEntry() {
    if (selectedIndex === null) return;

    const data = JSON.parse(localStorage[currentUser + "_entries"]);
    data.splice(selectedIndex, 1);
    localStorage[currentUser + "_entries"] = JSON.stringify(data);

    selectedIndex = null;
    clearDetail();
    loadRecords();
}

function clearDetail() {
    detailTitle.textContent = "";
    detailText.textContent = "";
    detailMedia.innerHTML = "";
    noRecord.style.display = "block";
}