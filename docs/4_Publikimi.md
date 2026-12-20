# Moduli 5 – Publikimi i aplikacionit

## 1. Plani i publikimit

### Mjediset

- Zhvillimi: Visual Studio Code në kompjuterin lokal.
- Testimi: Google Chrome dhe XAMPP.
- Publikimi: GitHub Pages.

### Hapat e publikimit

1. Krijimi i repository-t publik në GitHub.
2. Ngarkimi i file-ve përmes Git.
3. Aktivizimi i GitHub Pages.
4. Zgjedhja e degës main dhe folderit root.
5. Kontrolli i aplikacionit online.

### Komponentët e serverit

GitHub Pages shërben file-t statikë HTML, CSS
dhe JavaScript përmes HTTPS.

Aplikacioni nuk kërkon backend aktiv.
Baza MariaDB dhe Apache përdoren lokalisht
për krijimin dhe testimin e bazës SQL.

### Siguria

- Përdoren vetëm të dhëna fiktive.
- Nuk publikohen fjalëkalime ose çelësa privatë.
- Formulari përmban validim.
- Teksti i përdoruesit shfaqet përmes textContent.
- Të dhënat ruhen lokalisht në shfletues.

### Rollback

Në rast të një ndryshimi problematik,
përdoret git revert për të anuluar commit-in
problematik dhe git push për të publikuar
versionin e korrigjuar.

### Lidhjet

Repository:
https://github.com/RejanIslami/projekti-x5-praktika-profesionale

GitHub Pages:
https://rejanislami.github.io/projekti-x5-praktika-profesionale/


## 2. Smoke Test

Data e testimit: 20.12.2026
Mjedisi: GitHub Pages.

| ID | Kontrolli | Rezultati |
|---|---|---|
| SM01 | Hapja e aplikacionit online dhe dizajni | Kaluar |
| SM02 | Shtimi dhe validimi i praktikës | Kaluar |
| SM03 | Ndryshimi dhe fshirja | Kaluar |
| SM04 | Kërkimi dhe statistikat | Kaluar |
| SM05 | Ruajtja pas rifreskimit | Kaluar |
| SM06 | Kontrolli i Console | Kaluar |

Të gjitha kontrollet kanë kaluar me sukses.
Aplikacioni është publikuar dhe funksionon online.