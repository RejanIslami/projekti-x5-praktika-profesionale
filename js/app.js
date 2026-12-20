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
        rreshti.appendChild(veprimet);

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