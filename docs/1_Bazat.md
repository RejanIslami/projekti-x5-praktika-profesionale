# Moduli 1 – Bazat e zhvillimit të aplikacioneve

## 1. Përshkrimi i aplikacionit

**Emri i aplikacionit:** Praktika Profesionale

**Problemi që zgjidh:** Aplikacioni mundëson organizimin dhe menaxhimin e të dhënave të nxënësve që zhvillojnë praktikën profesionale, duke lehtësuar evidentimin e kompanive, orëve dhe statusit të praktikës.

**Përdoruesit:** Mësimdhënësit dhe koordinatorët e praktikës profesionale.

**Lloji i aplikacionit:** Aplikacion web, i cili përdoret nëpërmjet shfletuesit.

## 2. Arkitektura e aplikacionit

![Arkitektura e aplikacionit](arkitektura.png)

Diagrami paraqet arkitekturën e konceptuar
Frontend – Backend – Database.

Aplikacioni funksional përdor HTML, CSS, JavaScript
dhe localStorage, ndërsa baza e të dhënave SQL
krijohet dhe testohet veçmas në XAMPP.

## 3. Fazat e SDLC-së

1. Planifikimi – Zgjodha temën Praktika Profesionale
   dhe përcaktova qëllimin e aplikacionit.

2. Analiza – Identifikova problemin, përdoruesit
   dhe nevojat e tyre.

3. Dizajnimi – Krijova diagramet, strukturën
   e bazës së të dhënave dhe pamjen e aplikacionit.

4. Programimi – Zhvillova aplikacionin duke
   përdorur HTML, CSS dhe JavaScript.

5. Testimi – Kontrollova funksionet e aplikacionit
   dhe verifikova rezultatet e testimit.

6. Publikimi – Publikova aplikacionin në GitHub Pages
   dhe kontrollova funksionimin e tij online.

7. Mirëmbajtja – Pas publikimit, aplikacioni mund të
   përditësohet dhe të përmirësohet sipas nevojës.

## 4. Flowchart dhe pseudokodi

Funksioni llogarit totalin e orëve të praktikave të përfunduara.

### Flowchart

```mermaid
flowchart TD
    A([Fillimi]) --> B[Totali = 0]
    B --> C{Ka praktikë tjetër?}
    C -->|Po| D[Merr praktikën e radhës]
    D --> E{Praktika është përfunduar?}
    E -->|Po| F[Shto orët te totali]
    E -->|Jo| C
    F --> C
    C -->|Jo| G[Shfaq totalin]
    G --> H([Fundi])
```

### Pseudokodi

```text
FILLIMI
    totali = 0

    FOR çdo praktikë në listë
        IF praktika.statusi == "Përfunduar"
            totali = totali + praktika.oret
        END IF
    END FOR

    SHFAQ totali
FUNDI
```

## 5. Teknologjitë e përdorura

- HTML – Përdoret për krijimin e strukturës,
  formularëve dhe tabelave të aplikacionit.
- CSS – Përdoret për dizajnimin dhe përshtatjen
  e aplikacionit për kompjuter dhe telefon.
- JavaScript – Përdoret për shtimin, shfaqjen,
  ndryshimin, fshirjen dhe kërkimin e të dhënave.
- SQL – Përdoret për krijimin dhe testimin
  e bazës relacionale të të dhënave.
- localStorage – Përdoret për ruajtjen e të dhënave
  në shfletues edhe pas rifreskimit të faqes.

## 6. Tabelat e bazës së të dhënave

- nxenesit – Ruan ID-në, emrin, mbiemrin dhe klasën
  e nxënësit.
- kompanite – Ruan ID-në, emrin dhe lokacionin
  e kompanisë.
- praktikat – Ruan ID-në e praktikës, ID-në e nxënësit,
  ID-në e kompanisë, datën e fillimit, datën e mbarimit,
  numrin e orëve dhe statusin e praktikës.

## 7. Licencat

- Projekti: MIT License.
- Fontet: Arial dhe sans-serif, fonte të sistemit,
  pa shpërndarje të file-ve të fonteve.
- Ikonat: Nuk planifikohet përdorimi i ikonave të jashtme.
- Fotografitë: Nuk planifikohet përdorimi i fotografive
  të jashtme.
- Diagramet: Të krijuara për projektin në Draw.io
  dhe Mermaid.

## 8. Llogaritja e çmimit të projektit

- Orët e parashikuara të punës: 20 orë
- Vlera për orë: 5 €
- Kostoja e punës: 20 × 5 € = 100 €
- Shpenzimet shtesë: 0 €
- Fitimi i synuar: 100 € × 20% = 20 €

Çmimi përfundimtar = 100 € + 0 € + 20 € = 120 €

Vlerat janë hipotetike dhe shërbejnë si shembull
i llogaritjes së çmimit të një projekti.