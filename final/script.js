// RULES: change these to tune the game
const DURATION = 300,
    STRESS_FROM = 180,
    REMIND_EVERY = 15,
    GATE_CLOSES = 0,
    WALK = 4,
    RUN = 8;
const QUEUE_PEOPLE = 3,
    QUEUE_SECONDS = 10,
    BAD_ANSWER_COST = 25;
const CALM_CROWD = 14,
    MAX_CROWD = 80;

const $ = id => document.getElementById(id),
    V = THREE,
    keys = {};
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let time = DURATION,
    stress = 0,
    started = false,
    over = false,
    x = 0,
    z = 0,
    yaw = 0,
    pitch = 0,
    hx = 0,
    hz = 8,
    face = Math.PI,
    target = null,
    alarmT = 0;
let watchOn = true,
    hasPassport = false,
    secured = false,
    stamped = false,
    queue = 0,
    qt = 0,
    running = false,
    step = 0,
    near = null;
const pick = a => a[Math.random() * a.length | 0];
const story = [];
const b12 = [];
const XS = [-9, -5.8, -2.6, 2.6, 5.8],
    FREE = Math.random() * 5 | 0,
    CX = XS[FREE];
const log = t => story.push(clock() + '  ' + t);
const clock = () => {
    const s = Math.max(0, Math.ceil(time));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0')
};

const R = new V.WebGLRenderer({
    antialias: true
});
R.outputEncoding = V.sRGBEncoding;
R.toneMapping = V.ACESFilmicToneMapping;
R.toneMappingExposure = .22;
R.setPixelRatio(Math.min(devicePixelRatio, 1.5));
R.shadowMap.enabled = true;
R.shadowMap.type = V.PCFSoftShadowMap;
document.body.prepend(R.domElement);
const S = new V.Scene();
S.background = new V.Color(0xaebfc6);
S.fog = new V.Fog(0xaebfc6, 30, 130);
const C = new V.PerspectiveCamera(55, 1, .1, 300);
C.rotation.order = 'YXZ';

function size() {
    R.setSize(innerWidth, innerHeight);
    C.aspect = innerWidth / innerHeight;
    C.updateProjectionMatrix()
}
onresize = size;
size();
S.add(new V.HemisphereLight(0xffffff, 0x77787c, .9));
const sun = new V.DirectionalLight(0xfff0d8, .6);
sun.position.set(20, 30, 10);
sun.castShadow = true;
Object.assign(sun.shadow.camera, {
    left: -30,
    right: 30,
    top: 30,
    bottom: -30
});
S.add(sun, sun.target);

const mat = (c, r = .7, o = {}) => new V.MeshStandardMaterial(Object.assign({
    color: new V.Color(c).convertSRGBToLinear(),
    roughness: r
}, o));

function box(w, h, d, m, px, py, pz) {
    const b = new V.Mesh(new V.BoxGeometry(w, h, d), m);
    b.position.set(px, py, pz);
    b.castShadow = h < 4;
    b.receiveShadow = true;
    S.add(b);
    return b
}

function canvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c
}
// procedural noise floor
const nc = canvas(256, 256),
    ng = nc.getContext('2d');
ng.fillStyle = '#c9c9c4';
ng.fillRect(0, 0, 256, 256);
for (let i = 0; i < 2500; i++) {
    const v = 185 + Math.random() * 30 | 0;
    ng.fillStyle = `rgb(${v},${v},${v-6})`;
    ng.fillRect(Math.random() * 256, Math.random() * 256, 3, 3)
}
ng.strokeStyle = '#8a9092';
ng.strokeRect(0, 0, 256, 256);
const nt = new V.CanvasTexture(nc);
nt.wrapS = nt.wrapT = V.RepeatWrapping;
nt.repeat.set(60, 50);
nt.encoding = V.sRGBEncoding;
nt.anisotropy = 8;
const floor = new V.Mesh(new V.PlaneGeometry(180, 150), mat(0xcfd2d3, .16, {
    map: nt,
    metalness: 0,
    envMapIntensity: 0
}));
floor.rotation.x = -Math.PI / 2;
floor.position.z = -60;
floor.receiveShadow = true;
S.add(floor);

function sign(lines, w, h, px, py, pz, ry = 0, bg = '#ffd21f', fg = '#0f2a33') {
    const c = canvas(512, Math.round(512 * h / w)),
        g = c.getContext('2d'),
        t = new V.CanvasTexture(c);
    t.encoding = V.sRGBEncoding;
    t.anisotropy = 8;
    const draw = ls => {
        g.fillStyle = bg;
        g.fillRect(0, 0, c.width, c.height);
        g.fillStyle = fg;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        ls.forEach((l, i) => {
            g.font = `800 ${Math.min(60,c.height/ls.length*.65)}px Overpass,sans-serif`;
            g.fillText(l, 256, c.height * (i + .5) / ls.length, 490)
        });
        t.needsUpdate = true
    };
    draw(lines);
    const m = new V.Mesh(new V.PlaneGeometry(w, h), new V.MeshBasicMaterial({
        map: t,
        toneMapped: false
    }));
    m.position.set(px, py, pz);
    m.rotation.y = ry;
    S.add(m);
    return draw
}

const glass = mat(0x9fd0dd, .05, {
        transparent: true,
        opacity: .3,
        metalness: 0
    }),
    steel = mat(0x9aa5aa, .35, {
        metalness: .25
    }),
    dark = mat(0x26343a, .5);
// walls with windows
function paint(w, h, fn) {
    const c = canvas(w, h);
    fn(c.getContext('2d'));
    const t = new V.CanvasTexture(c);
    t.encoding = V.sRGBEncoding;
    return t
}
const wallTex = paint(512, 512, g => {
    g.fillStyle = '#d8d5cd';
    g.fillRect(0, 0, 512, 512);
    const sky = g.createLinearGradient(0, 40, 0, 300);
    sky.addColorStop(0, '#6fa3cf');
    sky.addColorStop(1, '#e4eef2');
    g.fillStyle = sky;
    g.fillRect(24, 40, 464, 270);
    g.fillStyle = '#7d8287';
    g.fillRect(24, 250, 464, 60);
    g.fillStyle = '#f4f6f7';
    g.fillRect(150, 228, 230, 30);
    g.beginPath();
    g.moveTo(230, 245);
    g.lineTo(300, 285);
    g.lineTo(330, 285);
    g.lineTo(295, 245);
    g.fill();
    g.beginPath();
    g.moveTo(350, 230);
    g.lineTo(390, 180);
    g.lineTo(390, 232);
    g.fill();
    g.fillStyle = '#3d464c';
    [24, 176, 332, 480].forEach(a => g.fillRect(a, 40, 8, 270));
    g.fillRect(24, 36, 464, 8);
    g.fillRect(24, 306, 464, 10);
    g.fillStyle = '#6b7378';
    g.fillRect(0, 440, 512, 72);
    g.fillStyle = '#b9b6ae';
    g.fillRect(0, 330, 512, 3)
});

function wall(len, px, pz, ry) {
    const t = wallTex.clone();
    t.needsUpdate = true;
    t.wrapS = V.RepeatWrapping;
    t.repeat.x = Math.round(len / 8) || 1;
    const m = new V.Mesh(new V.PlaneGeometry(len, 7.4), mat(0xffffff, .9, {
        map: t
    }));
    m.position.set(px, 3.7, pz);
    m.rotation.y = ry;
    S.add(m)
}
wall(103, -12, -46.5, Math.PI / 2);
wall(103, 12, -46.5, -Math.PI / 2);
wall(170, 0, -122, 0);
[-48.5, 48.5].forEach(a => wall(73, a, -98, Math.PI));
wall(24, -85, -110, Math.PI / 2);
wall(24, 85, -110, -Math.PI / 2);
box(170, .2, 24, mat(0xd9dde0, .9), 0, 7.4, -110).castShadow = false;
for (let k = 0; k > -98; k -= 12)[-11.7, 11.7].forEach(a => box(.5, 7.4, .5, steel, a, 3.7, k));
for (let k = -6; k > -120; k -= 10) box(6, .1, .6, mat(0xffffff, 1, {
    emissive: 0xffffff
}), 0, 7, k);
// check-in desks and seats
for (let k = -4; k > -24; k -= 6) {
    box(2, 1.1, 3, dark, -10, .55, k);
    box(.1, .7, 1, steel, -9.5, 1.5, k)
}
for (let k = -48; k > -68; k -= 4)
    for (let i = 0; i < 4; i++) {
        box(.8, .15, .8, dark, 7 + i, .5, k);
        box(.8, .8, .12, dark, 7 + i, .95, k + .4)
    }
// security and passport barriers
[-40, -75].forEach(k => [-6.8, 6.8].forEach(s => box(10.4, 1.3, .4, steel, s, .65, k)));
[-1.6, 1.6].forEach(s => box(.3, 3, 1, dark, s, 1.5, -40));
box(3.5, .3, 1, dark, 0, 3, -40);
box(1, 1, 6, steel, 3, .5, -38);
box(1.4, 1.2, 2, dark, 3, 1.6, -39);
XS.forEach((x, i) => {
    box(2, 1.1, .6, mat(0x2c4652, .4), x, .55, -74.6);
    box(2.1, .05, .7, steel, x, 1.13, -74.6);
    [-1, 1].forEach(a => box(.06, 1.5, 1.4, glass, x + a, 1.85, -75.2));
    sign(['COUNTER ' + (i + 1), i == FREE ? '✓ FREE' : '✕ BUSY'], 1.9, .75, x, 2.9, -74.6, 0, i == FREE ? '#1d6b45' : '#7a1f31', '#fff')
});
sign(['SECURITY', 'Metal off: watch in the tray'], 7, 1.6, 0, 5.9, -40);
sign(['PASSPORT CONTROL'], 7, 1.2, 0, 5.9, -75);
sign(['← A Gates      B Gates →'], 11, 1.4, 0, 6, -108);
sign(['GOODBYE,', 'SEE YOU SOON', 'Fly from Türkiye'], 6, 4, 11.8, 3, -55, -Math.PI / 2, '#a8262f', '#fff');
sign(['GATE A12', 'İzmir'], 5, 2, -81, 3, -110, Math.PI / 2);
b12.push(sign(['GATE B12', 'London'], 5, 2, 81, 3, -110, -Math.PI / 2));
const FL = [
    ['İstanbul', 'Türkiye', 'A3'],
    ['Ankara', 'Türkiye', 'A7'],
    ['Antalya', 'Türkiye', 'A12'],
    ['Berlin', 'Germany', 'B2'],
    ['Paris', 'France', 'B4'],
    ['Rome', 'Italy', 'B7'],
    ['Amsterdam', 'Netherlands', 'B9'],
    ['Madrid', 'Spain', 'A5'],
    ['Athens', 'Greece', 'A9'],
    ['Vienna', 'Austria', 'B3'],
    ['Dubai', 'UAE', 'B15'],
    ['Doha', 'Qatar', 'B17'],
    ['Tokyo', 'Japan', 'B20'],
    ['Seoul', 'South Korea', 'B21'],
    ['New York', 'USA', 'B24'],
    ['Toronto', 'Canada', 'A15'],
    ['Cairo', 'Egypt', 'A18'],
    ['Baku', 'Azerbaijan', 'A2'],
    ['Sarajevo', 'Bosnia', 'A4'],
    ['Tbilisi', 'Georgia', 'A6']
];
const boards = [
    [-11.75, 4.4, -19, 6, Math.PI / 2],
    [11.75, 4.4, -80, 6, -Math.PI / 2],
    [11.75, 4.4, -33, 6, -Math.PI / 2]
].map(([px, py, pz, w, ry], n) => {
    const c = canvas(1024, 640),
        g = c.getContext('2d'),
        t = new V.CanvasTexture(c);
    t.encoding = V.sRGBEncoding;
    t.anisotropy = 8;
    const m = new V.Mesh(new V.PlaneGeometry(w, w * .625), new V.MeshBasicMaterial({
        map: t,
        toneMapped: false
    }));
    m.position.set(px, py, pz);
    m.rotation.y = ry;
    S.add(m);
    return {
        g,
        t,
        n
    }
});

function drawBoards() {
    boards.forEach(({
        g,
        t,
        n
    }) => {
        g.fillStyle = '#06161c';
        g.fillRect(0, 0, 1024, 640);
        g.fillStyle = '#ffd21f';
        g.textAlign = 'left';
        g.textBaseline = 'middle';
        g.font = '800 46px Overpass,sans-serif';
        g.fillText('DEPARTURES  ✈  GİDEN UÇUŞLAR', 24, 40);
        g.font = '800 32px Overpass,sans-serif';
        const rows = [
            ['London', 'UK', changed ? 'A16' : 'B12', changed ? 'GATE CHANGE ' + clock() : started ? 'Boarding ' + clock() : 'Waiting for you']
        ].concat(FL.slice(n * 5, n * 5 + 12));
        rows.forEach(([city, co, gate, st], i) => {
            const y = 100 + i * 43;
            g.fillStyle = i ? '#e8eef0' : '#ffd21f';
            g.fillText(`${String(14+(i>>2)).padStart(2,'0')}:${String(i*17%60).padStart(2,'0')}`, 24, y);
            g.fillText(city + ', ' + co, 150, y);
            g.fillText(gate, 620, y);
            if (!st) {
                st = ['On time', 'Check-in', 'Delayed', 'Go to gate'][(i + n) % 4]
            }
            g.fillText(st, 720, y, 290)
        });
        t.needsUpdate = true
    })
}
// entrance: facade and power-operated glass doors
const pane = mat(0xbfe4ee, .05, {
        transparent: true,
        opacity: .25
    }),
    frame = mat(0x5b666c, .35, {
        metalness: .3
    });
[-7, 7].forEach(a => {
    box(10, 4, .1, pane, a, 2, 3);
    for (let k = -5; k <= 5; k += 2.5) box(.12, 4, .18, frame, a + k, 2, 3)
});
box(24, .25, .3, frame, 0, 3.2, 3);
box(24, 3.4, .3, mat(0xd8d5cd, .9), 0, 5.7, 3).castShadow = false;
sign(['✈ DEPARTURES · DIŞ HATLAR', 'Welcome to İzmir'], 9, 1.4, 0, 4.6, 3.18, 0, '#16323d', '#fff');
let door = 0;
const doors = [-1, 1].map(e => {
    const d = new V.Group();
    S.add(d);
    [
        [1.9, 3, .05, pane, 0, 1.5],
        [.08, 3, .09, frame, -.95, 1.5],
        [.08, 3, .09, frame, .95, 1.5],
        [1.9, .12, .09, frame, 0, .06],
        [1.9, .08, .09, frame, 0, 3]
    ].forEach(([w, h, dp, m, px, py]) => d.add(box(w, h, dp, m, px, py, 0)));
    d.position.set(e * .96, 0, 3);
    d.userData.e = e;
    return d
});
// advertisements (invented)
function ad(px, pz, ry, c1, c2, big, small, art) {
    const c = canvas(512, 340),
        g = c.getContext('2d'),
        gr = g.createLinearGradient(0, 0, 0, 340);
    gr.addColorStop(0, c1);
    gr.addColorStop(1, c2);
    g.fillStyle = gr;
    g.fillRect(0, 0, 512, 340);
    g.fillStyle = '#fff';
    g.textAlign = 'center';
    g.font = '90px sans-serif';
    g.fillText(art, 256, 150);
    g.font = '800 52px Overpass,sans-serif';
    g.fillText(big, 256, 240, 480);
    g.font = '26px Overpass,sans-serif';
    g.fillText(small, 256, 295, 480);
    const t = new V.CanvasTexture(c);
    t.encoding = V.sRGBEncoding;
    const m = new V.Mesh(new V.PlaneGeometry(4.2, 2.8), new V.MeshBasicMaterial({
        map: t,
        toneMapped: false
    }));
    m.position.set(px, 2.6, pz);
    m.rotation.y = ry;
    S.add(m);
    box(.08, 3, 4.4, dark, px - Math.sign(px) * -.06, 2.6, pz).visible = Math.abs(px) > 11
}
[
    ['#e7854a', '#7c2f4f', 'CAPPADOCIA', 'Wake up above the valleys', '🎈🎈'],
    ['#1f7aa8', '#0b3d5c', 'ANTALYA', '300 days of sun', '🌊☀️'],
    ['#2b2d5c', '#c45a6a', 'İSTANBUL', 'Two continents, one weekend', '🕌'],
    ['#1d6b55', '#0d3328', 'ANKA BANK', 'Exchange without the queue', '💳'],
    ['#b23a48', '#5c1620', 'TURKISH DELIGHT', 'Take a box home', '🍬'],
    ['#444c57', '#14181d', 'SAAT & CO', 'Never be late again', '⌚'],
    ['#5a3d8a', '#201436', 'SKYNET SIM', 'Data in 90 countries', '📶'],
    ['#8a5a2b', '#3b240f', 'ÇAY EVİ', 'Fresh tea, gate side', '🫖']
]
.forEach((a, i) => {
    if (i == 2 || i == 7) return;
    const side = i % 2 ? 1 : -1;
    ad(side * 11.82, -8 - i * 11 - (i > 5 ? 3 : 0), -side * Math.PI / 2, ...a)
});
[
    [
        ['🚻 Toilets · Tuvalet →'], -9, -24
    ],
    [
        ['← 🧳 Baggage drop'], 8, -10
    ],
    [
        ['Check-in 1–24'], -8, -7
    ],
    [
        ['🕌 Prayer room · Mescit'], 8, -52
    ],
    [
        ['☕ Café · Pharmacy →'], -7, -64
    ],
    [
        ['Duty Free · Gümrüksüz'], -7, -79
    ],
    [
        ['All gates ↑ 4 min'], 6, -86
    ]
].forEach(([l, a, k]) => {
    sign(l, 3.6, .55, a, 6.3, k, 0, '#16323d', '#fff');
    box(.05, .8, .05, steel, a, 6.9, k)
});
// duty free: perfume, hats, souvenirs
const item = (geo, c, px, py, pz, r = .3) => {
    const m = new V.Mesh(geo, mat(c, r));
    m.position.set(px, py, pz);
    S.add(m);
    return m
};
const cy = (a, b, h) => new V.CylinderGeometry(a, b, h, 14);
sign(['DUTY FREE'], 7, 1, -11.6, 3.8, -87, Math.PI / 2, '#7a1f31', '#fff');
box(.15, 3.2, 14, mat(0xfff3dc, .6, {
    emissive: 0x6b5a3a
}), -11.7, 1.6, -87);
box(1, 1, 2.4, mat(0xf3ead8), -9, .5, -93);
[.7, 1.45, 2.2].forEach((y, row) => {
    box(.8, .06, 13.6, mat(0xffffff, .4), -11.25, y, -87);
    for (let i = 0; i < 30; i++) {
        const k = -93.5 + i * .45,
            c = [0xd9a441, 0xc4577a, 0x4f8fc0, 0x7a4fa0, 0x2f8f6f, 0xb03030][(i + row) % 6];
        if (row == 1) {
            i % 2 ? item(new V.BoxGeometry(.16, .3, .2), c, -11.15, y + .18, k, .1) : item(cy(.09, .12, .26), c, -11.15, y + .16, k, .1);
            item(cy(.04, .04, .08), 0xe2c46a, -11.15, y + .36, k)
        } else if (row == 2) {
            if (i % 2) {
                item(cy(.22, .22, .025), c, -11.2, y + .05, k, .9);
                item(cy(.11, .14, .16), c, -11.2, y + .13, k, .9)
            }
        } else {
            if (i % 3 == 0) {
                item(cy(.09, .11, .4), 0xd8c3a0, -11.2, y + .23, k, .8);
                item(new V.ConeGeometry(.12, .22, 12), 0x8a3b2f, -11.2, y + .54, k)
            } else if (i % 3 == 1) {
                [
                    [.14, 0x1c4fa0],
                    [.09, 0xffffff],
                    [.045, 0x111111]
                ].forEach(([r, cl], j) => item(cy(r, r, .02), cl, -11.1 + j * .02, y + .18, k).rotation.z = Math.PI / 2)
            } else item(cy(.07, .045, .17), 0xb5552a, -11.2, y + .12, k)
        }
    }
});
// island table and hat stand
box(1.2, .8, 3, dark, -9.3, .4, -84);
for (let i = 0; i < 14; i++) {
    const px = -9.6 + (i % 2) * .55,
        k = -85.3 + (i >> 1) * .43;
    item(cy(.08, .1, .25 + i % 3 * .07), [0xd9a441, 0xc4577a, 0x8fd0e0][i % 3], px, .95, k, .05);
    item(cy(.035, .035, .06), 0xe2c46a, px, 1.15, k)
}
box(.08, 1.9, .08, steel, -9.4, .95, -91);
[
    [.9, 0xb23a48],
    [1.3, 0xe8dcc0],
    [1.7, 0x1f2a38],
    [2, 0x8a5a2b]
].forEach(([y, c], i) => [-.3, .3].forEach(o => {
    item(cy(.24, .24, .025), c, -9.4, y, -91 + o, .9);
    item(cy(.12, .15, .17), c, -9.4, y + .09, -91 + o, .9)
}));
// café and bookstore
const lit = mat(0xfff0d6, .7, {
        emissive: 0x75603c
    }),
    wood = mat(0xa9764a, .5),
    white = mat(0xf5f2ea, .4);

function store(k, name, bg) {
    box(.15, 3.2, 7, lit, -11.75, 1.6, k);
    [-3.55, 3.55].forEach(o => box(1.9, 3.2, .12, wood, -10.95, 1.6, k + o));
    box(2, .25, 7.2, wood, -10.95, 3.3, k);
    sign([name], 6, .75, -9.93, 3.3, k, Math.PI / 2, bg, '#fff')
}
store(-46, 'BOOKS · KİTAP', '#1f4f46');
[.45, 1.15, 1.85, 2.55].forEach((y, r) => {
    box(.55, .07, 6.8, wood, -11.4, y, -46);
});
const BOOKS = [
    ['Pride and Prejudice', 'Jane Austen', 'Sharp talk and second impressions.'],
    ['Jane Eyre', 'Charlotte Brontë', 'A governess who will not give up her self-respect.'],
    ['Wuthering Heights', 'Emily Brontë', 'Love and revenge on the moors.'],
    ['Crime and Punishment', 'Fyodor Dostoevsky', 'A crime, and the mind that cannot live with it.'],
    ['Anna Karenina', 'Leo Tolstoy', 'A marriage, an affair, a railway.'],
    ['War and Peace', 'Leo Tolstoy', 'Families caught in Napoleon’s war. Not a short flight.'],
    ['Les Misérables', 'Victor Hugo', 'A former convict tries to live a good life.'],
    ['Don Quixote', 'Miguel de Cervantes', 'A reader decides he is a knight.'],
    ['Moby-Dick', 'Herman Melville', 'A captain hunts one whale.'],
    ['Great Expectations', 'Charles Dickens', 'An orphan, a fortune and a secret giver.'],
    ['The Count of Monte Cristo', 'Alexandre Dumas', 'Prison, escape, patient revenge.'],
    ['To Kill a Mockingbird', 'Harper Lee', 'A child watches her town judge a man.'],
    ['1984', 'George Orwell', 'Someone is always watching.'],
    ['The Great Gatsby', 'F. Scott Fitzgerald', 'Parties, money and one green light.'],
    ['Little Women', 'Louisa May Alcott', 'Four sisters growing up.'],
    ['Madame Bovary', 'Gustave Flaubert', 'Dreams too big for a small town.'],
    ['The Brothers Karamazov', 'Fyodor Dostoevsky', 'Three brothers and a murdered father.'],
    ['Frankenstein', 'Mary Shelley', 'A maker runs from what he made.'],
    ['Dracula', 'Bram Stoker', 'Letters and diaries against a vampire.'],
    ['The Picture of Dorian Gray', 'Oscar Wilde', 'The portrait ages; he does not.']
];
const HUE = ['#8c2f39', '#1f4e79', '#2f6b4f', '#6b4c9a', '#8a5a2b', '#334'];
{
    const c = canvas(1360, 560),
        g = c.getContext('2d');
    g.fillStyle = '#3a2a1a';
    g.fillRect(0, 0, 1360, 560);
    for (let r = 0; r < 4; r++)
        for (let i = 0; i < 20; i++) {
            const n = (i + r * 5) % 20;
            g.fillStyle = HUE[(n + r) % 6];
            g.fillRect(i * 68 + 2, r * 140 + 8, 64, 128);
            g.save();
            g.translate(i * 68 + 34, r * 140 + 72);
            g.rotate(-Math.PI / 2);
            g.fillStyle = '#ffe9b0';
            g.textAlign = 'center';
            g.textBaseline = 'middle';
            g.font = '800 17px Overpass,sans-serif';
            g.fillText(BOOKS[n][0], 0, 0, 122);
            g.restore()
        }
    const t = new V.CanvasTexture(c);
    t.encoding = V.sRGBEncoding;
    t.anisotropy = 8;
    const m = new V.Mesh(new V.PlaneGeometry(6.8, 2.8), new V.MeshBasicMaterial({
        map: t
    }));
    m.position.set(-11.3, 1.85, -46);
    m.rotation.y = Math.PI / 2;
    S.add(m)
}
box(1, .8, 3, wood, -9.3, .4, -46);
for (let i = 0; i < 24; i++) item(new V.BoxGeometry(.3, .06, .4), [0xc0392b, 0xf1c40f, 0x2874a6, 0xecf0f1][i % 4], -9.55 + (i % 2) * .45, .84 + (i % 3) * .065, -47.2 + (i >> 2) * .48);
store(-62, 'CAFÉ · SİMİT & ÇAY', '#8a3b1f');
box(.9, 1.05, 6, wood, -10.1, .52, -62);
box(1, .08, 6.2, white, -10.1, 1.09, -62);
[1.7, 2.4].forEach(y => {
    box(.45, .05, 6.6, wood, -11.45, y, -62);
    for (let i = 0; i < 16; i++) item(cy(.11, .09, .24), [0xf5f2ea, 0xb23a48, 0x8a5a2b][i % 3], -11.4, y + .15, -65 + i * .4)
});
[-64, -63.2].forEach(k => {
    item(new V.BoxGeometry(.5, .55, .5), 0xb9bfc4, -10.2, 1.4, k, .2);
    item(cy(.06, .05, .12), 0xffffff, -9.85, 1.19, k)
});
for (let i = 0; i < 14; i++) {
    const k = -61.6 + (i % 7) * .4,
        px = -10.3 + (i > 6) * .4;
    i < 7 ? item(new V.TorusGeometry(.12, .045, 8, 16), 0xb9722e, px, 1.19, k, .8).rotation.x = Math.PI / 2 : item(cy(.12, .12, .14), [0xf2c9d0, 0x6b3b22, 0xf5e2b8][i % 3], px, 1.2, k, .7)
}
[-55.5, -68].forEach(k => {
    item(cy(.5, .5, .05), 0xf5f2ea, -7.8, .78, k);
    item(cy(.05, .2, .76), 0x5b666c, -7.8, .39, k);
    item(cy(.06, .05, .13), 0xb23a48, -7.6, .87, k + .15);
    [-.85, .85].forEach(o => {
        box(.55, .08, .55, wood, -7.8, .46, k + o);
        box(.55, .6, .08, wood, -7.8, .8, k + o * 1.33)
    })
});

function store2(k, a, name, bg, shape, colors) {
    box(.15, 3.2, 7, lit, a * 11.75, 1.6, k);
    [-3.55, 3.55].forEach(o => box(1.9, 3.2, .12, wood, a * 10.95, 1.6, k + o));
    box(2, .25, 7.2, wood, a * 10.95, 3.3, k);
    sign([name], 6, .75, a * 9.93, 3.3, k, -a * Math.PI / 2, bg, '#fff');
    [.7, 1.45, 2.2].forEach((y, r) => {
        box(.6, .06, 6.6, white, a * 11.35, y, k);
        for (let i = 0; i < 12; i++) {
            const c = colors[(i + r) % colors.length],
                z = k - 3 + i * .54;
            if (shape == 'toy') {
                item(new V.SphereGeometry(.16, 10, 8), c, a * 11.2, y + .19, z);
                if (i % 2) item(new V.SphereGeometry(.1, 8, 6), c, a * 11.2, y + .4, z)
            } else if (shape == 'tech') {
                item(new V.BoxGeometry(.05, .34, .22), 0x111418, a * 11.2, y + .21, z, .1);
                item(new V.BoxGeometry(.02, .28, .18), c, a * 11.16, y + .21, z, .2)
            } else {
                item(new V.BoxGeometry(.3, .12, .4), c, a * 11.25, y + .09, z, .9);
                item(new V.BoxGeometry(.3, .1, .38), colors[(i + r + 2) % colors.length], a * 11.25, y + .2, z, .9)
            }
        }
    });
    box(.9, 1, 3, wood, a * 9.9, .5, k)
}
store2(-30, -1, 'TOYS · OYUNCAK', '#c2571a', 'toy', [0xe63946, 0xffb703, 0x2a9d8f, 0x8ecae6]);
store2(-25, 1, 'TECH', '#1d3557', 'tech', [0x4cc9f0, 0xb5179e, 0x80ed99]);
store2(-89, 1, 'FASHION · MODA', '#6d2e46', 'cloth', [0x22333b, 0xeae0d5, 0xc6ac8f, 0x9b2226, 0x335c81]);
// floor guide lines, ceiling beams, queue ropes
[-1.9, 1.9].forEach(a => {
    const l = box(.12, .01, 100, mat(0xd9a92a, .4), a, .01, -48);
    l.castShadow = false
});
for (let k = -4; k > -96; k -= 8) box(24, .18, .3, mat(0x9aa2a6, .6), 0, 7.05, k - 4).castShadow = false;
[-1, 1].forEach(a => {
    [-29, -32, -35, -38].forEach(k => item(cy(.04, .04, 1), 0xaab2b6, a, .5, k));
    const r = box(.04, .05, 9, mat(0x1f4f8a), a, .95, -33.5);
    r.castShadow = false
});
// bins, plants, trolleys, suitcases
[-12, -34, -55, -80].forEach(k => {
    box(.5, .9, .5, steel, -10.6, .45, k);
    item(cy(.28, .2, .6), 0x8d8275, 10.7, .3, k - 3, .9);
    item(new V.SphereGeometry(.55, 9, 7), 0x3f6b3a, 10.7, 1.05, k - 3, 1)
});
[
    [-8, -14],
    [9, -32],
    [8, -45],
    [-9, -58]
].forEach(([a, k], i) => {
    box(.6, .08, .9, steel, a, .25, k);
    box(.08, .9, .08, steel, a, .7, k + .45);
    item(new V.BoxGeometry(.5, .65, .3), [0x2e4a66, 0x7a3035, 0x45604a, 0x222222][i], a, .62, k)
});
// people: Microsoft Rocketbox avatars (MIT)
const loader = new V.GLTFLoader(),
    tl = new V.TextureLoader(),
    models = {},
    clips = {},
    actors = [];
const load = n => new Promise((ok, no) => loader.load(DATA[n + '.glb'], ok, undefined, no));
async function loadPeople() {
    for (const n of ['walk', 'run', 'idle', 'sit']) {
        const c = (await load(n)).animations[0];
        c.tracks.forEach(t => {
            if (t.name.endsWith('.position')) {
                const v = t.values,
                    N = v.length / 3;
                for (let k = 0; k < 3; k++) {
                    const d = v[(N - 1) * 3 + k] - v[k];
                    for (let i = 0; i < N; i++) v[i * 3 + k] -= d * i / (N - 1)
                }
            }
        });
        c.tracks = c.tracks.filter(t => !t.name.endsWith('.scale'));
        clips[n] = c
    }
    for (const n of ['hero', 'm1', 'f1', 'f2', 'g1', 'g2', 'att', 'm2', 'm3', 'm4', 'f3', 'f4', 'f5']) {
        const g = (await load(n)).scene;
        g.traverse(o => {
            if (!o.isMesh) return;
            o.castShadow = true;
            o.frustumCulled = false;
            const fix = m => {
                const part = m.name.split('_').pop(),
                    op = part == 'opacity',
                    t = tl.load(DATA[`${n}_${part}.${op?'png':'jpg'}`]);
                t.flipY = false;
                t.encoding = V.sRGBEncoding;
                return new V.MeshStandardMaterial({
                    map: t,
                    roughness: .75,
                    skinning: true,
                    transparent: false,
                    alphaTest: op ? .4 : 0,
                    side: op ? V.DoubleSide : V.FrontSide
                })
            };
            o.material = Array.isArray(o.material) ? o.material.map(fix) : fix(o.material)
        });
        models[n] = g
    }
}

function person(n) {
    const p = new V.Group(),
        m = V.SkeletonUtils.clone(models[n]);
    p.add(m);
    S.add(p);
    m.updateMatrixWorld(true);
    let head;
    m.traverse(o => {
        if (o.isBone && /Head$/.test(o.name)) head = head || o;
        if (o.isBone && /R_?\s?UpperArm$/.test(o.name)) p.arm = o
    });
    m.scale.multiplyScalar(1.62 / head.getWorldPosition(new V.Vector3()).y);
    p.mix = new V.AnimationMixer(m);
    p.acts = {};
    for (const k in clips) p.acts[k] = p.mix.clipAction(clips[k]);
    p.play = k => {
        if (p.cur == k) return;
        const a = p.acts[k];
        a.reset().play();
        if (p.cur) a.crossFadeFrom(p.acts[p.cur], .25);
        p.cur = k
    };
    p.play('idle');
    p.mix.update(Math.random() * 3);
    actors.push(p);
    return p
}
let crowd = [],
    line = [],
    hero, officer, guards = [];

function populate() {
    hero = person('hero');
    const strap = new V.Mesh(new V.BoxGeometry(.05, .75, .02), mat(0x3a2416, .6));
    strap.position.set(0, 1.25, .15);
    strap.rotation.z = .6;
    const satchel = new V.Mesh(new V.BoxGeometry(.16, .3, .38), mat(0x5d3b25, .5));
    satchel.position.set(-.31, .93, 0);
    satchel.castShadow = true;
    hero.add(strap, satchel);
    const kinds = ['m1', 'f1', 'f2', 'm2', 'f3', 'm3', 'f4', 'm4', 'f5'];
    crowd = Array.from({
        length: 36
    }, (_, i) => {
        const p = person(kinds[i % 9]);
        if (i % 3 == 0) {
            const c = new V.Mesh(new V.BoxGeometry(.38, .55, .22), mat([0x2e4a66, 0x7a3035, 0x1d1d1f, 0x2f6b4f, 0xc49a45][i % 5], .3));
            c.position.set(.42, .34, -.15);
            const h = new V.Mesh(new V.BoxGeometry(.03, .4, .03), mat(0x99a0a4, .3));
            h.position.set(.42, .8, -.15);
            p.add(c, h)
        }
        const side = i % 5 < 4;
        p.cross = !side;
        p.position.set(side ? (i % 2 ? 1 : -1) * (2.6 + Math.random() * 2.6) : Math.random() * 150 - 75, 0, side ? [
            [-6, -35],
            [-44, -71],
            [-79, -95]
        ][i % 3][0] - Math.random() * 16 : -106 - Math.random() * 8);
        p.range = [
            [-36, -4],
            [-72, -44],
            [-96, -79]
        ][i % 3];
        p.v = (Math.random() < .5 ? -1 : 1) * (1 + Math.random() * .4);
        p.rotation.y = p.cross ? Math.sign(p.v) * Math.PI / 2 : p.v > 0 ? 0 : Math.PI;
        return p
    });
    line = Array.from({
        length: QUEUE_PEOPLE
    }, (_, i) => {
        const p = person(kinds[(i * 2 + 3) % 9]);
        p.rotation.y = Math.PI;
        return p
    });
    [
        ['g1', -2.3, -38.8],
        ['g2', 4.3, -35.8],
        ['g1', 4.2, -40.8],
        ['g2', -4, -38]
    ].forEach(a => {
        const g = person(a[0]);
        g.position.set(a[1], 0, a[2]);
        g.rotation.y = a[1] < 0 ? .5 : -.6;
        guards.push(g)
    });
    officer = person('g1');
    officer.position.set(CX, 0, -75.35);
    XS.forEach((x, i) => {
        if (i == FREE) return;
        const o = person('g1');
        o.position.set(x, 0, -75.35);
        const q = person(kinds[(i * 2 + 1) % 9]);
        q.position.set(x, 0, -73.8);
        q.rotation.y = Math.PI
    });
    dress();
    gates(kinds)
}
// props: tray, watch, passport, bag parts, gates
const prop = (w, h, d, c, r = .5) => {
    const m = new V.Mesh(new V.BoxGeometry(w, h, d), mat(c, r));
    m.castShadow = true;
    S.add(m);
    return m
};
const tray = prop(.55, .07, .75, 0xb9c0c5),
    wm = new V.Group(),
    pass = prop(.11, .15, .02, 0x6d1b2b);
tray.position.set(2.6, 1.15, -37);
pass.visible = false;
wm.add(new V.Mesh(new V.TorusGeometry(.042, .012, 8, 20), mat(0x222222, .3)), new V.Mesh(new V.CylinderGeometry(.033, .033, .018, 20), mat(0xd8dde0, .2)));
wm.children[0].rotation.x = Math.PI / 2;
wm.children[1].position.z = .045;
wm.children[1].rotation.x = Math.PI / 2;
S.add(wm);
const attendants = [],
    boarders = [];

function bone(p, n) {
    let r;
    p.traverse(o => {
        if (o.isBone && o.name.replace(/[ _]/g, '').endsWith(n)) r = r || o
    });
    return r
}

function rig(p) {
    p.b = {};
    ['RUpperArm', 'RForearm', 'RHand', 'LUpperArm', 'LForearm', 'LHand'].forEach(n => p.b[n] = bone(p, n));
    p.saved = []
}
// bend an arm so the hand reaches a point (w: 0 to 1)
function reach(p, side, to, w) {
    if (w <= 0) return;
    const up = p.b[side + 'UpperArm'],
        fore = p.b[side + 'Forearm'];
    [up, fore].forEach(b => p.saved.push([b, b.quaternion.clone()]));
    p.updateMatrixWorld(true);
    const pos = o => o.getWorldPosition(new V.Vector3()),
        A0 = pos(up),
        B0 = pos(fore),
        H0 = handPos(p, side),
        a = A0.distanceTo(B0),
        b = B0.distanceTo(H0);
    const goal = H0.clone().lerp(to, Math.min(1, w)),
        dir = goal.clone().sub(A0),
        d = Math.max(Math.abs(a - b) + .02, Math.min(a + b - .01, dir.length()));
    dir.normalize();
    // the elbow points down, slightly out and back
    const rot = new V.Quaternion();
    p.getWorldQuaternion(rot);
    const pole = new V.Vector3(side == 'R' ? -.5 : .5, -1, -.35).applyQuaternion(rot);
    pole.addScaledVector(dir, -pole.dot(dir)).normalize();
    const x = (a * a - b * b + d * d) / (2 * d),
        elbow = A0.clone().addScaledVector(dir, x).addScaledVector(pole, Math.sqrt(Math.max(0, a * a - x * x))),
        end = A0.clone().addScaledVector(dir, d);
    const aim = (bn, from, dest) => {
        const o = pos(bn),
            q = new V.Quaternion().setFromUnitVectors(from.sub(o).normalize(), dest.clone().sub(o).normalize()),
            bw = bn.getWorldQuaternion(new V.Quaternion()),
            pw = bn.parent.getWorldQuaternion(new V.Quaternion());
        bn.quaternion.copy(pw.invert().multiply(q).multiply(bw));
        p.updateMatrixWorld(true)
    };
    aim(up, pos(fore), elbow);
    aim(fore, handPos(p, side), end)
}
const handPos = (p, s) => p.b[s + 'Hand'].getWorldPosition(new V.Vector3());

function gates(kinds) {
    const cyl = (r, h, c, x, y, z) => {
        const m = new V.Mesh(new V.CylinderGeometry(r, r, h, 10), mat(c, .3));
        m.position.set(x, y, z);
        S.add(m)
    };
    [
        [-44, 1, 'A6', 'Rome'],
        [-30, 1, 'A8', 'Paris'],
        [-16, 1, 'A10', 'Athens'],
        [16, 1, 'B6', 'Berlin'],
        [30, 1, 'B8', 'Dubai'],
        [44, 1, 'B10', 'Tokyo'],
        [-40, -1, 'A14', 'Vienna'],
        [-23, -1, 'A16', 'Ankara'],
        [23, -1, 'B14', 'Doha'],
        [40, -1, 'B16', 'Toronto']
    ].forEach(([x, f, code, city], n) => {
        const w = f > 0 ? -121.85 : -98.15,
            z = d => w + f * d;
        box(2.4, 3, .1, dark, x, 1.5, w);
        box(1, 2.6, .06, glass, x - .55, 1.4, z(.1));
        box(1, 2.6, .06, glass, x + .55, 1.4, z(.1));
        const draw = sign(['GATE ' + code, city], 3.4, 1.3, x, 4.3, z(.15), f > 0 ? 0 : Math.PI, '#16323d', '#ffd21f');
        box(1.5, 1.1, .6, mat(0x2c4652, .4), x + 2.2, .55, z(1.7));
        box(.5, .35, .05, dark, x + 2.2, 1.3, z(1.7));
        const a = person('att');
        a.position.set(x + 2.2, 0, z(1));
        a.rotation.y = f > 0 ? 0 : Math.PI;
        if (code == 'A16') {
            a16 = draw;
            clerk = a;
            rig(a)
        }
        [0, 1].forEach(i => {
            const p = person(kinds[(n + i * 4) % 9]);
            p.position.set(x - .2 - i * .9, 0, z(2.6 + i * .5));
            p.rotation.y = f > 0 ? Math.PI : 0
        });
        [1, 2.2, 3.4].forEach(d => {
            cyl(.04, 1, 0xaab2b6, x + .9, .5, z(d));
            cyl(.16, .04, 0x555d61, x + .9, .02, z(d))
        });
        box(.04, .06, 2.4, mat(0x1f4f8a), x + .9, .95, z(2.2));
        cyl(.09, .5, 0xb02a22, x - 1.7, .7, z(.2))
    })
}

function dress() {
    const kinds = ['m1', 'f1', 'f2', 'm2', 'f3', 'm3', 'f4', 'm4', 'f5'];
    rig(hero);
    rig(officer);
    [
        [-10.9, -46],
        [-10.9, -61],
        [-10.6, -90],
        [-10.8, -30],
        [10.8, -25],
        [10.8, -89]
    ].forEach(([a, k]) => {
        const p = person('att');
        p.position.set(a, 0, k);
        p.rotation.y = a < 0 ? Math.PI / 2 : -Math.PI / 2
    });
    [-55.5, -68].forEach((k, i) => [-.85, .85].forEach((o, j) => {
        if (i + j == 2) return;
        const p = person(['f1', 'm1', 'f2'][i + j]);
        p.position.set(-7.8, 0, k + o);
        p.rotation.y = o > 0 ? Math.PI : 0;
        p.play('sit');
        p.mix.update(j + i)
    }));
    [-1, 1].forEach(e => {
        const gx = e * 76;
        const top = sign([e > 0 ? 'B12  LONDON' : 'A12  İZMİR', 'Boarding TK ' + (e > 0 ? '1923' : '2140')], 6, 1.8, gx, 5.9, -110, -e * Math.PI / 2, '#16323d', '#ffd21f');
        if (e > 0) b12.push(top);
        box(1, 1.15, 2.6, dark, e * 78, .58, -108);
        box(.2, 3.6, 3, dark, e * 84.8, 1.8, -112);
        sign(['✈ To aircraft'], 2.8, .7, e * 84.6, 4, -112, -e * Math.PI / 2);
        const a = person('att');
        rig(a);
        a.position.set(e * 79, 0, -108);
        a.rotation.y = -e * Math.PI / 2;
        attendants.push(a);
        const b = person('att');
        b.position.set(e * 79, 0, -110);
        b.rotation.y = -e * Math.PI / 2;
        for (let i = 0; i < 3; i++) {
            const q = person(['m3', 'f3', 'm4'][i]);
            rig(q);
            q.position.set(e * (76.9 - i * 1.4), 0, -108);
            q.rotation.y = e * Math.PI / 2;
            boarders.push(q)
        }
        [-102, -103.8, -116.5, -119].forEach((z0, r) => {
            for (let i = 0; i < 9; i++) {
                const sx = e * (56 + i * 2);
                box(.9, .1, .6, dark, sx, .48, z0);
                box(.9, .7, .1, dark, sx, .9, z0 + (r < 2 ? .33 : -.33));
                box(.1, .45, .1, steel, sx, .22, z0);
                if ((i + r) % 3 == 0) {
                    const q = person(kinds[(i * 4 + r) % 9]);
                    q.position.set(sx, 0, z0 + (r < 2 ? -.05 : .05));
                    q.rotation.y = r < 2 ? Math.PI : 0;
                    q.play('sit');
                    q.mix.update(Math.random() * 4)
                }
            }
        })
    })
}
// ceiling, windows, baggage belt
box(24, .2, 98, mat(0xd9dde0, .9), 0, 7.3, -49).castShadow = false;
for (let k = -4; k > -96; k -= 8)[-6, 6].forEach(a => box(2.4, .05, .5, mat(0xffffff, 1, {
    emissive: 0xfff4e0
}), a, 7.18, k));
box(1.3, .12, 9, dark, 3, 1.05, -38);
for (let k = -35; k > -42; k -= 2.2) {
    box(.9, .14, .6, mat(0x8b9196, .5), 3, 1.18, k)
}
// sound: synthesised, no files
let A, hum;

function audio() {
    if (A) return;
    A = new(window.AudioContext || window.webkitAudioContext)();
    const b = A.createBuffer(1, A.sampleRate * 2, A.sampleRate),
        d = b.getChannelData(0);
    let l = 0;
    for (let i = 0; i < d.length; i++) {
        l = (l + Math.random() * .1 - .05) * .98;
        d[i] = l
    }
    const s = A.createBufferSource(),
        f = A.createBiquadFilter();
    s.buffer = b;
    s.loop = true;
    f.type = 'lowpass';
    f.frequency.value = 900;
    hum = A.createGain();
    s.connect(f);
    f.connect(hum);
    hum.connect(A.destination);
    s.start()
}

function beep(f, len, vol = .08, type = 'sine', at = 0) {
    if (!A) return;
    const o = A.createOscillator(),
        g = A.createGain(),
        t = A.currentTime + at;
    o.type = type;
    o.frequency.value = f;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(g);
    g.connect(A.destination);
    o.start(t);
    o.stop(t + len)
}
let sayT;

function say(t, sec = 5) {
    $('say').textContent = t;
    $('say').hidden = false;
    clearTimeout(sayT);
    sayT = setTimeout(() => $('say').hidden = true, sec * 1000)
}

function announce(t) {
    beep(660, .5);
    beep(520, .7, .08, 'sine', .4);
    say('🔊 ' + t, 7);
}

function menu(title, opts) {
    const m = $('menu');
    m.innerHTML = '';
    const h = document.createElement('p');
    h.textContent = title;
    m.append(h);
    opts.forEach(([t, f]) => {
        const b = document.createElement('button');
        b.textContent = t;
        b.onclick = () => {
            m.hidden = true;
            f()
        };
        m.append(b)
    });
    m.hidden = false;
    m.querySelector('button').focus()
}

function bag(i) {
    if (over) return;
    begin();
    if (i == 0) {
        if (control == 'asked' && !seq) return passportOut();
        return say('Your passport is safe here.')
    }
    if (i == 4) {
        if (control == 'ticket' && !seq) return giveTicket();
        return say('Your return ticket: London to İzmir, Sunday.')
    }
    if (i == 1) {
        log('Read your notebook.');
        return say('Your handwriting: “London, gate B12. Don’t be late.”')
    }
    if (i == 2) return say('Cards, a few lira, an old photo.');
    stress = Math.max(0, stress - .15);
    time -= 4;
    log('Stopped to drink water.');
    say('One slow sip. Your shoulders drop.')
}

function watch() {
    if (over || seq) return;
    begin();
    if (secured) return say(clock() + ' left.');
    if (queue && watchOn) {
        log('Took the watch off while queuing.');
        say('Watch off early. Ready for the tray.');
        return run([
            [.8, k => {
                reach(hero, 'L', at(-.05, 1.25, .3), k);
                reach(hero, 'R', handPos(hero, 'L'), k)
            }],
            [.6, k => {
                reach(hero, 'L', at(-.05, 1.25, .3), 1 - k);
                reach(hero, 'R', handPos(hero, 'L'), 1 - k)
            }, () => {
                held = 'bag';
                watchOn = false
            }]
        ], () => {})
    }
    if (!watchOn) return say('It is in the tray. Walk through the arch.');
    if (hz > -30 || hz < -39.8) return say(clock() + ' left. You can take it off at the X-ray belt.');
    target = null;
    hx = 1.75;
    hz = -37;
    face = Math.PI / 2;
    log('Took off your watch and put it in the tray.');
    run([
        [.8, k => {
            reach(hero, 'L', at(.02, 1.25, .3), k);
            reach(hero, 'R', handPos(hero, 'L'), k)
        }],
        [.7, k => {
            reach(hero, 'L', at(.02, 1.25, .3), 1);
            reach(hero, 'R', handPos(hero, 'L'), 1)
        }, () => {
            held = 'R';
            watchOn = false
        }],
        [1, k => {
            reach(hero, 'L', at(.02, 1.25, .3), 1 - k);
            reach(hero, 'R', tray.position, k)
        }],
        [.6, k => reach(hero, 'R', tray.position, 1 - k), () => held = 'tray']
    ], () => {
        hx = 0;
        hz = -38.6;
        face = Math.PI;
        yaw = 0;
        say('Watch is in the tray. Walk through the arch.')
    })
}

function collect() {
    hx = 1.75;
    hz = -42;
    face = Math.PI / 2;
    target = null;
    tray.position.z = -42;
    run([
        [1, k => reach(hero, 'R', tray.position, k)],
        [.5, k => reach(hero, 'R', tray.position, 1), () => held = 'R'],
        [.9, k => {
            reach(hero, 'L', at(.02, 1.25, .3), k);
            reach(hero, 'R', handPos(hero, 'L'), k)
        }],
        [.8, k => {
            reach(hero, 'L', at(.02, 1.25, .3), 1);
            reach(hero, 'R', handPos(hero, 'L'), 1)
        }, () => {
            held = 'L';
            watchOn = true
        }],
        [.5, k => {
            reach(hero, 'L', at(.02, 1.25, .3), 1 - k);
            reach(hero, 'R', handPos(hero, 'L'), 1 - k)
        }]
    ], () => {
        hx = 0;
        hz = -44;
        face = Math.PI;
        yaw = 0;
        say('Watch back on your wrist.')
    })
}
// a point relative to the character: right, up, forward
const at = (r, y, f) => new V.Vector3(hx - Math.cos(face) * r + Math.sin(face) * f, y, hz + Math.sin(face) * r + Math.cos(face) * f);
let seq = null,
    held = 'L',
    control = 'wait',
    hold = 0;

function run(steps, done) {
    seq = {
        steps,
        done,
        t: 0
    }
}

function passportOut() {
    $('bag').hidden = true;
    $('say').hidden = true;
    control = 'busy';
    const give = at(0, 1.25, .6);
    run([
        [.8, k => reach(hero, 'R', at(.3, .95, -.02), k)],
        [.5, k => reach(hero, 'R', at(.3, .95, -.02), 1), () => pass.visible = true],
        [.9, k => {
            reach(hero, 'R', at(.3, .95, -.02).lerp(give, k), 1);
            reach(officer, 'R', give, k)
        }],
        [.5, k => {
            reach(hero, 'R', give, 1 - k);
            reach(officer, 'R', give, 1)
        }, () => hold = 1],
        [.6, k => reach(officer, 'R', give, 1 - k * .5)]
    ], () => passport(0))
}

function voice() {}
// each node: their line, then [your line, their reply, next node, seconds lost]
function talk(who, tree, id, done, heard) {
    const n = tree[id],
        m = $('menu');
    $('say').hidden = true;
    m.innerHTML = '';
    const line = (t, c) => {
        const p = document.createElement('p');
        p.textContent = t;
        p.style.cssText = 'margin:4px 0;color:' + c;
        m.append(p)
    };
    line(who + ': ' + (heard || n[0]), '#fff');
    if (!heard) voice(n[0], .8);
    n.slice(1).forEach(([you, reply, next, cost = 0]) => {
        const b = document.createElement('button');
        b.textContent = you;
        b.onclick = () => {
            time -= cost;
            if (cost) {
                did.stumble++;
                stress = Math.min(1, stress + cost / 100);
                log('Stumbled: “' + you + '”')
            }
            m.innerHTML = '';
            line('You: ' + you, '#ffd21f');
            line(who + ': ' + reply, '#fff');
            voice(reply, .8);
            setTimeout(() => {
                if (over) return;
                if (next) talk(who, tree, next, done);
                else {
                    m.hidden = true;
                    done()
                }
            }, 1700 + reply.length * 35)
        };
        m.append(b)
    });
    m.hidden = false
}
const PASS = {
    a: ['Evening. You look like you ran here.', ['My flight leaves in a few minutes.', 'Then let’s not waste any of them.', 'b'],
        ['I’m fine, thank you. How are you?', 'Twelve hours on my feet. Thanks for asking.', 'b'],
        ['Running? Me? No.', 'Your face disagrees.', 'b', 5]
    ],
    b: ['So where are you off to?', ['London. Gate B12.', 'London. Take an umbrella.', 'c'],
        ['Somewhere rainy, I hope.', 'That narrows it down very little. Which city?', 'b', 15]
    ],
    c: ['And what’s taking you there?', ['Visiting a friend for a few days.', 'Lovely. Staying with them?', 'd'],
        ['A work meeting.', 'Couldn’t do it on video? Where will you sleep?', 'd'],
        ['Honestly, it’s a long story…', 'I have a long queue. Short version, please.', 'c', 20]
    ],
    d: ['Where will you be staying?', ['With my friend. I fly back Sunday.', 'Good. Can I see the return ticket?', 'e'],
        ['I’ll work it out when I land.', 'That’s not my favourite answer. Return ticket, please.', 'e', 20]
    ],
    e: ['May I see your return ticket?', ['It’s in my bag. One second.', 'Go ahead.', null],
        ['I’m sure I had it somewhere…', 'Check your bag. I’ll wait.', null, 25]
    ],
    f: ['Found it?', ['Yes! Sorry, it’s been a day.', 'Happens to everyone. Safe flight.', null]]
};
const GATE = {
    a: ['Hi there! You just made it. How are you doing?', ['Out of breath, but here.', 'You’re here, that’s what counts. Window or aisle today?', 'b'],
        ['Please tell me I’m not too late.', 'Not yet. Deep breath. Window or aisle?', 'b']
    ],
    b: ['Window or aisle?', ['Window, if you have it.', '14A. You’ll see the whole bay on take-off. Boarding pass, please.', null],
        ['Anything with a seat.', 'Ha! I can manage that. Boarding pass, please.', null]
    ]
};

function passport() {
    talk('Officer', PASS, 'a', () => {
        control = 'ticket';
        $('bag').hidden = false;
        say('Officer: “The return ticket, please.” Take it from your bag.', 8)
    })
}

function giveTicket() {
    $('bag').hidden = true;
    $('say').hidden = true;
    control = 'busy';
    const give = () => at(0, 1.25, .6);
    run([
        [.7, k => reach(hero, 'L', at(-.3, .95, 0), k)],
        [.8, k => reach(hero, 'L', at(-.3, .95, 0).lerp(give(), k), 1), () => 0],
        [.9, k => {
            reach(hero, 'L', give(), 1);
            reach(officer, 'R', give(), k)
        }],
        [.8, k => {
            reach(hero, 'L', give(), 1 - k);
            reach(officer, 'R', give(), 1 - k)
        }]
    ], stampIt);
    tkOn = 2.5
}

function stampIt() {
    stamped = true;
    control = 'done';
    beep(180, .2, .3, 'square');
    log('Passport stamped.');
    say('*Stamp* Officer: “B gates are on your right.”');
    const give = at(0, 1.25, .6);
    run([
        [.8, k => {
            reach(officer, 'R', give, k);
            reach(hero, 'R', give, k)
        }],
        [.8, k => {
            reach(officer, 'R', give, 1 - k);
            reach(hero, 'R', at(.3, .95, -.02), 1)
        }, () => hold = 0],
        [.5, k => reach(hero, 'R', at(.3, .95, -.02), 1 - k), () => pass.visible = false]
    ], () => {})
}
// frustration: a grunt and a hand to the face
let nextAlert = STRESS_FROM,
    alertT = 0,
    hinted = false,
    breath = 0,
    look = 0,
    gesture = 0,
    next = 1,
    facepalm = 0,
    greeted = false,
    gateDone = false;

function grunt() {
    if (!A) return;
    const t = A.currentTime,
        o = A.createOscillator(),
        f = A.createBiquadFilter(),
        g = A.createGain();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(115 + Math.random() * 60, t);
    o.frequency.exponentialRampToValueAtTime(75, t + .45);
    f.type = 'bandpass';
    f.frequency.value = 550;
    f.Q.value = 3;
    g.gain.setValueAtTime(.001, t);
    g.gain.exponentialRampToValueAtTime(1, t + .07);
    g.gain.exponentialRampToValueAtTime(.001, t + .5);
    o.connect(f);
    f.connect(g);
    g.connect(A.destination);
    o.start(t);
    o.stop(t + .5);
    say(pick(['“Ughh… come on!”', '“Hnngh. No, no, no.”', '“Argh, I’m going to miss it.”', '“Mmf. Move, move.”']), 3)
}
const BROWSE_COST = 5;
const SHOPS = {
    books: {
        z: -46,
        name: 'BOOKS · KİTAP',
        who: 'Bookseller',
        hi: 'Hello! Something to read on the plane?',
        items: BOOKS.map(b => [b[0], b[1], b[2]])
    },
    cafe: {
        z: -62,
        name: 'CAFÉ · SİMİT & ÇAY',
        who: 'Barista',
        hi: 'Hi there! You look like you need a tea.',
        items: [
            ['Turkish tea', '₺60', 'Hot, small glass, fast.'],
            ['Turkish coffee', '₺110', 'Worth it, but it takes a moment.'],
            ['Simit', '₺70', 'Still warm.'],
            ['Cheese toast', '₺190', 'Two minutes on the grill.'],
            ['Baklava', '₺220', 'Pistachio, very sweet.'],
            ['Ayran', '₺80', 'Cold and salty.']
        ]
    },
    duty: {
        z: -87,
        name: 'DUTY FREE',
        who: 'Sales assistant',
        hi: 'Welcome! Would you like to try a perfume?',
        items: [
            ['Citrus perfume', '€48', 'Lemon and fig. Light.'],
            ['Rose perfume', '€62', 'Isparta rose, very soft.'],
            ['Amber perfume', '€75', 'Warm and heavy.'],
            ['Sun hat', '€22', 'Straw, with a red band.'],
            ['Wool cap', '€18', 'For London weather.'],
            ['Nazar charm', '€9', 'Glass evil-eye bead, for a safe trip.'],
            ['Tea glass set', '€24', 'Six tulip glasses.'],
            ['Galata Tower model', '€15', 'İstanbul on your desk.'],
            ['Turkish delight', '€12', 'A box for your friend.']
        ]
    }
};
Object.assign(SHOPS, {
    toys: {
        z: -30,
        s: -1,
        name: 'TOYS · OYUNCAK',
        who: 'Shopkeeper',
        hi: 'Hi! Looking for a present for someone small?',
        items: [
            ['Teddy bear', '€16', 'Very soft. Fits in a cabin bag.'],
            ['Wooden plane', '€11', 'Made to survive a toddler.'],
            ['Puzzle', '€9', 'Keeps anyone busy on a flight.'],
            ['Football', '€14', 'I can let the air out for you.']
        ]
    },
    tech: {
        z: -25,
        s: 1,
        name: 'TECH',
        who: 'Assistant',
        hi: 'Hello! Need a charger before you fly?',
        items: [
            ['Power bank', '€29', 'Charged and ready.'],
            ['Headphones', '€55', 'They block out crying babies.'],
            ['Travel adapter', '€15', 'You will need this in London.'],
            ['Phone cable', '€8', 'The one everyone forgets.']
        ]
    },
    fashion: {
        z: -89,
        s: 1,
        name: 'FASHION · MODA',
        who: 'Stylist',
        hi: 'Welcome! It rains in London. Have you got a jacket?',
        items: [
            ['Rain jacket', '€69', 'Folds into its own pocket.'],
            ['Scarf', '€24', 'Warm and light.'],
            ['Leather belt', '€30', 'Mind the metal detector.'],
            ['Warm socks', '€10', 'Your feet will thank you.']
        ]
    }
});
let openShop = null;
const met = {};

function browse(k) {
    const p = SHOPS[k];
    openShop = k;
    begin();
    target = null;
    $('menu').hidden = true;
    log('Browsed ' + p.name + '.');
    const el = $('shop');
    el.innerHTML = '';
    const add = (tag, t, cls) => {
        const e = document.createElement(tag);
        e.textContent = t;
        if (cls) e.className = cls;
        el.append(e);
        return e
    };
    add('h2', p.name);
    add('button', '✕ Leave the shop (E)').onclick = closeShop;
    const note = add('p', p.who + ': “Take a look. Click anything.”', 'note');
    const grid = add('div', '', k);
    p.items.forEach(([n, sub, info], i) => {
        const b = document.createElement('button');
        b.innerHTML = '<b></b><i></i>';
        b.querySelector('b').textContent = n;
        if (k != 'books') {
            const pic = document.createElement('span');
            pic.textContent = Array.from({
                cafe: '🫖☕🥨🥪🍯🥛',
                duty: '🍋🌹🧴👒🧢🧿🍵🗼🍬',
                toys: '🧸🛫🧩⚽',
                tech: '🔋🎧🔌📱',
                fashion: '🧥🧣👖🧦'
            } [k].matchAll(/\p{Extended_Pictographic}/gu), m => m[0])[i];
            pic.setAttribute('aria-hidden', 'true');
            pic.style.fontSize = '46px';
            b.prepend(pic)
        }
        b.querySelector('i').textContent = sub;
        if (k == 'books') b.style.background = HUE[i % 6];
        b.onclick = () => {
            time -= BROWSE_COST;
            log('Looked at ' + n + '.');
            note.textContent = n + ' · ' + sub + '. ' + p.who + ': “' + info + '” ';
            const buy = document.createElement('button');
            buy.textContent = 'Buy it';
            buy.onclick = () => {
                time -= 10;
                did.bought.push(n);
                log('Bought ' + n + '.');
                note.textContent = p.who + ': “It’s yours. Safe flight!”';
                drawPass()
            };
            note.append(buy)
        };
        grid.append(b)
    });
    el.hidden = false;
    el.scrollTop = 0
}

function closeShop() {
    openShop = null;
    $('shop').hidden = true
}

function greet(k) {
    const p = SHOPS[k];
    met[k] = true;
    target = null;
    begin();
    menu(p.who + ': “' + p.hi + '”', [
        ['Show me, please.', () => browse(k)],
        ['How is your day going?', () => {
            did.chat++;
            time -= 10;
            log('Chatted with the ' + p.who.toLowerCase() + '.');
            menu(p.who + ': “Busy! Half the airport is running today. Are you flying far?”', [
                ['London. Actually, I should hurry.', () => say(p.who + ': “Go, go! Safe flight.”')],
                ['I have a minute. Show me around.', () => browse(k)]
            ])
        }],
        ['No thanks, I’m late.', () => say(p.who + ': “Of course. Run!”')]
    ])
}
const near3 = () => Object.keys(SHOPS).find(k => hx * (SHOPS[k].s || -1) > 7.6 && Math.abs(hz - SHOPS[k].z) < 2.2);

function tapShop() {
    for (const k in SHOPS) {
        const z = SHOPS[k].z,
            hit = ray.ray.intersectsBox(new V.Box3(new V.Vector3((SHOPS[k].s || -1) > 0 ? 9 : -12, .3, Wz(z) - 3.6), new V.Vector3((SHOPS[k].s || -1) > 0 ? 12 : -9, 3.7, Wz(z) + 3.6)));
        if (hit && Math.hypot(hx - 10 * (SHOPS[k].s || -1), hz - z) < 14 && !queue && !seq && control != 'approach' && control != 'asked' && control != 'busy') {
            met[k] = true;
            browse(k);
            return true
        }
    }
    return false
}
let lineOn = false,
    chats = 0;
const slot = k => -37.5 + k * 2.4;
const did = {
    alarm: 0,
    stumble: 0,
    chat: 0,
    water: 0,
    looked: 0,
    ran: 0,
    bought: []
};
let changed = false,
    clerk, a16, wasB = false;

function gateChange() {
    changed = true;
    log('The gate changed from B12 to A16.');
    beep(660, .4);
    beep(880, .4, .08, 'sine', .3);
    beep(660, .7, .08, 'sine', .6);
    say('🔔 Announcement: TK 1923 to London now boards at gate A16.', 5);
    hint('gate', 'Check any departures board. A16 is back towards the A gates.');
    a16(['GATE A16', 'London']);
    b12.forEach(d => d(['GATE CHANGE', 'London → A16']));
    drawBoards()
}
const seen = {};

function hint(k, t) {
    if (seen[k]) return;
    seen[k] = true;
    $('hint').textContent = '💡 ' + t;
    $('hint').hidden = false;
    clearTimeout(hint.t);
    hint.t = setTimeout(() => $('hint').hidden = true, 6500)
}
// the boarding pass fills in as you act
function passRows() {
    return [
        ['Passenger', started ? 'You' : ''],
        ['Gate', started ? (changed ? 'A16' : 'B12') : ''],
        ['Security', secured ? (did.alarm ? 'Alarm ×' + did.alarm : 'Clean') : did.alarm ? 'Stopped' : ''],
        ['Passport', stamped ? 'Stamped' : ''],
        ['Carried', did.bought.join(', ')],
        ['Met', did.chat ? did.chat + (did.chat > 1 ? ' people' : ' person') : '']
    ]
}

function drawPass() {
    const el = $('pass');
    el.innerHTML = '<b>BOARDING PASS · TK 1923</b>';
    passRows().forEach(([k, v]) => {
        const d = document.createElement('div');
        d.textContent = k + ': ' + (v || '______');
        el.append(d)
    })
}
const tk = prop(.16, .08, .01, 0xf4f1e8),
    ph = prop(.085, .165, .014, 0x0b0b0d, .2),
    screen = new V.Mesh(new V.PlaneGeometry(.072, .145), new V.MeshBasicMaterial({
        color: 0x8fd0ff,
        side: V.DoubleSide,
        toneMapped: false
    }));
ph.add(screen);
screen.position.z = -.009;
ph.visible = tk.visible = false;
let tkOn = 0,
    nod = 0;

function lookPhone() {
    if (seq || over) return;
    log('Checked your phone.');
    const spot = () => at(.06, 1.3, .33),
        done = () => {
            ph.visible = false;
            $('phonecard').hidden = true;
            nod = 0
        };
    run([
        [.7, k => {
            reach(hero, 'R', spot(), k);
            ph.visible = true;
            nod = k
        }],
        [3, k => {
            reach(hero, 'R', spot(), 1);
            nod = 1;
            $('phonecard').hidden = false
        }],
        [.6, k => {
            reach(hero, 'R', spot(), 1 - k);
            nod = 1 - k;
            $('phonecard').hidden = true
        }]
    ], done)
}
// bend the head down towards the screen
function bowHead() {
    if (nod <= 0) return;
    const h = hero.head || (hero.head = bone(hero, 'Head'));
    hero.saved.push([h, h.quaternion.clone()]);
    hero.updateMatrixWorld(true);
    const q = new V.Quaternion().setFromAxisAngle(new V.Vector3(-Math.cos(face), 0, Math.sin(face)).negate(), .45 * nod),
        bw = h.getWorldQuaternion(new V.Quaternion()),
        pw = h.parent.getWorldQuaternion(new V.Quaternion());
    h.quaternion.copy(pw.invert().multiply(q).multiply(bw))
}
const CUTS = [
        [-12, 12],
        [-52.8, 50],
        [-96.5, 40]
    ],
    WING = 35;
const Wz = z => CUTS.reduce((v, [c, L]) => v - L * Math.max(0, Math.min(1, c - z)), z),
    Wx = x => x + Math.sign(x) * WING * Math.max(0, Math.min(1, Math.abs(x) - 50));

function unwarp(v, W) {
    let lo = -500,
        hi = 500;
    for (let i = 0; i < 40; i++) {
        const m = (lo + hi) / 2;
        W(m) < v ? lo = m : hi = m
    }
    return lo
}

function enlarge() {
    free(0, 8);
    const moving = new Set([...actors, tray, wm, pass, tk, ph]);
    S.updateMatrixWorld(true);
    S.children.filter(o => (o.isMesh || o.isGroup) && !moving.has(o)).forEach(o => {
        const b = new V.Box3().setFromObject(o),
            side = Math.abs(Math.abs(o.rotation.y) - Math.PI / 2) < .1,
            flat = Math.abs(o.rotation.x) > 1;
        [
            ['z', Wz, flat ? 'y' : side ? 'x' : 'z'],
            ['x', Wx, side && !flat ? 'z' : 'x']
        ].forEach(([a, W, local]) => {
            const len = b.max[a] - b.min[a],
                mid = (b.max[a] + b.min[a]) / 2;
            if (len > 7.5) {
                const n = W(b.max[a]) - W(b.min[a]),
                    k = n / len;
                o.position[a] += (W(b.max[a]) + W(b.min[a])) / 2 - mid;
                o.scale[local] *= k;
                const m = o.material.map;
                if (m && m.wrapS == V.RepeatWrapping) {
                    if (local == 'y') m.repeat.y *= k;
                    else m.repeat.x *= k
                }
            } else o.position[a] += W(o.position[a]) - o.position[a]
        })
    });
    // furnish the new stretches, close to the walls
    const ADS = [
        ['#1f7aa8', '#0b3d5c', 'BODRUM', 'Blue water, white houses', '⛵'],
        ['#8a3b6b', '#2c1238', 'TRABZON', 'Green hills, black tea', '⛰️'],
        ['#c2702f', '#5c2a12', 'MARDİN', 'Stone and sunset', '🏛️'],
        ['#24645a', '#0c2a26', 'PARK & FLY', 'Your car waits', '🚗']
    ];
    let n = 0;
    CUTS.forEach(([c]) => {
        for (let z = Wz(c) - 6; z > Wz(c - 1) + 5; z -= 11, n++) {
            const a = n % 2 ? 1 : -1;
            ad(a * 11.82, z, -a * Math.PI / 2, ...ADS[n % 4]);
            box(.8, .45, 3, dark, -a * 11.2, .3, z);
            box(.1, .8, 3, dark, -a * 11.7, .9, z);
            const pot = new V.Mesh(new V.SphereGeometry(.55, 9, 7), mat(0x3f6b3a, 1));
            pot.position.set(a * 11.2, .9, z - 4);
            S.add(pot);
            box(.6, .6, .6, steel, a * 11.2, .3, z - 4);
            [-6, 6].forEach(p => box(2.4, .05, .5, mat(0xffffff, 1, {
                emissive: 0xfff4e0
            }), p, 7.18, z));
            if (n % 2 == 0) {
                sign([
                    ['Gates A · B  ↑', 'Passport Control ↑', '🚻 Toilets →', 'Keep walking ↑'][n / 2 % 4]
                ], 3.6, .55, (n % 4 ? 5 : -5), 6.3, z - 2, 0, '#16323d', '#fff')
            }
        }
    })
}
// draw moving things in the big airport, then put them back
function drawBig() {
    const list = [...actors, tray, wm, pass, tk, ph],
        old = list.map(o => [o.position.x, o.position.z]);
    list.forEach(o => {
        o.position.x = Wx(o.position.x);
        o.position.z = Wz(o.position.z)
    });
    R.render(S, C);
    list.forEach((o, i) => {
        o.position.x = old[i][0];
        o.position.z = old[i][1]
    })
}

function alarm() {
    did.alarm++;
    [0, .25, .5, .75].forEach(t => beep(988, .18, .2, 'square', t));
    stress = Math.min(1, stress + .4);
    log('Set off the metal detector.');
    say('BEEP BEEP. The officer raises a hand: “Your watch. Back of the queue.” 3 people, 30 seconds.', 7);
    hx = 0;
    hz = slot(QUEUE_PEOPLE);
    face = Math.PI;
    yaw = 0;
    target = null;
    alarmT = 4;
    lineOn = true;
    line.forEach((p, j) => p.position.set(0, 0, slot(j)));
    queue = QUEUE_PEOPLE;
    qt = 0;
}

function finish(made) {
    if (over) return;
    over = true;
    closeShop();
    $('say').hidden = $('hint').hidden = $('pass').hidden = true;
    if (made) {
        beep(523, 1);
        beep(659, 1, .08, 'sine', .3);
        beep(784, 2, .08, 'sine', .6)
    }
    if (A) hum.gain.value = .01;
    const gift = did.bought.length,
        ran = did.ran > 15;
    const title = gift ? 'The one who brought something home' : did.chat ? 'The one who stopped to talk' : ran ? 'The one who ran past everyone' : did.alarm ? 'The one who was stopped' : 'The one who only saw the clock';
    const lines = [];
    if (gift) lines.push('In your bag: ' + did.bought.join(', ') + (made ? '. Someone will be glad.' : '. It will wait with you for the next flight.'));
    if (did.chat) lines.push(made ? 'Strangers will remember you wished them well.' : 'You missed a plane, but not the people.');
    if (ran) lines.push(made ? 'You made it, and barely saw the airport.' : 'You ran, and it was still not enough.');
    if (did.alarm) lines.push('One forgotten watch cost you a whole queue.');
    if (!lines.length) lines.push(made ? 'Efficient. Nothing delayed you, and nothing stayed with you.' : 'You spoke to no one and still ran out of time.');
    const m = $('menu');
    menu('', [
        ['See every step', () => {
            menu(story.join('\n'), [
                ['Start again', () => location.reload()]
            ]);
            m.style.whiteSpace = 'pre-line'
        }],
        ['Start again', () => location.reload()]
    ]);
    const card = document.createElement('div');
    card.className = 'ticket';
    const add = (tag, t) => {
        const e = document.createElement(tag);
        e.textContent = t;
        card.append(e)
    };
    add('h2', made ? 'BOARDED ✓' : 'MISSED ✕');
    add('h3', title);
    passRows().forEach(([k, v]) => add('div', k + ': ' + (v || 'none')));
    lines.forEach(t => add('p', t));
    m.prepend(card)
}
let awake = false;

function begin() {
    awake = true;
    audio();
    if (started) return;
    started = true;
    $('title').hidden = true;
    log('You took the first step.');
    setTimeout(() => announce('Flight T K 1923 to London is now boarding at gate B 12.'), 900)
}

// input: click the floor, or keys
onkeydown = e => {
    if (e.code == 'Escape') closeShop();
    if (e.code == 'KeyE' && !e.repeat) {
        if (openShop) closeShop();
        else if (near3() && !over) browse(near3())
    }
    keys[e.code] = true;
    if (e.code.startsWith('Arrow')) target = null
};
onkeyup = e => keys[e.code] = false;
onblur = () => {
    for (const k in keys) keys[k] = false
};
document.querySelectorAll('[data-i]').forEach(g => {
    const w = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    w.setAttribute('class', 'it');
    w.append(...g.childNodes);
    g.append(w);
    const name = ['Passport', 'Notebook', 'Wallet', 'Water bottle', 'Return ticket'][g.dataset.i];
    g.setAttribute('aria-label', name);
    g.onpointerenter = g.onfocus = () => {
        $('pick').textContent = '▶ ' + name + ' selected. Click to use it.'
    }
});
document.querySelectorAll('[data-i]').forEach(b => {
    b.onclick = () => bag(+b.dataset.i);
    b.onkeydown = e => {
        if (e.code == 'Enter' || e.code == 'Space') {
            e.preventDefault();
            bag(+b.dataset.i)
        }
    }
});
$('watch').onclick = watch;
$('off').onclick = watch;
$('chat').onclick = () => (did.chat = Math.min(3, did.chat + 1)) && say('Passenger: ' + ['“First time they made me take my belt off too.”', '“I’m going to Berlin. My sister just had a baby.”', '“Watch, keys, coins. They all go in the tray.”', '“Don’t worry, this line moves every ten seconds or so.”'][chats++ % 4]);
$('phone').onclick = () => lookPhone();
$('satchel').onclick = () => {
    if (!over) {
        begin();
        $('bag').hidden = !$('bag').hidden
    }
};
let looked = false,
    drag, sx, lastTap = 0;
const cv = R.domElement,
    ray = new V.Raycaster();
cv.onpointerdown = e => {
    drag = e;
    sx = e;
    cv.setPointerCapture(e.pointerId)
};
cv.onpointermove = e => {
    if (!drag || over || seq || queue || !$('menu').hidden || openShop) return;
    if (Math.hypot(e.clientX - sx.clientX, e.clientY - sx.clientY) < 8) return;
    yaw -= (e.clientX - drag.clientX) * .006;
    face = yaw + Math.PI;
    target = null;
    drag = e
};
cv.onpointerup = e => {
    drag = null;
    if (!sx || Math.hypot(e.clientX - sx.clientX, e.clientY - sx.clientY) > 8 || over || !hero) return;
    ray.setFromCamera({
        x: e.clientX / innerWidth * 2 - 1,
        y: 1 - e.clientY / innerHeight * 2
    }, C);
    const q = ray.ray.intersectPlane(new V.Plane(new V.Vector3(0, 1, 0), 0), new V.Vector3());
    if (tapShop()) return;
    if (awake && !stamped) {
        const i = XS.findIndex(x => ray.ray.intersectsBox(new V.Box3(new V.Vector3(x - 1.1, 0, Wz(-76)), new V.Vector3(x + 1.1, 3.4, Wz(-74.2)))));
        if (i >= 0) {
            if (i != FREE) {
                say('Counter ' + (i + 1) + ' is busy. Find the free one.');
                return
            }
            target = new V.Vector3(CX, 0, -73.7);
            running = false;
            return
        }
    }
    if (!awake) {
        awake = true;
        $('title').hidden = true;
        say('He can walk now. Click where you want to go.', 8);
        return
    }
    if (q) {
        q.x = unwarp(q.x, Wx);
        q.z = unwarp(q.z, Wz);
        looked = false;
        target = q;
        running = performance.now() - lastTap < 350;
        lastTap = performance.now();
        begin()
    }
};

let solids;

function free(a, b) {
    if (!solids) {
        S.updateMatrixWorld(true);
        solids = S.children.filter(o => o.isMesh && o.geometry.type == 'BoxGeometry').map(o => new V.Box3().setFromObject(o)).filter(q => q.min.y < 1.2 && q.max.y > .4)
    }
    const hit = (q, x, z) => x > q.min.x - .3 && x < q.max.x + .3 && z > q.min.z - .3 && z < q.max.z + .3;
    return !solids.some(q => hit(q, a, b) && !hit(q, hx, hz))
}

function hitsWall(a, b) {
    if (!solids) free(a, b);
    return solids.some(q => a > q.min.x - .35 && a < q.max.x + .35 && b > q.min.z - .35 && b < q.max.z + .35)
}

function move(dt) {
    if (seq || control == 'approach' || control == 'asked' || control == 'busy' || control == 'ticket') return false;
    const turn = (keys.ArrowLeft || keys.KeyA ? 1 : 0) - (keys.ArrowRight || keys.KeyD ? 1 : 0);
    yaw += turn * 2 * dt;
    let f = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0),
        dir = yaw + (f < 0 ? 0 : Math.PI);
    if (f || turn) {
        target = null;
        begin()
    }
    if (!f && !target && keys.KeyR) {
        f = 1;
        dir = yaw + Math.PI;
        begin()
    }
    if (!f && target) {
        const dx = Wx(target.x) - Wx(hx),
            dz = Wz(target.z) - Wz(hz);
        if (Math.hypot(dx, dz) < .3) {
            target = null;
            return false
        }
        dir = Math.atan2(dx, dz);
        f = 1;
        for (const g of [-40, -75])
            if ((hz - g) * (target.z - g) < 0 && Math.abs(hx) > .8 && Math.abs(hz - g) < 9) dir = Math.atan2(-hx, g + (hz > g ? 2.2 : -2.2) - hz);
        const d = Math.atan2(Math.sin(dir + Math.PI - yaw), Math.cos(dir + Math.PI - yaw));
        yaw += d * Math.min(1, dt * 4)
    }
    if (!f || queue) return false;
    const v = (running || keys.ShiftLeft || keys.KeyR ? RUN : WALK) * dt;
    face = dir;
    let nx = unwarp(Wx(hx) + Math.sin(dir) * v, Wx),
        nz = Math.max(-119, Math.min(9, unwarp(Wz(hz) + Math.cos(dir) * v, Wz)));
    const cross = nz < -98 && hz < -98;
    nx = Math.max(cross ? -80 : -10.5, Math.min(cross ? 80 : 10.5, nx));
    if (Math.abs(nx) > 10.5 && nz < -98) nz = Math.min(-99, nz);
    if (Math.abs(nz - 3) < .5 && (Math.abs(nx) > 1.4 || door < .8)) nz = hz > 3 ? 3.5 : 2.5;
    if (nz < -79 && nz > -95 && nx < -8.2) nx = -8.2;
    if (!secured && hz > -40 && nz <= -40) {
        if (Math.abs(nx) > 1.3) {
            nz = -39.5;
            nx -= Math.sign(nx) * Math.min(Math.abs(nx), v)
        } else if (watchOn) {
            alarm();
            return false
        } else {
            secured = true;
            beep(880, .15);
            log('Walked through security.');
            say('Silence. The guard nods.');
            hz = -42;
            collect();
            return false
        }
    }
    if (!stamped && nz <= -74) nz = -74;
    if (!stamped && nz < -66 && !hinted) {
        hinted = true;
        say('Officer: “Next, please! Counter ' + (FREE + 1) + '.”', 6)
    }
    if (Math.abs(hx) > 50 && hz < -99) nz = Math.max(-114, Math.min(-105, nz));
    if (Math.abs(nx) > 77) nx = Math.sign(nx) * 77;
    if (!free(nx, hz)) nx = hx;
    if (!free(nx, nz)) nz = hz;
    if (Math.hypot(nx - hx, nz - hz) < 1e-5) {
        target = null;
        return false
    }
    hx = nx;
    hz = nz;
    return true
}

let last = performance.now(),
    shown = -1,
    closed = false,
    stepT = 0,
    atGate = false;

function loop(t) {
    requestAnimationFrame(loop);
    const dt = Math.min(.05, (t - last) / 1000);
    last = t;
    let moving = false;
    if (!over) {
        moving = $('menu').hidden && !openShop && move(dt);
        {
            const k = near3();
            if (k && started && !met[k] && !openShop && $('menu').hidden && !seq && (control == 'wait' || control == 'done')) greet(k)
        }
        if (started) {
            time -= gateDone ? 0 : dt;
            alarmT -= dt;
            stress = Math.max(0, Math.min(1, stress + (moving ? -.02 : .012) * dt));
            if (queue && (qt += dt) > QUEUE_SECONDS) {
                qt = 0;
                queue--;
                if (!queue && !watchOn) {
                    held = 'tray';
                    tray.position.set(2.6, 1.15, -37)
                }
                say(queue ? pick(['Someone sighs.', '“Come on…” someone mutters.', 'A tray clatters. The line creeps.']) + ' ' + queue + ' ahead.' : 'Your turn. Take off your watch this time.')
            }
            if (!closed && time <= GATE_CLOSES) {
                closed = true;
                announce('Boarding for London is now closed.')
            }
            if (time <= 0) finish(false)
        }
    }
    if (Math.ceil(time) != shown) {
        shown = Math.ceil(time);
        drawBoards();
        $('wt').textContent = clock()
    }
    $('wl').textContent = secured ? 'Your watch' : watchOn ? 'On your wrist. Click to take off' : 'Off. Click to put back on';
    near = hx > 74 ? 'B' : hx < -74 ? 'A' : null;
    if (!changed && stamped && !over && (hx > 58 || time <= 90)) gateChange();
    if (changed && near == 'B' && !wasB) say('“This flight moved to A16.” Turn back.');
    wasB = near == 'B';
    if (changed && Math.hypot(hx + 20.8, hz + 101) < 2.6 && !over && !seq && !gateDone) {
        gateDone = true;
        hx = -20.8;
        hz = -101;
        face = 0;
        yaw = Math.PI;
        pitch = 0;
        target = null;
        boarders.slice(3).forEach(q => q.visible = false);
        const made = time > GATE_CLOSES,
            check = () => {
                const give = at(0, 1.2, .6);
                run([
                    [1, k => {
                        reach(hero, 'R', give, k);
                        reach(clerk, 'R', give, k)
                    }],
                    [1.5, k => {
                        reach(hero, 'R', give, 1);
                        reach(clerk, 'R', give, 1)
                    }]
                ], () => finish(made))
            };
        if (made) talk('Attendant', GATE, 'a', check);
        else talk('Attendant', {
            a: ['I’m so sorry. We’ve closed the doors.', ['Please, I can see the plane.', 'I know, and I wish I could. The desk will rebook you.', null],
                ['…It’s my own fault.', 'It happens more than you think. Let’s get you rebooked.', null]
            ]
        }, 'a', () => finish(false))
    }
    doors.forEach(d => d.position.x = d.userData.e * (.96 + door * 1.8));
    const want = started && Math.abs(hz - 3) < 4.5 && Math.abs(hx) < 3;
    if (want && door == 0) beep(300, .6, .05, 'triangle');
    door = Math.max(0, Math.min(1, door + (want ? dt : -dt) * 1.4));
    if (!greeted && hz < -31 && hz > -39 && !secured && !queue) {
        greeted = true;
        say('Guard: “Evening! Anything metal goes in the tray. Watch too.”', 6);
        voice('Evening! Anything metal goes in the tray. Watch too.', .9)
    }
    const tense = over || !started || gateDone ? 0 : time <= 60 ? 1 : time <= STRESS_FROM ? .3 + .45 * (STRESS_FROM - time) / 120 : Math.min(.15, stress * .2);
    $('vig').style.opacity = tense * (calm ? .6 : .5 + .35 * Math.abs(Math.sin(t * .004)));
    $('mood').textContent = tense > .7 ? '⚠ Panicking: heart racing' : tense > .35 ? 'Anxious: hurry up' : '';
    if (started && !over && !gateDone && time <= nextAlert && time > 0) {
        const left = Math.round(nextAlert);
        nextAlert -= REMIND_EVERY;
        alertT = 3.5;
        [0, .18, .55, .73].forEach(d => beep(1760, .12, .12, 'square', d));
        grunt();
        say('⌚ ' + Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0') + ' left. You are running out of time!', 3.5);
        navigator.vibrate && navigator.vibrate([200, 100, 200])
    }
    alertT -= dt;
    $('watch').classList.toggle('late', alertT > 0);
    if (alertT > 0) $('vig').style.opacity = .85
    if (tense > .35 && !seq) {
        if ((next -= dt) < 0) {
            next = 5 - tense * 2;
            gesture++;
            say(pick(['He glances at the time.', 'He lets out a long breath.', '“Keep moving…”']), 2.5)
        }
        if ((breath -= dt) < 0) {
            breath = 1.5 - tense * .6;
            beep(170, .25, .03 * tense, 'sawtooth')
        }
    }
    if (look > 0) {
        look -= dt;
        if (!seq && control != 'busy') reach(hero, 'L', at(-.08, 1.42, .32), Math.min(1, look * 2, (1.4 - look) * 3))
    }
    // walk up to counter 3 and the officer starts talking
    if (control == 'wait' && !stamped && !seq && Math.hypot(hx - CX, hz + 73.7) < 1.5) {
        control = 'asked';
        hx = CX;
        hz = -73.75;
        face = Math.PI;
        yaw = .55;
        pitch = 0;
        target = null;
        talk('Officer', {
            a: ['Good evening. Passport, please.', ['Of course. One second.', 'Take your time. Not too much of it.', null],
                ['It’s in here somewhere…', 'I’ll wait.', null]
            ]
        }, 'a', () => {
            $('bag').hidden = false
        })
    }
    const pressure = Math.max(stress, started ? (1 - time / DURATION) * .8 : 0),
        count = started ? 18 + 18 * pressure : 8;
    crowd.forEach((p, i) => {
        p.visible = i < count;
        if (!started) return;
        const a = p.cross ? 'x' : 'z';
        p.position[a] += p.v * dt;
        const lo = p.cross ? -76 : p.range[0],
            hi = p.cross ? 76 : p.range[1];
        const W = p.cross ? Wx : Wz,
            here = p.position[a] - p.v * dt,
            step = unwarp(W(here) + p.v * dt, W) - here;
        p.position[a] = here;
        const n = p.position.clone();
        n[a] += p.v * (dt + .5 / Math.abs(p.v));
        if (Math.hypot(n.x - hx, n.z - hz) < .8) {
            p.play('idle');
            return
        }
        if (n[a] < lo || n[a] > hi || (!hitsWall(p.position.x, p.position.z) && hitsWall(n.x, n.z))) {
            p.v *= -1;
            p.rotation.y += Math.PI;
            return
        }
        p.position[a] += step;
        p.play('walk')
    });
    if (lineOn) line.forEach((p, j) => {
        const k = j - (QUEUE_PEOPLE - queue),
            d = (k >= 0 ? slot(k) : -52) - p.position.z,
            m = Math.abs(d) > .05;
        if (m) p.position.z += Math.sign(d) * Math.min(Math.abs(d), dt * 1.5);
        p.play(m ? 'walk' : 'idle');
        p.visible = p.position.z > -51.5
    });
    else line.forEach(p => p.visible = false);
    if (queue) {
        const d = slot(queue) - hz;
        if (Math.abs(d) > .05) {
            hz += Math.sign(d) * Math.min(Math.abs(d), dt * 1.2);
            moving = true
        }
        face = Math.PI
    }
    $('wait').hidden = !queue || !$('menu').hidden || !!seq;
    $('off').hidden = !watchOn;
    actors.forEach(p => p.children[0].visible = Math.hypot(p.position.x - hx, p.position.z - hz) < 55);
    const ten = started && !over && !seq ? (time <= 60 ? 1 : time <= STRESS_FROM ? .45 : 0) : 0;
    hero.position.set(hx, 0, hz);
    hero.rotation.order = 'YXZ';
    hero.rotation.set(ten * .09, face, calm ? 0 : ten * Math.sin(t * .006) * .02);
    hero.scale.y = 1 + (calm ? 0 : ten * Math.sin(t * .008) * .012);
    hero.play(moving ? (running || keys.ShiftLeft || keys.KeyR ? 'run' : 'walk') : 'idle');
    if (started)
        actors.forEach(p => {
            (p.saved || []).reverse().forEach(([b, q]) => b.quaternion.copy(q));
            if (p.saved) p.saved = [];
            if (started && p.visible) p.mix.update(dt)
        });
    if (facepalm > 0) {
        facepalm -= dt;
        if (!seq && control != 'busy') reach(hero, 'R', at(.05, 1.68, .16), Math.min(1, facepalm * 2, (1.4 - facepalm) * 3))
    }
    if (seq) {
        const [len, fn, end] = seq.steps[0];
        seq.t += dt;
        fn(Math.min(1, seq.t / len));
        if (seq.t >= len) {
            end && end();
            seq.steps.shift();
            seq.t = 0;
            if (!seq.steps.length) {
                const d = seq.done;
                seq = null;
                d()
            }
        }
    } else if (control == 'busy') {
        reach(officer, 'R', at(0, 1.25, .6), .5)
    }
    hero.updateMatrixWorld(true);
    officer.updateMatrixWorld(true);
    wm.visible = held != 'bag';
    if (wm.visible) wm.position.copy(held == 'tray' ? tray.position : handPos(hero, held));
    if (held == 'tray') wm.position.y += .06;
    bowHead();
    if (ph.visible) {
        ph.position.copy(handPos(hero, 'R'));
        ph.position.y += .07;
        ph.rotation.set(-.5, face, 0, 'YXZ')
    }
    tkOn = Math.max(0, tkOn - dt);
    tk.visible = tkOn > 0 && control == 'busy';
    if (tk.visible) {
        tk.position.copy(handPos(hero, 'L'));
        tk.rotation.y = face
    }
    if (pass.visible) {
        pass.position.copy(handPos(hold ? officer : hero, 'R'));
        pass.rotation.y = face
    }
    guards.forEach((g, i) => {
        if (i == 0 && alarmT > 0) {
            g.rotation.y = Math.atan2(hx - g.position.x, hz - g.position.z);
        }
    });
    if (hum && !over) hum.gain.value = .15 + pressure * .8;
    if (moving && (stepT -= dt) < 0) {
        stepT = running ? .3 : .52;
        beep(90, .07, .1, 'triangle')
    }
    // camera behind the character, kept inside the walls
    let cx = hx + Math.sin(yaw) * 4.2,
        cz = Math.min(13, hz + Math.cos(yaw) * 4.2),
        cy = 2.7;
    if ((seq && near != 'B') || control == 'busy') {
        const c = ph.visible ? at(-1.3, 0, 1.1) : at(-1.9, 0, .6);
        cx = c.x;
        cz = c.z;
        cy = 1.9
    }
    if (cz > -98 && Math.abs(hx) <= 11.5) cx = Math.max(-11.5, Math.min(11.5, cx));
    elsecz = Math.max(-121.5, Math.min(-98.5, cz));
    const k = calm ? 1 : Math.min(1, dt * 8);
    // pull the camera closer instead of letting it enter a tall wall or shop
    if (solids && !seq) {
        let near = 1;
        while (near > .15 && solids.some(q => q.max.y > 2.5 && q.min.y < 3 && q.containsPoint(new V.Vector3(hx + (cx - hx) * near, Math.min(cy, q.max.y - .05), hz + (cz - hz) * near)))) near -= .05;
        cx = hx + (cx - hx) * near;
        cz = hz + (cz - hz) * near;
    }
    C.position.lerp(new V.Vector3(Wx(hx) + cx - hx, cy, Wz(hz) + cz - hz), k);
    C.lookAt(Wx(hx), seq && near != 'B' ? 1.2 : 1.35, Wz(hz));
    sun.position.set(Wx(hx) + 8, 20, Wz(hz) + 12);
    sun.target.position.set(Wx(hx), 0, Wz(hz));
    R.toneMappingExposure += ((started ? .9 : awake ? .55 : .22) - R.toneMappingExposure) * Math.min(1, dt * 2);
    if (moving && (running || keys.ShiftLeft || keys.KeyR) && !queue) did.ran += dt;
    if (!over) {
        drawPass();
        if (awake && !started) hint('walk', 'Click the floor to walk. Hold R to run.');
        if (started && hz < 0 && hz > -25) hint('look', 'The shops are open, but the clock is running.');
        if (!secured && !queue && hz < -31) hint('watch', 'At the belt, click your watch (bottom left) before the arch.');
        if (queue) hint('queue', 'Use the buttons below while you wait.');
        if (!stamped && hz < -62) hint('counter', 'Find the counter marked ✓ FREE and walk to it.');
        if (control == 'asked' && !$('bag').hidden) hint('bag', 'Click the passport inside your bag.');
        if (near3()) hint('shop', 'Click the shop to look closer. Buying takes time.')
    }
    drawBig()
}
say('Loading the airport…', 60);
loadPeople().then(() => {
        populate();
        $('say').hidden = true;
        C.position.set(0, 2.7, 12.2);
        enlarge();
        requestAnimationFrame(loop)
    })
    .catch(e => {
        console.error(e);
        say('The characters could not load. Check your internet connection and reload the page.', 600)
    });