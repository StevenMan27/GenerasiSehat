/* Generasi Sehat — Synchronized LocalStorage Database & Shared Shell Helpers */
(function (window) {
  'use strict';

  var DB_KEY = 'gs_db_v1';

  function createSeedData() {
    return {
      ibuProfile: {
        id: 'm1',
        username: 'IbuSehat',
        name: 'Rehani Situmorang',
        nik: '1212015408960002',
        phone: '0812-6410-3882',
        bloodType: 'O+',
        bpjs: '0002184920114 (Aktif)',
        address: 'Desa Lumban Gaol, Kec. Balige, Kab. Toba',
        posyandu: 'Posyandu Melati — Dusun II',
        puskesmas: 'Puskesmas Balige',
        bidanName: 'Bidan Lestari Nainggolan, A.Md.Keb',
        bidanStr: '120252224-4810293',
        bidanPhone: '0813-7520-9144',
        whatsappReminder: true,
        appNotification: true,
        children: [
          {
            id: 'c1',
            name: 'Nadia Situmorang',
            gender: 'Perempuan',
            birthDate: '2025-05-18',
            ageLabel: '18 Bulan',
            weightKg: 10.4,
            heightCm: 80.5,
            nutritionStatus: 'Gizi Baik'
          },
          {
            id: 'c2',
            name: 'Juan Situmorang',
            gender: 'Laki-laki',
            birthDate: '2022-02-04',
            ageLabel: '4 Tahun 9 Bulan',
            weightKg: 17.2,
            heightCm: 105.0,
            nutritionStatus: 'Imunisasi Lengkap'
          }
        ]
      },

      pregnancy: {
        motherId: 'm1',
        weeks: 23,
        days: 4,
        trimester: 2,
        hpl: '19 Maret 2027',
        weightKg: 58.5,
        bp: '110/70',
        fetalHeartRate: 142,
        hb: '11.8 g/dL',
        fundusCm: 22,
        ttdTaken: 68,
        ttdTarget: 90,
        riskStatus: 'Normal',
        nextAncDate: '2026-12-12',
        nextAncTime: '09.00 WIB',
        nextAncPlace: 'Posyandu Melati — Dusun II',
        tips: 'Konsumsi 1 tablet tambah darah setiap malam dengan air putih atau jeruk, hindari teh/kopi 2 jam setelahnya agar zat besi terserap optimal.',
        ancHistory: [
          {
            id: 'anc1',
            visitLabel: 'ANC K1 — Trimester I',
            date: '18 Jun 2026',
            week: 8,
            weightKg: 54.0,
            bp: '110/70',
            fhr: 138,
            hb: '12.0 g/dL',
            place: 'Puskesmas Balige',
            notes: 'Kondisi awal kehamilan sehat, diberikan 30 tablet TTD & asam folat.',
            status: 'Selesai'
          },
          {
            id: 'anc2',
            visitLabel: 'ANC K2 — Trimester I',
            date: '30 Jul 2026',
            week: 12,
            weightKg: 55.2,
            bp: '112/72',
            fhr: 144,
            hb: '11.9 g/dL',
            place: 'Posyandu Melati — Dusun II',
            notes: 'USG dasar Trimester I normal, mual pagi mulai berkurang.',
            status: 'Selesai'
          },
          {
            id: 'anc3',
            visitLabel: 'ANC K3 — Trimester II',
            date: '14 Okt 2026',
            week: 19,
            weightKg: 57.1,
            bp: '110/70',
            fhr: 140,
            hb: '11.8 g/dL',
            place: 'Posyandu Melati — Dusun II',
            notes: 'Gerakan janin aktif, kenaikan berat badan sesuai grafik Buku KIA.',
            status: 'Selesai'
          }
        ],
        trimester3Schedule: [
          { id: 't3_1', title: 'ANC K5 — Pemeriksaan Laboratorium & USG', date: '18 Jan 2027 · 09.00 WIB', place: 'Puskesmas Balige', status: 'Terjadwal' },
          { id: 't3_2', title: 'ANC K6 — Konseling Persalinan & P4K', date: '15 Feb 2027 · 09.00 WIB', place: 'Posyandu Melati — Dusun II', status: 'Menunggu' },
          { id: 't3_3', title: 'Pemantauan Akhir Menjelang HPL', date: '05 Mar 2027 · 09.00 WIB', place: 'Puskesmas Balige', status: 'Menunggu' }
        ],
        prepChecklist: [
          { id: 'p1', label: 'Siapkan tas persalinan ibu & perlengkapan bayi baru lahir', done: true },
          { id: 'p2', label: 'Tentukan fasilitas kesehatan tempat bersalin (P4K)', done: true },
          { id: 'p3', label: 'Siapkan kendaraan siaga desa & calon pendonor darah O+', done: false },
          { id: 'p4', label: 'Siapkan dokumen KTP, KK, Buku KIA & kartu BPJS Kesehatan', done: false }
        ]
      },

      schedules: [
        {
          id: 'sch1',
          childId: 'c1',
          childName: 'Nadia Situmorang',
          motherId: 'm1',
          motherName: 'Rehani Situmorang',
          phone: '0812-6410-3882',
          vaccine: 'DPT-HB-Hib 4 (Lanjutan)',
          ageTarget: '18 Bulan',
          date: '2026-12-03',
          time: '09.00 WIB',
          location: 'Posyandu Melati — Dusun II',
          status: 'Terjadwal',
          reminderSent: true,
          priority: true,
          notes: 'Bawa Buku KIA & pastikan suhu tubuh anak normal sebelum imunisasi.'
        },
        {
          id: 'sch2',
          childId: 'c1',
          childName: 'Nadia Situmorang',
          motherId: 'm1',
          motherName: 'Rehani Situmorang',
          phone: '0812-6410-3882',
          vaccine: 'PCV 3 (Pneumokokus)',
          ageTarget: '12–18 Bulan',
          date: '2026-11-18',
          time: '09.00 WIB',
          location: 'Posyandu Melati — Dusun II',
          status: 'Terlambat',
          reminderSent: true,
          priority: false,
          notes: 'Tertunda minggu lalu karena batuk pilek ringan. Segera jadwalkan ulang.'
        },
        {
          id: 'sch3',
          childId: 'c1',
          childName: 'Nadia Situmorang',
          motherId: 'm1',
          motherName: 'Rehani Situmorang',
          phone: '0812-6410-3882',
          vaccine: 'Campak-MR 2 (Booster)',
          ageTarget: '18 Bulan',
          date: '2026-12-17',
          time: '09.30 WIB',
          location: 'Posyandu Melati — Dusun II',
          status: 'Terjadwal',
          reminderSent: false,
          priority: false,
          notes: 'Diberikan berselang 2 minggu setelah DPT-HB-Hib 4.'
        },
        {
          id: 'sch4',
          childId: 'c_rafa',
          childName: 'Rafa Hutapea',
          motherId: 'm2',
          motherName: 'Marta Panjaitan',
          phone: '0813-6211-8890',
          vaccine: 'BCG & Polio 1',
          ageTarget: '1 Bulan',
          date: '2026-11-28',
          time: '08.30 WIB',
          location: 'Posyandu Melati — Dusun II',
          status: 'Terkirim',
          reminderSent: true,
          priority: false,
          notes: 'Pengingat H-2 otomatis via WhatsApp terkirim.'
        },
        {
          id: 'sch5',
          childId: 'c_clara',
          childName: 'Clara Pardede',
          motherId: 'm3',
          motherName: 'Sari Lumbantobing',
          phone: '0821-6588-1042',
          vaccine: 'DPT-HB-Hib 2 & Polio 3',
          ageTarget: '3 Bulan',
          date: '2026-11-20',
          time: '09.00 WIB',
          location: 'Posyandu Anggrek — Dusun III',
          status: 'Terlambat',
          reminderSent: true,
          priority: false,
          notes: 'Belum hadir pada sesi Posyandu minggu lalu.'
        },
        {
          id: 'sch6',
          childId: 'c_bima',
          childName: 'Bima Sitorus',
          motherId: 'm4',
          motherName: 'Desi Tampubolon',
          phone: '0852-7011-4432',
          vaccine: 'Campak-MR 1',
          ageTarget: '9 Bulan',
          date: '2026-11-29',
          time: '10.00 WIB',
          location: 'Posyandu Melati — Dusun II',
          status: 'Terkirim',
          reminderSent: true,
          priority: false,
          notes: 'Siap hadir sesi Sabtu pagi.'
        }
      ],

      rescheduleRequests: [
        {
          id: 'req1',
          scheduleId: 'sch2',
          childName: 'Nadia Situmorang',
          motherName: 'Rehani Situmorang',
          phone: '0812-6410-3882',
          vaccine: 'PCV 3 (Pneumokokus)',
          oldDate: '2026-11-18',
          oldTime: '09.00 WIB',
          newDate: '2026-11-30',
          newTime: '09.00 WIB',
          reason: 'Anak baru pulih dari batuk pilek ringan',
          notes: 'Mohon izin Bu Bidan, suhu Nadia sudah normal kembali sejak kemarin.',
          posyandu: 'Posyandu Melati — Dusun II',
          quotaInfo: 'Sisa kuota sesi 09.00 WIB: 6 dari 15 anak (Tersedia)',
          status: 'Menunggu',
          bidanReply: '',
          createdAt: 'Hari ini, 07.40 WIB'
        },
        {
          id: 'req2',
          scheduleId: 'sch5',
          childName: 'Clara Pardede',
          motherName: 'Sari Lumbantobing',
          phone: '0821-6588-1042',
          vaccine: 'DPT-HB-Hib 2 & Polio 3',
          oldDate: '2026-11-20',
          oldTime: '09.00 WIB',
          newDate: '2026-12-02',
          newTime: '10.00 WIB',
          reason: 'Sedang bepergian keluar kota',
          notes: 'Keluarga masih di Medan sampai akhir pekan ini.',
          posyandu: 'Posyandu Anggrek — Dusun III',
          quotaInfo: 'Sisa kuota sesi 10.00 WIB: 8 dari 15 anak (Tersedia)',
          status: 'Menunggu',
          bidanReply: '',
          createdAt: 'Kemarin, 16.15 WIB'
        },
        {
          id: 'req3',
          scheduleId: 'sch6',
          childName: 'Bima Sitorus',
          motherName: 'Desi Tampubolon',
          phone: '0852-7011-4432',
          vaccine: 'Campak-MR 1',
          oldDate: '2026-11-27',
          oldTime: '08.00 WIB',
          newDate: '2026-11-29',
          newTime: '10.00 WIB',
          reason: 'Sedang berhalangan kerja pagi',
          notes: 'Mohon digeser ke sesi pukul 10.00 WIB.',
          posyandu: 'Posyandu Melati — Dusun II',
          quotaInfo: 'Sesi tersedia',
          status: 'Disetujui',
          bidanReply: 'Disetujui, silakan hadir pukul 09.45 WIB untuk penimbangan terlebih dahulu.',
          createdAt: '24 Nov 2026'
        }
      ],

      vaccineRecords: [
        { id: 'v1', childId: 'c1', childName: 'Nadia Situmorang', vaccine: 'Hepatitis B (HB-0)', targetAge: '0–24 Jam', dateGiven: '18 Mei 2025', batch: 'HB0-2504A', place: 'Puskesmas Balige', status: 'Selesai' },
        { id: 'v2', childId: 'c1', childName: 'Nadia Situmorang', vaccine: 'BCG & Polio Tetes 1', targetAge: '1 Bulan', dateGiven: '20 Jun 2025', batch: 'BCG-2511B', place: 'Posyandu Melati', status: 'Selesai' },
        { id: 'v3', childId: 'c1', childName: 'Nadia Situmorang', vaccine: 'DPT-HB-Hib 1, Polio 2 & PCV 1', targetAge: '2 Bulan', dateGiven: '22 Jul 2025', batch: 'PENTA-882', place: 'Posyandu Melati', status: 'Selesai' },
        { id: 'v4', childId: 'c1', childName: 'Nadia Situmorang', vaccine: 'DPT-HB-Hib 2, Polio 3 & PCV 2', targetAge: '3 Bulan', dateGiven: '24 Agu 2025', batch: 'PENTA-914', place: 'Posyandu Melati', status: 'Selesai' },
        { id: 'v5', childId: 'c1', childName: 'Nadia Situmorang', vaccine: 'DPT-HB-Hib 3, Polio 4 & IPV', targetAge: '4 Bulan', dateGiven: '26 Sep 2025', batch: 'IPV-402K', place: 'Posyandu Melati', status: 'Selesai' },
        { id: 'v6', childId: 'c1', childName: 'Nadia Situmorang', vaccine: 'Campak-MR 1', targetAge: '9 Bulan', dateGiven: '19 Feb 2026', batch: 'MR-2601C', place: 'Posyandu Melati', status: 'Selesai' },
        { id: 'v7', childId: 'c1', childName: 'Nadia Situmorang', vaccine: 'PCV 3 (Pneumokokus)', targetAge: '12–18 Bulan', dateGiven: '-', batch: '-', place: 'Posyandu Melati', status: 'Terlambat' },
        { id: 'v8', childId: 'c1', childName: 'Nadia Situmorang', vaccine: 'DPT-HB-Hib 4 (Lanjutan)', targetAge: '18 Bulan', dateGiven: '-', batch: '-', place: 'Posyandu Melati', status: 'Terjadwal' },
        { id: 'v9', childId: 'c1', childName: 'Nadia Situmorang', vaccine: 'Campak-MR 2 (Booster)', targetAge: '18 Bulan', dateGiven: '-', batch: '-', place: 'Posyandu Melati', status: 'Menunggu' }
      ],

      childImmunizationSummary: [
        { childId: 'c1', childName: 'Nadia Situmorang', motherName: 'Rehani Situmorang', ageLabel: '18 Bulan', completed: 6, total: 9, lastVaccine: 'Campak-MR 1', status: 'Belum Lengkap' },
        { childId: 'c2', childName: 'Juan Situmorang', motherName: 'Rehani Situmorang', ageLabel: '4 Thn 9 Bln', completed: 9, total: 9, lastVaccine: 'Campak-MR 2', status: 'Lengkap' },
        { childId: 'c_rafa', childName: 'Rafa Hutapea', motherName: 'Marta Panjaitan', ageLabel: '1 Bulan', completed: 2, total: 9, lastVaccine: 'BCG & Polio 1', status: 'Sesuai Usia' },
        { childId: 'c_clara', childName: 'Clara Pardede', motherName: 'Sari Lumbantobing', ageLabel: '3 Bulan', completed: 3, total: 9, lastVaccine: 'DPT-HB-Hib 1', status: 'Terlambat' },
        { childId: 'c_bima', childName: 'Bima Sitorus', motherName: 'Desi Tampubolon', ageLabel: '9 Bulan', completed: 6, total: 9, lastVaccine: 'Campak-MR 1', status: 'Sesuai Usia' },
        { childId: 'c_putri', childName: 'Putri Simanjuntak', motherName: 'Rina Simatupang', ageLabel: '20 Bulan', completed: 9, total: 9, lastVaccine: 'Campak-MR 2', status: 'Lengkap' }
      ],

      kipiReports: [
        {
          id: 'kipi1',
          childName: 'Clara Pardede',
          motherName: 'Sari Lumbantobing',
          phone: '0821-6588-1042',
          vaccine: 'DPT-HB-Hib 1',
          tempC: '38.7',
          symptom: 'Demam tinggi > 38.5°C disertai rewel sejak malam pasca suntik',
          severity: 'Tinggi',
          status: 'Perlu Tindakan',
          reportedAt: 'Hari ini, 06.50 WIB',
          actionNote: 'Anjurkan parasetamol sesuai berat badan & kompres hangat, observasi di Puskesmas bila berlanjut.'
        },
        {
          id: 'kipi2',
          childName: 'Nadia Situmorang',
          motherName: 'Rehani Situmorang',
          phone: '0812-6410-3882',
          vaccine: 'Campak-MR 1',
          tempC: '37.6',
          symptom: 'Kemerahan ringan di area suntikan lengan kiri',
          severity: 'Ringan',
          status: 'Pantau',
          reportedAt: '20 Nov 2026',
          actionNote: 'Kompres air biasa & berikan ASI/air putih lebih sering.'
        },
        {
          id: 'kipi3',
          childName: 'Putri Simanjuntak',
          motherName: 'Rina Simatupang',
          phone: '0812-7741-9021',
          vaccine: 'Campak-MR 2',
          tempC: '36.8',
          symptom: 'Tidak ada demam maupun bengkak pasca observasi 30 menit',
          severity: 'Normal',
          status: 'Selesai',
          reportedAt: '15 Nov 2026',
          actionNote: 'Kondisi baik, jadwal imunisasi dasar & lanjutan tuntas.'
        }
      ],

      mothers: [
        {
          id: 'm1',
          name: 'Rehani Situmorang',
          nik: '1212015408960002',
          age: 29,
          phone: '0812-6410-3882',
          desa: 'Desa Lumban Gaol',
          posyandu: 'Posyandu Melati — Dusun II',
          trimester: 2,
          weeks: 23,
          weightKg: 58.5,
          bp: '110/70',
          hb: '11.8',
          fhr: 142,
          riskStatus: 'Normal',
          nextAnc: '12 Des 2026',
          weightHistory: [53.2, 54.0, 55.2, 57.1, 58.5],
          notes: 'Kehamilan kedua (G2P1A0), patuh konsumsi TTD harian.'
        },
        {
          id: 'm2',
          name: 'Yuniar Siahaan',
          nik: '1212014903930004',
          age: 33,
          phone: '0813-9640-2218',
          desa: 'Desa Pardede Onan',
          posyandu: 'Posyandu Melati — Dusun II',
          trimester: 3,
          weeks: 34,
          weightKg: 66.4,
          bp: '145/95',
          hb: '10.4',
          fhr: 152,
          riskStatus: 'Risiko Tinggi',
          nextAnc: '28 Nov 2026',
          weightHistory: [58.0, 60.1, 62.5, 64.8, 66.4],
          notes: 'Indikasi preeklamsia ringan + edema tungkai, wajib kontrol ketat Puskesmas Balige.'
        },
        {
          id: 'm3',
          name: 'Marta Panjaitan',
          nik: '1212016211980001',
          age: 27,
          phone: '0813-6211-8890',
          desa: 'Desa Lumban Gaol',
          posyandu: 'Posyandu Melati — Dusun II',
          trimester: 1,
          weeks: 10,
          weightKg: 51.0,
          bp: '108/68',
          hb: '11.5',
          fhr: 146,
          riskStatus: 'Normal',
          nextAnc: '08 Des 2026',
          weightHistory: [50.2, 50.6, 51.0],
          notes: 'Kehamilan pertama, edukasi gizi 1000 HPK & mual pagi.'
        },
        {
          id: 'm4',
          name: 'Sari Lumbantobing',
          nik: '1212014407950003',
          age: 31,
          phone: '0821-6588-1042',
          desa: 'Desa Hinalang Bagasan',
          posyandu: 'Posyandu Anggrek — Dusun III',
          trimester: 2,
          weeks: 26,
          weightKg: 60.2,
          bp: '128/84',
          hb: '10.7',
          fhr: 144,
          riskStatus: 'Pantau',
          nextAnc: '04 Des 2026',
          weightHistory: [55.0, 56.5, 58.1, 60.2],
          notes: 'Hb sedikit rendah (anemia ringan), ditingkatkan menjadi 2 tablet TTD/hari.'
        },
        {
          id: 'm5',
          name: 'Desi Tampubolon',
          nik: '1212015102990005',
          age: 26,
          phone: '0852-7011-4432',
          desa: 'Desa Lintong Nihuta',
          posyandu: 'Posyandu Kenanga — Dusun IV',
          trimester: 3,
          weeks: 36,
          weightKg: 63.8,
          bp: '118/76',
          hb: '12.1',
          fhr: 139,
          riskStatus: 'Normal',
          nextAnc: '01 Des 2026',
          weightHistory: [54.5, 57.0, 59.8, 62.0, 63.8],
          notes: 'Persiapan persalinan P4K sudah lengkap di Puskesmas Balige.'
        },
        {
          id: 'm6',
          name: 'Rina Simatupang',
          nik: '1212014709910002',
          age: 35,
          phone: '0812-7741-9021',
          desa: 'Desa Lumban Gaol',
          posyandu: 'Posyandu Melati — Dusun II',
          trimester: 2,
          weeks: 21,
          weightKg: 62.0,
          bp: '136/88',
          hb: '11.0',
          fhr: 148,
          riskStatus: 'Pantau',
          nextAnc: '06 Des 2026',
          weightHistory: [58.5, 59.4, 60.8, 62.0],
          notes: 'Usia ibu >= 35 tahun, pemantauan tekanan darah rutin tiap 2 minggu.'
        }
      ],

      dangerReports: [
        {
          id: 'dr1',
          reportCode: 'KIA-2026-089',
          motherId: 'm2',
          motherName: 'Yuniar Siahaan',
          phone: '0813-9640-2218',
          trimester: 3,
          weeks: 34,
          symptoms: ['Sakit kepala hebat menetap', 'Bengkak di wajah, tangan, atau kaki', 'Pandangan kabur'],
          notes: 'Pusing sejak tadi malam disertai bengkak pada pergelangan tangan, TD kemarin 145/95.',
          severity: 'Darurat',
          status: 'Perlu Rujukan',
          createdAt: 'Hari ini, 07.15 WIB',
          bidanResponse: 'Segera dirujuk ke Puskesmas Balige / RS HKBP Balige untuk evaluasi preeklamsia.'
        },
        {
          id: 'dr2',
          reportCode: 'KIA-2026-084',
          motherId: 'm4',
          motherName: 'Sari Lumbantobing',
          phone: '0821-6588-1042',
          trimester: 2,
          weeks: 26,
          symptoms: ['Mudah lemas & pucat saat beraktivitas'],
          notes: 'Sering pusing ringan saat berdiri cepat di pagi hari.',
          severity: 'Pantau',
          status: 'Ditindaklanjuti',
          createdAt: 'Kemarin, 14.20 WIB',
          bidanResponse: 'Dijadwalkan cek Hb ulang hari Jumat & evaluasi konsumsi TTD.'
        }
      ],

      referral: {
        id: 'ref1',
        motherId: 'm1',
        motherName: 'Rehani Situmorang',
        stage: 'Diproses', // 'Siaga' | 'Diproses' | 'Dirujuk'
        bidanName: 'Bidan Lestari Nainggolan',
        bidanPhone: '0813-7520-9144',
        primaryFacility: 'Puskesmas Balige (2,1 km · ±7 menit)',
        hospitalFacility: 'RS HKBP Balige (4,3 km · IGD 24 Jam)',
        ambulanceStatus: 'Ambulans Desa Lumban Gaol — Siap Dihubungi',
        diagnosisNote: 'Jalur koordinasi siaga KIA aktif untuk pemantauan Trimester II & darurat 119.',
        updatedAt: 'Hari ini, 08.30 WIB'
      },

      articles: [
        {
          id: 'art1',
          title: 'Tablet Tambah Darah (TTD/MMS) saat Trimester 1–3',
          category: 'Kehamilan',
          trimesterTag: 'Trimester 2',
          readMinutes: 4,
          status: 'Dipublikasikan',
          featured: true,
          bookmarked: true,
          read: false,
          views: 184,
          updatedAt: '24 Nov 2026',
          summary: 'Mengapa ibu hamil wajib mengonsumsi minimal 90 tablet tambah darah untuk mencegah anemia, perdarahan persalinan, dan risiko bayi berat lahir rendah.',
          keyPoints: [
            'Minum 1 tablet TTD setiap malam sebelum tidur untuk mengurangi rasa mual.',
            'Konsumsi bersama air putih atau buah kaya Vitamin C (jeruk/jambu) agar penyerapan zat besi maksimal.',
            'Hindari minum teh, kopi, atau susu bersamaan dengan TTD karena menghambat penyerapan zat besi.'
          ],
          warningNote: 'Segera hubungi Bidan bila Ibu merasa lemas berlebihan, pucat pada kelopak mata bawah, atau pusing berkunang-kunang.'
        },
        {
          id: 'art2',
          title: 'Manfaat Vaksin DPT-HB-Hib, PCV, Polio & Campak-MR',
          category: 'Anak 0 - 6 Bulan',
          trimesterTag: 'Imunisasi Dasar',
          readMinutes: 5,
          status: 'Dipublikasikan',
          featured: true,
          bookmarked: true,
          read: true,
          views: 246,
          updatedAt: '22 Nov 2026',
          summary: 'Panduan lengkap perlindungan ganda imunisasi dasar dan lanjutan anak beserta perawatan aman di rumah setelah penyuntikan.',
          keyPoints: [
            'Berikan ASI atau air putih lebih sering dalam 24 jam pertama setelah imunisasi.',
            'Kompres air biasa (bukan air es/alkohol) pada bekas suntikan bila tampak kemerahan atau agak bengkak.',
            'Berikan parasetamol sesuai dosis anjuran Bidan bila suhu tubuh anak melampaui 38,0°C.'
          ],
          warningNote: 'Kapan harus lapor KIPI? Segera hubungi Bidan atau Puskesmas bila demam > 38,5°C lebih dari 2 hari, anak kejang, atau menangis melengking terus-menerus.'
        },
        {
          id: 'art3',
          title: '1000 Hari Pertama Kehidupan (HPK) & Pencegahan Stunting',
          category: 'Kehamilan',
          trimesterTag: 'Trimester 1',
          readMinutes: 4,
          status: 'Dipublikasikan',
          featured: false,
          bookmarked: false,
          read: false,
          views: 162,
          updatedAt: '20 Nov 2026',
          summary: 'Periode emas 270 hari selama kehamilan dan 730 hari pertama usia anak menentukan perkembangan otak dan pertumbuhan tinggi badan optimal.',
          keyPoints: [
            'Pastikan porsi makan ibu hamil mengandung protein hewani setiap hari (ikan, telur, ayam, daging).',
            'Lakukan pemeriksaan ANC minimal 6 kali selama kehamilan (termasuk 2 kali USG bersama dokter).',
            'Pantau pertambahan berat badan dan lingkar kepala anak secara rutin setiap bulan di Posyandu.'
          ],
          warningNote: 'Pertumbuhan berat badan anak yang tidak naik 2 bulan berturut-turut (2T) wajib segera dikonsultasikan ke Bidan.'
        },
        {
          id: 'art4',
          title: 'Trimester 3: Program Perencanaan Persalinan & Komplikasi (P4K)',
          category: 'Melahirkan',
          trimesterTag: 'Trimester 3',
          readMinutes: 5,
          status: 'Dipublikasikan',
          featured: false,
          bookmarked: true,
          read: false,
          views: 139,
          updatedAt: '18 Nov 2026',
          summary: 'Langkah praktis menyiapkan tempat bersalin, penolong persalinan medis, transportasi desa, dan calon pendonor darah sebelum HPL tiba.',
          keyPoints: [
            'Tempelkan stiker P4K di depan rumah dan simpan nomor darurat Bidan Lestari serta Puskesmas Balige.',
            'Siapkan minimal 2 calon pendonor darah dengan golongan darah yang sesuai dengan Ibu.',
            'Kenali tanda awal persalinan: kontraksi teratur makin kuat tiap 5–10 menit dan keluarnya lendir bercampur darah.'
          ],
          warningNote: 'Bila air ketuban pecah sebelum kontraksi atau gerakan janin kurang dari 10 kali dalam 12 jam, segera menuju fasilitas kesehatan!'
        },
        {
          id: 'art5',
          title: 'Perawatan Ibu Nifas 42 Hari & Kunjungan KF1–KF4',
          category: 'Setelah Melahirkan',
          trimesterTag: 'Masa Nifas',
          readMinutes: 4,
          status: 'Dipublikasikan',
          featured: false,
          bookmarked: false,
          read: false,
          views: 98,
          updatedAt: '15 Nov 2026',
          summary: 'Panduan pemulihan pasca persalinan, kebersihan luka jalan lahir/operasi, kapsul Vitamin A ibu nifas, dan kesehatan mental ibu.',
          keyPoints: [
            'Ikuti 4 kali Kunjungan Nifas (KF1: 6–48 jam, KF2: hari 3–7, KF3: hari 8–28, KF4: hari 29–42).',
            'Konsumsi makanan tinggi protein seperti ikan dan telur agar pemulihan jaringan berlangsung cepat tanpa pantangan keliru.',
            'Ceritakan kepada suami dan Bidan bila Ibu merasa cemas berlebihan, sedih terus-menerus, atau sulit tidur.'
          ],
          warningNote: 'Waspadai tanda bahaya nifas: demam tinggi, cairan nifas berbau menyengat, perdarahan banyak, atau payudara bengkak merah nyeri.'
        },
        {
          id: 'art6',
          title: 'Kunci Sukses ASI Eksklusif 0–6 Bulan & Pelekatan Menyusui',
          category: 'Menyusui',
          trimesterTag: 'ASI Eksklusif',
          readMinutes: 4,
          status: 'Dipublikasikan',
          featured: false,
          bookmarked: false,
          read: true,
          views: 175,
          updatedAt: '12 Nov 2026',
          summary: 'Teknik posisi dan pelekatan menyusui yang nyaman tanpa lecet agar produksi ASI lancar mencukupi kebutuhan bayi hingga 6 bulan penuh.',
          keyPoints: [
            'Pastikan dagu bayi menempel ke payudara, mulut terbuka lebar mencakup sebagian besar areola, dan bibir bawah terlipat keluar.',
            'Susui bayi sesering mungkin sesuai keinginannya (8–12 kali sehari) termasuk pada malam hari.',
            'Tidak perlu memberikan air putih, madu, atau pisang sebelum bayi genap berusia 6 bulan.'
          ],
          warningNote: 'Pantau kecukupan ASI dari frekuensi buang air kecil bayi (minimal 6 kali popok basah jernih dalam 24 jam).'
        },
        {
          id: 'art7',
          title: 'Panduan MPASI Kaya Protein Hewani Usia 6–12 Bulan',
          category: 'Anak 6 - 12 Bulan',
          trimesterTag: 'MPASI',
          readMinutes: 5,
          status: 'Dipublikasikan',
          featured: false,
          bookmarked: false,
          read: false,
          views: 210,
          updatedAt: '10 Nov 2026',
          summary: 'Tekstur, frekuensi, dan porsi MPASI bergizi lengkap dengan ikan mujair/teri, telur, hati ayam, dan lemak tambahan untuk cegah stunting.',
          keyPoints: [
            'Usia 6–8 bulan: tekstur bubur kental saring 2–3 kali makan utama + 1–2 selingan, lanjutkan ASI.',
            'Usia 9–11 bulan: tekstur cincang halus/kasar (finger food) 3–4 kali sehari dengan protein hewani setiap kali makan.',
            'Tambahkan 1 sendok teh minyak kelapa/santan/margarin sebagai sumber kalori padat bagi bayi.'
          ],
          warningNote: 'Hindari pemberian madu pada bayi di bawah 1 tahun serta batasi gula dan garam berlebih.'
        },
        {
          id: 'art8',
          title: 'Imunisasi Lanjutan 18 Bulan & Stimulasi Bicara 12–24 Bulan',
          category: 'Anak 12 - 24 Bulan',
          trimesterTag: 'Baduta',
          readMinutes: 4,
          status: 'Dipublikasikan',
          featured: false,
          bookmarked: false,
          read: false,
          views: 152,
          updatedAt: '08 Nov 2026',
          summary: 'Pentingnya booster DPT-HB-Hib 4 dan Campak-MR 2 pada usia 18 bulan serta stimulasi aktif komunikasi dua arah tanpa gawai.',
          keyPoints: [
            'Imunisasi lanjutan usia 18 bulan memperkuat antibodi dasar yang mulai menurun setelah usia 1 tahun.',
            'Ajak anak berbicara, bernyanyi, dan menunjuk benda nyata setiap hari; hindari paparan layar HP pada anak < 2 tahun.',
            'Cek milestone Buku KIA: usia 18 bulan anak diharapkan dapat berjalan mandiri dan mengucapkan minimal 5–10 kata bermakna.'
          ],
          warningNote: 'Bila usia 18 bulan anak belum menoleh saat dipanggil atau belum mengucap satu kata pun, konsultasikan ke Puskesmas.'
        },
        {
          id: 'art9',
          title: 'Pemantauan Gizi, Kesehatan Gigi & Vitamin A Anak 2–5 Tahun',
          category: 'Anak 2 - 5 Tahun',
          trimesterTag: 'Balita',
          readMinutes: 3,
          status: 'Dipublikasikan',
          featured: false,
          bookmarked: false,
          read: false,
          views: 118,
          updatedAt: '05 Nov 2026',
          summary: 'Jadwal pemberian kapsul Vitamin A merah tiap Februari & Agustus, obat cacing rutin, dan kebiasaan sikat gigi pagi-malam.',
          keyPoints: [
            'Pastikan anak 1–5 tahun mendapat kapsul Vitamin A dosis 200.000 IU setiap bulan Februari dan Agustus di Posyandu.',
            'Berikan obat cacing tiap 6 bulan agar penyerapan nutrisi makanan berjalan optimal.',
            'Biasakan sikat gigi dengan pasta gigi berfluoride sebesar biji kacang polong setelah sarapan dan sebelum tidur.'
          ],
          warningNote: 'Tetap bawa anak ke Posyandu hingga usia 5 tahun penuh walaupun imunisasi dasar sudah selesai.'
        },
        {
          id: 'art10',
          title: 'Panduan Buku KIA Digital & Klaim Layanan KIA BPJS Kesehatan',
          category: 'Informasi Umum',
          trimesterTag: 'Administrasi KIA',
          readMinutes: 3,
          status: 'Dipublikasikan',
          featured: false,
          bookmarked: false,
          read: false,
          views: 131,
          updatedAt: '02 Nov 2026',
          summary: 'Cara memanfaatkan ringkasan Buku KIA Digital saat kontrol di Posyandu, Puskesmas Balige, maupun rujukan rumah sakit.',
          keyPoints: [
            'Seluruh pemeriksaan ANC, persalinan normal di FKTP, dan imunisasi program pemerintah dijamin penuh tanpa biaya.',
            'Daftarkan NIK bayi baru lahir ke KK dan BPJS Kesehatan maksimal 28 hari sejak kelahiran.',
            'Unduh PDF/Cetak Ringkasan Buku KIA dari menu Profil Ibu kapan saja dibutuhkan oleh tenaga kesehatan.'
          ],
          warningNote: 'Pastikan status kepesertaan BPJS Kesehatan Ibu aktif minimal 2 minggu sebelum perkiraan tanggal persalinan.'
        }
      ],

      ibuNotifications: [
        {
          id: 'in1',
          category: 'Imunisasi',
          type: 'warning',
          title: 'Pengingat H-7 Imunisasi Nadia (DPT-HB-Hib 4)',
          body: 'Jadwal imunisasi lanjutan Nadia Situmorang pada Kamis, 03 Des 2026 pukul 09.00 WIB di Posyandu Melati Dusun II.',
          timeLabel: 'Hari ini · 08.00 WIB',
          unread: true,
          targetHref: '../jadwal/index.html'
        },
        {
          id: 'in2',
          category: 'Laporan',
          type: 'success',
          title: 'Catatan ANC & Buku KIA Diperbarui Bidan',
          body: 'Bidan Lestari telah memverifikasi catatan pemantauan Trimester II Ibu (TD 110/70 mmHg, DJJ 142 dpm — Normal).',
          timeLabel: 'Hari ini · 07.30 WIB',
          unread: true,
          targetHref: '../riwayat/index.html'
        },
        {
          id: 'in3',
          category: 'Imunisasi',
          type: 'danger',
          title: 'Jadwal PCV 3 Nadia Melewati Tanggal Semula',
          body: 'Pengajuan ubah jadwal ke 30 Nov 2026 sedang menunggu konfirmasi dari Bidan Lestari.',
          timeLabel: 'Kemarin · 16.40 WIB',
          unread: false,
          targetHref: '../jadwal/index.html'
        },
        {
          id: 'in4',
          category: 'Kehamilan',
          type: 'info',
          title: 'Pengingat Konsumsi Tablet Tambah Darah Malam Ini',
          body: 'Ibu sudah menuntaskan 68 dari 90 tablet TTD. Teruskan 1 tablet malam ini bersama air putih.',
          timeLabel: 'Kemarin · 20.00 WIB',
          unread: false,
          targetHref: '../kehamilan/index.html'
        },
        {
          id: 'in5',
          category: 'Kehamilan',
          type: 'info',
          title: 'Artikel Baru: Tablet Tambah Darah (TTD/MMS)',
          body: 'Pelajari cara konsumsi TTD agar bebas mual dan terserap optimal selama Trimester II.',
          timeLabel: '24 Nov 2026',
          unread: false,
          targetHref: '../edukasi/index.html'
        }
      ],

      bidanNotifications: [
        {
          id: 'bn1',
          category: 'Darurat',
          severity: 'Tinggi',
          title: 'Laporan Tanda Bahaya: Yuniar Siahaan (34 Minggu)',
          body: 'Melaporkan sakit kepala hebat menetap & bengkak wajah/tangan (TD terakhir 145/95 mmHg). Perlu evaluasi rujukan segera.',
          timeLabel: 'Hari ini · 07.15 WIB',
          unread: true,
          targetHref: '../tindak-lanjut/index.html'
        },
        {
          id: 'bn2',
          category: 'Imunisasi',
          severity: 'Tinggi',
          title: 'Keluhan KIPI Demam 38.7°C — Clara Pardede',
          body: 'Ibu Sari Lumbantobing melaporkan demam tinggi pasca imunisasi DPT-HB-Hib 1. Menunggu arahan tindak lanjut Bidan.',
          timeLabel: 'Hari ini · 06.50 WIB',
          unread: true,
          targetHref: '../catatan-imunisasi/index.html'
        },
        {
          id: 'bn3',
          category: 'Jadwal',
          severity: 'Sedang',
          title: 'Pengajuan Ubah Jadwal Baru — Nadia Situmorang',
          body: 'Ibu Rehani Situmorang mengajukan perubahan jadwal PCV 3 menjadi 30 Nov 2026 pukul 09.00 WIB.',
          timeLabel: 'Hari ini · 07.40 WIB',
          unread: true,
          targetHref: '../pengajuan-jadwal/index.html'
        },
        {
          id: 'bn4',
          category: 'Jadwal',
          severity: 'Sedang',
          title: 'Pengajuan Ubah Jadwal — Clara Pardede',
          body: 'Ibu Sari Lumbantobing mengajukan jadwal pengganti sesi 02 Des 2026 pukul 10.00 WIB.',
          timeLabel: 'Kemarin · 16.15 WIB',
          unread: false,
          targetHref: '../pengajuan-jadwal/index.html'
        },
        {
          id: 'bn5',
          category: 'Imunisasi',
          severity: 'Normal',
          title: 'Pengingat Otomatis Posyandu Melati Terkirim (14 Ibu)',
          body: 'Sistem pengingat H-7 jadwal Posyandu minggu depan berhasil dikirimkan tanpa kendala.',
          timeLabel: '24 Nov 2026',
          unread: false,
          targetHref: '../jadwal-imunisasi/index.html'
        }
      ],

      bidanSettings: {
        name: 'Bidan Lestari Nainggolan, A.Md.Keb',
        nip: '19910418 201704 2 002',
        str: '120252224-4810293',
        phone: '0813-7520-9144',
        email: 'lestari.bidan@puskesmasbalige.id',
        puskesmas: 'UPTD Puskesmas Balige — Kab. Toba',
        wilayah: 'Desa Lumban Gaol, Pardede Onan & Hinalang Bagasan',
        serviceHours: 'Senin – Sabtu · 08.00 – 15.00 WIB (Siaga KIA 24 Jam)',
        autoWaH7: true,
        autoWaH1: true,
        autoOverdueFollowup: true,
        autoAppPush: true,
        waTemplate: 'Halo Ibu {{nama_ibu}}, pengingat jadwal imunisasi {{vaksin}} untuk ananda {{nama_anak}} pada {{tanggal}} pukul {{jam}} di {{posyandu}}. Jangan lupa membawa Buku KIA ya Bu.'
      }
    };
  }

  function getDB() {
    try {
      var raw = window.localStorage.getItem(DB_KEY);
      if (!raw) {
        var seed = createSeedData();
        window.localStorage.setItem(DB_KEY, JSON.stringify(seed));
        return seed;
      }
      return JSON.parse(raw);
    } catch (e) {
      var fallback = createSeedData();
      window.localStorage.setItem(DB_KEY, JSON.stringify(fallback));
      return fallback;
    }
  }

  function saveDB(db) {
    window.localStorage.setItem(DB_KEY, JSON.stringify(db));
    return db;
  }

  function resetDB() {
    var fresh = createSeedData();
    window.localStorage.setItem(DB_KEY, JSON.stringify(fresh));
    return fresh;
  }

  function getCounts() {
    var db = getDB();
    var pendingReschedules = db.rescheduleRequests.filter(function (r) {
      return r.status === 'Menunggu';
    }).length;
    var activeKipi = db.kipiReports.filter(function (k) {
      return k.status !== 'Selesai';
    }).length;
    var activeDanger = db.dangerReports.filter(function (d) {
      return d.status !== 'Selesai';
    }).length;
    var unreadIbu = db.ibuNotifications.filter(function (n) {
      return n.unread;
    }).length;
    var unreadBidan = db.bidanNotifications.filter(function (n) {
      return n.unread;
    }).length;

    return {
      pendingReschedules: pendingReschedules,
      activeKipi: activeKipi,
      activeDanger: activeDanger,
      unreadIbu: unreadIbu,
      unreadBidan: unreadBidan
    };
  }

  /* ========================================================================
     UI HELPERS & SHARED NAVIGATION SHELLS
     ======================================================================== */
  var MONTHS_ID = [
    'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
    'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
  ];

  function formatDateIndo(isoStr) {
    if (!isoStr || isoStr.indexOf('-') === -1) return isoStr || '-';
    var parts = isoStr.split('-');
    if (parts.length !== 3) return isoStr;
    var y = parts[0];
    var m = parseInt(parts[1], 10) - 1;
    var d = parseInt(parts[2], 10);
    return (d < 10 ? '0' + d : d) + ' ' + (MONTHS_ID[m] || parts[1]) + ' ' + y;
  }

  function escapeHTML(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function ensureToastContainer() {
    var el = document.getElementById('gs-toast-container');
    if (!el) {
      el = document.createElement('div');
      el.id = 'gs-toast-container';
      el.className = 'toast-container';
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    return el;
  }

  function showToast(message, type) {
    var container = ensureToastContainer();
    var toast = document.createElement('div');
    var variant = type === 'error' ? 'is-error' : (type === 'info' ? '' : 'is-success');
    toast.className = 'toast-item ' + variant;
    toast.textContent = message;
    container.appendChild(toast);
    window.setTimeout(function () {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 3200);
  }

  function renderIbuHeader(container, opts) {
    if (!container) return;
    var options = opts || {};
    var counts = getCounts();
    var db = getDB();
    var title = escapeHTML(options.title || 'Generasi Sehat');
    var subtitle = escapeHTML(options.subtitle || ('Buku KIA Digital · Ibu ' + db.ibuProfile.name));
    var backHref = options.backHref || '';

    var backBtnHTML = backHref
      ? '<a href="' + escapeHTML(backHref) + '" class="ibu-back-btn pressable" aria-label="Kembali">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>' +
        '</a>'
      : '';

    var unreadClass = counts.unreadIbu > 0 ? '' : ' is-hidden';

    container.innerHTML =
      '<div class="ibu-topbar-row">' +
        '<div class="ibu-title-group">' +
          backBtnHTML +
          '<div>' +
            '<h1 class="ibu-page-title">' + title + '</h1>' +
            '<p class="ibu-page-subtitle">' + subtitle + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="ibu-header-actions">' +
          '<a href="../notifikasi/index.html" class="ibu-icon-btn pressable" aria-label="Notifikasi Ibu">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
              '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>' +
              '<path d="M13.73 21a2 2 0 0 1-3.46 0"/>' +
            '</svg>' +
            '<span class="notif-dot' + unreadClass + '">' + counts.unreadIbu + '</span>' +
          '</a>' +
          '<a href="../profil/index.html" class="ibu-icon-btn pressable" aria-label="Profil & Akun Ibu">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
              '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>' +
              '<circle cx="12" cy="7" r="4"/>' +
            '</svg>' +
          '</a>' +
        '</div>' +
      '</div>';
  }

  function renderIbuBottomNav(container, activeKey) {
    if (!container) return;
    var items = [
      {
        key: 'beranda',
        label: 'Beranda',
        href: '../dashboard/index.html',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z"/></svg>'
      },
      {
        key: 'jadwal',
        label: 'Jadwal',
        href: '../jadwal/index.html',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>'
      },
      {
        key: 'kehamilan',
        label: 'Kehamilan',
        href: '../kehamilan/index.html',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>'
      },
      {
        key: 'riwayat',
        label: 'Riwayat',
        href: '../riwayat/index.html',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>'
      },
      {
        key: 'edukasi',
        label: 'Edukasi',
        href: '../edukasi/index.html',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>'
      }
    ];

    container.innerHTML = items.map(function (it) {
      var cls = 'ibu-nav-item' + (it.key === activeKey ? ' is-active' : '');
      return '<a href="' + it.href + '" class="' + cls + '">' + it.icon + '<span>' + it.label + '</span></a>';
    }).join('');
  }

  function renderBidanShell(opts) {
    var options = opts || {};
    var activeKey = options.active || 'dashboard';
    var pageTitle = options.title || 'Dashboard Bidan';
    var counts = getCounts();
    var db = getDB();

    var sidebarEl = document.getElementById('bidan-sidebar');
    var topbarEl = document.getElementById('bidan-topbar');
    var overlayEl = document.getElementById('sidebar-overlay');

    var navItems = [
      { section: 'Layanan Utama' },
      {
        key: 'dashboard',
        label: 'Dashboard',
        href: '../dashboard/index.html',
        badge: 0,
        badgeType: '',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>'
      },
      {
        key: 'jadwal-imunisasi',
        label: 'Jadwal & Pengingat',
        href: '../jadwal-imunisasi/index.html',
        badge: 0,
        badgeType: '',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>'
      },
      {
        key: 'pengajuan-jadwal',
        label: 'Pengajuan Jadwal',
        href: '../pengajuan-jadwal/index.html',
        badge: counts.pendingReschedules,
        badgeType: 'is-blue',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>'
      },
      {
        key: 'catatan-imunisasi',
        label: 'Imunisasi & KIPI',
        href: '../catatan-imunisasi/index.html',
        badge: counts.activeKipi,
        badgeType: 'is-red',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2l4 4"/><path d="M17 7l3-3"/><path d="M19 9L8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"/><path d="M9 11l4 4"/><path d="M5 19l-3 3"/></svg>'
      },
      { section: 'Pemantauan KIA' },
      {
        key: 'ibu-hamil',
        label: 'Data Ibu Hamil',
        href: '../ibu-hamil/index.html',
        badge: 0,
        badgeType: '',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
      },
      {
        key: 'tindak-lanjut',
        label: 'Tindak Lanjut & Rujukan',
        href: '../tindak-lanjut/index.html',
        badge: counts.activeDanger,
        badgeType: 'is-red',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
      },
      { section: 'Manajemen & Laporan' },
      {
        key: 'edukasi',
        label: 'Konten Edukasi',
        href: '../edukasi/index.html',
        badge: 0,
        badgeType: '',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>'
      },
      {
        key: 'laporan',
        label: 'Rekap & Grafik',
        href: '../laporan/index.html',
        badge: 0,
        badgeType: '',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>'
      },
      {
        key: 'pengaturan',
        label: 'Profil & Pengaturan',
        href: '../pengaturan/index.html',
        badge: 0,
        badgeType: '',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>'
      }
    ];

    if (sidebarEl) {
      var navHTML = navItems.map(function (it) {
        if (it.section) {
          return '<div class="bidan-nav-section">' + escapeHTML(it.section) + '</div>';
        }
        var activeCls = it.key === activeKey ? ' is-active' : '';
        var badgeCls = it.badge > 0 ? ('nav-count ' + it.badgeType) : 'nav-count is-hidden';
        return (
          '<a href="' + it.href + '" class="bidan-nav-link' + activeCls + '">' +
            '<span class="bidan-nav-link-left">' + it.icon + '<span>' + escapeHTML(it.label) + '</span></span>' +
            '<span class="' + badgeCls + '">' + it.badge + '</span>' +
          '</a>'
        );
      }).join('');

      sidebarEl.innerHTML =
        '<a href="../dashboard/index.html" class="bidan-brand">' +
          '<img src="../../shared/img/logo-generasi-sehat.png" alt="Logo Generasi Sehat">' +
          '<div>' +
            '<div class="bidan-brand-title">Generasi Sehat</div>' +
            '<div class="bidan-brand-sub">Portal Layanan Bidan KIA</div>' +
          '</div>' +
        '</a>' +
        '<nav class="bidan-nav" aria-label="Menu Utama Bidan">' + navHTML + '</nav>' +
        '<div class="bidan-sidebar-footer">' +
          '<a href="../pengaturan/index.html" class="bidan-user-mini">' +
            '<span class="avatar-circle">BL</span>' +
            '<div>' +
              '<div class="bidan-user-name">' + escapeHTML(db.bidanSettings.name.split(',')[0]) + '</div>' +
              '<div class="bidan-user-role">Puskesmas Balige</div>' +
            '</div>' +
          '</a>' +
          '<button type="button" id="btn-sidebar-logout" class="bidan-logout-icon" title="Keluar Akun (Logout)" aria-label="Keluar Akun">' +
            '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
              '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>' +
              '<polyline points="16 17 21 12 16 7"/>' +
              '<line x1="21" y1="12" x2="9" y2="12"/>' +
            '</svg>' +
          '</button>' +
        '</div>';
    }

    if (topbarEl) {
      var unreadDotCls = counts.unreadBidan > 0 ? '' : ' is-hidden';
      topbarEl.innerHTML =
        '<div class="bidan-topbar-left">' +
          '<button type="button" id="btn-bidan-drawer" class="bidan-menu-toggle" aria-label="Buka Menu">' +
            '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>' +
          '</button>' +
          '<h1 class="bidan-topbar-title">' + escapeHTML(pageTitle) + '</h1>' +
        '</div>' +
        '<div class="bidan-topbar-right">' +
          '<form id="bidan-global-search-form" class="bidan-search-box" role="search">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
            '<input type="search" id="bidan-global-search-input" placeholder="Cari pasien, imunisasi, KIA..." aria-label="Cari pasien">' +
          '</form>' +
          '<a href="../notifikasi/index.html" class="bidan-notif-btn' + (activeKey === 'notifikasi' ? ' is-active' : '') + '" title="Pusat Notifikasi Bidan" aria-label="Pusat Notifikasi Bidan">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>' +
            '<span class="notif-dot' + unreadDotCls + '">' + counts.unreadBidan + '</span>' +
          '</a>' +
          '<a href="../pengaturan/index.html" class="avatar-circle" title="Profil & Pengaturan Bidan">BL</a>' +
        '</div>';
    }

    var logoutBtn = document.getElementById('btn-sidebar-logout');
    if (logoutBtn && window.GSAuth) {
      logoutBtn.addEventListener('click', function () {
        window.GSAuth.logout('../../index.html');
      });
    }

    var drawerBtn = document.getElementById('btn-bidan-drawer');
    if (drawerBtn && sidebarEl && overlayEl) {
      drawerBtn.addEventListener('click', function () {
        sidebarEl.classList.toggle('is-open');
        overlayEl.classList.toggle('is-open');
      });
      overlayEl.addEventListener('click', function () {
        sidebarEl.classList.remove('is-open');
        overlayEl.classList.remove('is-open');
      });
    }

    var searchForm = document.getElementById('bidan-global-search-form');
    var searchInput = document.getElementById('bidan-global-search-input');
    if (searchForm && searchInput) {
      searchForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var q = searchInput.value.trim();
        if (!q) return;
        if (typeof options.onSearch === 'function') {
          options.onSearch(q);
        } else {
          window.sessionStorage.setItem('gs_global_query', q);
          window.location.href = '../ibu-hamil/index.html';
        }
      });
    }
  }

  window.GSStore = {
    DB_KEY: DB_KEY,
    getDB: getDB,
    saveDB: saveDB,
    resetDB: resetDB,
    getCounts: getCounts
  };

  window.GSUI = {
    formatDateIndo: formatDateIndo,
    escapeHTML: escapeHTML,
    showToast: showToast,
    renderIbuHeader: renderIbuHeader,
    renderIbuBottomNav: renderIbuBottomNav,
    renderBidanShell: renderBidanShell
  };
})(window);
