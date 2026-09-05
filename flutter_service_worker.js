'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "d9d12162d78b6b03ff1cdccbbcdfa390",
".git/config": "bbfc38f880bea69c5790420e8faec99a",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "305eadbbcd6f6d2567e033ad12aabbc4",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "86f182369e64e8557238095e23748999",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "6f07a6d378a726eead82c71645d87c3f",
".git/logs/refs/heads/main": "12e1fe90cd653e597597ef3b01baabbf",
".git/logs/refs/remotes/origin/main": "f099aef79eea49a8b83e7c41f2b5bb9a",
".git/objects/01/8a9b5e5891d8dfb5da0e72a028702496ed6e8f": "94e57dc828e4e83bb115d601a385ede3",
".git/objects/02/1d4f3579879a4ac147edbbd8ac2d91e2bc7323": "9e9721befbee4797263ad5370cd904ff",
".git/objects/03/eaddffb9c0e55fb7b5f9b378d9134d8d75dd37": "87850ce0a3dd72f458581004b58ac0d6",
".git/objects/06/d1baaeb3bbe4c32c6a688df394b54216f8d774": "5765f2ec4fd82804674852ba471ea5bb",
".git/objects/06/fae0315664f1e43816fba06ead996c09d1c690": "ae98bbeaf90040b5885ecfcc9af0e41d",
".git/objects/07/fd2a4b7d3027d11266f3f9e24651748c752403": "af118f7a62363472f62042fbd580b735",
".git/objects/0b/e6320bf2ef99aa449aa5bcb54703bdc2bca3fb": "463fe5258021243b91da05d9c39de66a",
".git/objects/0d/cf52431afb72b2d08d3526e9039b77fbd38500": "339f6e12e50a34de9eec790f14fa1bcf",
".git/objects/0d/e11c2f5b1ce40c1ba7deee865c9d5d7c75a424": "f26767bebb005ae0db50745e4a3cd9c0",
".git/objects/0e/cde67983704cfd25d53fd9e9313f909ddd5ce8": "fa207bb6940e66c1b6877587702f3b22",
".git/objects/10/311a16513ce162886f01fc2991fae9168857ae": "95a4b00a42207dc70ae2d80994e19c53",
".git/objects/10/c49da4dd0d6b034bfa2d3f0009585bbb9052dc": "7b5096a06e43bbda73b96a5565ea66d9",
".git/objects/16/1590ad10dec85faca649e09e2810d84397b9ac": "4202c861f95fc8ca374a518245485f14",
".git/objects/16/32fcd43b2e20e3e30fe6f563f34dfeb1b107e1": "c07fe49f0381fbae04527c19a1fe0830",
".git/objects/18/70d364d28dee7959c9890164a0038987241df5": "d8c71c15c13fa96a6dbd7e25d51813d3",
".git/objects/1e/3056ac3b0c868ccd7143a86cf7defae57efa90": "87417343a3855df54535ae487dc416c9",
".git/objects/20/3a3ff5cc524ede7e585dff54454bd63a1b0f36": "4b23a88a964550066839c18c1b5c461e",
".git/objects/29/f22f56f0c9903bf90b2a78ef505b36d89a9725": "e85914d97d264694217ae7558d414e81",
".git/objects/2f/d8c35073d7beb822dac4aa15b1b9eaba7a1552": "d749a2f113c9ae798daec33172c89517",
".git/objects/33/f4e6b2eade252de03ad6c83e266badf367ddf7": "a935224e97a0e3badb49cc4124be1cc7",
".git/objects/3a/7ee0ecbb3583cc991d451c67168203ea73a283": "10507d59458d3754c77dffa8630e760a",
".git/objects/3b/d2cae2d04aacd45b769598bc0f169f945b0e73": "cd80dd8e1c697b11f760704804008478",
".git/objects/3f/b51b0b9de2497161debbd5f1ea0a020db7fc0d": "5bf5fe03a0c5d9c531663f4fa1b4acf3",
".git/objects/43/007a955ceb56d520b0dcdf08e92517fae41b1c": "ffa8f089963902822580d2f94a22c750",
".git/objects/46/4ab5882a2234c39b1a4dbad5feba0954478155": "2e52a767dc04391de7b4d0beb32e7fc4",
".git/objects/47/b0a0e525335f2f9799fa3d186f1abb5f4d4a95": "0b20e70e7052b87b46e3df70538b2abf",
".git/objects/49/bfa435bf1262ec656ddc0baea17ea65c71cbb3": "c790708eb8f7d4e18324fee15d956a08",
".git/objects/4a/770a6bead4179900846b585af7f6e57177a446": "231a8fb0d73c402c6c3c347d29c175ef",
".git/objects/4c/0235122b1b7aed83faa8d0360fd4c5efabda9b": "78c8c6f5117668ad66d684ae76c4f1a7",
".git/objects/4d/bf9da7bcce5387354fe394985b98ebae39df43": "534c022f4a0845274cbd61ff6c9c9c33",
".git/objects/4f/fbe6ec4693664cb4ff395edf3d949bd4607391": "2beb9ca6c799e0ff64e0ad79f9e55e69",
".git/objects/50/b13b9ced2f277bba9ba1e8a2e9622bf5c8e4fb": "d4fb53b7b0315f2811b9fea446f33b4a",
".git/objects/51/4b8a8913c6b860d29e8ee0cad166dee8572ed8": "68f668628a277872d7882b6adbfd9ec9",
".git/objects/53/972bbb013a630de2673b65d0720c2f8d31f191": "e7cbbee9c3fc261ec0d1a8d2431d1cb4",
".git/objects/58/185e8f94eb3089d14f7d8e88b39fe117da0c79": "aa3bd2d67e03a33af8e41872c07f5418",
".git/objects/5c/4ab6adb694ded8c00a5ef6e59812781cae8e13": "572dbc5fc0d5e60ee3b37a43827c84ee",
".git/objects/66/70445d8f5f9b2e6955a498992f1a98506e997b": "d0757c2467b07a843bfc89f762cfbfb3",
".git/objects/69/41e13782a4dba2b2523b54f72f00f59df4acd3": "37b5e162e5a5e34acbfd49acd96c6524",
".git/objects/69/dd618354fa4dade8a26e0fd18f5e87dd079236": "8cc17911af57a5f6dc0b9ee255bb1a93",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/6c/67ec28fc262c8c1f2e7d36bccef82eb7eb27ee": "445fe1c7ae3951ea60f46f1280124e7f",
".git/objects/6f/08f1e95f841a313d6f4ba9660bbb1861b22d39": "0103a154b1652b4e41153e62c1590e13",
".git/objects/76/5c0ee3f1d6b59f44b843faed6daaf97d2c4ad2": "bf8b4a9c8a1f469490258d6445e4660c",
".git/objects/78/7f30909ca731aab468d11586ce12def0c84eea": "68e20dda99ca4faa25d2c2fa863915d1",
".git/objects/78/87d8cff7591347db6a9e5e7223cbff42703125": "a119fdecad1f8331e2ff0363c97ef984",
".git/objects/7a/6c1911dddaea52e2dbffc15e45e428ec9a9915": "f1dee6885dc6f71f357a8e825bda0286",
".git/objects/85/64a32af171b19462cbc5d17d982a72508d4509": "749b92fef7aae5ca82512f06955a6e9d",
".git/objects/87/d596b179861876452f435bd7e623209518e558": "75b8ea3296c7d93fa3541c3eb015eec6",
".git/objects/88/ba424c7b82c87828990ba428058acc408abfb4": "eeddda221a791f67c9522c014e524eb2",
".git/objects/88/cfd48dff1169879ba46840804b412fe02fefd6": "e42aaae6a4cbfbc9f6326f1fa9e3380c",
".git/objects/89/9907b5dd4f8ed54275a0a3f56cde46d37eeb11": "a20e779b67fd40621420c95be42103d8",
".git/objects/8a/3b46658154c64525cf3c3d57b20668d41cfd83": "ee779c832e08e980d330f9f6f6bcef3f",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "1d8820d345e38b30de033aa4b5a23e7b",
".git/objects/8c/04f0edf5498f847e98cb87603c9e9d8119d1ad": "d724a1ad149114e2f89008c71cf7f96e",
".git/objects/8f/e7af5a3e840b75b70e59c3ffda1b58e84a5a1c": "e3695ae5742d7e56a9c696f82745288d",
".git/objects/91/27920bbfb74619d68e454568259f4a0663ebd6": "8fb86530828f87db1a3698d475cd22a8",
".git/objects/92/04cd2770db9360d9fc1452ab12caf0fab26921": "858fcadc94cfd7f4cb4d6c13a4882bdb",
".git/objects/93/f4c946d4f88c9241c8a9ee2f3f1253dfe497d1": "20d462bdb1fd4f4df447f4e7284f9022",
".git/objects/98/0d49437042d93ffa850a60d02cef584a35a85c": "8e18e4c1b6c83800103ff097cc222444",
".git/objects/9a/477b46fd54376aeaa7f142adfa104e8ab6e72c": "169ddeb493b4ac2eb153023540a31d4c",
".git/objects/9b/3ef5f169177a64f91eafe11e52b58c60db3df2": "91d370e4f73d42e0a622f3e44af9e7b1",
".git/objects/9c/6d0838604c74e0eea21730942a616768565b74": "48513dd18c193d708087e6eabaca486d",
".git/objects/9e/3b4630b3b8461ff43c272714e00bb47942263e": "accf36d08c0545fa02199021e5902d52",
".git/objects/9e/6183468155c7f50fa836bb2bb1b508ce2486ea": "5d96f6edfcfc2c63d9371d70bc221777",
".git/objects/a4/a45202081050b7f5f199a0b2b3c9313628c75b": "58d76112dfefd98aa887b9b482a3bf7c",
".git/objects/a8/bbffe3cdddd49d90a82a587f29f40271a27d80": "54f8215882601c331a0d967650c8223c",
".git/objects/af/8e4a8f24167a01a3479e1d60b41ae66ce8f2f2": "2accc1cc7d1bb0aa8120bfd8f36a199e",
".git/objects/b2/dc1c23174cc7ab39e344aceb53687f1c39d697": "701149d1a87f45ddba629c6e0f0fd50a",
".git/objects/b5/ebe9e37e7d6161d3b79d5fa02af4c09eede1c0": "ae2c3559314d360a463db5329b46417a",
".git/objects/b6/b8806f5f9d33389d53c2868e6ea1aca7445229": "b14016efdbcda10804235f3a45562bbf",
".git/objects/b7/49bfef07473333cf1dd31e9eed89862a5d52aa": "36b4020dca303986cad10924774fb5dc",
".git/objects/b7/ada5a0a8dca2558a938a51c145cc23ba111549": "70d2d5a976286140d26cbc27428aed12",
".git/objects/b8/297b3f58cfee043c5c63f5f3a521033facbb14": "c681740dcd19da839af47952ff61523d",
".git/objects/b9/2a0d854da9a8f73216c4a0ef07a0f0a44e4373": "f62d1eb7f51165e2a6d2ef1921f976f3",
".git/objects/ba/d3dc9866cbfbcde082893ca431745da0d6166c": "c2c9fb7ff0a47bce5e806132d7c5ab58",
".git/objects/bc/e61f8039b5f4052581f2fa939ea20949de35bf": "7169d93b084d3995a38a51c813516cb7",
".git/objects/c1/88aa95e7a2a40273d04a43e4ae5ae2646f9408": "48579236425ee99da93522bb28cc7fd5",
".git/objects/c4/016f7d68c0d70816a0c784867168ffa8f419e1": "fdf8b8a8484741e7a3a558ed9d22f21d",
".git/objects/c6/32711bd5a8a864052764a67d7f36ad452d00ba": "38f447d5b1e12cfef7ee0eff3b8ab13c",
".git/objects/ca/3bba02c77c467ef18cffe2d4c857e003ad6d5d": "316e3d817e75cf7b1fd9b0226c088a43",
".git/objects/cc/f4bb0fc9b613fda6bf24dd0222d45efed0fbc3": "0e1509ac07d52b8c96189900fa04c067",
".git/objects/ce/f1c4cb7dd6bf3659fd5d60ca49786c37edcdda": "5db5c18dd8866f0142100072714b6837",
".git/objects/d0/548feba35506a6aaa849dce5ef83802df7557e": "551e236aa701587e83a089c9fb08bc6a",
".git/objects/d1/d5a949d39930245fde61d584ecb33000a037f1": "d78bdf43a51670be1df06f54bc45a2bb",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d5/20f71c84c4e5837adc5841b7b2cf0fa125fad1": "967fc3a8d5bde4ded2ea6286198fb327",
".git/objects/d6/0b474fc9da5c8f0357240059e2feac0accfc75": "90b101d76d72f319ce357539d42ba821",
".git/objects/d6/65acd403dfc0bb4d76ea38fc02afa4dfb2b596": "25f8ae0b4b9d6be0996858140ae3512a",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "868ce37a3a78b0606713733248a2f579",
".git/objects/d7/7cfefdbe249b8bf90ce8244ed8fc1732fe8f73": "9c0876641083076714600718b0dab097",
".git/objects/db/21a43201a5d7f20a0a877a764cc16d4fbedd2c": "f9697a29aa2547774fd7b4abed76236c",
".git/objects/dd/8e066f4f9634ac07ca6fa2b941fff4edc5e213": "c48a9cfd37d2bce5034f7b9e6b1057da",
".git/objects/df/9b22643b59feb8f0586c3006facae051360df8": "663671c4f13141bb829b06fe00461b46",
".git/objects/e0/cfafee67a78073db8d5a212569626fdb690b80": "7f39438a848bf9a6eed75b949c186641",
".git/objects/e2/a21e9860323c511e9e80e0e79bc7f83dc4f96c": "21f3e0e8d3e663aaf27c49c2711261c3",
".git/objects/e3/e9ee754c75ae07cc3d19f9b8c1e656cc4946a1": "14066365125dcce5aec8eb1454f0d127",
".git/objects/e6/9de29bb2d1d6434b8b29ae775ad8c2e48c5391": "c70c34cbeefd40e7c0149b7a0c2c64c2",
".git/objects/e9/7a69199681d1eca0b6c8f8c014ca9b2750c542": "04d1543c48ee3cb61b106dffbc711f8d",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/e9/a8f4b07c4d5d2df549a5d4151ed9aed010c496": "179f445fcdf337277d503641ae05976e",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "37c0954235cbe27c4d93e74fe9a578ef",
".git/objects/ed/b55d4deb8363b6afa65df71d1f9fd8c7787f22": "886ebb77561ff26a755e09883903891d",
".git/objects/f2/04823a42f2d890f945f70d88b8e2d921c6ae26": "6b47f314ffc35cf6a1ced3208ecc857d",
".git/objects/f3/36615a0a7a76f8828402f18efa6df872d0650e": "193b51c27051dbbb0041fb4eb3606880",
".git/objects/f4/f4a9c46c999c747e6237553c921cfe5544df62": "9269c868d8ace1d2eba313c6b08e444e",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/f8/b324739b607ef24fb36a7675623feb5dd362da": "2cbcd1428161f5ee4be5b6faf65dcd53",
".git/objects/fc/eef365e464cf58029f959fef44073a61c824a3": "a03191ff429a770f90ba730c4e9e2dcb",
".git/objects/fe/3b987e61ed346808d9aa023ce3073530ad7426": "dc7db10bf25046b27091222383ede515",
".git/objects/ff/21ed33063aedb3a242a420ff610916196d322d": "09f68e25408f4cc8f1056c0dd00a052c",
".git/refs/heads/main": "983e0f3b914532afb6be2622ba29106c",
".git/refs/remotes/origin/main": "983e0f3b914532afb6be2622ba29106c",
"assets/AssetManifest.bin": "693635b5258fe5f1cda720cf224f158c",
"assets/AssetManifest.bin.json": "69a99f98c8b1fb8111c5fb961769fcd8",
"assets/AssetManifest.json": "2efbb41d7877d10aac9d091f58ccd7b9",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "d5243b8d2ac31c794635a99be9208600",
"assets/NOTICES": "a1b3a417eb59262796d7a528c90674d4",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "2a6dac185383c8dc44bf461b6fe70c64",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "0e33d28e3e1c6fe8ebd00c60c32701dd",
"/": "0e33d28e3e1c6fe8ebd00c60c32701dd",
"main.dart.js": "a0f5e31e0ba1b7a052ae2278c4e594a1",
"manifest.json": "bf24c84c3bf99672a631c4f84464e793",
"version.json": "15235b5108d6a877ef74fe3317a96bf7"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
