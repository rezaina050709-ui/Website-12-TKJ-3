/* =========================================
   DASHBOARD TKJ v5.0
========================================= */

/* ===========================
   ELEMEN
=========================== */

const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

const time = document.getElementById("time");
const date = document.getElementById("date");

const schedule = document.getElementById("schedule");
const totalLesson = document.getElementById("totalLesson");

const searchInput = document.getElementById("searchInput");

/* ===========================
   HARI AKTIF
=========================== */

let currentDay = "senin";

/* ===========================
   DATA DEFAULT
=========================== */

let subjects = JSON.parse(localStorage.getItem("subjects")) || {

    senin:[],
    selasa:[],
    rabu:[],
    kamis:[],
    jumat:[],
    sabtu:[]

};

let activities = JSON.parse(localStorage.getItem("activities")) || {

    senin:{
        title:"",
        time:"",
        description:""
    },

    selasa:{
        title:"",
        time:"",
        description:""
    },

    rabu:{
        title:"",
        time:"",
        description:""
    },

    kamis:{
        title:"",
        time:"",
        description:""
    },

    jumat:{
        title:"",
        time:"",
        description:""
    },

    sabtu:{
        title:"",
        time:"",
        description:""
    }

};

let profile = JSON.parse(localStorage.getItem("profile")) || {

    name:"Ahmad Zaini",

    photo:"assets/images/default-profile.png"

};

/* ===========================
   SIMPAN DATA
=========================== */

function saveData(){

    localStorage.setItem(

        "subjects",

        JSON.stringify(subjects)

    );

    localStorage.setItem(

        "activities",

        JSON.stringify(activities)

    );

    localStorage.setItem(

        "profile",

        JSON.stringify(profile)

    );

}

/* ===========================
   SIDEBAR
=========================== */

function openSidebar(){

    sidebar.classList.add("active");

    overlay.classList.add("active");

}

function closeSidebar(){

    sidebar.classList.remove("active");

    overlay.classList.remove("active");

}

/* ===========================
   GANTI HARI
=========================== */

function showDay(day, button){

    currentDay = day;

    document
    .querySelectorAll(".day")
    .forEach(btn=>{

        btn.classList.remove("active");

    });

    button.classList.add("active");

    renderSchedule();

    renderActivity();

}

/* =========================================
   JAM & TANGGAL
========================================= */

function updateClock(){

    const now = new Date();

    time.textContent = now.toLocaleTimeString("id-ID");

    date.textContent = now.toLocaleDateString("id-ID",{

        weekday:"long",

        day:"numeric",

        month:"long",

        year:"numeric"

    });

}

setInterval(updateClock,1000);

updateClock();

/* =========================================
   TAMPILKAN PROFIL
========================================= */

function renderProfile(){

    document.getElementById("userName").textContent =
    profile.name;

    document.getElementById("sidebarName").textContent =
    profile.name;

    document.getElementById("profilePhoto").src =
    profile.photo;

    document.getElementById("sidebarPhoto").src =
    profile.photo;

}

/* =========================================
   TAMPILKAN KEGIATAN
========================================= */

function renderActivity(){

    const data = activities[currentDay];

    document.getElementById("activityTitle").textContent =
    data.title || "Belum Ada Kegiatan";

    document.getElementById("activityTime").textContent =
    data.time || "--:-- - --:--";

    document.getElementById("activityDesc").textContent =
    data.description || "Tambahkan kegiatan melalui menu Edit Kegiatan.";

}

/* =========================================
   TAMPILKAN JADWAL
========================================= */

function renderSchedule(){

    schedule.innerHTML="";

    const list = subjects[currentDay];

    totalLesson.textContent =
    list.length + " Pelajaran";

    if(list.length===0){

        schedule.innerHTML=`

        <div class="subject-card">

            <h2>📚 Belum Ada Mata Pelajaran</h2>

            <p style="margin-top:10px;">

                Tekan tombol ➕ untuk menambahkan
                mata pelajaran.

            </p>

        </div>

        `;

        return;

    }

    list.forEach((item,index)=>{

        schedule.innerHTML += `

        <div class="subject-card">

            <div class="subject-header">

                <h2 class="subject-name">

                    💻 ${item.subject}

                </h2>

                <div class="subject-action">

                    <button
                    class="icon-btn edit-btn"
                    onclick="editSubject(${index})">

                        <i class="fa-solid fa-pen"></i>

                    </button>

                    <button
                    class="icon-btn delete-btn"
                    onclick="deleteSubject(${index})">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </div>

            </div>

            <div class="subject-info">

                <p>

                    <i class="fa-solid fa-user-tie"></i>

                    ${item.teacher}

                </p>

                <p>

                    <i class="fa-solid fa-clock"></i>

                    ${item.time}

                </p>

            </div>

            <div class="pr-box">

                <h4>

                    📝 Pekerjaan Rumah

                </h4>

                <p class="pr-text">

                    ${item.pr}

                </p>

            </div>

            <div class="status-box">

                <span class="status ${
                    item.status==="selesai"
                    ? "status-selesai"
                    : "status-belum"
                }">

                ${
                    item.status==="selesai"
                    ? "✅ Sudah Dikerjakan"
                    : "⏳ Belum Dikerjakan"
                }

                </span>

            </div>

        </div>

        `;

    });

}

/* =========================================
   INISIALISASI
========================================= */

renderProfile();

renderActivity();

renderSchedule();

/* =========================================
   MODAL PROFIL
========================================= */

function openProfile(){

    document
    .getElementById("profileModal")
    .classList.add("active");

    document
    .getElementById("editName")
    .value = profile.name;

    document
    .getElementById("previewPhoto")
    .src = profile.photo;

}

function closeProfile(){

    document
    .getElementById("profileModal")
    .classList.remove("active");

}

/* =========================================
   PILIH FOTO
========================================= */

document
.getElementById("photoInput")
.addEventListener("change",function(e){

    const file = e.target.files[0];

    if(!file) return;

    const reader = new FileReader();

    reader.onload = function(){

        profile.photo = reader.result;

        document
        .getElementById("previewPhoto")
        .src = reader.result;

    };

    reader.readAsDataURL(file);

});

/* =========================================
   SIMPAN PROFIL
========================================= */

function saveProfile(){

    profile.name =
    document
    .getElementById("editName")
    .value;

    saveData();

    renderProfile();

    closeProfile();

}

/* =========================================
   MODAL KEGIATAN
========================================= */

function openActivity(){

    const data = activities[currentDay];

    document
    .getElementById("activityModal")
    .classList.add("active");

    document
    .getElementById("activityDay")
    .value = currentDay;

    document
    .getElementById("activityName")
    .value = data.title;

    document
    .getElementById("activityHour")
    .value = data.time;

    document
    .getElementById("activityDescription")
    .value = data.description;

}

function closeActivity(){

    document
    .getElementById("activityModal")
    .classList.remove("active");

}

/* =========================================
   SIMPAN KEGIATAN
========================================= */

function saveActivity(){

    const day =
    document
    .getElementById("activityDay")
    .value;

    activities[day]={

        title:
        document
        .getElementById("activityName")
        .value,

        time:
        document
        .getElementById("activityHour")
        .value,

        description:
        document
        .getElementById("activityDescription")
        .value

    };

    saveData();

    renderActivity();

    closeActivity();

}

/* =========================================
   TAMBAH / EDIT MATA PELAJARAN
========================================= */

let editIndex = -1;

function openAddSubject(){

    editIndex = -1;

    document
    .getElementById("subjectModal")
    .classList.add("active");

    document
    .getElementById("subjectModalTitle")
    .innerHTML =
    '<i class="fa-solid fa-book"></i> Tambah Mata Pelajaran';

    document
    .getElementById("subjectDay")
    .value = currentDay;

    document
    .getElementById("subjectName").value = "";

    document
    .getElementById("teacherName").value = "";

    document
    .getElementById("lessonTime").value = "";

    document
    .getElementById("homework").value = "";

    document
    .getElementById("homeworkStatus").value = "belum";

}

function closeSubject(){

    document
    .getElementById("subjectModal")
    .classList.remove("active");

}

/* =========================================
   SIMPAN MATA PELAJARAN
========================================= */

function saveSubject(){

    const day =
    document.getElementById("subjectDay").value;

    const data={

        subject:
        document.getElementById("subjectName").value,

        teacher:
        document.getElementById("teacherName").value,

        time:
        document.getElementById("lessonTime").value,

        pr:
        document.getElementById("homework").value,

        status:
        document.getElementById("homeworkStatus").value

    };

    if(editIndex==-1){

        subjects[day].push(data);

    }else{

        subjects[day][editIndex]=data;

    }

    saveData();

    currentDay = day;

    renderSchedule();

    renderActivity();

    closeSubject();

}

/* =========================================
   EDIT MATA PELAJARAN
========================================= */

function editSubject(index){

    editIndex = index;

    const item = subjects[currentDay][index];

    document
    .getElementById("subjectModal")
    .classList.add("active");

    document
    .getElementById("subjectModalTitle")
    .innerHTML =
    '<i class="fa-solid fa-pen"></i> Edit Mata Pelajaran';

    document
    .getElementById("subjectDay")
    .value = currentDay;

    document
    .getElementById("subjectName")
    .value = item.subject;

    document
    .getElementById("teacherName")
    .value = item.teacher;

    document
    .getElementById("lessonTime")
    .value = item.time;

    document
    .getElementById("homework")
    .value = item.pr;

    document
    .getElementById("homeworkStatus")
    .value = item.status;

}

/* =========================================
   HAPUS MATA PELAJARAN
========================================= */

function deleteSubject(index){

    if(confirm("Hapus mata pelajaran ini?")){

        subjects[currentDay].splice(index,1);

        saveData();

        renderSchedule();

    }

}

/* =========================================
   PENCARIAN MATA PELAJARAN
========================================= */

searchInput.addEventListener("input", function(){

    const keyword = this.value.toLowerCase();

    document.querySelectorAll(".subject-card").forEach(card=>{

        const text = card.innerText.toLowerCase();

        if(text.includes(keyword)){

            card.style.display="block";

        }else{

            card.style.display="none";

        }

    });

});

/* =========================================
   MODAL TENTANG
========================================= */

function aboutApp(){

    document
    .getElementById("aboutModal")
    .classList.add("active");

}

function closeAbout(){

    document
    .getElementById("aboutModal")
    .classList.remove("active");

}

/* =========================================
   BACKUP DATA
========================================= */

function backupData(){

    const data={

        profile,

        subjects,

        activities

    };

    const blob=new Blob(

        [JSON.stringify(data,null,2)],

        {type:"application/json"}

    );

    const url=URL.createObjectURL(blob);

    const a=document.createElement("a");

    a.href=url;

    a.download="Dashboard_TKJ_Backup.json";

    a.click();

    URL.revokeObjectURL(url);

}

/* =========================================
   RESTORE DATA
========================================= */

function restoreData(){

    const input=document.createElement("input");

    input.type="file";

    input.accept=".json";

    input.onchange=function(e){

        const file=e.target.files[0];

        if(!file) return;

        const reader=new FileReader();

        reader.onload=function(){

            try{

                const data=JSON.parse(reader.result);

                profile=data.profile || profile;

                subjects=data.subjects || subjects;

                activities=data.activities || activities;

                saveData();

                renderProfile();

                renderSchedule();

                renderActivity();

                alert("Restore berhasil!");

            }catch{

                alert("File tidak valid!");

            }

        };

        reader.readAsText(file);

    };

    input.click();

}

/* =========================================
   RESET DATA
========================================= */

function resetData(){

    if(confirm("Yakin ingin menghapus semua data?")){

        localStorage.clear();

        location.reload();

    }

}

/* =========================================
   TUTUP MODAL SAAT KLIK DI LUAR
========================================= */

window.addEventListener("click",function(e){

    document.querySelectorAll(".modal").forEach(modal=>{

        if(e.target===modal){

            modal.classList.remove("active");

        }

    });

});

/* =========================================
   TOMBOL ESC UNTUK MENUTUP MODAL
========================================= */

document.addEventListener("keydown",function(e){

    if(e.key==="Escape"){

        document.querySelectorAll(".modal").forEach(modal=>{

            modal.classList.remove("active");

        });

    }

});

/* =========================================
   VALIDASI MATA PELAJARAN
========================================= */

function validateSubject(){

    const subject=document
    .getElementById("subjectName")
    .value
    .trim();

    const teacher=document
    .getElementById("teacherName")
    .value
    .trim();

    const lessonTime=document
    .getElementById("lessonTime")
    .value
    .trim();

    if(subject===""){

        alert("Nama mata pelajaran belum diisi.");

        return false;

    }

    if(teacher===""){

        alert("Nama guru belum diisi.");

        return false;

    }

    if(lessonTime===""){

        alert("Jam pelajaran belum diisi.");

        return false;

    }

    return true;

}

/* =========================================
   VALIDASI PROFIL
========================================= */

function validateProfile(){

    const name=document
    .getElementById("editName")
    .value
    .trim();

    if(name===""){

        alert("Nama tidak boleh kosong.");

        return false;

    }

    return true;

}

/* =========================================
   SIMPAN PROFIL (UPDATE)
========================================= */

const oldSaveProfile=saveProfile;

saveProfile=function(){

    if(!validateProfile()) return;

    oldSaveProfile();

};

/* =========================================
   SIMPAN MAPEL (UPDATE)
========================================= */

const oldSaveSubject=saveSubject;

saveSubject=function(){

    if(!validateSubject()) return;

    oldSaveSubject();

};

/* =========================================
   UPDATE FOTO PROFIL
========================================= */

function updateProfilePhoto(){

    document.getElementById("profilePhoto").src =
    profile.photo;

    document.getElementById("sidebarPhoto").src =
    profile.photo;

    document.getElementById("previewPhoto").src =
    profile.photo;

}

/* =========================================
   HITUNG TOTAL MATA PELAJARAN
========================================= */

function updateTotalLesson(){

    const total = subjects[currentDay].length;

    totalLesson.textContent =
    total + " Pelajaran";

}

/* =========================================
   FILTER PENCARIAN
========================================= */

function filterSubjects(){

    const keyword =
    searchInput.value.toLowerCase();

    document
    .querySelectorAll(".subject-card")
    .forEach(card=>{

        const text =
        card.innerText.toLowerCase();

        if(text.indexOf(keyword)>-1){

            card.style.display="block";

        }else{

            card.style.display="none";

        }

    });

}

searchInput.addEventListener(
"keyup",
filterSubjects
);

/* =========================================
   REFRESH DASHBOARD
========================================= */

function refreshDashboard(){

    renderProfile();

    renderActivity();

    renderSchedule();

    updateTotalLesson();

    updateProfilePhoto();

}

/* =========================================
   AUTO SAVE
========================================= */

function autoSave(){

    saveData();

    refreshDashboard();

}

/* =========================================
   CEGAH FORM KOSONG
========================================= */

document
.querySelectorAll("input,textarea")
.forEach(item=>{

    item.addEventListener(
    "keypress",
    function(e){

        if(e.key==="Enter"
        && this.tagName!="TEXTAREA"){

            e.preventDefault();

        }

    });

});

/* =========================================
   LOADING PERTAMA
========================================= */

window.onload=function(){

    refreshDashboard();

};

/* =========================================
   SCRIPT.JS PART 8
   PENYEMPURNAAN AKHIR
========================================= */

/* ===========================
   UPDATE TOMBOL HARI
=========================== */

function updateDayButton(){

    document.querySelectorAll(".day").forEach(btn=>{

        btn.classList.remove("active");

        if(btn.getAttribute("onclick").includes(currentDay)){

            btn.classList.add("active");

        }

    });

}

/* ===========================
   TAMPILKAN HARI SEKARANG
=========================== */

(function(){

    const hari=[

        "minggu",
        "senin",
        "selasa",
        "rabu",
        "kamis",
        "jumat",
        "sabtu"

    ];

    const today=hari[new Date().getDay()];

    if(subjects[today]){

        currentDay=today;

    }

})();

/* ===========================
   REFRESH SEMUA
=========================== */

function refreshAll(){

    renderProfile();

    renderActivity();

    renderSchedule();

    updateTotalLesson();

    updateDayButton();

}

/* ===========================
   AUTO SAVE
=========================== */

window.addEventListener("beforeunload",function(){

    saveData();

});

/* ===========================
   CEK LOCAL STORAGE
=========================== */

if(!localStorage.getItem("subjects")){

    saveData();

}

/* ===========================
   JALANKAN APLIKASI
=========================== */

refreshAll();

/* ===========================
   VERSI
=========================== */

console.log("Dashboard TKJ v5.0 Berhasil Dimuat");

/* =========================================
   AKHIR SCRIPT
========================================= */