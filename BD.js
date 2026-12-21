var baseDePeliculas = [
    { titulo: "BLADE RUNNER 2099", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_61.jpg", url: "https://latino.solo-latino.com/es/detail/drama/MthXqKCMXCONfC1N8Lsoh-Blade-Runner-2099/1", esDrive: false },
    { titulo: "BODA SANGRIENTA 2", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_19.jpg", url: "https://latino.solo-latino.com/es/detail/movie/Scen4HIQ82DEwa1aXDYgf-Ready-or-Not-2-Here-I-Come", esDrive: false },
    { titulo: "VISIONQUEST", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_10.jpg", url: "https://latino.solo-latino.com/es/detail/drama/pxj9uS7n5faOTxTYMsebq-VisionQuest/1", esDrive: false },
    { titulo: "POSSESSION", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_7.jpg", url: "https://latino.solo-latino.com/es/detail/drama/keRsCHOPm5q82oyPXqOEL-Possession/1", esDrive: false },
    { titulo: "PALM SPRINGS", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_88.jpg", url: "https://latino.solo-latino.com/es/detail/movie/89782-Palm-Springs", esDrive: false },
    { titulo: "CARRIE", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_9.jpg", url: "https://latino.solo-latino.com/es/detail/drama/2cTdE1mz208uHDe9dzjRK-Carrie/1", esDrive: false },
    { titulo: "SINNERS", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_35.jpg", url: "https://latino.solo-latino.com/es/detail/movie/ZQPFlUx7o1elWI7DAcbnJ-Sinners", esDrive: false },
    { titulo: "THE BOYS", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_101.jpg", url: "https://latino.solo-latino.com/es/detail/drama/JTDICXsA2Eb7SZkKflqoN-The-Boys-Season-1/1", esDrive: false },
    { titulo: "BLACK MIRROR", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_117.jpg", url: "https://latino.solo-latino.com/es/detail/drama/KsvViY0vkVWwvMkxxQ3Zh-Black-Mirror-Season-1/1", esDrive: false },
    { titulo: "AVATAR", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_104.jpg", url: "https://latino.solo-latino.com/es/detail/drama/SDm5mw1mVh0HogkQJijvf-Avatar-The-Last-Airbender[Audio-Latino]/1", esDrive: false }, 
    { titulo: "AGATHA", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_96.jpg", url: "https://latino.solo-latino.com/es/detail/drama/Z7uSL6maWx7abC0eiw8LD-Agatha-All-Along[Audio-Latino]/1", esDrive: false },
    { titulo: "MUSHOKU TENSEI", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_23.jpg", url: "https://latino.solo-latino.com/es/detail/drama/7YRzI2w0TytQs2HJ5kwc8-Mushoku-Tensei-Jobless-Reincarnation-Season-1-Part/1", esDrive: false },
    { titulo: "TIERRA DE MAFIA", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_99.jpg", url: "https://latino.solo-latino.com/es/detail/drama/TnGPAAqrTEHHepUKWTq8B-MobLand", esDrive: false },
    { titulo: "DIRK GENTLY", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_153.jpg", url: "https://latino.solo-latino.com/es/detail/drama/9BmxQONumy1KNNbbmGpt0-Dirk-Gentlys-Holistic-Detective-Agency-Season-1/1", esDrive: false },
    { titulo: "FUTURAMA", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_118.jpg", url: "https://latino.solo-latino.com/es/detail/drama/tHa42lElZ3P8PDRyZbtEo-Futurama-Season-1/1", esDrive: false },
    { titulo: "ALICIA ATRAVÉS DEL ESPEJO", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_1.jpg", url: "https://latino.solo-latino.com/es/detail/movie/fHp4chw4LXRGlO7KVLedm-Alice-in-Wonderland-Through-the-Looking-Glass", esDrive: false },
    { titulo: "INSIDIOUS", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_39.jpg", url: "https://latino.solo-latino.com/es/detail/movie/hPFISrTZvs8br50pamppW-Insidious-The-Red-Door", esDrive: false },
    { titulo: "SACRIFICIO", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_6.jpg", url: "https://latino.solo-latino.com/es/detail/movie/0fXKGLxHlWHjodWBDWzVZ-Sacrifice", esDrive: false },
    { titulo: "NOVOCAINE", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_55.jpg", url: "https://latino.solo-latino.com/es/detail/movie/8llGmylhmFlnA7ZCeKiZd-Novocaine", esDrive: false },
    { titulo: "DEADPOOL", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_66.jpg", url: "https://latino.solo-latino.com/es/detail/movie/Sm4iKjSI9DVzPI7UGbcnD-Deadpool", esDrive: false }, 
    { titulo: "MICKEY 17", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_68.jpg", url: "https://latino.solo-latino.com/es/detail/movie/7q4J3O1a9zSoYoehLzJao-Mickey-17", esDrive: false },
    { titulo: "Y DONDE ESTA EL POLICIA", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_83.jpg", url: "https://latino.solo-latino.com/es/detail/movie/8pA6TQGFdomCRoUrz2mwf-The-Naked-Gun", esDrive: false },
    { titulo: "AMIGOS PASAJEROS 2", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_86.jpg", url: "https://latino.solo-latino.com/es/detail/movie/88640-Vacation-Friends-2", esDrive: false },
    { titulo: "1899", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_105.jpg", url: "https://latino.solo-latino.com/es/detail/drama/JICbdT00YNUyvwuKqt8K2-1899/1", esDrive: false },
    { titulo: "WESTWORLD", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_109.jpg", url: "https://latino.solo-latino.com/es/detail/drama/scf6t5fVqIrvj1BsdqcEn-Westworld-Season-1[Audio-Latino]", esDrive: false },
    { titulo: "MOB PSYCHO 100", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_122.jpg", url: "https://latino.solo-latino.com/es/detail/drama/TlcVQ6kE2Dody7UIglvfZ-Mob-Psycho-100", esDrive: false },
    { titulo: "THE GRAY MAN", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_185.jpg", url: "https://drive.google.com/file/d/1U-zBTivbIV4TniRoKnFMfCVz5MUJ-GXc/view?usp=drivesdk", esDrive: true },
    { titulo: "BRICKLEBERRY", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_127.jpg", url: "https://latino.solo-latino.com/es/detail/drama/tNN9IaUvc8Xqek2jHt2Ek-Brickleberry-Season-1", esDrive: false },
    { titulo: "ALGO TERRIBLE ESTA A PUNTO DE SUCEDER", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_12.jpg", url: "https://latino.solo-latino.com/es/detail/drama/cBb8QFEOuq8D9RjT861fQ-Something-Very-Bad-Is-Going-to-Happen/1", esDrive: false },
    { titulo: "LA CASA DEL DRAGON", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_21.jpg", url: "https://latino.solo-latino.com/es/detail/drama/fv3CdkPKbxP0JtCNSREsK-House-of-the-Dragon[Audio-Latino]/1", esDrive: false }, 
    { titulo: "RED ONE", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_70.jpg", url: "https://latino.solo-latino.com/es/detail/movie/qZRFYpWZnES38S9ZaQ38m-Red-One", esDrive: false }, 
    { titulo: "FAMILY GUY", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_167.jpg", url: "https://latino.solo-latino.com/es/detail/drama/QTUVOLeIYWjsO8Fv2PcxM-Family-Guy-Season-1", esDrive: false }, 
    { titulo: "EL PRESIDENTE CURTIS", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_18.jpg", url: "https://latino.solo-latino.com/es/detail/drama/aTJ82o0KT7WSbhBD6pAae-President-Curtis/1", esDrive: false }, 
    { titulo: "72 HORAS", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_17.jpg", url: "https://latino.solo-latino.com/es/detail/movie/kdLEzsonN2OD4YbCOM3Np-72-HOURS", esDrive: false }, 
    { titulo: "ANNA", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_01.jpg", url: "https://latino.solo-latino.com/es/detail/movie/xpA2Q2bNtYs3TWO2vFbaH-Anna", esDrive: false }, 
    { titulo: "DOOM PATROL", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_106.jpg", url: "https://latino.solo-latino.com/es/detail/drama/MTmsPViaqQHDm0qCskvmr-Doom-Patrol-Season-1[Audio-Latino]/1", esDrive: false }, 
    { titulo: "JUPITER'S LEGACY", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_J.jpg", url: "https://latino.solo-latino.com/es/detail/drama/AMuCKzWOaLu4V5t3vb2nz-Jupiters-Legacy%5BAudio-Latino%5D/1", esDrive: false }, 
    { titulo: "LAS BRUJAS DE MAYFAIR", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_02.jpg", url: "https://latino.solo-latino.com/es/detail/drama/COZ6ZIuzjJ8Nbdbyjyx3N-Anne-Rices-Mayfair-Witches/1", esDrive: false }, 
    { titulo: "SALEM", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_112.jpg", url: "https://latino.solo-latino.com/es/detail/drama/5xgZQlQbyjxZ2ggDIlkUb-Salem-Season-1", esDrive: false }, 
    { titulo: "GHOSTS", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_165.jpg", url: "https://latino.solo-latino.com/es/detail/drama/wmYN3J8hhwugbQZjnwBNL-Ghosts-Season-1/1", esDrive: false }, 
    { titulo: "UN MAL DIA", img: "https://lamovie.github.io/La-Movie-Delux/IMG/imagen_03.jpg", url: "https://latino.solo-latino.com/es/detail/movie/G6xf6ZoHiBG9rGrKiVi2w-Bad-Day", esDrive: false }
];






