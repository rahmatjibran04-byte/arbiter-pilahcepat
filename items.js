// PilahCepat — data konten (40 item sampah + 5 fakta Indonesia).
// Sumber & verifikasi lengkap: ../data/SOURCES.md (KLHK/SIPSN, Jambeck 2015,
// panduan pemilahan Bank Sampah/DLH). Data ini DI-EMBED agar game jalan
// sepenuhnya offline dari file statis — tanpa fetch, tanpa CDN.
// Dibangkitkan dari data/items.json + data/facts.json (6 Des 2026).
// JANGAN edit manual; ubah JSON sumber lalu jalankan ulang generator.
'use strict';

const PILAHCEPAT_ITEMS = [
  {
    "category": "organik",
    "level": 1,
    "name": "Sisa nasi",
    "name_en": "Leftover rice",
    "reason": "Sisa makanan mudah terurai secara alami dan bisa diolah jadi kompos.",
    "reason_en": "Leftover food decomposes naturally and can be turned into compost.",
    "trap": false
  },
  {
    "category": "organik",
    "level": 1,
    "name": "Kulit pisang",
    "name_en": "Banana peel",
    "reason": "Kulit buah berasal dari makhluk hidup dan cepat terurai menjadi kompos.",
    "reason_en": "Fruit peels come from living things and decompose quickly into compost.",
    "trap": false
  },
  {
    "category": "organik",
    "level": 1,
    "name": "Sisa sayur",
    "name_en": "Vegetable scraps",
    "reason": "Sisa sayuran mudah membusuk dan bisa diolah menjadi kompos.",
    "reason_en": "Vegetable scraps rot easily and can be turned into compost.",
    "trap": false
  },
  {
    "category": "organik",
    "level": 1,
    "name": "Daun kering",
    "name_en": "Dry leaves",
    "reason": "Daun gugur adalah bahan alami yang terurai dan baik untuk kompos.",
    "reason_en": "Fallen leaves are natural material that decomposes and is good for compost.",
    "trap": false
  },
  {
    "category": "organik",
    "level": 2,
    "name": "Kulit mangga",
    "name_en": "Mango peel",
    "reason": "Kulit buah mudah terurai dan bisa diolah jadi kompos.",
    "reason_en": "Fruit peel decomposes easily and can be composted.",
    "trap": false
  },
  {
    "category": "organik",
    "level": 2,
    "name": "Ampas kopi",
    "name_en": "Coffee grounds",
    "reason": "Ampas kopi berasal dari biji tanaman dan terurai secara alami.",
    "reason_en": "Coffee grounds come from plant beans and break down naturally.",
    "trap": false
  },
  {
    "category": "organik",
    "level": 2,
    "name": "Ampas teh",
    "name_en": "Used tea leaves",
    "reason": "Ampas teh adalah sisa tanaman yang mudah terurai menjadi kompos.",
    "reason_en": "Used tea leaves are plant remains that decompose easily into compost.",
    "trap": false
  },
  {
    "category": "organik",
    "level": 2,
    "name": "Kulit jagung",
    "name_en": "Corn husk",
    "reason": "Kulit jagung adalah bagian tumbuhan yang cepat membusuk dan bisa dikompos.",
    "reason_en": "Corn husks are plant matter that rots quickly and can be composted.",
    "trap": false
  },
  {
    "category": "organik",
    "level": 3,
    "name": "Cangkang telur",
    "name_en": "Eggshell",
    "reason": "Cangkang telur berasal dari makhluk hidup dan terurai, bahkan kaya kalsium untuk kompos.",
    "reason_en": "Eggshells come from a living creature and decompose; they even add calcium to compost.",
    "trap": true
  },
  {
    "category": "organik",
    "level": 3,
    "name": "Tulang ayam",
    "name_en": "Chicken bones",
    "reason": "Tulang adalah sisa makhluk hidup yang bisa terurai, walau lebih lambat dari sisa makanan lain.",
    "reason_en": "Bones are remains of a living creature and can decompose, though slower than other food waste.",
    "trap": true
  },
  {
    "category": "anorganik",
    "level": 1,
    "name": "Botol plastik air mineral",
    "name_en": "Plastic water bottle",
    "reason": "Botol PET bersih adalah plastik yang diterima pengepul dan bisa didaur ulang.",
    "reason_en": "A clean PET bottle is plastic that collectors accept and can be recycled.",
    "trap": false
  },
  {
    "category": "anorganik",
    "level": 1,
    "name": "Kaleng minuman",
    "name_en": "Beverage can",
    "reason": "Kaleng aluminium mudah dilebur dan didaur ulang menjadi kaleng baru.",
    "reason_en": "Aluminium cans are easily melted down and recycled into new cans.",
    "trap": false
  },
  {
    "category": "anorganik",
    "level": 1,
    "name": "Botol kaca",
    "name_en": "Glass bottle",
    "reason": "Kaca bisa dilebur berulang kali menjadi botol baru tanpa kehilangan kualitas.",
    "reason_en": "Glass can be melted repeatedly into new bottles without losing quality.",
    "trap": false
  },
  {
    "category": "anorganik",
    "level": 1,
    "name": "Koran bekas",
    "name_en": "Old newspaper",
    "reason": "Koran adalah kertas bersih yang seratnya bisa diolah jadi kertas daur ulang.",
    "reason_en": "Newspaper is clean paper whose fibres can be processed into recycled paper.",
    "trap": false
  },
  {
    "category": "anorganik",
    "level": 1,
    "name": "Kardus bekas",
    "name_en": "Used cardboard box",
    "reason": "Kardus bersih dan kering bisa diolah ulang menjadi kertas dan kardus baru.",
    "reason_en": "Clean, dry cardboard can be reprocessed into new paper and cardboard.",
    "trap": false
  },
  {
    "category": "anorganik",
    "level": 2,
    "name": "Kertas HVS bekas",
    "name_en": "Used office paper",
    "reason": "Kertas HVS bekas yang masih bersih bisa didaur ulang menjadi kertas baru.",
    "reason_en": "Used office paper that is still clean can be recycled into new paper.",
    "trap": false
  },
  {
    "category": "anorganik",
    "level": 2,
    "name": "Kaleng susu bekas",
    "name_en": "Used milk tin",
    "reason": "Kaleng logam bisa dilebur dan didaur ulang menjadi produk logam baru.",
    "reason_en": "Metal tins can be melted down and recycled into new metal products.",
    "trap": false
  },
  {
    "category": "anorganik",
    "level": 2,
    "name": "Botol sampo plastik",
    "name_en": "Plastic shampoo bottle",
    "reason": "Botol plastik keras yang sudah kosong dan bersih diterima untuk didaur ulang.",
    "reason_en": "Empty, clean rigid plastic bottles are accepted for recycling.",
    "trap": false
  },
  {
    "category": "anorganik",
    "level": 2,
    "name": "Ember plastik bekas",
    "name_en": "Used plastic bucket",
    "reason": "Plastik keras seperti ember masih bernilai dan bisa dicacah lalu didaur ulang.",
    "reason_en": "Rigid plastic like a bucket still has value and can be shredded and recycled.",
    "trap": false
  },
  {
    "category": "anorganik",
    "level": 3,
    "name": "Gelas plastik bersih",
    "name_en": "Clean plastic cup",
    "reason": "Gelas plastik yang bersih dan kering diterima pengepul untuk didaur ulang, bukan sampah residu.",
    "reason_en": "Clean, dry plastic cups are accepted by collectors for recycling, not residual waste.",
    "trap": true
  },
  {
    "category": "b3",
    "level": 2,
    "name": "Baterai AA bekas",
    "name_en": "Used AA battery",
    "reason": "Baterai mengandung logam berat dan bahan kimia beracun yang mencemari tanah dan air.",
    "reason_en": "Batteries contain heavy metals and toxic chemicals that pollute soil and water.",
    "trap": true
  },
  {
    "category": "b3",
    "level": 2,
    "name": "Aki motor bekas",
    "name_en": "Used motorcycle battery",
    "reason": "Aki mengandung asam sulfat dan timbal yang sangat berbahaya bagi lingkungan.",
    "reason_en": "Vehicle batteries contain sulfuric acid and lead, which are highly hazardous to the environment.",
    "trap": false
  },
  {
    "category": "b3",
    "level": 3,
    "name": "Lampu neon bekas",
    "name_en": "Used fluorescent lamp",
    "reason": "Lampu neon mengandung merkuri, logam berat beracun, sehingga bukan kaca biasa.",
    "reason_en": "Fluorescent lamps contain mercury, a toxic heavy metal, so they are not ordinary glass.",
    "trap": true
  },
  {
    "category": "b3",
    "level": 3,
    "name": "Obat kedaluwarsa",
    "name_en": "Expired medicine",
    "reason": "Obat kedaluwarsa mengandung zat kimia aktif yang berbahaya bila bercampur sampah biasa.",
    "reason_en": "Expired medicines contain active chemicals that are hazardous if mixed with ordinary waste.",
    "trap": true
  },
  {
    "category": "b3",
    "level": 3,
    "name": "Kemasan pestisida bekas",
    "name_en": "Used pesticide packaging",
    "reason": "Sisa pestisida dan kemasannya mengandung racun yang mencemari tanah dan air.",
    "reason_en": "Pesticide residues and their packaging contain poisons that contaminate soil and water.",
    "trap": true
  },
  {
    "category": "b3",
    "level": 4,
    "name": "Kaleng cat bekas",
    "name_en": "Used paint can",
    "reason": "Sisa cat mengandung pelarut, timbal, dan merkuri, jadi kalengnya bukan kaleng logam biasa.",
    "reason_en": "Leftover paint contains solvents, lead and mercury, so the can is not ordinary scrap metal.",
    "trap": true
  },
  {
    "category": "b3",
    "level": 4,
    "name": "Ponsel rusak",
    "name_en": "Broken mobile phone",
    "reason": "Limbah elektronik mengandung logam berat dan baterai litium yang wajib ditangani khusus.",
    "reason_en": "Electronic waste contains heavy metals and lithium batteries that require special handling.",
    "trap": true
  },
  {
    "category": "b3",
    "level": 4,
    "name": "Charger rusak",
    "name_en": "Broken charger",
    "reason": "Charger dan kabel rusak adalah limbah elektronik yang mengandung logam berat.",
    "reason_en": "Broken chargers and cables are electronic waste containing heavy metals.",
    "trap": true
  },
  {
    "category": "b3",
    "level": 5,
    "name": "Botol pemutih pakaian bekas",
    "name_en": "Used bleach bottle",
    "reason": "Sisa pemutih bersifat korosif dan beracun, jadi botolnya bukan plastik daur ulang biasa.",
    "reason_en": "Bleach residue is corrosive and toxic, so the bottle is not ordinary recyclable plastic.",
    "trap": true
  },
  {
    "category": "b3",
    "level": 5,
    "name": "Termometer air raksa bekas",
    "name_en": "Used mercury thermometer",
    "reason": "Termometer air raksa mengandung merkuri murni yang sangat beracun bila pecah.",
    "reason_en": "A mercury thermometer contains pure mercury, which is highly toxic if broken.",
    "trap": true
  },
  {
    "category": "residu",
    "level": 1,
    "name": "Popok sekali pakai",
    "name_en": "Disposable diaper",
    "reason": "Popok terbuat dari campuran plastik dan serat yang tidak bisa dipisahkan untuk didaur ulang.",
    "reason_en": "Diapers are made of mixed plastic and fibres that cannot be separated for recycling.",
    "trap": false
  },
  {
    "category": "residu",
    "level": 2,
    "name": "Puntung rokok",
    "name_en": "Cigarette butt",
    "reason": "Puntung rokok mengandung filter plastik dan racun, tidak bisa didaur ulang.",
    "reason_en": "Cigarette butts contain a plastic filter and toxins, and cannot be recycled.",
    "trap": false
  },
  {
    "category": "residu",
    "level": 2,
    "name": "Tisu bekas",
    "name_en": "Used tissue",
    "reason": "Tisu bekas sudah kotor dan seratnya terlalu pendek untuk diolah jadi kertas baru.",
    "reason_en": "Used tissue is dirty and its fibres are too short to be made into new paper.",
    "trap": false
  },
  {
    "category": "residu",
    "level": 2,
    "name": "Styrofoam bekas makanan",
    "name_en": "Used styrofoam food container",
    "reason": "Styrofoam (PS kode 6) ringan dan sering kotor, hampir tidak ada pengepul reguler yang menerimanya.",
    "reason_en": "Styrofoam (PS code 6) is light and often dirty, and almost no regular collectors accept it.",
    "trap": true
  },
  {
    "category": "residu",
    "level": 3,
    "name": "Sedotan plastik",
    "name_en": "Plastic straw",
    "reason": "Sedotan terlalu kecil sehingga lolos dari mesin sortir dan tidak bisa didaur ulang.",
    "reason_en": "Straws are too small, so they slip through sorting machines and cannot be recycled.",
    "trap": true
  },
  {
    "category": "residu",
    "level": 3,
    "name": "Gelas kertas",
    "name_en": "Paper cup",
    "reason": "Gelas kertas dilapisi plastik tipis di dalamnya, sehingga serat kertasnya tidak bisa dipisahkan untuk didaur ulang.",
    "reason_en": "Paper cups are lined with thin plastic inside, so the paper fibres cannot be separated for recycling.",
    "trap": true
  },
  {
    "category": "residu",
    "level": 3,
    "name": "Masker sekali pakai",
    "name_en": "Disposable face mask",
    "reason": "Masker terbuat dari campuran serat plastik dan tergolong APD yang tidak bisa didaur ulang.",
    "reason_en": "Masks are made of mixed plastic fibres and count as PPE that cannot be recycled.",
    "trap": true
  },
  {
    "category": "residu",
    "level": 4,
    "name": "Sachet kopi instan",
    "name_en": "Instant coffee sachet",
    "reason": "Sachet adalah kemasan multilapis plastik dan aluminium yang tidak bisa dipisahkan untuk didaur ulang.",
    "reason_en": "Sachets are multilayer plastic-and-aluminium packaging that cannot be separated for recycling.",
    "trap": true
  },
  {
    "category": "residu",
    "level": 5,
    "name": "Struk belanja",
    "name_en": "Shopping receipt",
    "reason": "Struk dicetak di kertas termal berlapis BPA/BPS yang mengontaminasi proses daur ulang kertas.",
    "reason_en": "Receipts are printed on thermal paper coated with BPA/BPS, which contaminates paper recycling.",
    "trap": true
  },
  {
    "category": "residu",
    "level": 5,
    "name": "Kotak pizza berminyak",
    "name_en": "Greasy pizza box",
    "reason": "Kardus yang sudah terserap minyak tidak bisa diolah jadi pulp karena lemak menolak air dan merusak serat.",
    "reason_en": "Cardboard soaked in grease cannot be pulped because the fat repels water and damages the fibres.",
    "trap": true
  }
];

const PILAHCEPAT_FACTS = [
  {
    "fact": "Indonesia menghasilkan sekitar 64 juta ton sampah per tahun.",
    "fact_en": "Indonesia generates around 64 million tonnes of waste per year.",
    "source": "Kementerian Lingkungan Hidup dan Kehutanan (KLHK), dikutip Periskop — https://periskop.id/artikel/20251010/64-juta-ton-per-tahun-potret-krisis-dan-harapan-pengelolaan-sampah-indonesia"
  },
  {
    "fact": "Sisa makanan adalah jenis sampah terbanyak di Indonesia, sekitar 40% dari total timbulan sampah nasional.",
    "fact_en": "Food waste is the largest waste stream in Indonesia, around 40% of total national waste generation.",
    "source": "Sistem Informasi Pengelolaan Sampah Nasional (SIPSN) KLHK 2023, dikutip Batavia Pos — https://bataviapos.id/susi-susanti/gunung-es-sampah-di-ri-lemahnya-penanganan-di-hulu/"
  },
  {
    "fact": "Sekitar 75% sampah Indonesia berakhir di TPA dengan minim pengolahan dan pemanfaatan.",
    "fact_en": "Around 75% of Indonesia's waste ends up in landfills with minimal processing or recovery.",
    "source": "SIPSN 2025, dikutip Universitas Gadjah Mada (pidato pengukuhan Prof. Rochim Bakti Cahyono, 12 Agu 2026) — https://ugm.ac.id/id/berita/75-sampah-berakhir-di-tpa-potensial-diolah-jadi-energi/"
  },
  {
    "fact": "Menurut studi Jambeck dkk. (2015, jurnal Science), Indonesia adalah penyumbang sampah plastik ke laut terbesar kedua di dunia, sekitar 0,48–1,29 juta ton per tahun.",
    "fact_en": "According to Jambeck et al. (2015, Science), Indonesia is the world's second-largest contributor of plastic waste to the ocean, around 0.48–1.29 million tonnes per year.",
    "source": "Jambeck et al. (2015), 'Plastic waste inputs from land into the ocean', Science 347(6223):768–771, DOI: 10.1126/science.1260352; juga dikutip Kemenko Maritim — https://maritim.go.id:443/detail/indonesia-bukan-lagi-penyumbang-sampah-plastik-terbesar-di-laut"
  },
  {
    "fact": "Sampah plastik mencapai sekitar 17% dari total timbulan sampah nasional, atau sekitar 11,6 juta ton pada tahun 2021.",
    "fact_en": "Plastic waste accounts for around 17% of total national waste generation, about 11.6 million tonnes in 2021.",
    "source": "KLHK (Dirjen PSLB3 Rosa Vivien Ratnawati, 2021), dikutip Pusat Studi Lingkungan Hidup UGM — https://pslh.ugm.ac.id/menyongsong-perjanjian-internasional-mengatasi-pencemaran-plastik/"
  }
];

const PILAHCEPAT_CATEGORIES = ['organik', 'anorganik', 'b3', 'residu'];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PILAHCEPAT_ITEMS, PILAHCEPAT_FACTS, PILAHCEPAT_CATEGORIES };
}
