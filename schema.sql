-- ============================================================================
-- SISTEMI I MENAXHIMIT TË SHKOLLËS (HERMANN GMEINER)
-- Skema e Bazës së të Dhënave e Ndryshuar (BCNF dhe e Thjeshtuar)
-- ============================================================================

-- Krijimi i bazës së të dhënave (nëse nuk ekziston)
CREATE DATABASE IF NOT EXISTS shkolla_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE shkolla_db;

-- Fshirja e tabelave nëse ekzistojnë (për ri-konfigurim të pastër)
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS notat;
DROP TABLE IF EXISTS mesuesi_lendet;
DROP TABLE IF EXISTS nxenesit;
DROP TABLE IF EXISTS lendet;
DROP TABLE IF EXISTS mesuesit;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. Mësuesit
CREATE TABLE mesuesit (
    id      INT AUTO_INCREMENT PRIMARY KEY,
    emri    VARCHAR(50)  NOT NULL,
    mbiemri VARCHAR(50)  NOT NULL,
    email   VARCHAR(100) UNIQUE NOT NULL,
    telefon VARCHAR(20)
) ENGINE=InnoDB;

-- 2. Lëndët
CREATE TABLE lendet (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    emri_lendes VARCHAR(100) NOT NULL,
    pershkrimi  TEXT,
    kreditet    INTEGER DEFAULT 1 CHECK (kreditet >= 1)
) ENGINE=InnoDB;

-- 3. Lidhja mësues ↔ lëndë (BCNF: shumë-me-shumë)
CREATE TABLE mesuesi_lendet (
    mesuesi_id  INT NOT NULL,
    lenda_id    INT NOT NULL,
    PRIMARY KEY (mesuesi_id, lenda_id),
    FOREIGN KEY (mesuesi_id) REFERENCES mesuesit(id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (lenda_id)   REFERENCES lendet(id)   ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 4. Nxënësit
CREATE TABLE nxenesit (
    id                INT AUTO_INCREMENT PRIMARY KEY,
    emri              VARCHAR(50)  NOT NULL,
    mbiemri           VARCHAR(50)  NOT NULL,
    email             VARCHAR(100) UNIQUE,
    data_lindjes      DATE,
    klasa             VARCHAR(10),
    data_regjistrimit DATE DEFAULT (CURRENT_DATE)
) ENGINE=InnoDB;

-- 5. Notat
CREATE TABLE notat (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    nxenesi_id  INT NOT NULL,
    lenda_id    INT NOT NULL,
    mesuesi_id  INT DEFAULT NULL,
    nota        NUMERIC(4,1) CHECK (nota >= 1.0 AND nota <= 10.0),
    lloji       VARCHAR(50),
    data_dhënies DATE DEFAULT (CURRENT_DATE),
    FOREIGN KEY (nxenesi_id) REFERENCES nxenesit(id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (lenda_id)   REFERENCES lendet(id)   ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (mesuesi_id) REFERENCES mesuesit(id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ============================================================================
-- POPULLIMI ME TË DHËNA TESTUESE (DUMMY DATA IN ALBANIAN)
-- ============================================================================

-- Popullimi i tabelës Mesuesit
INSERT INTO mesuesit (id, emri, mbiemri, email, telefon) VALUES
(1, 'Genti', 'Hoxha', 'genti.hoxha@shkolla.edu.al', '0671112221'),
(2, 'Valbona', 'Kola', 'valbona.kola@shkolla.edu.al', '0671112222'),
(3, 'Arjan', 'Prifti', 'arjan.prifti@shkolla.edu.al', '0671112223'),
(4, 'Elena', 'Bala', 'elena.bala@shkolla.edu.al', '0671112224'),
(5, 'Ilir', 'Kasa', 'ilir.kasa@shkolla.edu.al', '0671112225'),
(6, 'Mirela', 'Murati', 'mirela.murati@shkolla.edu.al', '0671112226');

-- Popullimi i tabelës Lendet
INSERT INTO lendet (id, emri_lendes, pershkrimi, kreditet) VALUES
(1, 'Matematikë', 'Algjebër, Gjeometri dhe Analizë Matematike', 4),
(2, 'Fizikë', 'Mekanikë, Kinematikë dhe Termodinamikë', 3),
(3, 'Gjuhë Shqipe', 'Gramatikë dhe Sintaksë e gjuhës shqipe', 3),
(4, 'Letërsi', 'Letërsi botërore dhe shqiptare ndër shekuj', 3),
(5, 'TIK (Teknologji Informacioni)', 'Hyrje në Programim dhe Algoritme', 4),
(6, 'Kimi', 'Kimi Inorganike dhe Organike', 3),
(7, 'Histori', 'Historia e Popullit Shqiptar dhe Botërore', 2),
(8, 'Gjuhë Angleze', 'Komunikim, Gramatikë dhe Letërsi Angleze', 3);

-- Popullimi i tabelës mesuesi_lendet (Many-to-Many)
INSERT INTO mesuesi_lendet (mesuesi_id, lenda_id) VALUES
(1, 1), -- Genti Hoxha jep Matematikë
(1, 2), -- Genti Hoxha jep Fizikë
(2, 3), -- Valbona Kola jep Gjuhë Shqipe
(2, 4), -- Valbona Kola jep Letërsi
(3, 5), -- Arjan Prifti jep TIK
(4, 6), -- Elena Bala jep Kimi
(5, 7), -- Ilir Kasa jep Histori
(6, 8), -- Mirela Murati jep Gjuhë Angleze
(3, 1); -- Arjan Prifti mund të japë edhe Matematikë

-- Popullimi i tabelës Nxenesit
INSERT INTO nxenesit (id, emri, mbiemri, email, data_lindjes, klasa, data_regjistrimit) VALUES
(1, 'Ana', 'Berisha', 'ana.berisha@shkolla.edu.al', '2010-04-12', 'X-A', '2025-09-01'),
(2, 'Arben', 'Hoxha', 'arben.hoxha@shkolla.edu.al', '2010-08-22', 'X-A', '2025-09-01'),
(3, 'Bora', 'Gashi', 'bora.gashi@shkolla.edu.al', '2010-11-05', 'X-B', '2025-09-01'),
(4, 'Drilon', 'Krasniqi', 'drilon.krasniqi@shkolla.edu.al', '2010-02-17', 'X-B', '2025-09-01'),
(5, 'Elsa', 'Leka', 'elsa.leka@shkolla.edu.al', '2009-05-19', 'XI-A', '2025-09-01'),
(6, 'Fidan', 'Morina', 'fidan.morina@shkolla.edu.al', '2009-09-30', 'XI-A', '2025-09-01'),
(7, 'Genta', 'Sina', 'genta.sina@shkolla.edu.al', '2009-12-14', 'XI-B', '2025-09-01'),
(8, 'Ilir', 'Rama', 'ilir.rama@shkolla.edu.al', '2009-03-25', 'XI-B', '2025-09-01'),
(9, 'Jona', 'Duka', 'jona.duka@shkolla.edu.al', '2008-01-08', 'XII-A', '2025-09-01'),
(10, 'Klevis', 'Mema', 'klevis.mema@shkolla.edu.al', '2008-07-15', 'XII-A', '2025-09-01'),
(11, 'Lira', 'Kurti', 'lira.kurti@shkolla.edu.al', '2010-06-20', 'X-A', '2025-09-05'),
(12, 'Mentor', 'Shehu', 'mentor.shehu@shkolla.edu.al', '2010-10-11', 'X-B', '2025-09-05'),
(13, 'Nderim', 'Alia', 'nderim.alia@shkolla.edu.al', '2009-04-03', 'XI-A', '2025-09-06');

-- Popullimi i tabelës Notat
INSERT INTO notat (id, nxenesi_id, lenda_id, mesuesi_id, nota, lloji, data_dhënies) VALUES
(1, 1, 1, 1, 9.0, 'Provim Tremujor', '2025-11-20'),
(2, 1, 2, 1, 8.0, 'Test Kapitulli', '2025-11-22'),
(3, 1, 3, 2, 10.0, 'Detyrë Portofoli', '2025-11-25'),
(4, 1, 5, 3, 10.0, 'Projekt', '2025-11-28'),
(5, 2, 1, 1, 6.0, 'Provim Tremujor', '2025-11-20'),
(6, 2, 2, 1, 7.0, 'Test Kapitulli', '2025-11-22'),
(7, 3, 1, 1, 8.0, 'Provim Tremujor', '2025-11-20'),
(8, 5, 4, 2, 10.0, 'Vlerësim gojor', '2025-11-26');
