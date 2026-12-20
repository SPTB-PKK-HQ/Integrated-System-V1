// Demo fixtures for the local capture harness. All names, companies, emails and
// documents are fictitious so screenshots can be used in public role videos.

export const DEMO_USERS = [
  {
    name: 'AIMAN HAKIM',
    email: 'pengesyor.demo@example.test',
    role: 'PENGESYOR',
    color: '#2563EB',
    phone: '0123000001',
    userId: 'USR-PG-001',
    firebaseCode: 'DEMO-PG',
    cidbAkhir: [],
    cidbAlpha: {},
    cidbConfigured: false,
  },
  {
    name: 'NURUL HUDA',
    email: 'pelulus.demo@example.test',
    role: 'PELULUS',
    color: '#0F766E',
    phone: '0123000002',
    userId: 'USR-PL-001',
    cidbAkhir: ['1', '2'],
    cidbAlpha: {},
    cidbConfigured: true,
  },
  {
    name: 'HAFIZ RAHMAN',
    email: 'pelulus.lain@example.test',
    role: 'PELULUS',
    color: '#7C3AED',
    phone: '0123000003',
    userId: 'USR-PL-002',
    cidbAkhir: ['3', '4'],
    cidbAlpha: {},
    cidbConfigured: true,
  },
  {
    name: 'FAIZAL RAHMAN',
    email: 'pka.demo@example.test',
    role: 'PKA',
    color: '#0369A1',
    phone: '0123000004',
    userId: 'USR-PK-001',
    cidbAkhir: [],
    cidbAlpha: {},
    cidbConfigured: true,
  },
  {
    name: 'ZARINA YUSOF',
    email: 'ks.demo@example.test',
    role: 'KETUA SEKSYEN',
    color: '#4338CA',
    phone: '0123000005',
    userId: 'USR-KS-001',
    cidbAkhir: [],
    cidbAlpha: {},
    cidbConfigured: false,
  },
  {
    name: 'SYAFIQ ADLI',
    email: 'admin.demo@example.test',
    role: 'ADMIN',
    color: '#9333EA',
    phone: '0123000006',
    userId: 'USR-AD-001',
    cidbAkhir: [],
    cidbAlpha: {},
    cidbConfigured: true,
  },
  {
    name: 'ROSLAN MAT',
    email: 'pengarah.demo@example.test',
    role: 'PENGARAH',
    color: '#B45309',
    phone: '0123000007',
    userId: 'USR-PD-001',
    cidbAkhir: [],
    cidbAlpha: {},
    cidbConfigured: true,
  },
];

const docMeta = (name, id) => ({
  id,
  name,
  url: `https://drive.google.com/file/d/${id}/view`,
  mimeType: 'application/pdf',
  thumbnailLink: '',
});

const baseBorang = {
  spkkDuration: '01/06/2023 - 25/06/2027',
  stbDuration: '01/06/2023 - 25/06/2027',
  borang_tatatertib: 'ya',
  borang_no_telefon: '03-1234 5678',
  borang_syor_status: 'SOKONG',
  borang_justifikasi: 'Dokumen lengkap dan maklumat syarikat telah disemak.',
  doc_carta_status: 'Lengkap',
  doc_peta_status: 'Lengkap',
  doc_gambar_status: 'Lengkap',
  doc_sewa_status: 'Lengkap',
  doc_ssm_status: 'Lengkap',
  doc_anggaran_status: 'Lengkap',
  doc_kewangan_status: 'Lengkap',
  borang_emel_syarikat: 'pentadbiran@majubina.test',
};

const richBorang = {
  ...baseBorang,
  jenisApp: 'baru',
  borang_tarikh_mohon: '2026-12-01',
  personnel: [
    {
      name: 'AHMAD FAUZI BIN HASSAN',
      roles: ['PENGARAH'],
      s_ic: 'Lengkap',
      s_sb: 'Lengkap',
      s_epf: 'Lengkap',
    },
    {
      name: 'SITI AMINAH BINTI OSMAN',
      roles: ['K.KEW'],
      s_ic: 'TB',
      s_sb: 'TB',
      s_epf: 'Lengkap',
    },
    {
      name: 'MUHAMMAD HAKIM BIN ALI',
      roles: ['MAKER'],
      s_ic: 'TB',
      s_sb: 'TB',
      s_epf: 'Lengkap',
    },
  ],
  banks: [
    {
      bank: 'Maybank',
      account: '5140 1234 5678',
      bank_date: '2026-11-20',
      mode: ['CEK'],
      sign_syarat: '2',
      sign_status: 'Lengkap',
      online_maker: '',
      online_checker: '',
    },
  ],
  bankList: [
    {
      bank: 'Maybank',
      account: '5140 1234 5678',
      bank_date: '2026-11-20',
      mode: ['CEK'],
      sign_syarat: '2',
      sign_status: 'Lengkap',
      online_maker: '',
      online_checker: '',
    },
  ],
  // Current app reads metadata keys in borang_json using konsultasi_<jenis>_<tarikh>.
  // A fresh capture is taken with the current parser; old UI simply shows the text.
  konsultasi_emel_2026_12_10: [docMeta('KONSULTASI_EMEL_2026-12-10.pdf', 'demo-emel-101')],
  konsultasi_whatsapp_2026_12_12: [docMeta('KONSULTASI_WHATSAPP_2026-12-12.pdf', 'demo-wa-101')],
  konsultasi_call_2026_12_15: [docMeta('KONSULTASI_PANGGILAN_2026-12-15.pdf', 'demo-call-101')],
  // Legacy keys used by the current parser variants after normalisation.
  konsultasi_emel_2026_12_10_alt: [],
  jenis_konsultansi_ui_hint: '',
};

// The app normalises dates in doc keys; include canonical keys after normalisation.
richBorang['konsultasi_emel_2026-12-10'] = richBorang.konsultasi_emel_2026_12_10;
richBorang['konsultasi_whatsapp_2026-12-12'] = richBorang.konsultasi_whatsapp_2026_12_12;
richBorang['konsultasi_call_2026-12-15'] = richBorang.konsultasi_call_2026_12_15;
delete richBorang.konsultasi_emel_2026_12_10;
delete richBorang.konsultasi_whatsapp_2026_12_12;
delete richBorang.konsultasi_call_2026_12_15;

const simpleBorang = {
  ...baseBorang,
  jenisApp: 'pembaharuan',
  borang_tarikh_mohon: '2026-11-28',
  spkkDuration: '01/03/2024 - 28/02/2027',
  stbDuration: '01/03/2024 - 28/02/2027',
  borang_emel_syarikat: 'admin@srikenanga.test',
  personnel: [
    { name: 'ROSNAH BINTI ISMAIL', roles: ['PENGARAH'], s_ic: 'Lengkap', s_sb: 'Lengkap', s_epf: 'Lengkap' },
  ],
};

const archivedBorang = {
  ...simpleBorang,
  spkkDuration: '01/01/2022 - 30/04/2026',
  borang_emel_syarikat: 'urus@arkibdemo.test',
};

const draftBorang = {
  ...baseBorang,
  jenisApp: 'baru',
  borang_tarikh_mohon: '2026-12-10',
  borang_no_telefon: '03-8888 1234',
  borang_emel_syarikat: 'pentadbiran@cahayaoptimis.test',
  borang_syarikat: 'CAHAYA OPTIMIS SDN. BHD.',
  borang_cidb: '2025010201',
  borang_gred: 'G4',
  spkkDuration: '01/04/2024 - 28/06/2027',
  stbDuration: '01/04/2024 - 28/06/2027',
  // Deliberate X marks so the email generator produces a complete, realistic list.
  doc_carta_status: 'X',
  doc_peta_status: 'X',
  doc_sewa_status: 'X',
  doc_gambar_status: 'Lengkap',
  ssm_status: 'Lengkap',
  personnel: [
    { name: 'AHMAD FAUZI BIN HASSAN', roles: ['PENGARAH'], s_ic: 'X', s_sb: 'X', s_epf: 'Lengkap' },
    { name: 'SITI AMINAH BINTI OSMAN', roles: ['K.KEW'], s_ic: 'TB', s_sb: 'TB', s_epf: 'X' },
    { name: 'MUHAMMAD HAKIM BIN ALI', roles: ['MAKER'], s_ic: 'TB', s_sb: 'TB', s_epf: 'Lengkap' },
  ],
  banks: [
    {
      bank: 'Maybank',
      account: '5140 1234 5678',
      bank_date: '2026-11-20',
      mode: ['CEK'],
      sign_syarat: '2',
      sign_status: 'X',
      online_maker: '',
      online_checker: '',
    },
  ],
  email_penerima: 'pentadbiran@cahayaoptimis.test',
};

export const DEMO_RECORDS = [
  {
    row: 100,
    syarikat: 'CAHAYA OPTIMIS SDN. BHD.',
    cidb: '2025010201',
    gred: 'G4',
    jenis: 'BARU',
    pengesyor: 'AIMAN HAKIM',
    pelulus: '',
    syor_status: '',
    tarikh_syor: '',
    tarikh_lulus: '',
    kelulusan: '',
    alasan: '',
    justifikasi: '',
    jenis_konsultansi: '',
    due_date: '2026-12-22',
    start_date: '2026-12-10',
    tarikh_masuk_sheet: '2026-12-10',
    negeri: 'WILAYAH PERSEKUTUAN KUALA LUMPUR',
    alamat_perniagaan: 'Lot 8, Jalan Demo, 50450 Kuala Lumpur',
    pautan: 'https://drive.google.com/drive/folders/demo-folder-100',
    borang_json: JSON.stringify(draftBorang),
    date_submit: '',
    status_hantar_spi: '',
    lawatan_tarikh: '',
    lawatan_syor: '',
  },
  {
    row: 101,
    syarikat: 'MAJU BINA SDN. BHD.',
    cidb: '2025010201',
    gred: 'G4',
    jenis: 'BARU',
    pengesyor: 'AIMAN HAKIM',
    pelulus: 'NURUL HUDA',
    syor_status: 'SOKONG',
    syor_lawatan: 'YA',
    tarikh_syor: '2026-12-12',
    tarikh_lulus: '',
    kelulusan: '',
    alasan: '',
    justifikasi: 'Dokumen lengkap. Syarikat memenuhi syarat SPKK dan STB.',
    jenis_konsultansi:
      'Emel, 10/12/2026 | WhatsApp, 12/12/2026 | Panggilan, 15/12/2026 | Due Date: 22/12/2026',
    due_date: '2026-12-22',
    start_date: '2026-12-01',
    tarikh_masuk_sheet: '2026-12-01',
    negeri: 'WILAYAH PERSEKUTUAN KUALA LUMPUR',
    alamat_perniagaan: 'Lot 12, Jalan Demo, 50450 Kuala Lumpur',
    pautan: 'https://drive.google.com/drive/folders/demo-folder-101',
    borang_json: JSON.stringify(richBorang),
    lawatan_tarikh: '',
    lawatan_syor: '',
    date_submit: '',
    status_hantar_spi: '',
  },
  {
    row: 102,
    syarikat: 'SRI KENANGA ENTERPRISE',
    cidb: '2024010302', // ends with 2 -> matches current Pelulus CIDB digits
    gred: 'G3',
    jenis: 'PEMBAHARUAN',
    pengesyor: 'SITI ZALEHA',
    pelulus: 'HAFIZ RAHMAN', // not the logged-in Pelulus
    syor_status: 'SOKONG',
    tarikh_syor: '2026-12-14',
    tarikh_lulus: '',
    kelulusan: '',
    alasan: '',
    justifikasi: 'Permohonan pembaharuan lengkap.',
    jenis_konsultansi: 'Emel, 08/12/2026 | Due Date: 20/12/2026',
    due_date: '2026-12-20',
    start_date: '2026-11-28',
    tarikh_masuk_sheet: '2026-11-28',
    negeri: 'SELANGOR',
    alamat_perniagaan: 'No. 8, Jalan Demo, 40000 Shah Alam',
    borang_json: JSON.stringify(simpleBorang),
    date_submit: '',
    status_hantar_spi: '',
    lawatan_tarikh: '',
    lawatan_syor: '',
  },
  {
    row: 103,
    syarikat: 'ALFA CONSTRUCTION SDN. BHD.',
    cidb: '2023020707', // ends with 7 -> does NOT match current Pelulus CIDB digits
    gred: 'G5',
    jenis: 'UBAH GRED',
    pengesyor: 'AIMAN HAKIM',
    pelulus: 'NURUL HUDA', // assigned by name
    syor_status: 'SOKONG',
    tarikh_syor: '2026-12-16',
    tarikh_lulus: '',
    kelulusan: '',
    alasan: '',
    justifikasi: 'Permohonan ubah gred daripada G4 kepada G5.',
    ubah_gred: 'G4 kepada G5',
    jenis_konsultansi: 'WhatsApp, 11/12/2026 | Panggilan, 16/12/2026 | Due Date: 23/12/2026',
    due_date: '2026-12-23',
    start_date: '2026-12-05',
    tarikh_masuk_sheet: '2026-12-05',
    negeri: 'PULAU PINANG',
    alamat_perniagaan: 'No. 21, Jalan Demo, 10000 George Town',
    borang_json: JSON.stringify({
      ...simpleBorang,
      jenisApp: 'ubah_gred',
      input_ubah_gred: 'G4 kepada G5',
      borang_emel_syarikat: 'pentadbiran@alfa.test',
    }),
    date_submit: '',
    status_hantar_spi: '',
    lawatan_tarikh: '',
    lawatan_syor: '',
  },
  {
    row: 104,
    syarikat: 'BUMI JAYA TRADING',
    cidb: '2022010909', // ends with 9 -> does NOT match current Pelulus CIDB digits
    gred: 'G2',
    jenis: 'BARU',
    pengesyor: 'SITI ZALEHA',
    pelulus: 'NURUL HUDA',
    syor_status: 'TIDAK DISOKONG',
    tarikh_syor: '2026-12-18',
    tarikh_lulus: '',
    kelulusan: '',
    alasan: '',
    justifikasi: 'Dokumen kewangan tidak lengkap.',
    jenis_konsultansi: 'Emel, 15/12/2026 | Due Date: 24/12/2026',
    due_date: '2026-12-24',
    start_date: '2026-12-08',
    tarikh_masuk_sheet: '2026-12-08',
    negeri: 'JOHOR',
    alamat_perniagaan: 'No. 5, Jalan Demo, 80000 Johor Bahru',
    borang_json: JSON.stringify({
      ...simpleBorang,
      jenisApp: 'baru',
      spkkDuration: '01/02/2024 - 20/06/2027',
      borang_emel_syarikat: 'admin@bumijaya.test',
    }),
    date_submit: '',
    status_hantar_spi: '',
    lawatan_tarikh: '',
    lawatan_syor: '',
  },
  {
    row: 105,
    syarikat: 'DELIMA ENGINEERING SDN. BHD.',
    cidb: '2020020101',
    gred: 'G4',
    jenis: 'BARU',
    pengesyor: 'AIMAN HAKIM',
    pelulus: 'NURUL HUDA',
    syor_status: 'SOKONG',
    syor_lawatan: 'YA',
    tarikh_syor: '2026-12-09',
    tarikh_lulus: '',
    kelulusan: '',
    alasan: '',
    justifikasi: 'Perlu lawatan premis.',
    jenis_konsultansi: 'Panggilan, 09/12/2026 | Due Date: 18/12/2026',
    due_date: '2026-12-18',
    start_date: '2026-11-25',
    tarikh_masuk_sheet: '2026-11-25',
    negeri: 'SELANGOR',
    alamat_perniagaan: 'No. 9, Jalan Demo, 43000 Kajang',
    pautan: 'https://drive.google.com/drive/folders/demo-folder-105',
    borang_json: JSON.stringify({
      ...simpleBorang,
      spkkDuration: '01/04/2024 - 30/06/2027',
      borang_emel_syarikat: 'admin@delima.test',
    }),
    date_submit: '2026-12-10',
    status_hantar_spi: '',
    lawatan_tarikh: '2026-12-19',
    lawatan_syor: '',
  },
  {
    row: 106,
    syarikat: 'EHSAN MURNI ENTERPRISE',
    cidb: '2021030404',
    gred: 'G3',
    jenis: 'PEMBAHARUAN',
    pengesyor: 'SITI ZALEHA',
    pelulus: 'HAFIZ RAHMAN',
    syor_status: 'SOKONG',
    syor_lawatan: 'YA',
    tarikh_syor: '2026-12-10',
    tarikh_lulus: '2026-12-16',
    kelulusan: 'LULUS',
    alasan: '',
    justifikasi: 'Lulus selepas lawatan premis.',
    jenis_konsultansi: 'Emel, 02/12/2026 | Panggilan, 07/12/2026 | Due Date: 16/12/2026',
    due_date: '2026-12-16',
    start_date: '2026-11-20',
    tarikh_masuk_sheet: '2026-11-20',
    negeri: 'NEGERI SEMBILAN',
    alamat_perniagaan: 'No. 3, Jalan Demo, 70000 Seremban',
    borang_json: JSON.stringify({
      ...simpleBorang,
      spkkDuration: '01/05/2024 - 15/05/2027',
      borang_emel_syarikat: 'admin@ehsan.test',
    }),
    date_submit: '2026-12-11',
    status_hantar_spi: '',
    lawatan_tarikh: '2026-12-13',
    lawatan_syor: 'SOKONG',
  },
  {
    row: 107,
    syarikat: 'FIKRI MAJU HOLDINGS',
    cidb: '2022040505',
    gred: 'G5',
    jenis: 'BARU',
    pengesyor: 'SITI ZALEHA',
    pelulus: 'HAFIZ RAHMAN',
    syor_status: 'SOKONG',
    syor_lawatan: 'YA',
    tarikh_syor: '2026-12-11',
    tarikh_lulus: '2026-12-17',
    kelulusan: 'LULUS',
    alasan: '',
    justifikasi: 'Lulus selepas semakan dokumen.',
    jenis_konsultansi: 'WhatsApp, 04/12/2026 | Due Date: 17/12/2026',
    due_date: '2026-12-17',
    start_date: '2026-11-22',
    tarikh_masuk_sheet: '2026-11-22',
    negeri: 'PERAK',
    alamat_perniagaan: 'No. 15, Jalan Demo, 30000 Ipoh',
    borang_json: JSON.stringify({
      ...simpleBorang,
      jenisApp: 'baru',
      spkkDuration: '01/02/2024 - 10/07/2027',
      borang_emel_syarikat: 'admin@fikri.test',
    }),
    date_submit: '2026-12-12',
    status_hantar_spi: '',
    lawatan_tarikh: '2026-12-14',
    lawatan_syor: 'SOKONG',
  },
  {
    row: 108,
    syarikat: 'GEMILANG TEKNIK SDN. BHD.',
    cidb: '2021050606',
    gred: 'G4',
    jenis: 'PEMBAHARUAN',
    pengesyor: 'AIMAN HAKIM',
    pelulus: 'NURUL HUDA',
    syor_status: 'SOKONG',
    syor_lawatan: 'YA',
    tarikh_syor: '2026-12-12',
    tarikh_lulus: '2026-12-18',
    kelulusan: 'LULUS BERSYARAT',
    alasan: '',
    justifikasi: 'Lulus dengan syarat dokumen tambahan.',
    jenis_konsultansi: 'Emel, 05/12/2026 | Panggilan, 10/12/2026 | Due Date: 18/12/2026',
    due_date: '2026-12-18',
    start_date: '2026-11-24',
    tarikh_masuk_sheet: '2026-11-24',
    negeri: 'SELANGOR',
    alamat_perniagaan: 'No. 18, Jalan Demo, 40150 Shah Alam',
    borang_json: JSON.stringify({
      ...baseBorang,
      jenisApp: 'pembaharuan',
      spkkDuration: '01/03/2024 - 22/06/2027',
      borang_emel_syarikat: 'admin@gemilang.test',
    }),
    date_submit: '2026-12-13',
    status_hantar_spi: '',
    lawatan_tarikh: '2026-12-15',
    lawatan_syor: 'SOKONG',
  },
  {
    row: 111,
    syarikat: 'MEGA BESTARI SDN. BHD.',
    cidb: '2023010501', // CIDB ends with 1, decided by NURUL HUDA
    gred: 'G4',
    jenis: 'BARU',
    pengesyor: 'AIMAN HAKIM',
    pelulus: 'NURUL HUDA',
    syor_status: 'SOKONG',
    tarikh_syor: '2026-12-13',
    tarikh_lulus: '2026-12-19',
    kelulusan: 'LULUS',
    alasan: '',
    justifikasi: 'Lulus selepas semakan dokumen lengkap.',
    start_date: '2026-12-02',
    tarikh_masuk_sheet: '2026-12-02',
    negeri: 'SELANGOR',
    alamat_perniagaan: 'No. 27, Jalan Demo, 40100 Shah Alam',
    borang_json: JSON.stringify({
      ...baseBorang,
      jenisApp: 'baru',
      spkkDuration: '01/03/2024 - 02/07/2027',
      borang_emel_syarikat: 'admin@megabestari.test',
    }),
    lawatan_tarikh: '',
    lawatan_syor: '',
    date_submit: '',
    status_hantar_spi: '',
  },
  {
    row: 109,
    syarikat: 'HARMONI ARKIB SDN. BHD.',
    cidb: '2019010101', // archived history record, CIDB ends with 1
    gred: 'G4',
    jenis: 'BARU',
    pengesyor: 'AIMAN HAKIM',
    pelulus: 'NURUL HUDA',
    syor_status: 'SOKONG',
    tarikh_syor: '2026-11-28',
    tarikh_lulus: '2026-12-08',
    kelulusan: 'LULUS',
    alasan: '',
    justifikasi: 'Rekod selesai dan diarkibkan.',
    archived: true,
    start_date: '2026-11-12',
    tarikh_masuk_sheet: '2026-11-12',
    negeri: 'KUALA LUMPUR',
    alamat_perniagaan: 'No. 30, Jalan Demo, 50480 Kuala Lumpur',
    borang_json: JSON.stringify(archivedBorang),
    lawatan_tarikh: '',
    lawatan_syor: '',
    date_submit: '',
    status_hantar_spi: '',
  },
  {
    row: 110,
    syarikat: 'INTAN BINA ARKIB',
    cidb: '2018020202', // CIDB ends with 2, archived
    gred: 'G5',
    jenis: 'PEMBAHARUAN',
    pengesyor: 'SITI ZALEHA',
    pelulus: 'HAFIZ RAHMAN',
    syor_status: 'SOKONG',
    tarikh_syor: '2026-11-25',
    tarikh_lulus: '2026-12-05',
    kelulusan: 'LULUS',
    alasan: '',
    justifikasi: 'Rekod selesai dan diarkibkan.',
    archived: true,
    start_date: '2026-11-10',
    tarikh_masuk_sheet: '2026-11-10',
    negeri: 'SELANGOR',
    alamat_perniagaan: 'No. 44, Jalan Demo, 41000 Klang',
    borang_json: JSON.stringify(archivedBorang),
    lawatan_tarikh: '',
    lawatan_syor: '',
    date_submit: '',
    status_hantar_spi: '',
  },
];

export function buildSessionUser(role) {
  const wanted = String(role || 'PENGESYOR').toUpperCase().replace(/[\s_-]+/g, '_');
  const user = DEMO_USERS.find((u) => u.role.toUpperCase().replace(/[\s_-]+/g, '_') === wanted) || DEMO_USERS[0];
  return {
    ...user,
    activeRole: user.role,
    picture: '',
  };
}

function toLegacyRecord(record) {
  const copy = JSON.parse(JSON.stringify(record));
  if (copy.jenis_konsultansi) {
    const first = String(copy.jenis_konsultansi).split('|')[0].trim();
    const dueMatch = String(copy.jenis_konsultansi).match(/Due Date:\s*([^|]+)/i);
    copy.jenis_konsultansi = first + (dueMatch ? ' | Due Date: ' + dueMatch[1].trim() : '');
  }
  if (copy.borang_json) {
    try {
      const bj = JSON.parse(copy.borang_json);
      Object.keys(bj).forEach((key) => {
        if (/^konsultasi_/i.test(key) || /^konsultansi_/i.test(key)) delete bj[key];
      });
      copy.borang_json = JSON.stringify(bj);
    } catch (e) {}
  }
  return copy;
}

export function getRecordsForVersion(version) {
  if (version === 'before') return DEMO_RECORDS.map(toLegacyRecord);
  return DEMO_RECORDS;
}

const ok = (extra = {}) => ({ status: 'success', success: true, ...extra });

export function handleAction(action, payload = {}) {
  switch (action) {
    case 'getUsers':
      return DEMO_USERS;
    case 'getData':
      return DEMO_RECORDS;
    case 'getDashboardStats':
      // Returning an error makes the app use its documented client-side fallback,
      // which is enough for faithful UI capture with the seeded data cache.
      return { status: 'error', error: 'demo-fixture', message: 'demo-fixture' };
    case 'getSpiQueueData':
      return { success: false, data: [] };
    case 'getFirebaseToken':
      return { error: 'demo-fixture', message: 'demo-fixture' };
    case 'getDeletedLogs':
      return ok({ data: [], logs: [] });
    default:
      return ok({ data: [], items: [], users: [], logs: [], files: [] });
  }
}


