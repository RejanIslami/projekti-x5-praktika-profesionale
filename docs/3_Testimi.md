# Moduli 4 – Testimi i aplikacionit

## 1. Plani i testimit

- Qëllimi: Të verifikohet funksionimi i saktë
  i aplikacionit Praktika Profesionale.

- Fushëveprimi: Shfaqja, shtimi, ndryshimi,
  fshirja, kërkimi, statistikat, validimi
  dhe ruajtja e të dhënave.

- Mjedisi: Windows, Google Chrome,
  Visual Studio Code dhe GitHub Pages.

- Të dhënat: Të dhëna fiktive të nxënësve,
  kompanive dhe praktikave.

- Orari: 20.12.2026, pas përfundimit të programimit.

- Kriteret e përfundimit: Të kalohen të gjitha
  10 rastet e testimit, funksionet kryesore
  të punojnë dhe të mos ketë gabime në Console.


## 2. Rishkrimi i kërkesave të paqarta

### KF02 – Shtimi i praktikës

Kërkesa fillestare: Shtimi i një praktike të re.

Kërkesa e përmirësuar: Aplikacioni duhet të
lejojë shtimin e praktikës vetëm kur të gjitha
fushat janë plotësuar, orët janë numër i plotë
nga 0 deri në 1000 dhe data e mbarimit nuk
është para datës së fillimit.

### KJF03 – Ndërfaqja e aplikacionit

Kërkesa fillestare: Aplikacioni duhet të ketë
ndërfaqe të thjeshtë dhe të kuptueshme.

Kërkesa e përmirësuar: Çdo fushë e formularit
duhet të ketë etiketë përshkruese dhe aplikacioni
duhet të shfaqë mesazh të qartë pas shtimit,
ndryshimit, fshirjes ose validimit të pasuksesshëm.


## 3. Vlerësimi i rrezikut

Formula: Rreziku = Gjasa × Dëmi

Shkalla e vlerësimit: 1 deri në 5.

| Funksioni | Gjasa | Dëmi | Rreziku | Prioriteti |
|---|---:|---:|---:|---:|
| Ruajtja e të dhënave | 4 | 5 | 20 | 1 |
| Validimi i formularit | 4 | 4 | 16 | 2 |
| Fshirja e praktikës | 3 | 5 | 15 | 3 |
| Llogaritja e statistikave | 3 | 3 | 9 | 4 |

Ruajtja e të dhënave ka prioritetin më të lartë,
sepse humbja e tyre pas rifreskimit do të ndikonte
drejtpërdrejt në përdorimin e aplikacionit.

Vlerësimet janë orientuese dhe shërbejnë
për përcaktimin e rendit të testimit.


## 4. Skenarët e testimit

| ID | Funksioni | Skenari | Rezultati i pritur |
|---|---|---|---|
| ST01 | Shtimi dhe validimi | Regjistrimi i praktikës me të dhëna të sakta dhe të gabuara | Pranohen vetëm të dhënat e vlefshme |
| ST02 | Ndryshimi dhe fshirja | Ndryshimi ose largimi i një praktike ekzistuese | Tabela përditësohet saktë |
| ST03 | Kërkimi dhe statistikat | Kërkimi i praktikave dhe kontrolli i totalit të orëve | Shfaqen rezultatet dhe statistikat e sakta |
| ST04 | Ruajtja e të dhënave | Rifreskimi i faqes pas regjistrimit të praktikës | Të dhënat mbeten të ruajtura |


## 5. Test Cases

| ID | Lloji | Parakushtet | Hapat | Të dhënat | Rezultati i pritur |
|---|---|---|---|---|---|
| TC01 | Pozitiv | Gjendja fillestare e aplikacionit | Hap faqen | 5 praktika fillestare | 5 praktika, 3 të përfunduara dhe 180 orë |
| TC02 | Pozitiv | Formulari i hapur | Plotëso fushat dhe kliko Shto | Nxënësi F, X-5, Kompania Alfa, 20 orë, Përfunduar, data të vlefshme | Praktika shtohet dhe statistikat përditësohen |
| TC03 | Negativ | Formulari i hapur | Provo shtimin me emër bosh, pastaj me data të përmbysura | Emri bosh ose mbarimi para fillimit | Shfaqet mesazh gabimi dhe praktika nuk shtohet |
| TC04 | Kufitar | Fushat e tjera të vlefshme | Testo secilën vlerë të orëve veçmas | -1, 0, 1000, 1001, 2.5 | Pranohen 0 dhe 1000; refuzohen të tjerat |
| TC05 | Pozitiv | Ekziston një praktikë | Kliko Ndrysho, ndrysho orët dhe ruaj | 20 në 50 orë | Të dhënat dhe statistikat përditësohen |
| TC06 | Pozitiv | Ekziston një praktikë testuese | Kliko Fshi dhe konfirmo | Praktika e shtuar për testim | Praktika largohet nga tabela |
| TC07 | Pozitiv dhe i pazakontë | Ekzistojnë praktika | Kërko dy fjalët veçmas | Alfa, ZZZ999 | Për Alfa shfaqen praktikat përkatëse; për ZZZ999 asnjë |
| TC08 | Pozitiv | Është shtuar një praktikë | Rifresko faqen me F5 | Praktika e re | Praktika mbetet në tabelë |
| TC09 | Pozitiv | Aplikacioni i hapur | Zvogëlo gjerësinë e ekranit në 375 px | Ekran telefoni | Formulari dhe statistikat kalojnë në një kolonë |
| TC10 | I pazakontë | Formulari i hapur | Shto një praktikë me tekst HTML në emër | &lt;b&gt;Test&lt;/b&gt; | Teksti shfaqet si tekst i zakonshëm, jo si HTML |


## 6. Klasat e ekuivalencës dhe vlerat kufitare

Fusha e zgjedhur: Numri i orëve.
Vlerat e lejuara: Numra të plotë nga 0 deri në 1000.

### Klasat e ekuivalencës

| Klasa | Shembull | Rezultati i pritur |
|---|---|---|
| Numra të plotë 0-1000 | 50 | Pranohet |
| Numra negativë | -5 | Refuzohet |
| Numra mbi 1000 | 1500 | Refuzohet |
| Numra dhjetorë | 2.5 | Refuzohet |
| Fushë e zbrazët | Bosh | Refuzohet |

### Vlerat kufitare

| Vlera | Rezultati i pritur |
|---:|---|
| -1 | Refuzohet |
| 0 | Pranohet |
| 1 | Pranohet |
| 999 | Pranohet |
| 1000 | Pranohet |
| 1001 | Refuzohet |


## 7. Matrica e gjurmueshmërisë

| ID | Kërkesa | Test Cases |
|---|---|---|
| KF01 | Shfaqja e praktikave | TC01 |
| KF02 | Shtimi i praktikës | TC02, TC03, TC04 |
| KF03 | Ndryshimi i praktikës | TC05 |
| KF04 | Fshirja e praktikës | TC06 |
| KF05 | Kërkimi i praktikave | TC07 |
| KF06 | Llogaritja e orëve | TC01, TC02, TC05, TC06 |
| KJF01 | Përshtatja për telefon | TC09 |
| KJF02 | Ruajtja e të dhënave | TC08 |
| KJF03 | Ndërfaqja dhe mesazhet e qarta | TC02, TC03, TC05, TC06 |

Testi TC10 kontrollon shfaqjen e sigurt të tekstit
përmes textContent në vend të innerHTML.

Të gjitha kërkesat funksionale dhe jofunksionale
janë mbuluar nga rastet e planifikuara të testimit.


## 8. Rezultatet e testimit

Data e testimit: 20.12.2026.

| Test Case | Statusi |
|---|---|
| TC01 | Kaluar |
| TC02 | Kaluar |
| TC03 | Kaluar |
| TC04 | Kaluar |
| TC05 | Kaluar |
| TC06 | Kaluar |
| TC07 | Kaluar |
| TC08 | Kaluar |
| TC09 | Kaluar |
| TC10 | Kaluar |

- Testet e kaluara: 10/10.
- Testet e dështuara: 0/10.
- Përshtatja për telefon është verifikuar në 360 px.
- Nuk janë evidentuar gabime në Console gjatë kontrollit lokal.

Aplikacioni i plotëson kriteret e testimit lokal
dhe është gati për publikim.