// Nama kategori alergi dari backend dalam bahasa yang dipakai siswa dan dapur
const ALLERGY_LABELS = {
    DAIRY: 'Susu',
    EGGS: 'Telur',
    PEANUT: 'Kacang tanah',
    TREENUT: 'Kacang mete/almond',
    SOY: 'Kedelai',
    GLUTEN: 'Gandum/gluten',
    FISH: 'Ikan',
    SEAFOOD: 'Seafood',
    SESAME: 'Wijen',
    LAINNYA: 'Lainnya'
};

export const allergyLabel = (code) => ALLERGY_LABELS[code] || code;

// "DAIRY, EGGS" -> "Susu, Telur"
export const allergyListLabel = (codes) =>
    (codes || '').split(',').map(code => allergyLabel(code.trim())).join(', ');
