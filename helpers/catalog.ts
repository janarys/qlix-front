export interface ICatalogList {
    id: number,
    slug: string,
    category_name: string,
}
export const CATALOG_LIST = [
    {
        "id": 1,
        "slug": "diagnostika",
        "category_name": "Диагностическое оборудование",
        "sub_categories": [
            {
                "id": 2,
                "slug": "ginekologiia",
                "category_name": "Акушерство и гинекология"
            },
            {
                "id": 7,
                "slug": "kardiologiia",
                "category_name": "Кардиология"
            },
            {
                "id": 12,
                "slug": "otorinolaringologiia",
                "category_name": "Оториноларингология"
            },
            {
                "id": 22,
                "slug": "oftalmologiia",
                "category_name": "Офтальмология"
            },
            {
                "id": 41,
                "slug": "rentgen-mammograf",
                "category_name": "Рентгенология и маммография"
            },
            {
                "id": 58,
                "slug": "uzi-sistemy",
                "category_name": "Ультразвуковые диагностические системы"
            },
            {
                "id": 62,
                "slug": "stomatologiia",
                "category_name": "Стоматология"
            },
            {
                "id": 65,
                "slug": "dermatoskopy",
                "category_name": "Дерматоскопы"
            }
        ]
    },
    {
        "id": 67,
        "slug": "terapevtiya",
        "category_name": "Терапевтическое оборудование",
        "sub_categories": [
            {
                "id": 68,
                "slug": "fiziology",
                "category_name": "Физиооборудование"
            },
            {
                "id": 88,
                "slug": "neonatalnoe",
                "category_name": "Неонатальное оборудование"
            },
            {
                "id": 95,
                "slug": "efferentnaia",
                "category_name": "Эфферентная терапия"
            }
        ]
    },
    {
        "id": 97,
        "slug": "anesteziia-i-reanimaciia",
        "category_name": "Анестезия и реанимация",
        "sub_categories": [
            {
                "id": 99,
                "slug": "ventiliacia-legkix",
                "category_name": "Аппараты искусственной вентиляции легких"
            },
            {
                "id": 100,
                "slug": "defibrilliatory",
                "category_name": "Дефибрилляторы"
            },
            {
                "id": 101,
                "slug": "infuzionnye-nasosy",
                "category_name": "Инфузионные и шприцевые насосы"
            },
            {
                "id": 102,
                "slug": "laringoskopy",
                "category_name": "Ларингоскопы"
            },
            {
                "id": 103,
                "slug": "narkozno-dyxatelnye",
                "category_name": "Наркозно-дыхательные аппараты"
            },
            {
                "id": 104,
                "slug": "prikrovatnye-monitory",
                "category_name": "Прикроватные мониторы"
            },
            {
                "id": 105,
                "slug": "pulsoksimetry",
                "category_name": "Пульсоксиметры"
            },
            {
                "id": 106,
                "slug": "stoiki",
                "category_name": "Стойки инфузионные"
            },
            {
                "id": 107,
                "slug": "cemodan-ukladka",
                "category_name": "Чемодан-укладка для оказания первой помощи"
            }
        ]
    },
    {
        "id": 108,
        "slug": "laboratornoe",
        "category_name": "Лабораторное оборудование",
        "sub_categories": [
            {
                "id": 109,
                "slug": "laboratoriia",
                "category_name": "Лаборатория"
            },
            {
                "id": 122,
                "slug": "vspomogatelnoe",
                "category_name": "Вспомогательное оборудование"
            },
            {
                "id": 131,
                "slug": "rasxodnye",
                "category_name": "Расходные материалы"
            },
            {
                "id": 134,
                "slug": "reagenty",
                "category_name": "Реагенты"
            },
            {
                "id": 141,
                "slug": "ekspress-analiz",
                "category_name": "Для экспресс анализа"
            },
            {
                "id": 144,
                "slug": "posuda",
                "category_name": "Лабораторная посуда"
            }
        ]
    },
    {
        "id": 154,
        "slug": "xirurgiia-i-sterilizaciia",
        "category_name": "Хирургия и стерилизация",
        "sub_categories": [
            {
                "id": 155,
                "slug": "xirurgiceskoe",
                "category_name": "Хирургическое оборудование"
            },
            {
                "id": 161,
                "slug": "sterilizacionnoe",
                "category_name": "Стерилизационное оборудование"
            },
            {
                "id": 179,
                "slug": "med-gazosnabzenie",
                "category_name": "Система медицинского газоснабжения"
            },
            {
                "id": 190,
                "slug": "dez-sredstva",
                "category_name": "Дезинфицирующие средства"
            }
        ]
    },
    {
        "id": 198,
        "slug": "laparoskopiia",
        "category_name": "Лапароскопия и эндоскопия",
        "sub_categories": [
            {
                "id": 199,
                "slug": "oborudovanie",
                "category_name": "Лапароскопическое оборудование"
            },
            {
                "id": 202,
                "slug": "gastroenterologiia",
                "category_name": "Гастроэнтерология"
            },
            {
                "id": 203,
                "slug": "endoskopiia",
                "category_name": "Гибкие эндоскопы"
            },
            {
                "id": 204,
                "slug": "zestkaia-optika",
                "category_name": "Жесткая оптика"
            },
            {
                "id": 205,
                "slug": "instrumenty-k-gibkim-endoskopam",
                "category_name": "Инструменты к гибким эндоскопам"
            }
        ]
    },
    {
        "id": 206,
        "slug": "med-instrument",
        "category_name": "Инструмент медицинский",
        "sub_categories": [
            {
                "id": 208,
                "slug": "instrument",
                "category_name": "Анатомические медицинские инструменты"
            },
            {
                "id": 209,
                "slug": "instrumenty-i-apparaty-dlia-prokolov-i-vpryskivanii",
                "category_name": "Инструменты и аппараты для проколов и впрыскиваний"
            },
            {
                "id": 210,
                "slug": "nabory-medicinskie",
                "category_name": "Наборы медицинские"
            },
            {
                "id": 211,
                "slug": "neiroxirurgiia",
                "category_name": "Нейрохирургия"
            },
            {
                "id": 212,
                "slug": "otorinolaringologiia",
                "category_name": "Оториноларингология"
            },
            {
                "id": 213,
                "slug": "oftalmologiia",
                "category_name": "Офтальмология"
            },
            {
                "id": 215,
                "slug": "travmatologiia-i-mexanoterapiia",
                "category_name": "Травматология и механотерапия"
            },
            {
                "id": 216,
                "slug": "sovnyi-material",
                "category_name": "Шовный материал"
            },
            {
                "id": 217,
                "slug": "obshhaia-xirurgiia",
                "category_name": "Общая хирургия"
            }
        ]
    },
    {
        "id": 224,
        "slug": "med-izdeliia",
        "category_name": "Изделия медицинского назначения",
        "sub_categories": [
            {
                "id": 225,
                "slug": "izmeritelnoe",
                "category_name": "Измерительное оборудование"
            },
            {
                "id": 234,
                "slug": "procee",
                "category_name": "Прочее"
            },
            {
                "id": 248,
                "slug": "kislorodnoe",
                "category_name": "Кислородное оборудование"
            }
        ]
    },
    {
        "id": 250,
        "slug": "skoraya",
        "category_name": "Для скорой помощи и иммобилизации",
        "sub_categories": [
            {
                "id": 251,
                "slug": "transportirovki",
                "category_name": "Для транспортировки"
            },
            {
                "id": 255,
                "slug": "reanimacia",
                "category_name": "Для реанимации"
            },
            {
                "id": 260,
                "slug": "immobilizacia",
                "category_name": "Для иммобилизации"
            }
        ]
    },
    {
        "id": 262,
        "slug": "rasxodnye-materialy-i-zapasnye-casti",
        "category_name": "Расходные материалы и запасные части",
        "sub_categories": [
            {
                "id": 263,
                "slug": "zapasnye-casti",
                "category_name": "Запасные части"
            },
            {
                "id": 276,
                "slug": "zapasnye-casti-dlia-koaguliatorov",
                "category_name": "Запасные части для коагуляторов"
            },
            {
                "id": 279,
                "slug": "bumaga-i-geli",
                "category_name": "Бумага и гели"
            },
            {
                "id": 283,
                "slug": "geli",
                "category_name": "Гели"
            }
        ]
    },
    {
        "id": 286,
        "slug": "mebel-medicinskaia",
        "category_name": "Мебель медицинская",
        "sub_categories": [
            {
                "id": 291,
                "slug": "krovati-akuserskie",
                "category_name": "Кровати акушерские"
            },
            {
                "id": 292,
                "slug": "krovati-funkcionalnye",
                "category_name": "Кровати функциональные"
            },
            {
                "id": 293,
                "slug": "kusetki",
                "category_name": "Кушетки"
            },
            {
                "id": 294,
                "slug": "mebel-dlia-pediatrii",
                "category_name": "Мебель для педиатрии"
            },
            {
                "id": 295,
                "slug": "podstavki",
                "category_name": "Подставки"
            },
            {
                "id": 296,
                "slug": "procaia-medicinskaia-mebel",
                "category_name": "Прочая медицинская мебель"
            },
            {
                "id": 297,
                "slug": "stellazi",
                "category_name": "Стеллажи"
            },
            {
                "id": 298,
                "slug": "stoly-dlia-pereviazocnyx-procedur",
                "category_name": "Столы для перевязочных процедур"
            },
            {
                "id": 299,
                "slug": "stoly-massaznye",
                "category_name": "Столы массажные"
            },
            {
                "id": 300,
                "slug": "stoly-medicinskie",
                "category_name": "Столы медицинские"
            },
            {
                "id": 301,
                "slug": "stulia-medicinskie",
                "category_name": "Стулья медицинские"
            },
            {
                "id": 302,
                "slug": "telezki-medicinskie",
                "category_name": "Тележки медицинские"
            },
            {
                "id": 303,
                "slug": "telezki-obshhego-naznaceniia",
                "category_name": "Тележки общего назначения"
            },
            {
                "id": 304,
                "slug": "sirmy",
                "category_name": "Ширмы"
            },
            {
                "id": 305,
                "slug": "skafy-vytiaznye",
                "category_name": "Шкафы вытяжные"
            },
            {
                "id": 306,
                "slug": "skafy-medicinskie",
                "category_name": "Шкафы медицинские"
            },
            {
                "id": 307,
                "slug": "stativy",
                "category_name": "Штативы"
            },
            {
                "id": 308,
                "slug": "elektriceski-reguliruemye-kusetki",
                "category_name": "Электрически регулируемые кушетки"
            }
        ]
    },
    {
        "id": 309,
        "slug": "veterinarnoe-oborudovanie",
        "category_name": "Ветеринарное оборудование",
        "sub_categories": [
            {
                "id": 310,
                "slug": "veterinarnaia-stomatologiia",
                "category_name": "Ветеринарная стоматология"
            }
        ]
    },
    {
        "id": 312,
        "slug": "muzskaia-medicinskaia-odezda",
        "category_name": "Мужская медицинская одежда",
        "sub_categories": [
            {
                "id": 313,
                "slug": "muzskie-medicinskie-xalaty",
                "category_name": "Мужские медицинские халаты"
            },
            {
                "id": 314,
                "slug": "muzskie-medicinskie-kostiumy",
                "category_name": "Мужские медицинские костюмы"
            },
            {
                "id": 315,
                "slug": "muzskie-polo",
                "category_name": "Мужские поло"
            },
            {
                "id": 316,
                "slug": "muzskie-futbolki",
                "category_name": "Мужские футболки"
            },
            {
                "id": 317,
                "slug": "muzskie-medicinskie-briuki",
                "category_name": "Мужские медицинские брюки"
            }
        ]
    },
    {
        "id": 319,
        "slug": "zenskaia-medicinskaia-odezda",
        "category_name": "Женская медицинская одежда",
        "sub_categories": [
            {
                "id": 320,
                "slug": "zenskie-medicinskie-xalaty",
                "category_name": "Женские медицинские халаты"
            },
            {
                "id": 321,
                "slug": "zenskie-medicinskie-kostiumy",
                "category_name": "Женские медицинские костюмы"
            },
            {
                "id": 322,
                "slug": "zenskie-medicinskie-kombinezony",
                "category_name": "Женские медицинские комбинезоны"
            },
            {
                "id": 323,
                "slug": "zenskie-futbolki",
                "category_name": "Женские футболки"
            },
            {
                "id": 324,
                "slug": "zenskie-polo",
                "category_name": "Женские поло"
            },
            {
                "id": 325,
                "slug": "zenskie-medicinskie-briuki",
                "category_name": "Женские медицинские брюки"
            }
        ]
    },
    {
        "id": 327,
        "slug": "aksessuary",
        "category_name": "Аксессуары",
        "sub_categories": [
            {
                "id": 328,
                "slug": "tolstovki",
                "category_name": "Толстовки"
            },
            {
                "id": 329,
                "slug": "ziletki",
                "category_name": "Жилетки"
            },
            {
                "id": 330,
                "slug": "medicinskie-sapocki",
                "category_name": "Медицинские шапочки"
            }
        ]
    },
    {
        "id": 331,
        "slug": "kosmetologiceskoe-oborudovanie",
        "category_name": "Косметологическое оборудование",
        "sub_categories": [
            {
                "id": 332,
                "slug": "kosmetologiceskie-kombainy",
                "category_name": "Косметологические комбайны"
            },
            {
                "id": 333,
                "slug": "portativnye-apparaty",
                "category_name": "Портативные аппараты"
            },
            {
                "id": 334,
                "slug": "vaporizatory-i-lampy-lupy",
                "category_name": "Вапоризаторы и лампы-лупы"
            },
            {
                "id": 335,
                "slug": "skrabery",
                "category_name": "Скраберы"
            },
            {
                "id": 336,
                "slug": "rf-lifting-frakcionnyi-rf",
                "category_name": "RF лифтинг, фракционный RF"
            },
            {
                "id": 337,
                "slug": "kavitaciia",
                "category_name": "Кавитация"
            },
            {
                "id": 338,
                "slug": "smas-lifting-hifu",
                "category_name": "Смас лифтинг HIFU"
            },
            {
                "id": 339,
                "slug": "pressoterapiia",
                "category_name": "Прессотерапия"
            },
            {
                "id": 340,
                "slug": "miostimuliaciia-emt-magnitnaia-stimuliaciia",
                "category_name": "Миостимуляция, EMT, магнитная стимуляция"
            },
            {
                "id": 341,
                "slug": "vakuum-lpg-inner",
                "category_name": "Вакуум, LPG, Inner"
            },
            {
                "id": 342,
                "slug": "ipl-shr-nd-yag-diode-co2-lazery",
                "category_name": "IPL, SHR, ND YAG, Diode, CO2 лазеры"
            },
            {
                "id": 343,
                "slug": "lazernyi-lipoliz",
                "category_name": "Лазерный липолиз"
            },
            {
                "id": 344,
                "slug": "mikrotoki",
                "category_name": "Микротоки"
            },
            {
                "id": 345,
                "slug": "almaznaia-mikrodermabraziia",
                "category_name": "Алмазная микродермабразия"
            },
            {
                "id": 346,
                "slug": "akvapiling-gidropiling-akvacistka",
                "category_name": "Аквапилинг Гидропилинг Аквачистка"
            },
            {
                "id": 347,
                "slug": "fotonoterapiia",
                "category_name": "Фотонотерапия"
            },
            {
                "id": 348,
                "slug": "vibromassazery",
                "category_name": "Вибромассажеры"
            },
            {
                "id": 349,
                "slug": "vspomogatelnoe-oborudovanie",
                "category_name": "Вспомогательное оборудование"
            },
            {
                "id": 350,
                "slug": "liposonik-liposonix",
                "category_name": "Липосоник Liposonix"
            },
            {
                "id": 351,
                "slug": "krioterapiia-i-kriolipoliz",
                "category_name": "Криотерапия и криолиполиз"
            },
            {
                "id": 352,
                "slug": "termostaty-i-centrifugi",
                "category_name": "Термостаты и центрифуги"
            },
            {
                "id": 353,
                "slug": "fitobocki",
                "category_name": "Фитобочки"
            },
            {
                "id": 354,
                "slug": "zapasnye-casti-komplektuiushhie-rasxodniki",
                "category_name": "Запасные части, комплектующие, расходники"
            }
        ]
    },
    {
        "id": 403,
        "slug": "medicinskii-sektor",
        "category_name": "Медицинский сектор",
        "sub_categories": [
            {
                "id": 404,
                "slug": "spricy-sterilnye-odnorazovogo-primeneniia",
                "category_name": "Шприцы стерильные одноразового применения"
            },
            {
                "id": 405,
                "slug": "biologiceski-aktivnye-dobavki",
                "category_name": "Биологически активные добавки"
            },
            {
                "id": 406,
                "slug": "percatki-medicinskie-sterilnye",
                "category_name": "Перчатки медицинские стерильные"
            },
            {
                "id": 407,
                "slug": "percatki-medicinskie-nesterilnye",
                "category_name": "Перчатки медицинские нестерильные"
            },
            {
                "id": 408,
                "slug": "polimernye-izdeliia",
                "category_name": "Полимерные изделия"
            },
            {
                "id": 409,
                "slug": "komplekty-i-izdeliia-dlia-akuserstva-i-ginekologii",
                "category_name": "Комплекты и изделия для акушерства и гинекологии"
            },
            {
                "id": 410,
                "slug": "komplekty-i-izdeliia-dlia-stomatologii",
                "category_name": "Комплекты и изделия для стоматологии"
            },
            {
                "id": 411,
                "slug": "komplekty-i-izdeliia-dlia-kardiologii",
                "category_name": "Комплекты и изделия для кардиологии"
            },
            {
                "id": 412,
                "slug": "komplekty-i-izdeliia-dlia-otorinolaringologii-uxo-gorlo-nos",
                "category_name": "Комплекты и изделия для оториноларингологии (ухо, горло, нос"
            },
            {
                "id": 413,
                "slug": "komplekty-i-izdeliia-dlia-oftalmologii",
                "category_name": "Комплекты и изделия для офтальмологии"
            },
            {
                "id": 414,
                "slug": "komplekty-xirurgiceskie-specializirovannye",
                "category_name": "Комплекты хирургические специализированные"
            },
            {
                "id": 415,
                "slug": "komplekty-xirurgiceskie-prostye",
                "category_name": "Комплекты хирургические простые"
            },
            {
                "id": 416,
                "slug": "prostyni-specializirovannye",
                "category_name": "Простыни специализированные"
            },
            {
                "id": 417,
                "slug": "prostyni-obycnye",
                "category_name": "Простыни обычные"
            },
            {
                "id": 418,
                "slug": "podstilki-pelenki-ceny-ostatki",
                "category_name": "Подстилки-пеленки (цены остатки)"
            },
            {
                "id": 419,
                "slug": "salfetki",
                "category_name": "Салфетки"
            },
            {
                "id": 420,
                "slug": "kombinezony",
                "category_name": "Комбинезоны"
            },
            {
                "id": 421,
                "slug": "kostiumy-xirurgiceskie",
                "category_name": "Костюмы хирургические"
            },
            {
                "id": 422,
                "slug": "xalaty-xirurgiceskie",
                "category_name": "Халаты хирургические"
            },
            {
                "id": 423,
                "slug": "medicinskie-maski-i-respiratory",
                "category_name": "Медицинские маски и респираторы"
            },
            {
                "id": 424,
                "slug": "golovnye-ubory",
                "category_name": "Головные уборы"
            },
            {
                "id": 425,
                "slug": "baxily",
                "category_name": "Бахилы"
            },
            {
                "id": 426,
                "slug": "procaia-medicinskaia-odezda",
                "category_name": "Прочая медицинская одежда"
            }
        ]
    },
    {
        "id": 442,
        "slug": "zizneobespecenie",
        "category_name": "Жизнеобеспечение",
        "sub_categories": [
            {
                "id": 443,
                "slug": "monitory-i-defibrilliatory",
                "category_name": "Мониторы и дефибрилляторы"
            },
            {
                "id": 444,
                "slug": "narkozno-dyxatelnoe-oborudovanie-mindray",
                "category_name": "Наркозно-дыхательное оборудование Mindray"
            },
            {
                "id": 445,
                "slug": "spricevye-i-infuzionnye-nasosy",
                "category_name": "Шприцевые и инфузионные насосы"
            },
            {
                "id": 446,
                "slug": "oborudovanie-dlia-operacionnoi-mindray",
                "category_name": "Оборудование для операционной Mindray"
            }
        ]
    },
    {
        "id": 447,
        "slug": "ultrazvukovoe-oborudovanie",
        "category_name": "Ультразвуковое оборудование",
        "sub_categories": [
            {
                "id": 448,
                "slug": "portativnye",
                "category_name": "Портативные"
            },
            {
                "id": 449,
                "slug": "stacionarnye",
                "category_name": "Стационарные"
            }
        ]
    },
    {
        "id": 450,
        "slug": "dezinfekciia-i-uborocnyi-inventar",
        "category_name": "Дезинфекция и уборочный инвентарь",
        "sub_categories": [
            {
                "id": 451,
                "slug": "inventar-vermop",
                "category_name": "Инвентарь Vermop"
            },
            {
                "id": 452,
                "slug": "produkciia-zivas-ood",
                "category_name": "Продукция \"Живас\" ООД"
            },
            {
                "id": 453,
                "slug": "produkciia-achlor-donge-ltd-kitai",
                "category_name": "Продукция ACHLOR DONGE LTD, Китай"
            },
            {
                "id": 454,
                "slug": "produkciia-lizoform",
                "category_name": "Продукция Лизоформ"
            }
        ]
    },
    {
        "id": 455,
        "slug": "neonatalogiia",
        "category_name": "Неонаталогия",
        "sub_categories": [
            {
                "id": 456,
                "slug": "inkubatory",
                "category_name": "Инкубаторы"
            },
            {
                "id": 457,
                "slug": "oborudovanie-dlia-fototerapii",
                "category_name": "Оборудование для фототерапии"
            },
            {
                "id": 458,
                "slug": "otkrytye-reanimacionnye-sistemy",
                "category_name": "Открытые реанимационные системы"
            }
        ]
    },
    {
        "id": 459,
        "slug": "katetery",
        "category_name": "Катетеры",
        "sub_categories": [
            {
                "id": 460,
                "slug": "anesteziologiia",
                "category_name": "Анестезиология"
            },
            {
                "id": 461,
                "slug": "urologiia",
                "category_name": "Урология"
            }
        ]
    },
    {
        "id": 462,
        "slug": "rentgenoborudovanie",
        "category_name": "Рентгеноборудование",
        "sub_categories": []
    },
    {
        "id": 463,
        "slug": "okazanie-servisnyx-uslug-ne-postavliaemogo-oborudovaniia",
        "category_name": "Оказание сервисных услуг не поставляемого оборудования",
        "sub_categories": []
    },
    {
        "id": 464,
        "slug": "rentgenovskie-rasxodnye-materialy",
        "category_name": "Рентгеновские расходные материалы",
        "sub_categories": [
            {
                "id": 465,
                "slug": "agfa-nv",
                "category_name": "AGFA NV"
            },
            {
                "id": 466,
                "slug": "bermedi",
                "category_name": "Bermedi"
            },
            {
                "id": 467,
                "slug": "carestream",
                "category_name": "Carestream"
            },
            {
                "id": 471,
                "slug": "prinadleznosti-i-sredstva-zashhity",
                "category_name": "Принадлежности и средства защиты"
            },
            {
                "id": 473,
                "slug": "rentgenovskaia-plenka",
                "category_name": "Рентгеновская пленка"
            }
        ]
    },
    {
        "id": 474,
        "slug": "laboratoriia-i-rasxodnye-materialy",
        "category_name": "Лаборатория и расходные материалы",
        "sub_categories": [
            {
                "id": 475,
                "slug": "analizatory",
                "category_name": "Анализаторы"
            },
            {
                "id": 476,
                "slug": "reaktivy-i-reagenty",
                "category_name": "Реактивы и реагенты"
            },
            {
                "id": 477,
                "slug": "sistemy-zabora-krovi",
                "category_name": "Системы забора крови"
            },
            {
                "id": 478,
                "slug": "rasxodnye-materialy",
                "category_name": "Расходные материалы"
            }
        ]
    },
    {
        "id": 479,
        "slug": "percatki-medicinskie",
        "category_name": "Перчатки медицинские",
        "sub_categories": [
            {
                "id": 480,
                "slug": "percatki-lateksnye",
                "category_name": "Перчатки латексные"
            }
        ]
    },
    {
        "id": 481,
        "slug": "spricy-inieekcionnye",
        "category_name": "Шприцы инъекционные",
        "sub_categories": [
            {
                "id": 482,
                "slug": "spricy-inieekcionnye-turan",
                "category_name": "Шприцы инъекционные «Turan»"
            },
            {
                "id": 483,
                "slug": "spricy-inieekcionnye-hayat",
                "category_name": "Шприцы инъекционные «Hayat»"
            }
        ]
    },
    {
        "id": 484,
        "slug": "sistemy-infuzionnye",
        "category_name": "Системы инфузионные",
        "sub_categories": []
    },
    {
        "id": 485,
        "slug": "invalidnye-koliaski",
        "category_name": "Инвалидные коляски",
        "sub_categories": [
            {
                "id": 486,
                "slug": "koliaski-detskie",
                "category_name": "Коляски детские"
            },
            {
                "id": 487,
                "slug": "bazovye-invalidnye-kresla-koliaski-dlia-doma-i-ulicy",
                "category_name": "Базовые инвалидные кресла-коляски для дома и улицы"
            },
            {
                "id": 489,
                "slug": "koliaski-s-vysokoi-spinkoi",
                "category_name": "Коляски с высокой спинкой"
            },
            {
                "id": 490,
                "slug": "koliaski-s-sanitarnym-ustroistvom",
                "category_name": "Коляски с санитарным устройством"
            },
            {
                "id": 491,
                "slug": "koliaski-s-rycaznym-privodom",
                "category_name": "Коляски с рычажным приводом"
            },
            {
                "id": 492,
                "slug": "koliaski-dlia-polnyx",
                "category_name": "Коляски для полных"
            },
            {
                "id": 493,
                "slug": "koliaski-s-elektrodvigatelem",
                "category_name": "Коляски с электродвигателем"
            },
            {
                "id": 494,
                "slug": "koliaski-dlia-bolnyx-dcp",
                "category_name": "Коляски для больных ДЦП"
            }
        ]
    },
    {
        "id": 495,
        "slug": "kostyli-trosti-xodunki",
        "category_name": "Костыли, трости, ходунки",
        "sub_categories": []
    },
    {
        "id": 496,
        "slug": "medicinskaia-texnika",
        "category_name": "Медицинская техника",
        "sub_categories": [
            {
                "id": 497,
                "slug": "stoly-xirurgiceskie",
                "category_name": "Столы хирургические"
            },
            {
                "id": 498,
                "slug": "kresla-mnogofunkcionalnye",
                "category_name": "Кресла многофункциональные"
            },
            {
                "id": 499,
                "slug": "krovati-medicinskie",
                "category_name": "Кровати медицинские"
            }
        ]
    },
    {
        "id": 502,
        "slug": "kompressionnyi-trikotaz",
        "category_name": "Компрессионный трикотаж",
        "sub_categories": []
    },
    {
        "id": 503,
        "slug": "matrasy-protivoproleznevye",
        "category_name": "Матрасы противопролежневые",
        "sub_categories": []
    },
    {
        "id": 504,
        "slug": "medicinskie-pribory-dlia-lpu-i-doma",
        "category_name": "Медицинские приборы для ЛПУ и дома",
        "sub_categories": []
    },
    {
        "id": 505,
        "slug": "podieemniki-dlia-invalidov",
        "category_name": "Подъемники для инвалидов",
        "sub_categories": []
    },
    {
        "id": 506,
        "slug": "aptecki",
        "category_name": "Аптечки",
        "sub_categories": []
    },
    {
        "id": 507,
        "slug": "domasnie-ingaliatory",
        "category_name": "Домашние ингаляторы",
        "sub_categories": []
    },
    {
        "id": 508,
        "slug": "sanitarnye-prisposobleniia-dlia-invalidov",
        "category_name": "Санитарные приспособления для инвалидов",
        "sub_categories": []
    },
    {
        "id": 509,
        "slug": "vesy-medicinskie-rostomery",
        "category_name": "Весы медицинские, ростомеры",
        "sub_categories": []
    },
    {
        "id": 510,
        "slug": "odnorazovaia-odezda-i-obuv",
        "category_name": "Одноразовая одежда и обувь",
        "sub_categories": []
    },
    {
        "id": 511,
        "slug": "medicinskie-xodunki",
        "category_name": "Медицинские ходунки",
        "sub_categories": []
    },
    {
        "id": 512,
        "slug": "sumki-i-ukladki-medicinskie",
        "category_name": "Сумки и укладки медицинские",
        "sub_categories": []
    },
    {
        "id": 513,
        "slug": "farmacevticeskoe-oborudovanie",
        "category_name": "Фармацевтическое оборудование",
        "sub_categories": []
    },
    {
        "id": 514,
        "slug": "molokootsosy-i-aksessuary",
        "category_name": "Молокоотсосы и аксессуары",
        "sub_categories": []
    },
    {
        "id": 515,
        "slug": "xirurgiceskie-instrumenty",
        "category_name": "Хирургические инструменты",
        "sub_categories": []
    },
    {
        "id": 516,
        "slug": "domasnie-tonometry",
        "category_name": "Домашние тонометры",
        "sub_categories": []
    },
    {
        "id": 517,
        "slug": "kostyli",
        "category_name": "Костыли",
        "sub_categories": []
    },
    {
        "id": 518,
        "slug": "termometry-pirometry-teplovizory",
        "category_name": "Термометры, пирометры, тепловизоры",
        "sub_categories": []
    }
]