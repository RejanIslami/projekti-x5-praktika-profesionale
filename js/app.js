let praktikat = [
    {
        id: 1, emri: "Nxënësi", mbiemri: "A", klasa: "X-5",
        kompania: "Kompania Alfa", dataFillimit: "2026-10-01",
        dataMbarimit: "2026-10-10", oret: 40, statusi: "Përfunduar"
    },
    {
        id: 2, emri: "Nxënësi", mbiemri: "B", klasa: "X-5",
        kompania: "Kompania Beta", dataFillimit: "2026-10-05",
        dataMbarimit: "2026-10-20", oret: 60, statusi: "Përfunduar"
    },
    {
        id: 3, emri: "Nxënësi", mbiemri: "C", klasa: "X-5",
        kompania: "Kompania Gama", dataFillimit: "2026-11-01",
        dataMbarimit: "2026-12-25", oret: 30, statusi: "Në proces"
    },
    {
        id: 4, emri: "Nxënësi", mbiemri: "D", klasa: "X-5",
        kompania: "Kompania Delta", dataFillimit: "2026-11-05",
        dataMbarimit: "2026-11-25", oret: 80, statusi: "Përfunduar"
    },
    {
        id: 5, emri: "Nxënësi", mbiemri: "E", klasa: "X-5",
        kompania: "Kompania Epsilon", dataFillimit: "2026-12-01",
        dataMbarimit: "2026-12-30", oret: 20, statusi: "Në proces"
    }
];
const storageKey = "praktikaProfesionale";

try {
    const teRuajtura = localStorage.getItem(storageKey);

    if (teRuajtura !== null) {
        const listaERuajtur = JSON.parse(teRuajtura);

        if (Array.isArray(listaERuajtur)) {
            praktikat = listaERuajtur;
        }
    }
} catch (error) {
    console.warn("Të dhënat e ruajtura nuk mund të lexohen.");
}

function ruajTeDhenat() {
    try {
        localStorage.setItem(storageKey, JSON.stringify(praktikat));
    } catch (error) {
        shfaqMesazh("Të dhënat nuk mund të ruhen në shfletues.", "error");
    }
}

const lista = document.getElementById("listaPraktikave");
const kerkimi = document.getElementById("kerkimi");

function shfaqPraktikat() {
    lista.textContent = "";

    const fjala = kerkimi.value.trim().toLowerCase();

    for (const praktika of praktikat) {
        const emriPlote = praktika.emri + " " + praktika.mbiemri;

        if (
            !emriPlote.toLowerCase().includes(fjala) &&
            !praktika.kompania.toLowerCase().includes(fjala)
        ) {
            continue;
        }

        const rreshti = document.createElement("tr");

        const vlerat = [
            emriPlote,
            praktika.klasa,
            praktika.kompania,
            praktika.dataFillimit + " – " + praktika.dataMbarimit,
            praktika.oret,
            praktika.statusi
        ];

        for (const vlera of vlerat) {
            const qeliza = document.createElement("td");
            qeliza.textContent = vlera;
            rreshti.appendChild(qeliza);
        }

        const veprimet = document.createElement("td");

        const btnEdit = document.createElement("button");
        btnEdit.textContent = "Ndrysho";
        btnEdit.className = "edit-btn";
        btnEdit.addEventListener("click", () => ndryshoPraktiken(praktika.id));

        const btnDelete = document.createElement("button");
        btnDelete.textContent = "Fshi";
        btnDelete.className = "delete-btn";
        btnDelete.addEventListener("click", () => fshiPraktiken(praktika.id));

        veprimet.appendChild(btnEdit);
        veprimet.appendChild(btnDelete);
        rreshti.appendChild(veprimet);

        lista.appendChild(rreshti);
    }
    if (lista.children.length === 0) {
        const rreshti = document.createElement("tr");
        const qeliza = document.createElement("td");

        qeliza.colSpan = 7;
        qeliza.textContent = "Nuk u gjet asnjë praktikë.";
        qeliza.style.textAlign = "center";

        rreshti.appendChild(qeliza);
        lista.appendChild(rreshti);
    }

    perditesoStatistikat();
}

function perditesoStatistikat() {
    let totalOre = 0;
    let perfunduar = 0;

    for (const praktika of praktikat) {
        if (praktika.statusi === "Përfunduar") {
            totalOre += praktika.oret;
            perfunduar++;
        }
    }

    document.getElementById("totalPraktika").textContent =
        praktikat.length;

    document.getElementById("totalPerfunduar").textContent =
        perfunduar;

    document.getElementById("totalOre").textContent =
        totalOre;
}

kerkimi.addEventListener("input", shfaqPraktikat);

shfaqPraktikat();

const form = document.getElementById("praktikaForm");
const mesazhi = document.getElementById("mesazhi");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");

let editId = null;

form.noValidate = true;

function shfaqMesazh(teksti, lloji) {
    mesazhi.textContent = teksti;
    mesazhi.className = lloji;
}

function pastroFormularin() {
    form.reset();
    editId = null;
    submitBtn.textContent = "Shto praktikën";
    cancelBtn.hidden = true;
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const emri = document.getElementById("emri").value.trim();
    const mbiemri = document.getElementById("mbiemri").value.trim();
    const klasa = document.getElementById("klasa").value.trim();
    const kompania = document.getElementById("kompania").value.trim();
    const dataFillimit = document.getElementById("dataFillimit").value;
    const dataMbarimit = document.getElementById("dataMbarimit").value;
    const oretInput = document.getElementById("oret").value;
    const oret = Number(oretInput);
    const statusi = document.getElementById("statusi").value;

    if (!emri || !mbiemri || !klasa || !kompania ||
        !dataFillimit || !dataMbarimit || oretInput === "") {
        shfaqMesazh("Plotëso të gjitha fushat.", "error");
        return;
    }

    if (!Number.isInteger(oret) || oret < 0 || oret > 1000) {
        shfaqMesazh("Orët duhet të jenë nga 0 deri në 1000.", "error");
        return;
    }

    if (dataMbarimit < dataFillimit) {
        shfaqMesazh("Data e mbarimit nuk mund të jetë para fillimit.", "error");
        return;
    }

    if (emri.length > 50 || mbiemri.length > 50 ||
        klasa.length > 10 || kompania.length > 100) {
        shfaqMesazh("Teksti tejkalon gjatësinë e lejuar.", "error");
        return;
    }

    if (!["Në proces", "Përfunduar"].includes(statusi)) {
        shfaqMesazh("Statusi nuk është i vlefshëm.", "error");
        return;
    }

    const teDhenat = {
        emri, mbiemri, klasa, kompania,
        dataFillimit, dataMbarimit, oret, statusi
    };

    if (editId === null) {
        const id = Math.max(0, ...praktikat.map(p => p.id)) + 1;
        praktikat.push({ id, ...teDhenat });
        shfaqMesazh("Praktika u shtua me sukses.", "success");
    } else {
        praktikat = praktikat.map(p =>
            p.id === editId ? { id: editId, ...teDhenat } : p
        );

        shfaqMesazh("Praktika u ndryshua me sukses.", "success");
    }

    pastroFormularin();
    kerkimi.value = "";
    ruajTeDhenat();
    shfaqPraktikat();
});

function ndryshoPraktiken(id) {
    const praktika = praktikat.find(p => p.id === id);

    if (!praktika) return;

    editId = id;

    document.getElementById("emri").value = praktika.emri;
    document.getElementById("mbiemri").value = praktika.mbiemri;
    document.getElementById("klasa").value = praktika.klasa;
    document.getElementById("kompania").value = praktika.kompania;
    document.getElementById("dataFillimit").value = praktika.dataFillimit;
    document.getElementById("dataMbarimit").value = praktika.dataMbarimit;
    document.getElementById("oret").value = praktika.oret;
    document.getElementById("statusi").value = praktika.statusi;

    submitBtn.textContent = "Ruaj ndryshimet";
    cancelBtn.hidden = false;
    mesazhi.textContent = "";

    form.scrollIntoView({ behavior: "smooth" });
}

function fshiPraktiken(id) {
    if (confirm("A dëshiron ta fshish këtë praktikë?")) {
        praktikat = praktikat.filter(p => p.id !== id);

        if (editId === id) {
            pastroFormularin();
        }

        shfaqPraktikat();
        shfaqMesazh("Praktika u fshi me sukses.", "success");
        ruajTeDhenat();
    }
}

cancelBtn.addEventListener("click", function () {
    pastroFormularin();
    mesazhi.textContent = "";
});