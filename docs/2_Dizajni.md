# Moduli 2 – Dizajnimi i aplikacioneve

## 1. Palët e interesit dhe kërkesat

### Palët e interesit

- Nxënësit
- Mësimdhënësit
- Koordinatorët e praktikës profesionale
- Kompanitë
- Menaxhmenti i shkollës

### Kërkesat funksionale

- KF01 – Shfaqja e listës së praktikave profesionale.
- KF02 – Shtimi i një praktike të re.
- KF03 – Ndryshimi i të dhënave të praktikës.
- KF04 – Fshirja e një praktike.
- KF05 – Kërkimi sipas emrit të nxënësit ose kompanisë.
- KF06 – Llogaritja e totalit të orëve të praktikave
  të përfunduara.

### Kërkesat jofunksionale

- KJF01 – Aplikacioni duhet të përshtatet me ekranet
  e telefonit dhe kompjuterit.
- KJF02 – Të dhënat duhet të mbeten të ruajtura
  pas rifreskimit të faqes.
- KJF03 – Aplikacioni duhet të ketë ndërfaqe
  të thjeshtë dhe të kuptueshme.


## 2. User Stories

1. Si koordinator, dua të shtoj një praktikë të re,
   që të evidentoj praktikën profesionale të nxënësit.

2. Si mësimdhënës, dua të shoh listën e praktikave,
   që të monitoroj ecurinë e nxënësve.

3. Si koordinator, dua të ndryshoj ose fshij të dhënat
   e praktikave, që të korrigjoj informacionet e pasakta.

4. Si mësimdhënës, dua të kërkoj sipas nxënësit
   ose kompanisë, që të gjej informacionin më shpejt.

5. Si koordinator, dua të shoh totalin e orëve të
   praktikave të përfunduara, që të monitoroj rezultatet.


## 3. Wireframe – Skica e aplikacionit

![Wireframe i aplikacionit](wireframe.png)

Skica paraqet statistikat, formularin e regjistrimit,
fushën e kërkimit dhe tabelën e praktikave profesionale.


## 4. Tabela e entiteteve

### Entiteti: nxenesit

| Atributi | Tipi | Rregullat |
|---|---|---|
| nxenesi_id | INT | PK, AUTO_INCREMENT |
| emri | VARCHAR(50) | NOT NULL |
| mbiemri | VARCHAR(50) | NOT NULL |
| klasa | VARCHAR(10) | NOT NULL |

### Entiteti: kompanite

| Atributi | Tipi | Rregullat |
|---|---|---|
| kompania_id | INT | PK, AUTO_INCREMENT |
| emri | VARCHAR(100) | NOT NULL |
| lokacioni | VARCHAR(100) | NOT NULL |

Rregull shtesë: UNIQUE (emri, lokacioni).

### Entiteti: praktikat

| Atributi | Tipi | Rregullat |
|---|---|---|
| praktika_id | INT | PK, AUTO_INCREMENT |
| nxenesi_id | INT | FK, NOT NULL |
| kompania_id | INT | FK, NOT NULL |
| data_fillimit | DATE | NOT NULL |
| data_mbarimit | DATE | NOT NULL |
| oret | INT | NOT NULL, DEFAULT 0, CHECK (oret BETWEEN 0 AND 1000) |
| statusi | VARCHAR(20) | NOT NULL, DEFAULT 'Në proces', CHECK (statusi IN ('Në proces', 'Përfunduar')) |

Rregull shtesë: CHECK (data_mbarimit >= data_fillimit).


## 5. Matrica CRUD

| Roli | Nxënësit | Kompanitë | Praktikat |
|---|---|---|---|
| Koordinatori | CRUD | CRUD | CRUD |
| Mësimdhënësi | R | R | R |
| Menaxhmenti | R | R | R |

Koordinatori menaxhon të dhënat, ndërsa
mësimdhënësit dhe menaxhmenti i konsultojnë ato.

Matrica paraqet autorizimet e konceptuara.
Versioni demonstrues nuk përmban autentifikim
dhe kontroll të roleve.


## 6. ERD – Diagrami i entiteteve dhe marrëdhënieve

![Diagrami ERD](erd.png)

- nxenesit – praktikat: marrëdhënie 1:N.
- kompanite – praktikat: marrëdhënie 1:N.
- nxenesit – kompanite: marrëdhënie N:M,
  përmes tabelës ndërmjetëse praktikat.

PK identifikon në mënyrë unike çdo rresht.
FK mundëson lidhjen ndërmjet tabelave.

Diagrami është krijuar në dbdiagram.io.
Kodi burimor ruhet në file-in erd.dbml.


## 7. Normalizimi i bazës së të dhënave

### Tabela e panormalizuar

| Nxënësi | Klasa | Kompanitë | Lokacionet | Orët |
|---|---|---|---|---|
| Nxënësi A | X-5 | Alfa, Beta | Prishtinë, Pejë | 40, 60 |
| Nxënësi B | X-5 | Alfa | Prishtinë | 50 |

### Anomalitë

- Anomalia e shtimit: Nuk mund të regjistrohet
  një kompani pa regjistruar një praktikë.
- Anomalia e ndryshimit: Ndryshimi i lokacionit
  të kompanisë kërkon ndryshime në disa rreshta.
- Anomalia e fshirjes: Fshirja e praktikës së fundit
  mund të shkaktojë humbjen e të dhënave të kompanisë.

### 1NF – Forma e parë normale

Çdo fushë përmban vetëm një vlerë.
Çdo praktikë vendoset në një rresht të veçantë.

Për këtë shembull, çelësi i përbërë mund të jetë
ID-ja e nxënësit, ID-ja e kompanisë dhe data e fillimit.

### 2NF – Forma e dytë normale

Të dhënat e nxënësve dhe kompanive ndahen,
duke eliminuar varësitë e pjesshme.

### 3NF – Forma e tretë normale

Eliminohen varësitë transitore.
Të dhënat e nxënësve ruhen në tabelën nxenesit,
të kompanive në kompanite dhe të praktikave
në praktikat.

Tabelat lidhen nëpërmjet PK dhe FK,
duke reduktuar përsëritjen e të dhënave.


## 8. Krijimi i bazës së të dhënave

Baza praktika_profesionale është krijuar në MariaDB
nëpërmjet XAMPP dhe phpMyAdmin.

- schema.sql – krijon tri tabelat dhe rregullat e tyre.
- seed.sql – shton pesë rreshta në secilën tabelë.

Të dy file-t janë ekzekutuar me sukses.
Gjithsej janë regjistruar 15 rreshta fiktivë.

## 9. Testimi i bazës së të dhënave

| Testi | Vlera e gabuar | Rezultati | Statusi |
|---|---|---|---|
| FK | nxenesi_id = 999 | Gabimi #1452 | Kaluar |
| CHECK | oret = 1500 | Gabimi #4025 | Kaluar |

Në të dyja rastet baza refuzoi të dhënat e gabuara.
Kufizimet FK dhe CHECK funksionojnë siç duhet.