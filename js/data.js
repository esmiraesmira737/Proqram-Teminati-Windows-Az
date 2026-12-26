window.APP_DATA = {
  modules: [
    {
      id: "dashboard",
      title: "Əsas səhifə (İcmal)",
      shortTitle: "Əsas səhifə",
      breadcrumb: "İcmal və Yol Xəritəsi",
      trackable: false,
      description: "Mövzu üzrə ümumi xəritə, irəliləyiş və sürətli keçidlər."
    },
    {
      id: "software",
      title: "Proqram Təminatının (PT) Təsnifatı",
      shortTitle: "PT Təsnifatı",
      breadcrumb: "Nəzəriyyə • Modul 1",
      trackable: true,
      description: "Sistem, Tətbiqi və İnstrumental PT, drayver, utilit, əməliyyat örtüyü və translyatorlar."
    },
    {
      id: "windows-basics",
      title: "Windows ƏS: Əsas Anlayışlar və Obyektlər",
      shortTitle: "Windows Əsasları",
      breadcrumb: "Nəzəriyyə • Modul 2",
      trackable: true,
      description: "İş masası, fayl sistemi, faylın tam yolu, genişlənmələr, qovluq və qısayol (yarlık)."
    },
    {
      id: "windows-ui",
      title: "Windows Pəncərələrinin Quruluşu",
      shortTitle: "Pəncərə Quruluşu",
      breadcrumb: "İnteraktiv Simulyator • Modul 3",
      trackable: true,
      description: "Bələdçi (File Explorer) pəncərəsinin elementləri və dialoq pəncərələrinin komponentləri."
    },
    {
      id: "shortcuts",
      title: "Klaviatura Qısa Yolları Məşqçisi",
      shortTitle: "Qısa Yollar",
      breadcrumb: "Məşqçi • Modul 4",
      trackable: true,
      description: "DİM imtahanında ən çox düşən Windows klaviatura kombinasiyaları, kartlar və test rejimi."
    },
    {
      id: "labs",
      title: "İnteraktiv Praktiki Laboratoriya",
      shortTitle: "Praktiki Lab",
      breadcrumb: "Təcrübə • Modul 5",
      trackable: true,
      description: "PT təsnifatı üzrə sürüklə-burax tapşırığı və Windows fayl adı yoxlayıcısı."
    },
    {
      id: "quiz",
      title: "DİM Tipli Testlər (Özünü Yoxlama)",
      shortTitle: "DİM Testləri",
      breadcrumb: "Sınaq İmtahanı • Modul 6",
      trackable: true,
      description: "22 ədəd DİM standartlarına uyğun test tapşırığı, vaxtölçən və ətraflı izahlar."
    }
  ],

  ptTree: [
    {
      id: "system",
      title: "1. Sistem Proqram Təminatı",
      badge: "Sistem PT",
      summary: "Kompüterin aparat hissəsinin işini idarə edir, tətbiqi proqramlar üçün mühit yaradır və xidməti əməliyyatları yerinə yetirir.",
      subgroups: [
        {
          name: "Baza (Əsas) PT",
          items: [
            "Əməliyyat sistemləri (OS): Windows 10/11, Linux, macOS, Android, iOS, MS-DOS",
            "Əməliyyat örtükləri: Norton Commander (NC), FAR Manager, Total Commander, Volkov Commander",
            "Şəbəkə əməliyyat sistemləri: Windows Server, Novell NetWare, Linux Server"
          ]
        },
        {
          name: "Servis (Xidməti) PT",
          items: [
            "Antiviruslar: Kaspersky, Avast, ESET NOD32, Windows Defender, Dr.Web",
            "Arxivatorlar: WinRAR, 7-Zip, WinZip",
            "Disk xidməti utilitləri: Disk Defragmenter (fraqmentasiyanı aradan qaldırır), ScanDisk / CHKDSK (disk səhvlərini yoxlayır)",
            "Drayverlər (Driver): xarici qurğularla (printer, skaner, videokart) ƏS arasında əlaqə yaradır",
            "Ehtiyat nüsxə (Backup) və diaqnostika proqramları: CCleaner, AIDA64, Acronis"
          ]
        }
      ]
    },
    {
      id: "application",
      title: "2. Tətbiqi Proqram Təminatı",
      badge: "Tətbiqi PT",
      summary: "İstifadəçinin konkret məsələlərini (mətn yazmaq, hesablama aparmaq, şəkil çəkmək, internetə girmək) həll etmək üçündür.",
      subgroups: [
        {
          name: "Ümumi təyinatlı tətbiqi proqramlar",
          items: [
            "Mətn redaktorları və prosessorları: Notepad, WordPad, MS Word, LibreOffice Writer",
            "Cədvəl prosessorları: MS Excel, LibreOffice Calc, Google Sheets",
            "Təqdimat proqramları: MS PowerPoint, Keynote, Prezi",
            "Verilənlər Bazası İdarəetmə Sistemləri (VBİS): MS Access, Oracle, MySQL, FoxPro",
            "Qrafik redaktorlar: Paint, Adobe Photoshop (rastr), CorelDRAW, Adobe Illustrator (vektor)"
          ]
        },
        {
          name: "Xüsusi və şəbəkə təyinatlı proqramlar",
          items: [
            "Üsul yönlü proqramlar: riyazi-iqtisadi üsullarla məsələ həlli (MathCAD, MATLAB, Mathematica)",
            "Problem yönlü proqramlar: mühasibatlıq (1C), layihələndirmə (AutoCAD), tibb və s. sahələr",
            "Qlobal kompüter şəbəkələri üçün proqramlar (Brauzerlər): Google Chrome, Mozilla Firefox, Microsoft Edge, Safari"
          ]
        }
      ]
    },
    {
      id: "instrumental",
      title: "3. İnstrumental Proqram Təminatı",
      badge: "İnstrumental PT",
      summary: "Yeni proqramlar (sistem və tətbiqi PT) yaratmaq üçün nəzərdə tutulmuş proqramlaşdırma alətləridir.",
      subgroups: [
        {
          name: "Proqramlaşdırma dilləri və mühitləri",
          items: [
            "Aşağı səviyyəli dillər: Maşın kodu, Assembler",
            "Yuxarı səviyyəli dillər: Python, C++, C#, Java, Pascal, JavaScript, Delphi",
            "İnteqrasiya olunmuş mühitlər (IDE): Visual Studio, PyCharm, Code::Blocks, IDLE"
          ]
        },
        {
          name: "Translyatorlar (Tərcüməçilər)",
          items: [
            "Kompilyator: Bütün mətni əvvəlcədən yoxlayıb maşın koduna çevirir və icra olunan fayl yaradır",
            "İnterpretator: Proqramı sətir-sətir oxuyub dərhal tərcümə və icra edir"
          ]
        }
      ]
    }
  ],

  ptComparisons: {
    driverVsUtility: {
      title: "Drayver vs Utilit",
      leftName: "Drayver (Driver)",
      rightName: "Utilit (Utility)",
      rows: [
        ["Əsas vəzifəsi", "Aparat qurğusu (printer, səs kartı, siçan) ilə ƏS arasında əlaqə yaradır.", "Kompüterə və fayllara texniki xidmət göstərir (təmizləmə, sıxma, qoruma)."],
        ["Qəbul etdiyi obyekt", "Qurğuların siqnallarını və əmrlərini idarə edir.", "Faylları, diskləri və əməliyyat sisteminin parametrlərini idarə edir."],
        ["Nümunələr", "NVIDIA GeForce Driver, HP Printer Driver, Realtek Audio", "WinRAR, Avast Antivirus, Disk Defragmenter, ScanDisk, CCleaner"]
      ]
    },
    osVsShell: {
      title: "Əməliyyat Sistemi (ƏS) vs Əməliyyat Örtüyü",
      leftName: "Əməliyyat Sistemi (OS)",
      rightName: "Əməliyyat Örtüyü (Shell)",
      rows: [
        ["Mahiyyəti", "Kompüterin bütün resurslarını (prosessor, yaddaş, qurğular) idarə edən əsas baza proqramıdır.", "ƏS-nin üzərində işləyərək istifadəçi interfeysini rahatlaşdıran əlavə proqramdır."],
        ["Müstəqilliyi", "Müstəqil işləyir; ƏS olmadan kompüterdə proqramlar işləyə bilməz.", "ƏS olmadan işləyə bilməz; əsasən fayllarla rahat işləmək üçündür."],
        ["Nümunələr", "Windows 11, MS-DOS, Linux, macOS", "Norton Commander (NC), FAR Manager, Total Commander, Volkov Commander"]
      ]
    },
    compilerVsInterpreter: {
      title: "Kompilyator vs İnterpretator",
      leftName: "Kompilyator",
      rightName: "İnterpretator",
      rows: [
        ["Tərcümə üsulu", "Proqramın bütün ilkin kodunu birdəfəlik maşın koduna çevirir.", "Proqramı sətir-sətir (operator-operator) tərcümə edib dərhal icra edir."],
        ["İcra faylı", "Müstəqil icra olunan fayl (məs. .exe) yaradır.", "Müstəqil icra faylı yaratmır, hər dəfə translyator tələb olunur."],
        ["İcra sürəti", "Tərcümədən sonra icra çox sürətlidir.", "Hər sətir yenidən tərcümə edildiyi üçün icra nisbətən yavaşdır."],
        ["Xətaların tapılması", "Bütün proqramdakı sintaksis xətaları siyahı şəklində sonda bildirir.", "İlk xətaya rast gəldiyi sətirdə dayanır."],
        ["Nümunə dillər", "C, C++, Pascal, Go", "Python, JavaScript, PHP, BASIC"]
      ]
    }
  },

  desktopElements: [
    {
      id: "this-pc",
      label: "Bu kompüter",
      type: "Sistem qovluğu",
      isShortcut: false,
      desc: "Disk qurğularına (C:, D:), şəbəkə yerlərinə və əsas sistem qovluqlarına (Sənədlər, Yükləmələr) çıxış verir."
    },
    {
      id: "recycle-bin",
      label: "Zibil qutusu",
      type: "Sistem qovluğu",
      isShortcut: false,
      desc: "Delete düyməsi ilə silinmiş fayl və qovluqlar müvəqqəti burada saxlanılır; lazım olduqda bərpa edilə (Restore) və ya tam təmizlənə bilər."
    },
    {
      id: "folder-ders",
      label: "DİM Hazırlıq",
      type: "Qovluq (Folder)",
      isShortcut: false,
      desc: "Faylları və altqovluqları sistemli şəkildə saxlamaq üçün konteynerdir. Adətən genişlənməsi olmur."
    },
    {
      id: "file-konspekt",
      label: "Mövzu_1.docx",
      type: "Fayl (File)",
      isShortcut: false,
      desc: "Adı və genişlənməsi (.docx) olan konkret verilənlər toplusudur. Silindikdə məzmunu Zibil qutusuna düşür."
    },
    {
      id: "shortcut-word",
      label: "MS Word",
      type: "Qısayol (Yarlık)",
      isShortcut: true,
      desc: "Sol aşağı küncündə kiçik ox işarəsi var! Orijinal proqram və ya fayla istinaddır (.lnk). Qısayolu silmək əsas faylı SİLMİR."
    }
  ],

  taskbarElements: [
    {
      id: "start",
      label: "Başlat (Start)",
      desc: "Quraşdırılmış proqramların siyahısına, parametrlərə (Settings), istifadəçi hesabına və kompüteri söndürmə/yenidən başlatma əmrlərinə keçid menyusudur."
    },
    {
      id: "pinned",
      label: "Bərkidilmiş proqramlar",
      desc: "Tapşırıqlar panelində tez açmaq üçün saxlanılan proqram nişanları və hazırda açıq olan pəncərələrin düymələridir."
    },
    {
      id: "tray",
      label: "Bildiriş sahəsi (System Tray)",
      desc: "Tapşırıqlar panelinin sağ küncündə yerləşir: saat/tarix, klaviatura dili (AZ/EN), səs, şəbəkə statusu, batareya və fon proqramlarının ikonlarını göstərir."
    }
  ],

  fileExtensions: [
    { ext: ".docx / .doc", cat: "Mətn sənədi", prog: "Microsoft Word" },
    { ext: ".txt", cat: "Sadə mətn faylı", prog: "Notepad (Bloknot)" },
    { ext: ".rtf", cat: "Formatlaşdırılmış mətn", prog: "WordPad, MS Word" },
    { ext: ".xlsx / .xls", cat: "Elektron cədvəl", prog: "Microsoft Excel" },
    { ext: ".pptx / .ppt", cat: "Təqdimat faylı", prog: "Microsoft PowerPoint" },
    { ext: ".accdb / .mdb", cat: "Verilənlər bazası", prog: "Microsoft Access" },
    { ext: ".pdf", cat: "Portativ sənəd", prog: "Adobe Acrobat Reader, Brauzerlər" },
    { ext: ".exe / .com", cat: "İcra olunan proqram", prog: "Windows ƏS tərəfindən birbaşa işə salınır" },
    { ext: ".jpg / .png / .bmp", cat: "Rastr qrafika (Şəkil)", prog: "Paint, Photoshop, Photos" },
    { ext: ".mp3 / .wav", cat: "Səs (Audio) faylı", prog: "Media Player, VLC" },
    { ext: ".mp4 / .avi", cat: "Video faylı", prog: "Media Player, VLC" },
    { ext: ".zip / .rar / .7z", cat: "Arxiv faylı", prog: "WinRAR, 7-Zip, WinZip" },
    { ext: ".html / .htm", cat: "Veb-səhifə", prog: "Brauzerlər (Chrome, Edge)" },
    { ext: ".lnk", cat: "Qısayol (Shortcut)", prog: "Windows Bələdçisi (gizli genişlənmə)" }
  ],

  pathPresets: [
    {
      label: "Standart Sənəd Yolu",
      disk: "C:",
      folders: ["Users", "Abituriyent", "Documents"],
      fileName: "Informatika_Test",
      ext: ".docx"
    },
    {
      label: "D Diskində Cədvəl",
      disk: "D:",
      folders: ["DIM_2026", "Cedveller"],
      fileName: "Ballar",
      ext: ".xlsx"
    },
    {
      label: "Sistem Proqramı",
      disk: "C:",
      folders: ["Windows", "System32"],
      fileName: "notepad",
      ext: ".exe"
    }
  ],

  explorerHotspots: [
    {
      id: "qat",
      name: "Sürətli müraciət paneli (Quick Access Toolbar)",
      desc: "Pəncərənin sol yuxarı küncündə yerləşir. Tez-tez istifadə olunan əmrləri (Yadda saxla, Geri qaytar, Xüsusiyyətlər, Yeni qovluq) bir kliklə icra etməyə imkan verir."
    },
    {
      id: "titlebar",
      name: "Başlıq sətri (Title bar)",
      desc: "Pəncərənin ən yuxarı sətridir. Açıq olan qovluğun və ya proqramın adını göstərir. Siçanın sol düyməsi ilə tutub sürüşdürməklə pəncərənin yerini dəyişmək olur."
    },
    {
      id: "controls",
      name: "Pəncərənin idarəetmə düymələri",
      desc: "Başlıq sətrinin sağ küncündəki 3 düymədir: Bük (Minimize — tapşırıqlar panelinə endirir), Böyüt/Bərpa et (Maximize/Restore — tam ekran edir və ya əvvəlki ölçüyə qaytarır), Bağla (Close — pəncərəni/proqramı bağlayır, Alt+F4)."
    },
    {
      id: "ribbon",
      name: "Menyu sətri / Lent (Ribbon)",
      desc: "Fayl (File), Əsas (Home), Paylaş (Share), Görünüş (View) kimi vərəqlərdən ibarətdir. Kopyalama, kəsmə, ad dəyişmə, görünüş rejimlərini seçmə əmrlərini saxlayır."
    },
    {
      id: "addressbar",
      name: "Ünvan sətri (Address bar)",
      desc: "Hazırda olduğunuz qovluğun tam yolunu (məsələn, C:\\Users\\Abituriyent\\DİM) göstərir və iyerarxik keçid etməyə imkan verir."
    },
    {
      id: "searchbox",
      name: "Axtarış qutusu (Search box)",
      desc: "Cari qovluq və onun altqovluqları daxilində ad və ya genişlənməyə görə fayl/qovluq axtarışı aparır (F3 və ya Ctrl+F)."
    },
    {
      id: "navpane",
      name: "Naviqasiya paneli (Navigation pane)",
      desc: "Sol tərəfdə yerləşir. Kompüterdəki qovluqların və disklərin ağacvari (iyerarxik) strukturunu göstərir, bölmələr arasında sürətli keçid təmin edir."
    },
    {
      id: "workarea",
      name: "İş sahəsi (Work area)",
      desc: "Pəncərənin mərkəzi və ən böyük hissəsidir. Cari qovluğun içindəki faylları və altqovluqları əks etdirir."
    },
    {
      id: "scrollbar",
      name: "Fırlatma zolağı (Scrollbar)",
      desc: "İş sahəsindəki obyektlər pəncərəyə sığmadıqda məzmunu şaquli (yuxarı-aşağı) və ya üfüqi (sola-sağa) sürüşdürmək üçündür."
    },
    {
      id: "statusbar",
      name: "Vəziyyət sətri (Status bar)",
      desc: "Pəncərənin ən aşağı sətridir. Qovluqdakı ümumi elementlərin sayını, seçilmiş elementlərin sayını və həcmini göstərir."
    }
  ],

  shortcuts: [
    { keys: ["Ctrl", "C"], combo: "Ctrl+C", cat: "Ümumi", desc: "Seçilmiş obyekti (mətni, faylı) mübadilə buferinə kopyalayır (Copy)." },
    { keys: ["Ctrl", "X"], combo: "Ctrl+X", cat: "Ümumi", desc: "Seçilmiş obyekti kəsib mübadilə buferinə köçürür (Cut)." },
    { keys: ["Ctrl", "V"], combo: "Ctrl+V", cat: "Ümumi", desc: "Mübadilə buferindəki obyekti əlavə edir / yapışdırır (Paste)." },
    { keys: ["Ctrl", "Z"], combo: "Ctrl+Z", cat: "Ümumi", desc: "Sonuncu əməliyyatı ləğv edir / geri qaytarır (Undo)." },
    { keys: ["Ctrl", "Y"], combo: "Ctrl+Y", cat: "Ümumi", desc: "Ləğv edilmiş əməliyyatı təkrarlayır (Redo)." },
    { keys: ["Ctrl", "A"], combo: "Ctrl+A", cat: "Ümumi", desc: "Cari sahədəki bütün obyektləri və ya mətni seçir (Select All)." },
    { keys: ["Ctrl", "S"], combo: "Ctrl+S", cat: "Ümumi", desc: "Aktiv sənədi yadda saxlayır (Save)." },
    { keys: ["Ctrl", "P"], combo: "Ctrl+P", cat: "Ümumi", desc: "Çap (Print) dialoq pəncərəsini açır." },
    { keys: ["Ctrl", "F"], combo: "Ctrl+F", cat: "Ümumi", desc: "Sənəd və ya pəncərə daxilində axtarışı (Find) açır." },

    { keys: ["Delete"], combo: "Delete", cat: "Fayl və Obyekt", desc: "Seçilmiş fayl və ya qovluğu Zibil qutusuna (Recycle Bin) göndərir." },
    { keys: ["Shift", "Delete"], combo: "Shift+Delete", cat: "Fayl və Obyekt", desc: "Faylı Zibil qutusuna göndərmədən həmişəlik (birbaşa) silir." },
    { keys: ["F2"], combo: "F2", cat: "Fayl və Obyekt", desc: "Seçilmiş fayl və ya qovluğun adını dəyişdirir (Rename)." },
    { keys: ["Alt", "Enter"], combo: "Alt+Enter", cat: "Fayl və Obyekt", desc: "Seçilmiş obyektin Xüsusiyyətlər (Properties) pəncərəsini açır." },
    { keys: ["Ctrl", "Shift", "N"], combo: "Ctrl+Shift+N", cat: "Fayl və Obyekt", desc: "Bələdçidə və ya iş masasında yeni qovluq (New Folder) yaradır." },

    { keys: ["Alt", "Tab"], combo: "Alt+Tab", cat: "Pəncərə və Sistem", desc: "Açıq olan proqram pəncərələri arasında sürətli keçid edir." },
    { keys: ["Alt", "F4"], combo: "Alt+F4", cat: "Pəncərə və Sistem", desc: "Aktiv pəncərəni və ya proqramı bağlayır (iş masasında isə kompüteri söndürmə pəncərəsini açır)." },
    { keys: ["Win", "D"], combo: "Win+D", cat: "Pəncərə və Sistem", desc: "Bütün pəncərələri bükərək İş masasını (Desktop) göstərir." },
    { keys: ["Win", "E"], combo: "Win+E", cat: "Pəncərə və Sistem", desc: "Fayl Bələdçisini (File Explorer) açır." },
    { keys: ["Win", "L"], combo: "Win+L", cat: "Pəncərə və Sistem", desc: "Kompüterin ekranını kilidləyir (Lock)." },
    { keys: ["Win", "R"], combo: "Win+R", cat: "Pəncərə və Sistem", desc: "İcra et (Run) dialoq pəncərəsini açır." },
    { keys: ["Ctrl", "Shift", "Esc"], combo: "Ctrl+Shift+Esc", cat: "Pəncərə və Sistem", desc: "Tapşırıq Menecerini (Task Manager) birbaşa açır." },
    { keys: ["Win", "Shift", "S"], combo: "Win+Shift+S", cat: "Pəncərə və Sistem", desc: "Ekranın seçilmiş hissəsinin şəklini çəkir (Snipping Tool)." }
  ],

  shortcutChallenges: [
    { prompt: "Faylı Zibil qutusuna göndərmədən həmişəlik silmək üçün hansı düymələri sıxmaq lazımdır?", answer: ["Shift", "Delete"] },
    { prompt: "Seçilmiş fayl və ya qovluğun adını dəyişdirmək (Rename) üçün hansı düymə sıxılır?", answer: ["F2"] },
    { prompt: "Yeni qovluq (New Folder) yaratmaq üçün hansı kombinasiya istifadə olunur?", answer: ["Ctrl", "Shift", "N"] },
    { prompt: "Tapşırıq Menecerini (Task Manager) birbaşa açmaq üçün hansı düymələr sıxılır?", answer: ["Ctrl", "Shift", "Esc"] },
    { prompt: "Seçilmiş obyektin Xüsusiyyətlər (Properties) pəncərəsini açmaq üçün hansı kombinasiya lazımdır?", answer: ["Alt", "Enter"] },
    { prompt: "Bütün pəncərələri büküb dərhal İş masasına (Desktop) baxmaq üçün hansı düymələr sıxılır?", answer: ["Win", "D"] },
    { prompt: "Aktiv pəncərəni və ya proqramı bağlamaq üçün hansı kombinasiya istifadə olunur?", answer: ["Alt", "F4"] },
    { prompt: "Fayl Bələdçisini (File Explorer) açmaq üçün hansı düymələr sıxılır?", answer: ["Win", "E"] }
  ],

  labSoftwareItems: [
    { id: "sw1", name: "Windows 11", bucket: "sys-base" },
    { id: "sw2", name: "Norton Commander", bucket: "sys-base" },
    { id: "sw3", name: "Linux Ubuntu", bucket: "sys-base" },
    { id: "sw4", name: "MS-DOS", bucket: "sys-base" },
    { id: "sw5", name: "WinRAR", bucket: "sys-service" },
    { id: "sw6", name: "Avast Antivirus", bucket: "sys-service" },
    { id: "sw7", name: "Disk Defragmenter", bucket: "sys-service" },
    { id: "sw8", name: "7-Zip", bucket: "sys-service" },
    { id: "sw9", name: "CCleaner", bucket: "sys-service" },
    { id: "sw10", name: "Printer Drayveri", bucket: "sys-service" },
    { id: "sw11", name: "MS Excel", bucket: "app" },
    { id: "sw12", name: "Google Chrome", bucket: "app" },
    { id: "sw13", name: "Adobe Photoshop", bucket: "app" },
    { id: "sw14", name: "1C Mühasibatlıq", bucket: "app" },
    { id: "sw15", name: "Python (IDLE)", bucket: "inst" },
    { id: "sw16", name: "PascalABC", bucket: "inst" },
    { id: "sw17", name: "C++ Kompilyatoru", bucket: "inst" }
  ],

  quizQuestions: [
    {
      id: 1,
      topic: "PT Təsnifatı",
      question: "Aşağıdakılardan hansı Sistem proqram təminatının Baza (Əsas) hissəsinə aiddir?",
      options: ["WinRAR", "Norton Commander", "MS Excel", "Adobe Photoshop"],
      correct: 1,
      izah: "Norton Commander əməliyyat örtüyüdür və əməliyyat sistemləri ilə birlikdə Sistem PT-nin Baza (Əsas) hissəsinə daxildir."
    },
    {
      id: 2,
      topic: "PT Təsnifatı",
      question: "Kompüterə yeni qoşulan printerin əməliyyat sistemi ilə düzgün işləməsini hansı proqram təmin edir?",
      options: ["Arxivator", "Drayver", "Translyator", "Brauzer"],
      correct: 1,
      izah: "Drayver (Driver) — xarici qurğularla əməliyyat sistemi arasında əlaqəni təmin edən xidməti (servis) proqramdır."
    },
    {
      id: 3,
      topic: "PT Təsnifatı",
      question: "Proqramın ilkin kodunu sətir-sətir oxuyub dərhal tərcümə və icra edən translyator necə adlanır?",
      options: ["Kompilyator", "İnterpretator", "Arxivator", "Defraqmentator"],
      correct: 1,
      izah: "İnterpretator proqramı sətir-sətir tərcümə edib icra edir; kompilyator isə bütün kodu əvvəlcədən tam çevirib icra faylı yaradır."
    },
    {
      id: 4,
      topic: "PT Təsnifatı",
      question: "Verilmiş proqramlardan hansı İnstrumental proqram təminatına (proqramlaşdırma sistemlərinə) daxildir?",
      options: ["Google Chrome", "MS Access", "Python", "Kaspersky"],
      correct: 2,
      izah: "Python yeni proqramlar yaratmaq üçün istifadə olunan proqramlaşdırma dili (İnstrumental PT) hesab olunur."
    },
    {
      id: 5,
      topic: "PT Təsnifatı",
      question: "Diskdə səpələnmiş fayl hissələrini birləşdirərək diskin işini sürətləndirən utilit hansıdır?",
      options: ["ScanDisk", "Disk Defragmenter", "7-Zip", "FAR Manager"],
      correct: 1,
      izah: "Disk Defragmenter diskdəki fraqmentasiyanı aradan qaldırır, fayl hissələrini ardıcıl yerləşdirir."
    },
    {
      id: 6,
      topic: "PT Təsnifatı",
      question: "MS Word, MS Excel, MS PowerPoint və Adobe Photoshop ümumilikdə hansı proqram təminatı qrupuna aiddir?",
      options: ["Servis PT", "Baza PT", "Tətbiqi PT", "İnstrumental PT"],
      correct: 2,
      izah: "İstifadəçinin konkret məsələlərini (mətn, cədvəl, təqdimat, qrafika) həll edən proqramlar Tətbiqi PT-yə daxildir."
    },
    {
      id: 7,
      topic: "Windows Fayl Sistemi",
      question: "Windows əməliyyat sistemində fayl və qovluq adlarında hansı simvolların istifadəsi QADAĞANDIR?",
      options: ["_ - . !", "\\ / : * ? \" < > |", "+ = ( ) [ ]", "@ # $ % &"],
      correct: 1,
      izah: "Windows-da fayl və qovluq adlarında 9 simvoldan istifadə qadağandır: \\ / : * ? \" < > |"
    },
    {
      id: 8,
      topic: "Windows Fayl Sistemi",
      question: "Aşağıdakı fayl adlarından hansı Windows əməliyyat sistemində DÜZGÜN deyil?",
      options: ["Sinaq_2026.docx", "DİM-test(1).pdf", "Hesabat:May.xlsx", "Qeyd.txt"],
      correct: 2,
      izah: "'Hesabat:May.xlsx' adında qadağan olunmuş ':' (iki nöqtə) simvolu işlənmişdir."
    },
    {
      id: 9,
      topic: "Windows Fayl Sistemi",
      question: "Windows-da faylın tam yolu D:\\Məktəb\\11A\\İnformatika.pptx kimidir. Burada '11A' nəyi bildirir?",
      options: ["Məntiqi diskin adını", "Faylın genişlənməsini", "Altqovluğun adını", "Faylın tipini"],
      correct: 2,
      izah: "D: məntiqi disk, Məktəb əsas qovluq, 11A onun içindəki altqovluq, İnformatika isə faylın adıdır."
    },
    {
      id: 10,
      topic: "Windows Obyektləri",
      question: "İş masasında üzərində kiçik ox işarəsi olan 'Word' qısayolunu (yarlıkını) Zibil qutusuna atıb silsək nə baş verər?",
      options: [
        "MS Word proqramı kompüterdən tamamilə silinər",
        "Yalnız qısayol silinər, əsas proqram faylı yerində qalar",
        "Bütün .docx sənədləri açılmaz",
        "Windows yenidən yüklənər"
      ],
      correct: 1,
      izah: "Qısayol (.lnk) yalnız əsas obyektə aparan istinaddır. Onu silmək orijinal proqramı və ya faylı silmir."
    },
    {
      id: 11,
      topic: "Fayl Genişlənmələri",
      question: "Hansı fayl genişlənməsi icra olunan proqram faylına məxsusdur?",
      options: [".txt", ".xlsx", ".exe", ".pptx"],
      correct: 2,
      izah: ".exe (executable) birbaşa icra olunan proqram faylının genişlənməsidir."
    },
    {
      id: 12,
      topic: "Fayl Genişlənmələri",
      question: "Aşağıdakı uyğunluqlardan hansı SƏHVDİR?",
      options: [
        ".xlsx — elektron cədvəl",
        ".rar — arxiv faylı",
        ".accdb — verilənlər bazası",
        ".mp3 — mətn sənədi"
      ],
      correct: 3,
      izah: ".mp3 səs (audio) faylının genişlənməsidir, mətn sənədi deyil."
    },
    {
      id: 13,
      topic: "Windows Pəncərələri",
      question: "Bələdçi (File Explorer) pəncərəsində cari qovluqdakı obyektlərin sayını və seçilmiş faylın ölçüsünü hansı element göstərir?",
      options: ["Başlıq sətri", "Ünvan sətri", "Vəziyyət sətri (Status bar)", "Naviqasiya paneli"],
      correct: 2,
      izah: "Pəncərənin ən aşağısında yerləşən Vəziyyət sətri (Status bar) elementlərin sayını və seçilmiş faylların ümumi həcmini göstərir."
    },
    {
      id: 14,
      topic: "Windows Pəncərələri",
      question: "Dialoq pəncərəsində bir neçə variantdan yalnız BİRİNİ seçməyə imkan verən element hansıdır?",
      options: [
        "Yoxlama qutusu (Check box)",
        "Çevirici / Radio düymə (Radio button)",
        "Fırlatma zolağı (Scrollbar)",
        "Vəziyyət sətri"
      ],
      correct: 1,
      izah: "Radio düymələr (dairəvi düymələr) qrup daxilində yalnız bir seçimi aktiv etməyə imkan verir; yoxlama qutusu (checkbox) isə bir neçə seçimə icazə verir."
    },
    {
      id: 15,
      topic: "Windows Pəncərələri",
      question: "Pəncərənin yuxarı sağ küncündəki 'Bük' (Minimize) düyməsini sıxdıqda pəncərə haraya yerləşdirilir?",
      options: ["Zibil qutusuna", "Tapşırıqlar panelinə (Taskbar)", "Başlat menyusuna", "Bildiriş sahəsinə"],
      correct: 1,
      izah: "Minimize düyməsi pəncərəni bağlamadan tapşırıqlar panelinə (Taskbar) bükür."
    },
    {
      id: 16,
      topic: "Klaviatura Qısa Yolları",
      question: "Faylı Zibil qutusuna göndərmədən kompüterdən həmişəlik silmək üçün hansı klaviatura kombinasiyasından istifadə edilir?",
      options: ["Ctrl + Delete", "Alt + Delete", "Shift + Delete", "Win + Delete"],
      correct: 2,
      izah: "Shift + Delete kombinasiyası fayl və qovluqları Zibil qutusunu keçərək birbaşa silir."
    },
    {
      id: 17,
      topic: "Klaviatura Qısa Yolları",
      question: "Seçilmiş fayl və ya qovluğun adını dəyişdirmək (Rename) üçün hansı funksional düymə sıxılır?",
      options: ["F1", "F2", "F4", "F5"],
      correct: 1,
      izah: "F2 düyməsi seçilmiş obyektin adını redaktə rejiminə keçirir."
    },
    {
      id: 18,
      topic: "Klaviatura Qısa Yolları",
      question: "Windows-da Tapşırıq Menecerini (Task Manager) birbaşa açmaq üçün hansı düymələr sıxılır?",
      options: ["Ctrl + Shift + Esc", "Alt + F4", "Win + D", "Ctrl + Alt + Z"],
      correct: 0,
      izah: "Ctrl + Shift + Esc kombinasiyası birbaşa Tapşırıq Menecerini (Task Manager) açır."
    },
    {
      id: 19,
      topic: "Klaviatura Qısa Yolları",
      question: "Açıq olan bütün pəncərələri bükərək dərhal İş masasını (Desktop) göstərən kombinasiya hansıdır?",
      options: ["Win + E", "Win + L", "Win + D", "Win + R"],
      correct: 2,
      izah: "Win + D (Desktop) bütün pəncərələri bükərək İş masasını göstərir, təkrar sıxdıqda geri qaytarır."
    },
    {
      id: 20,
      topic: "Windows Fayl Sistemi",
      question: "Aşağıdakılardan hansı Windows əməliyyat sistemində qorunan (rezerv olunmuş) cihaz adıdır və fayl adı kimi istifadə oluna BİLMƏZ?",
      options: ["DOC", "CON", "EXE", "BIN"],
      correct: 1,
      izah: "CON, PRN, AUX, NUL, COM1-COM9, LPT1-LPT9 Windows-da sistem tərəfindən rezerv olunmuş adlardır və fayl adı kimi verilə bilməz."
    },
    {
      id: 21,
      topic: "Klaviatura Qısa Yolları",
      question: "Seçilmiş faylın ölçüsünü, yerləşdiyi yeri və yaradılma tarixini (Xüsusiyyətlər / Properties) görmək üçün hansı kombinasiya sıxılır?",
      options: ["Ctrl + Enter", "Shift + Enter", "Alt + Enter", "Win + Enter"],
      correct: 2,
      izah: "Alt + Enter seçilmiş obyektin Xüsusiyyətlər (Properties) pəncərəsini açır."
    },
    {
      id: 22,
      topic: "PT Təsnifatı",
      question: "Uyğunluğu müəyyən edin: 1. Kompilyator  2. Drayver  3. Brauzer  |  a) Sistem PT (Servis)  b) İnstrumental PT  c) Tətbiqi PT",
      options: [
        "1-a, 2-b, 3-c",
        "1-b, 2-a, 3-c",
        "1-c, 2-a, 3-b",
        "1-b, 2-c, 3-a"
      ],
      correct: 1,
      izah: "Kompilyator — İnstrumental PT (1-b); Drayver — Sistem PT-nin servis hissəsi (2-a); Brauzer — Tətbiqi PT (3-c)."
    }
  ]
};
