USE praktika_profesionale;

INSERT INTO nxenesit
(nxenesi_id, emri, mbiemri, klasa)
VALUES
(1, 'Nxënësi', 'A', 'X-5'),
(2, 'Nxënësi', 'B', 'X-5'),
(3, 'Nxënësi', 'C', 'X-5'),
(4, 'Nxënësi', 'D', 'X-5'),
(5, 'Nxënësi', 'E', 'X-5');

INSERT INTO kompanite
(kompania_id, emri, lokacioni)
VALUES
(1, 'Kompania Alfa', 'Prishtinë'),
(2, 'Kompania Beta', 'Fushë Kosovë'),
(3, 'Kompania Gama', 'Pejë'),
(4, 'Kompania Delta', 'Prizren'),
(5, 'Kompania Epsilon', 'Lipjan');

INSERT INTO praktikat
(nxenesi_id, kompania_id, data_fillimit,
data_mbarimit, oret, statusi)
VALUES
(1, 1, '2026-10-01', '2026-10-10', 40, 'Përfunduar'),
(2, 2, '2026-10-05', '2026-10-20', 60, 'Përfunduar'),
(3, 3, '2026-11-01', '2026-12-25', 30, 'Në proces'),
(4, 4, '2026-11-05', '2026-11-25', 80, 'Përfunduar'),
(5, 5, '2026-12-01', '2026-12-30', 20, 'Në proces');