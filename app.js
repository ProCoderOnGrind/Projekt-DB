/**
 * SISTEMI I MENAXHIMIT TË SHKOLLËS (HERMANN GMEINER)
 * Logjika Qendrore e Frontend-it (SPA, Dual-Mode API / LocalStorage)
 * Përshtatur me skemën e re BCNF
 */

// ==========================================
// STATE & SEED DATA DEFINITIONS (ALBANIAN)
// ==========================================
let isOnline = false;
const API_URL = 'api.php';

// Të dhënat fillestare nëse jemi në Demo Mode (LocalStorage)
const SEED_DATA = {
    nxenesit: [
        { id: 1, emri: 'Ana', mbiemri: 'Berisha', data_lindjes: '2010-04-12', telefon: '0691234561', email: 'ana.berisha@shkolla.edu.al', data_regjistrimit: '2025-09-01', klasa: 'X-A' },
        { id: 2, emri: 'Arben', mbiemri: 'Hoxha', data_lindjes: '2010-08-22', telefon: '0691234562', email: 'arben.hoxha@shkolla.edu.al', data_regjistrimit: '2025-09-01', klasa: 'X-A' },
        { id: 3, emri: 'Bora', mbiemri: 'Gashi', data_lindjes: '2010-11-05', telefon: '0691234563', email: 'bora.gashi@shkolla.edu.al', data_regjistrimit: '2025-09-01', klasa: 'X-B' },
        { id: 4, emri: 'Drilon', mbiemri: 'Krasniqi', data_lindjes: '2010-02-17', telefon: '0691234564', email: 'drilon.krasniqi@shkolla.edu.al', data_regjistrimit: '2025-09-01', klasa: 'X-B' },
        { id: 5, emri: 'Elsa', mbiemri: 'Leka', data_lindjes: '2009-05-19', telefon: '0691234565', email: 'elsa.leka@shkolla.edu.al', data_regjistrimit: '2025-09-01', klasa: 'XI-A' },
        { id: 6, emri: 'Fidan', mbiemri: 'Morina', data_lindjes: '2009-09-30', telefon: '0691234566', email: 'fidan.morina@shkolla.edu.al', data_regjistrimit: '2025-09-01', klasa: 'XI-A' },
        { id: 7, emri: 'Genta', mbiemri: 'Sina', data_lindjes: '2009-12-14', telefon: '0691234567', email: 'genta.sina@shkolla.edu.al', data_regjistrimit: '2025-09-01', klasa: 'XI-B' },
        { id: 8, emri: 'Ilir', mbiemri: 'Rama', data_lindjes: '2009-03-25', telefon: '0691234568', email: 'ilir.rama@shkolla.edu.al', data_regjistrimit: '2025-09-01', klasa: 'XI-B' },
        { id: 9, emri: 'Jona', mbiemri: 'Duka', data_lindjes: '2008-01-08', telefon: '0691234569', email: 'jona.duka@shkolla.edu.al', data_regjistrimit: '2025-09-01', klasa: 'XII-A' },
        { id: 10, emri: 'Klevis', mbiemri: 'Mema', data_lindjes: '2008-07-15', telefon: '0691234570', email: 'klevis.mema@shkolla.edu.al', data_regjistrimit: '2025-09-01', klasa: 'XII-A' },
        { id: 11, emri: 'Lira', mbiemri: 'Kurti', data_lindjes: '2010-06-20', telefon: '0684567891', email: 'lira.kurti@shkolla.edu.al', data_regjistrimit: '2025-09-05', klasa: 'X-A' },
        { id: 12, emri: 'Mentor', mbiemri: 'Shehu', data_lindjes: '2010-10-11', telefon: '0684567892', email: 'mentor.shehu@shkolla.edu.al', data_regjistrimit: '2025-09-05', klasa: 'X-B' },
        { id: 13, emri: 'Nderim', mbiemri: 'Alia', data_lindjes: '2009-04-03', telefon: '0684567893', email: 'nderim.alia@shkolla.edu.al', data_regjistrimit: '2025-09-06', klasa: 'XI-A' }
    ],
    mesuesit: [
        { id: 1, emri: 'Genti', mbiemri: 'Hoxha', email: 'genti.hoxha@shkolla.edu.al', telefon: '0671112221', lendet: [1, 2] },
        { id: 2, emri: 'Valbona', mbiemri: 'Kola', email: 'valbona.kola@shkolla.edu.al', telefon: '0671112222', lendet: [3, 4] },
        { id: 3, emri: 'Arjan', mbiemri: 'Prifti', email: 'arjan.prifti@shkolla.edu.al', telefon: '0671112223', lendet: [5, 1] },
        { id: 4, emri: 'Elena', mbiemri: 'Bala', email: 'elena.bala@shkolla.edu.al', telefon: '0671112224', lendet: [6] },
        { id: 5, emri: 'Ilir', mbiemri: 'Kasa', email: 'ilir.kasa@shkolla.edu.al', telefon: '0671112225', lendet: [7] },
        { id: 6, emri: 'Mirela', mbiemri: 'Murati', email: 'mirela.murati@shkolla.edu.al', telefon: '0671112226', lendet: [8] }
    ],
    lendet: [
        { id: 1, emri_lendes: 'Matematikë', pershkrimi: 'Algjebër, Gjeometri dhe Analizë Matematike', kreditet: 4 },
        { id: 2, emri_lendes: 'Fizikë', pershkrimi: 'Mekanikë, Kinematikë dhe Termodinamikë', kreditet: 3 },
        { id: 3, emri_lendes: 'Gjuhë Shqipe', pershkrimi: 'Gramatikë dhe Sintaksë e gjuhës shqipe', kreditet: 3 },
        { id: 4, emri_lendes: 'Letërsi', pershkrimi: 'Letërsi botërore dhe shqiptare ndër shekuj', kreditet: 3 },
        { id: 5, emri_lendes: 'TIK (Teknologji Informacioni)', pershkrimi: 'Hyrje në Programim dhe Algoritme', kreditet: 4 },
        { id: 6, emri_lendes: 'Kimi', pershkrimi: 'Kimi Inorganike dhe Organike', kreditet: 3 },
        { id: 7, emri_lendes: 'Histori', pershkrimi: 'Historia e Popullit Shqiptar dhe Botërore', kreditet: 2 },
        { id: 8, emri_lendes: 'Gjuhë Angleze', pershkrimi: 'Komunikim, Gramatikë dhe Letërsi Angleze', kreditet: 3 }
    ],
    notat: [
        { id: 1, nxenesi_id: 1, lenda_id: 1, mesuesi_id: 1, nota: 9.0, data_dhënies: '2025-11-20', lloji: 'Provim Tremujor' },
        { id: 2, nxenesi_id: 1, lenda_id: 2, mesuesi_id: 1, nota: 8.0, data_dhënies: '2025-11-22', lloji: 'Test Kapitulli' },
        { id: 3, nxenesi_id: 1, lenda_id: 3, mesuesi_id: 2, nota: 10.0, data_dhënies: '2025-11-25', lloji: 'Detyrë Portofoli' },
        { id: 4, nxenesi_id: 1, lenda_id: 5, mesuesi_id: 3, nota: 10.0, data_dhënies: '2025-11-28', lloji: 'Projekt' },
        { id: 5, nxenesi_id: 2, lenda_id: 1, mesuesi_id: 1, nota: 6.0, data_dhënies: '2025-11-20', lloji: 'Provim Tremujor' },
        { id: 6, nxenesi_id: 2, lenda_id: 2, mesuesi_id: 1, nota: 7.0, data_dhënies: '2025-11-22', lloji: 'Test Kapitulli' },
        { id: 7, nxenesi_id: 3, lenda_id: 1, mesuesi_id: 1, nota: 8.0, data_dhënies: '2025-11-20', lloji: 'Provim Tremujor' },
        { id: 8, nxenesi_id: 5, lenda_id: 4, mesuesi_id: 2, nota: 10.0, data_dhënies: '2025-11-26', lloji: 'Vlerësim oral' }
    ]
};

// ==========================================
// APP INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initApp();
    setupEventListeners();
});

async function initApp() {
    // 1. Kontrollo nëse jemi Online me serverin lokale XAMPP (PHP API)
    try {
        const response = await fetch(`${API_URL}?action=ping`, { method: 'GET' });
        const resData = await response.json();
        
        if (resData && resData.status === 'success') {
            isOnline = true;
            updateConnectionBadge(true);
        } else {
            isOnline = false;
            updateConnectionBadge(false);
            initLocalStorageData();
        }
    } catch (e) {
        // Gabim në lidhje (Offline - Demo Mode)
        isOnline = false;
        updateConnectionBadge(false);
        initLocalStorageData();
    }

    // 2. Ngarko të gjitha të dhënat dhe përditëso UI
    await refreshAllData();
}

function updateConnectionBadge(online) {
    const badge = document.getElementById('conn-badge');
    const text = document.getElementById('conn-text');
    
    if (online) {
        badge.className = 'status-badge online';
        text.innerText = 'Lidhur me XAMPP MySQL';
    } else {
        badge.className = 'status-badge offline';
        text.innerText = 'Demo Mode (Offline)';
    }
}

// Inicializon të dhënat testuese në LocalStorage nëse është hera e parë
function initLocalStorageData() {
    for (const key in SEED_DATA) {
        if (!localStorage.getItem(key)) {
            localStorage.setItem(key, JSON.stringify(SEED_DATA[key]));
        }
    }
}

// Rilargon të gjitha të dhënat nga Burimi përkatës (API ose LocalStorage)
async function refreshAllData() {
    let stats, students, teachers, classes, subjects, grades;

    if (isOnline) {
        try {
            const getJson = async (action) => {
                const r = await fetch(`${API_URL}?action=${action}`);
                const d = await r.json();
                return d.data || d.stats || d;
            };
            
            stats = await getJson('stats');
            students = await getJson('students');
            teachers = await getJson('teachers');
            classes = await getJson('classes');
            subjects = await getJson('subjects');
            grades = await getJson('grades');
        } catch (e) {
            console.error("Gabim në leximin e të dhënave nga API, kalohet në Mock Mode.", e);
            isOnline = false;
            updateConnectionBadge(false);
            initLocalStorageData();
            return refreshAllData();
        }
    } else {
        // Leximi nga LocalStorage (Mock Data)
        students = JSON.parse(localStorage.getItem('nxenesit')) || [];
        teachers = JSON.parse(localStorage.getItem('mesuesit')) || [];
        subjects = JSON.parse(localStorage.getItem('lendet')) || [];
        grades = JSON.parse(localStorage.getItem('notat')) || [];

        // Derivo klasat unike nga studentët për Mock Mode
        const uniqueClassNames = [...new Set(students.map(s => s.klasa).filter(k => k && k.trim() !== ''))];
        classes = uniqueClassNames.map(cName => ({
            EmriKlasa: cName,
            Niveli: 'Klasa',
            VitiShkollor: '2025-2026',
            NumriNxenesve: students.filter(s => s.klasa === cName).length
        }));

        // Llogarit statistikat e Dashboard-it në memorje lokale
        const totalStudents = students.length;
        const totalTeachers = teachers.length;
        const totalClasses = classes.length;
        const totalSubjects = subjects.length;
        
        let avgGrade = 0;
        if (grades.length > 0) {
            const sum = grades.reduce((acc, item) => acc + parseFloat(item.nota), 0);
            avgGrade = sum / grades.length;
        }

        stats = {
            nxenesit: totalStudents,
            mesuesit: totalTeachers,
            klasat: totalClasses,
            lendet: totalSubjects,
            mesatarja_shkolles: avgGrade ? avgGrade.toFixed(2) : '0.00'
        };

        // Rregullo lidhjet (joins) për studentët në Mock Mode
        students = students.map(s => {
            const studentGrades = grades.filter(g => g.nxenesi_id == s.id);
            let sAvg = 0;
            if (studentGrades.length > 0) {
                sAvg = studentGrades.reduce((sum, g) => sum + parseFloat(g.nota), 0) / studentGrades.length;
            }
            return {
                ...s,
                mesatarja: sAvg ? sAvg.toFixed(2) : '0.00'
            };
        });

        // Rregullo lidhjet (joins) për notat në Mock Mode
        grades = grades.map(g => {
            const stud = students.find(s => s.id == g.nxenesi_id);
            const subj = subjects.find(l => l.id == g.lenda_id);
            const teach = teachers.find(t => t.id == g.mesuesi_id);
            return {
                ...g,
                EmriNxenesi: stud ? stud.emri : 'Panjohur',
                MbiemriNxenesi: stud ? stud.mbiemri : '',
                EmriKlasa: stud ? stud.klasa : 'Pa klasë',
                EmriLenda: subj ? subj.emri_lendes : 'Fshirë',
                EmriMesuesi: teach ? teach.emri : 'Fshirë',
                MbiemriMesuesi: teach ? teach.mbiemri : ''
            };
        });
    }

    // Përditëso të gjithë komponentët e ndërfaqes me të dhënat e reja
    renderDashboardStats(stats);
    renderRecentGrades(grades.slice(0, 5));
    renderStudents(students);
    renderTeachers(teachers, subjects);
    renderClassesAndSubjects(classes, subjects, students);
    renderGradesTable(grades);
    populateDropdownSelectors(students, teachers, classes, subjects);
}

// ==========================================
// RENDERERS (UI DRAWING)
// ==========================================
function renderDashboardStats(stats) {
    document.getElementById('stat-students').innerText = stats.nxenesit;
    document.getElementById('stat-teachers').innerText = stats.mesuesit;
    document.getElementById('stat-classes').innerText = stats.klasat;
    document.getElementById('stat-average').innerText = stats.mesatarja_shkolles;
}

function renderRecentGrades(recentGrades) {
    const tbody = document.getElementById('dashboard-grades-table');
    tbody.innerHTML = '';

    if (recentGrades.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-muted);">Nuk ka notime të fundit.</td></tr>`;
        return;
    }

    recentGrades.forEach(g => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${g.EmriNxenesi} ${g.MbiemriNxenesi}</strong></td>
            <td><span class="table-badge blue">${g.EmriLenda}</span></td>
            <td>Prof. ${g.EmriMesuesi} ${g.MbiemriMesuesi}</td>
            <td><span class="table-badge orange">${g.lloji || 'Vlerësim'}</span></td>
            <td>${g.data_dhënies}</td>
            <td><strong style="color: var(--primary-indigo); font-size: 1.05rem;">${parseFloat(g.nota).toFixed(1)}</strong></td>
        `;
        tbody.appendChild(tr);
    });
}

function renderStudents(studentsList) {
    const tbody = document.getElementById('students-table-body');
    tbody.innerHTML = '';

    if (studentsList.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: var(--text-muted);">Nuk u gjet asnjë nxënës.</td></tr>`;
        return;
    }

    studentsList.forEach(s => {
        const tr = document.createElement('tr');
        const avg = parseFloat(s.mesatarja || 0);
        let avgColor = 'var(--text-muted)';
        if (avg >= 8.5) avgColor = 'var(--accent-teal)';
        else if (avg >= 6) avgColor = 'var(--primary-indigo)';
        else if (avg > 0) avgColor = 'var(--accent-rose)';

        tr.innerHTML = `
            <td>#${s.id}</td>
            <td><strong>${s.emri} ${s.mbiemri}</strong></td>
            <td>${s.data_lindjes || '-'}</td>
            <td>${s.email || '-'}</td>
            <td>${s.telefon || '-'}</td>
            <td><span class="table-badge orange">${s.klasa || 'Pa klasë'}</span></td>
            <td><strong style="color: ${avgColor}; font-size: 1rem;">${avg > 0 ? avg.toFixed(2) : '-'}</strong></td>
            <td style="text-align: right;">
                <div style="display: flex; gap: 0.35rem; justify-content: flex-end;">
                    <button class="btn btn-secondary btn-sm btn-icon-only" onclick="editStudent(${s.id})" title="Modifiko">
                        ✏️
                    </button>
                    <button class="btn btn-danger btn-sm btn-icon-only" onclick="deleteStudent(${s.id})" title="Fshi">
                        🗑️
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function renderTeachers(teachersList, allSubjects) {
    const tbody = document.getElementById('teachers-table-body');
    tbody.innerHTML = '';

    if (teachersList.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted);">Nuk u gjet asnjë mësues.</td></tr>`;
        return;
    }

    teachersList.forEach(t => {
        const tr = document.createElement('tr');
        
        // Përgatit listën e lëndëve (Many-to-Many rendering)
        let lendetHtml = '';
        if (t.lendet && t.lendet.length > 0) {
            t.lendet.forEach(l => {
                const lName = typeof l === 'object' ? l.emri_lendes : (allSubjects.find(sub => sub.id == l)?.emri_lendes || '');
                if (lName) {
                    lendetHtml += `<span class="table-badge teal" style="margin-right: 0.25rem; margin-bottom: 0.25rem;">${lName}</span>`;
                }
            });
        }
        
        // Specializimi nxirret në mënyrë dinamike nga lëndët që jep
        let specializimiDinamik = '';
        if (t.lendet && t.lendet.length > 0) {
            specializimiDinamik = t.lendet.map(l => typeof l === 'object' ? l.emri_lendes : (allSubjects.find(sub => sub.id == l)?.emri_lendes || '')).filter(Boolean).join(' & ');
        }
        if (!specializimiDinamik) specializimiDinamik = 'I pacaktuar';
        if (!lendetHtml) lendetHtml = `<span style="color: var(--text-muted); font-size: 0.8rem;">Asnjë lëndë e caktuar</span>`;

        tr.innerHTML = `
            <td>#${t.id}</td>
            <td><strong>${t.emri} ${t.mbiemri}</strong></td>
            <td><span class="table-badge blue">${specializimiDinamik}</span></td>
            <td>${t.email || '-'}</td>
            <td>${t.telefon || '-'}</td>
            <td style="max-width: 250px; flex-wrap: wrap;">${lendetHtml}</td>
            <td style="text-align: right;">
                <div style="display: flex; gap: 0.35rem; justify-content: flex-end;">
                    <button class="btn btn-secondary btn-sm btn-icon-only" onclick="editTeacher(${t.id})" title="Modifiko">
                        ✏️
                    </button>
                    <button class="btn btn-danger btn-sm btn-icon-only" onclick="deleteTeacher(${t.id})" title="Fshi">
                        🗑️
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function renderClassesAndSubjects(classes, subjects, students) {
    // 1. Grid për Klasat
    const classesGrid = document.getElementById('classes-grid');
    classesGrid.innerHTML = '';
    
    if (classes.length === 0) {
        classesGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 2rem;">Nuk ka klasa aktive aktualisht. Klasat krijohen kur regjistrohen nxënës.</div>`;
    }

    classes.forEach(c => {
        const count = isOnline ? (c.NumriNxenesve || 0) : students.filter(s => s.klasa === c.EmriKlasa).length;
        
        const card = document.createElement('div');
        card.className = 'mini-card';
        card.innerHTML = `
            <div class="mini-card-header">
                <div>
                    <span class="mini-card-title">${c.EmriKlasa}</span>
                    <div class="mini-card-subtitle">${c.Niveli || 'Klasa'}</div>
                </div>
                <button class="btn btn-secondary btn-sm btn-icon-only" style="border:none;" onclick="deleteClass('${c.EmriKlasa}')" title="Çcakto klasën për të gjithë nxënësit">🗑️</button>
            </div>
            <div class="mini-card-footer">
                <span class="mini-card-stat">${count} Nxënës</span>
                <span style="font-size: 0.75rem; color: var(--text-muted);">${c.VitiShkollor || '2025-2026'}</span>
            </div>
        `;
        classesGrid.appendChild(card);
    });

    // 2. Grid për Lëndët
    const subjectsGrid = document.getElementById('subjects-grid');
    subjectsGrid.innerHTML = '';
    
    subjects.forEach(l => {
        const card = document.createElement('div');
        card.className = 'mini-card';
        card.innerHTML = `
            <div class="mini-card-header">
                <div>
                    <span class="mini-card-title">${l.emri_lendes}</span>
                    <div class="mini-card-subtitle" style="font-size: 0.8rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 180px;">
                        ${l.pershkrimi || 'Pa përshkrim'}
                    </div>
                </div>
                <button class="btn btn-secondary btn-sm btn-icon-only" style="border:none;" onclick="deleteSubject(${l.id})">🗑️</button>
            </div>
            <div class="mini-card-footer">
                <span class="mini-card-stat" style="color: var(--accent-teal);">${l.kreditet} Kredite</span>
                <span style="font-size: 0.75rem; color: var(--text-muted);">ID: #${l.id}</span>
            </div>
        `;
        subjectsGrid.appendChild(card);
    });
}

function renderGradesTable(gradesList) {
    const tbody = document.getElementById('grades-table-body');
    tbody.innerHTML = '';

    if (gradesList.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted);">Nuk u gjet asnjë notë.</td></tr>`;
        return;
    }

    gradesList.forEach(g => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${g.EmriNxenesi} ${g.MbiemriNxenesi}</strong></td>
            <td><span class="table-badge orange">${g.EmriKlasa || 'Pa klasë'}</span></td>
            <td><span class="table-badge blue">${g.EmriLenda}</span></td>
            <td>Prof. ${g.EmriMesuesi} ${g.MbiemriMesuesi}</td>
            <td><span class="table-badge orange">${g.lloji || 'Vlerësim'}</span></td>
            <td><strong style="color: var(--primary-indigo); font-size: 1.05rem;">${parseFloat(g.nota).toFixed(1)}</strong></td>
            <td>
                <button class="btn btn-danger btn-sm btn-icon-only" onclick="deleteGrade(${g.id})" title="Fshi notën">
                    🗑️
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Popullon dropdown menus me opsionet dinamike
function populateDropdownSelectors(students, teachers, classes, subjects) {
    // 1. Zgjidh nxënësin për vendosjen e notave
    const gradeStudentSelect = document.getElementById('grade-student-select');
    gradeStudentSelect.innerHTML = '<option value="">-- Zgjidh nxënësin --</option>';
    students.forEach(s => {
        gradeStudentSelect.innerHTML += `<option value="${s.id}">${s.emri} ${s.mbiemri} (${s.klasa || 'Pa Klasë'})</option>`;
    });

    // 2. Zgjidh mësuesin për vendosjen e notave
    const gradeTeacherSelect = document.getElementById('grade-teacher-select');
    gradeTeacherSelect.innerHTML = '<option value="">-- Zgjidh mësuesin --</option>';
    teachers.forEach(t => {
        let subjectsNames = t.lendet.map(l => typeof l === 'object' ? l.emri_lendes : (subjects.find(sub => sub.id == l)?.emri_lendes || '')).filter(Boolean).join(', ');
        gradeTeacherSelect.innerHTML += `<option value="${t.id}">Prof. ${t.emri} ${t.mbiemri} (${subjectsNames || 'Asnjë lëndë'})</option>`;
    });

    // 3. Krijon checkbox-et e lëndëve për modalin e mësuesve (Many-to-Many interface)
    const checkboxesGrid = document.getElementById('teacher-subjects-checkboxes');
    checkboxesGrid.innerHTML = '';
    subjects.forEach(l => {
        checkboxesGrid.innerHTML += `
            <label class="checkbox-item">
                <input type="checkbox" name="teacher-subjects" value="${l.id}">
                <span>${l.emri_lendes}</span>
            </label>
        `;
    });
}

// Filters Subjects intelligently based on the chosen teacher in the Grade Form (Many-to-Many Logic in UI!)
function handleGradeTeacherSelection(teacherId, allTeachers, allSubjects) {
    const subjectSelect = document.getElementById('grade-subject-select');
    subjectSelect.innerHTML = '<option value="">-- Zgjidh lëndën --</option>';
    
    if (!teacherId) return;

    const teacher = allTeachers.find(t => t.id == teacherId);
    if (!teacher || !teacher.lendet || teacher.lendet.length === 0) {
        subjectSelect.innerHTML = '<option value="">Asnjë lëndë nuk jepet nga ky mësues</option>';
        return;
    }

    // Filtrimi i lëndëve
    teacher.lendet.forEach(l => {
        const idLenda = typeof l === 'object' ? l.lenda_id : l;
        const nameLenda = typeof l === 'object' ? l.emri_lendes : (allSubjects.find(sub => sub.id == l)?.emri_lendes || '');
        if (idLenda && nameLenda) {
            subjectSelect.innerHTML += `<option value="${idLenda}">${nameLenda}</option>`;
        }
    });
}

// ==========================================
// CRUD OPERATIONS (DASHBOARD ENGINE)
// ==========================================

// --- 1. NXËNËSIT (STUDENTS CRUD) ---
function openStudentModal(editMode = false) {
    const modal = document.getElementById('student-modal');
    const title = document.getElementById('student-modal-title');
    const form = document.getElementById('form-student');
    
    form.reset();
    document.getElementById('student-id').value = '';
    title.innerText = editMode ? 'Modifiko të dhënat e Nxënësit' : 'Regjistrimi i Nxënësit të ri';
    
    modal.classList.add('active');
}

function closeStudentModal() {
    document.getElementById('student-modal').classList.remove('active');
}

async function editStudent(id) {
    let student;
    if (isOnline) {
        try {
            const r = await fetch(`${API_URL}?action=students`);
            const d = await r.json();
            student = d.data.find(s => s.id == id);
        } catch (e) { console.error(e); }
    } else {
        const list = JSON.parse(localStorage.getItem('nxenesit')) || [];
        student = list.find(s => s.id == id);
    }

    if (!student) return showToast('Nxënësi nuk u gjet!', 'error');

    openStudentModal(true);
    document.getElementById('student-id').value = student.id;
    document.getElementById('student-name').value = student.emri;
    document.getElementById('student-surname').value = student.mbiemri;
    document.getElementById('student-dob').value = student.data_lindjes || '';
    document.getElementById('student-phone').value = student.telefon || '';
    document.getElementById('student-email').value = student.email || '';
    document.getElementById('student-class').value = student.klasa || '';
}

async function submitStudentForm() {
    const id = document.getElementById('student-id').value;
    const payload = {
        id: id ? parseInt(id) : null,
        emri: document.getElementById('student-name').value.trim(),
        mbiemri: document.getElementById('student-surname').value.trim(),
        data_lindjes: document.getElementById('student-dob').value,
        telefon: document.getElementById('student-phone').value.trim(),
        email: document.getElementById('student-email').value.trim(),
        klasa: document.getElementById('student-class').value.trim()
    };

    if (!payload.emri || !payload.mbiemri || !payload.data_lindjes || !payload.klasa) {
        return showToast('Ju lutem plotësoni fushat e detyrueshme (*)!', 'warning');
    }

    if (isOnline) {
        try {
            const res = await fetch(`${API_URL}?action=add_student`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (data.status === 'success') {
                showToast(data.message, 'success');
                closeStudentModal();
                refreshAllData();
            } else {
                showToast(data.message, 'error');
            }
        } catch (e) {
            showToast('Dërgimi i të dhënave dështoi.', 'error');
        }
    } else {
        // Mock Mode (LocalStorage CRUD)
        let list = JSON.parse(localStorage.getItem('nxenesit')) || [];
        if (payload.id) {
            // Update
            list = list.map(s => s.id == payload.id ? { ...s, ...payload } : s);
            showToast('Të dhënat e nxënësit u përditësuan.', 'success');
        } else {
            // Insert
            const newId = list.length > 0 ? Math.max(...list.map(s => s.id)) + 1 : 1;
            payload.id = newId;
            payload.data_regjistrimit = new Date().toISOString().split('T')[0];
            list.push(payload);
            showToast('Nxënësi u shtua me sukses në Memorjen Lokale.', 'success');
        }
        localStorage.setItem('nxenesit', JSON.stringify(list));
        closeStudentModal();
        refreshAllData();
    }
}

async function deleteStudent(id) {
    if (!confirm('A jeni të sigurtë që dëshironi të fshini këtë nxënës? Të gjitha notat e tij do të fshihen gjithashtu.')) return;

    if (isOnline) {
        try {
            const res = await fetch(`${API_URL}?action=delete_student&id=${id}`, { method: 'DELETE' });
            const data = await res.json();
            if (data.status === 'success') {
                showToast(data.message, 'success');
                refreshAllData();
            } else {
                showToast(data.message, 'error');
            }
        } catch (e) { showToast('Fshirja dështoi.', 'error'); }
    } else {
        // LocalStorage delete
        let list = JSON.parse(localStorage.getItem('nxenesit')) || [];
        list = list.filter(s => s.id != id);
        localStorage.setItem('nxenesit', JSON.stringify(list));
        
        // Fshi notat e nxënësit (Casacading)
        let grades = JSON.parse(localStorage.getItem('notat')) || [];
        grades = grades.filter(g => g.nxenesi_id != id);
        localStorage.setItem('notat', JSON.stringify(grades));

        showToast('Nxënësi u fshi me sukses nga Demo Mode.', 'success');
        refreshAllData();
    }
}

// --- 2. MËSUESIT (TEACHERS CRUD WITH MANY-TO-MANY LINKING) ---
function openTeacherModal(editMode = false) {
    const modal = document.getElementById('teacher-modal');
    const title = document.getElementById('teacher-modal-title');
    const form = document.getElementById('form-teacher');
    
    form.reset();
    document.getElementById('teacher-id').value = '';
    title.innerText = editMode ? 'Modifiko të dhënat e Mësuesit' : 'Regjistrimi i Mësuesit të ri';
    
    // Pastro checkboxes
    const checkboxes = document.getElementsByName('teacher-subjects');
    checkboxes.forEach(cb => cb.checked = false);

    modal.classList.add('active');
}

function closeTeacherModal() {
    document.getElementById('teacher-modal').classList.remove('active');
}

async function editTeacher(id) {
    let teacher;
    if (isOnline) {
        try {
            const r = await fetch(`${API_URL}?action=teachers`);
            const d = await r.json();
            teacher = d.data.find(t => t.id == id);
        } catch (e) { console.error(e); }
    } else {
        const list = JSON.parse(localStorage.getItem('mesuesit')) || [];
        teacher = list.find(t => t.id == id);
    }

    if (!teacher) return showToast('Mësuesi nuk u gjet!', 'error');

    openTeacherModal(true);
    document.getElementById('teacher-id').value = teacher.id;
    document.getElementById('teacher-name').value = teacher.emri;
    document.getElementById('teacher-surname').value = teacher.mbiemri;
    document.getElementById('teacher-phone').value = teacher.telefon || '';
    document.getElementById('teacher-email').value = teacher.email || '';

    // Mark the checkboxes matching the teacher's subjects (Many-to-Many UI mapping!)
    const checkboxes = document.getElementsByName('teacher-subjects');
    checkboxes.forEach(cb => {
        const subId = parseInt(cb.value);
        if (teacher.lendet) {
            const hasLenda = teacher.lendet.some(l => (typeof l === 'object' ? l.lenda_id : l) == subId);
            cb.checked = hasLenda;
        }
    });
}

async function submitTeacherForm() {
    const id = document.getElementById('teacher-id').value;
    
    // Merr lëndët e përzgjedhura (Many-to-Many array)
    const selectedSubjects = [];
    const checkboxes = document.getElementsByName('teacher-subjects');
    checkboxes.forEach(cb => {
        if (cb.checked) selectedSubjects.push(parseInt(cb.value));
    });

    const payload = {
        id: id ? parseInt(id) : null,
        emri: document.getElementById('teacher-name').value.trim(),
        mbiemri: document.getElementById('teacher-surname').value.trim(),
        telefon: document.getElementById('teacher-phone').value.trim(),
        email: document.getElementById('teacher-email').value.trim(),
        lendet: selectedSubjects // Many-to-many junction data
    };

    if (!payload.emri || !payload.mbiemri || !payload.email) {
        return showToast('Ju lutem plotësoni Emrin, Mbiemrin dhe Emailin!', 'warning');
    }

    if (isOnline) {
        try {
            const res = await fetch(`${API_URL}?action=add_teacher`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (data.status === 'success') {
                showToast(data.message, 'success');
                closeTeacherModal();
                refreshAllData();
            } else {
                showToast(data.message, 'error');
            }
        } catch (e) { showToast('Dërgimi i të dhënave dështoi.', 'error'); }
    } else {
        // Mock Mode LocalStorage
        let list = JSON.parse(localStorage.getItem('mesuesit')) || [];
        if (payload.id) {
            // Update
            list = list.map(t => t.id == payload.id ? { ...t, ...payload } : t);
            showToast('Të dhënat e mësuesit u përditësuan.', 'success');
        } else {
            // Insert
            const newId = list.length > 0 ? Math.max(...list.map(t => t.id)) + 1 : 1;
            payload.id = newId;
            list.push(payload);
            showToast('Mësuesi u regjistrua me sukses.', 'success');
        }
        localStorage.setItem('mesuesit', JSON.stringify(list));
        closeTeacherModal();
        refreshAllData();
    }
}

async function deleteTeacher(id) {
    if (!confirm('A jeni të sigurtë? Fshirja e mësuesit do të fshijë edhe lidhjet e tij me lëndët.')) return;

    if (isOnline) {
        try {
            const res = await fetch(`${API_URL}?action=delete_teacher&id=${id}`, { method: 'DELETE' });
            const data = await res.json();
            if (data.status === 'success') {
                showToast(data.message, 'success');
                refreshAllData();
            } else {
                showToast(data.message, 'error');
            }
        } catch (e) { showToast('Dështoi fshirja.', 'error'); }
    } else {
        let list = JSON.parse(localStorage.getItem('mesuesit')) || [];
        list = list.filter(t => t.id != id);
        localStorage.setItem('mesuesit', JSON.stringify(list));
        
        // Notave që kishin këtë mësues u vendoset mësuesi NULL (ON DELETE SET NULL)
        let grades = JSON.parse(localStorage.getItem('notat')) || [];
        grades = grades.map(g => g.mesuesi_id == id ? { ...g, mesuesi_id: null } : g);
        localStorage.setItem('notat', JSON.stringify(grades));

        showToast('Mësuesi u fshi me sukses.', 'success');
        refreshAllData();
    }
}

// --- 3. KLASAT CRUD (CLASSES AS SIMPLE TEXT FIELDS FOR STUDENTS) ---
async function deleteClass(className) {
    if (!confirm(`Dëshironi të fshini klasën "${className}"? Nxënësit e kësaj klase do të mbeten pa klasë të caktuar.`)) return;

    if (isOnline) {
        try {
            const res = await fetch(`${API_URL}?action=delete_class&class_name=${encodeURIComponent(className)}`, { method: 'DELETE' });
            const data = await res.json();
            if (data.status === 'success') {
                showToast(data.message, 'success');
                refreshAllData();
            } else {
                showToast(data.message, 'error');
            }
        } catch (e) { showToast('Gabim gjatë fshirjes.', 'error'); }
    } else {
        // Përditëso studentët në localstorage
        let students = JSON.parse(localStorage.getItem('nxenesit')) || [];
        students = students.map(s => s.klasa === className ? { ...s, klasa: null } : s);
        localStorage.setItem('nxenesit', JSON.stringify(students));

        showToast('Klasa u fshi me sukses dhe nxënësit u çaktuan.', 'success');
        refreshAllData();
    }
}

// --- 4. LËNDËT CRUD (SUBJECTS CRUD) ---
async function submitSubjectForm(e) {
    e.preventDefault();
    const payload = {
        emri_lendes: document.getElementById('subject-name').value.trim(),
        kreditet: parseInt(document.getElementById('subject-credit').value),
        pershkrimi: document.getElementById('subject-desc').value.trim()
    };

    if (isOnline) {
        try {
            const res = await fetch(`${API_URL}?action=add_subject`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (data.status === 'success') {
                showToast(data.message, 'success');
                document.getElementById('form-add-subject').reset();
                refreshAllData();
            } else {
                showToast(data.message, 'error');
            }
        } catch (e) { showToast('Dështoi shtimi i lëndës.', 'error'); }
    } else {
        let list = JSON.parse(localStorage.getItem('lendet')) || [];
        const newId = list.length > 0 ? Math.max(...list.map(l => l.id)) + 1 : 1;
        const newSub = {
            id: newId,
            emri_lendes: payload.emri_lendes,
            kreditet: payload.kreditet,
            pershkrimi: payload.pershkrimi
        };
        list.push(newSub);
        localStorage.setItem('lendet', JSON.stringify(list));
        showToast('Lënda u shtua në Demo.', 'success');
        document.getElementById('form-add-subject').reset();
        refreshAllData();
    }
}

async function deleteSubject(id) {
    if (!confirm('A jeni të sigurtë? Kjo do të fshijë edhe të gjitha notat e vendosura për këtë lëndë.')) return;

    if (isOnline) {
        try {
            const res = await fetch(`${API_URL}?action=delete_subject&id=${id}`, { method: 'DELETE' });
            const data = await res.json();
            if (data.status === 'success') {
                showToast(data.message, 'success');
                refreshAllData();
            } else {
                showToast(data.message, 'error');
            }
        } catch (e) { showToast('Gabim.', 'error'); }
    } else {
        let list = JSON.parse(localStorage.getItem('lendet')) || [];
        list = list.filter(l => l.id != id);
        localStorage.setItem('lendet', JSON.stringify(list));

        // Fshi edhe notat e lidhura
        let grades = JSON.parse(localStorage.getItem('notat')) || [];
        grades = grades.filter(g => g.lenda_id != id);
        localStorage.setItem('notat', JSON.stringify(grades));

        showToast('Lënda u fshi me sukses.', 'success');
        refreshAllData();
    }
}

// --- 5. NOTAT CRUD (GRADES CRUD WITH CONSTRAINTS) ---
async function submitGradeForm(e) {
    e.preventDefault();
    const payload = {
        nxenesi_id: parseInt(document.getElementById('grade-student-select').value),
        mesuesi_id: parseInt(document.getElementById('grade-teacher-select').value),
        lenda_id: parseInt(document.getElementById('grade-subject-select').value),
        nota: parseFloat(document.getElementById('grade-score').value),
        lloji: document.getElementById('grade-type').value.trim(),
        data_dhënies: document.getElementById('grade-date').value
    };

    if (!payload.nxenesi_id || !payload.mesuesi_id || !payload.lenda_id || !payload.nota || !payload.data_dhënies || !payload.lloji) {
        return showToast('Të gjitha fushat janë të detyrueshme!', 'warning');
    }

    if (payload.nota < 1.0 || payload.nota > 10.0) {
        return showToast('Nota duhet të jetë midis vlerave 1.0 dhe 10.0!', 'warning');
    }

    if (isOnline) {
        try {
            const res = await fetch(`${API_URL}?action=add_grade`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (data.status === 'success') {
                showToast(data.message, 'success');
                document.getElementById('form-add-grade').reset();
                initGradeFormDefaults();
                refreshAllData();
            } else {
                showToast(data.message, 'error');
            }
        } catch (e) { showToast('Dërgimi i notës dështoi.', 'error'); }
    } else {
        // Mock Mode LocalStorage
        let list = JSON.parse(localStorage.getItem('notat')) || [];
        const newId = list.length > 0 ? Math.max(...list.map(g => g.id)) + 1 : 1;
        const newGrade = {
            id: newId,
            nxenesi_id: payload.nxenesi_id,
            mesuesi_id: payload.mesuesi_id,
            lenda_id: payload.lenda_id,
            nota: payload.nota,
            lloji: payload.lloji,
            data_dhënies: payload.data_dhënies
        };
        list.push(newGrade);
        localStorage.setItem('notat', JSON.stringify(list));
        showToast('Nota u regjistrua me sukses.', 'success');
        document.getElementById('form-add-grade').reset();
        initGradeFormDefaults();
        refreshAllData();
    }
}

async function deleteGrade(id) {
    if (!confirm('A dëshironi të anuloni/fshini këtë notim?')) return;

    if (isOnline) {
        try {
            const res = await fetch(`${API_URL}?action=delete_grade&id=${id}`, { method: 'DELETE' });
            const data = await res.json();
            if (data.status === 'success') {
                showToast(data.message, 'success');
                refreshAllData();
            } else {
                showToast(data.message, 'error');
            }
        } catch (e) { showToast('Fshirja e notës dështoi.', 'error'); }
    } else {
        let list = JSON.parse(localStorage.getItem('notat')) || [];
        list = list.filter(g => g.id != id);
        localStorage.setItem('notat', JSON.stringify(list));
        showToast('Nota u fshi me sukses.', 'success');
        refreshAllData();
    }
}


// ==========================================
// INTERACTIVE EVENT LISTENERS & FILTERINGS
// ==========================================
function setupEventListeners() {
    // 1. Ndryshimi i Tab-eve (SPA Routing)
    const menuItems = document.querySelectorAll('.sidebar-item');
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const tabId = item.getAttribute('data-tab');
            switchTab(tabId);
        });
    });

    // 2. Kërkuesit (Search Inputs Live Filtering)
    document.getElementById('search-students').addEventListener('input', (e) => {
        filterTableData('students', e.target.value.trim());
    });
    
    document.getElementById('search-teachers').addEventListener('input', (e) => {
        filterTableData('teachers', e.target.value.trim());
    });

    document.getElementById('search-grades').addEventListener('input', () => {
        filterGrades();
    });
    document.getElementById('filter-grade-type').addEventListener('input', () => {
        filterGrades();
    });

    // 3. Formulari i klasës dhe lëndës
    document.getElementById('form-add-subject').addEventListener('submit', submitSubjectForm);
    document.getElementById('form-add-grade').addEventListener('submit', submitGradeForm);

    // 4. Inteligjenca e Formës së Notimit: Zgjedhja e mësuesit filtron lëndët (Many-to-Many validation)
    document.getElementById('grade-teacher-select').addEventListener('change', async (e) => {
        const teacherId = e.target.value;
        let teachers = [];
        let subjects = [];

        if (isOnline) {
            try {
                const r1 = await fetch(`${API_URL}?action=teachers`);
                const d1 = await r1.json();
                teachers = d1.data;

                const r2 = await fetch(`${API_URL}?action=subjects`);
                const d2 = await r2.json();
                subjects = d2.data;
            } catch(err) { console.error(err); }
        } else {
            teachers = JSON.parse(localStorage.getItem('mesuesit')) || [];
            subjects = JSON.parse(localStorage.getItem('lendet')) || [];
        }

        handleGradeTeacherSelection(teacherId, teachers, subjects);
    });

    // Inicializo datën e sotme në formularin e notimit
    initGradeFormDefaults();
}

function initGradeFormDefaults() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('grade-date').value = today;
}

// Ndryshon pamjen aktive (SPA)
function switchTab(tabId) {
    // Fshih të gjitha
    const sections = document.querySelectorAll('.view-section');
    sections.forEach(s => s.classList.remove('active'));
    
    const menuItems = document.querySelectorAll('.sidebar-item');
    menuItems.forEach(item => item.classList.remove('active'));

    // Shfaq tabin e ri
    const activeSection = document.getElementById(`tab-${tabId}`);
    if (activeSection) {
        activeSection.classList.add('active');
        
        // Mark active menu in sidebar
        const activeMenu = document.querySelector(`.sidebar-item[data-tab="${tabId}"]`);
        if (activeMenu) activeMenu.classList.add('active');

        // Përditëso kokën e faqes
        const titles = {
            'dashboard': 'Paneli i Kontrollit (Dashboard)',
            'students': 'Menaxhimi i Nxënësve',
            'teachers': 'Menaxhimi i Mësuesve (Lidhja M:N)',
            'classes-subjects': 'Klasat & Lëndët Mësimore',
            'grades': 'Vendosja dhe Menaxhimi i Notave',
            'guide': 'Udhëzuesi i Konfigurimit të XAMPP'
        };
        document.getElementById('page-title').innerText = titles[tabId] || 'Sistemi i Shkollës';
        
        // Përditëso të dhënat sa herë që ndryshojmë tab (për t'i mbajtur të freskëta)
        refreshAllData();
    }
}

// Toast Alert popups
function showToast(message, type = 'info') {
    const toast = document.getElementById('app-toast');
    const toastMsg = document.getElementById('toast-message');
    const toastIcon = document.getElementById('toast-icon');

    const icons = {
        'info': 'ℹ️',
        'success': '✨',
        'error': '🚨',
        'warning': '⚠️'
    };

    toastMsg.innerText = message;
    toastIcon.innerText = icons[type] || 'ℹ️';
    toast.className = `alert-toast active ${type}`;

    setTimeout(() => {
        toast.classList.remove('active');
    }, 4000);
}

// Live filtering funksionet për tabelat kryesore
function filterTableData(entity, query) {
    const q = query.toLowerCase();
    const rows = document.querySelectorAll(`#${entity}-table-body tr`);
    
    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        if (text.includes(q) || text.includes('nuk u gjet')) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function filterGrades() {
    const query = document.getElementById('search-grades').value.toLowerCase().trim();
    const typeFilter = document.getElementById('filter-grade-type').value.toLowerCase().trim();
    const rows = document.querySelectorAll('#grades-table-body tr');

    rows.forEach(row => {
        const cells = row.getElementsByTagName('td');
        if (cells.length < 6) return; // ignore placeholder rows
        
        const studentName = cells[0].innerText.toLowerCase();
        const className = cells[1].innerText.toLowerCase();
        const subjectName = cells[2].innerText.toLowerCase();
        const teacherName = cells[3].innerText.toLowerCase();
        const llojiText = cells[4].innerText.toLowerCase();
        
        const matchesQuery = studentName.includes(query) || className.includes(query) || subjectName.includes(query) || teacherName.includes(query);
        const matchesType = !typeFilter || llojiText.includes(typeFilter);

        if (matchesQuery && matchesType) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}
