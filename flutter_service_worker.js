'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "e15dd4623355f125bdcc0cd153810dc4",
"version.json": "8af3590e167c33e507c3d7dba6134547",
"index.html": "fab3a05c584b3fb8f41477e57201a6d2",
"/": "fab3a05c584b3fb8f41477e57201a6d2",
"main.dart.js": "26a58d9fd19441ec6eac419cc92c7705",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"favicon.png": "d894c3e0de3af5ce00601c470817eb00",
"icons/Icon-192.png": "e66929205e9fb208971445e601b03358",
"icons/Icon-maskable-192.png": "e19c10a5b64785a7e5de22b6ab4567db",
"icons/Icon-maskable-512.png": "94f082911142f1991d2708dfd25f67c9",
"icons/Icon-512.png": "0a27264cc22e1425cb5326086959b6d6",
"manifest.json": "56abcdcfed74744b138b1ef8e59e016d",
".git/config": "f9a3963e3f5576936dec524bb55db83e",
".git/objects/66/85000e589e5c1c7751bbf4c6753455bfc55b0c": "0f7893ad66d7cef2b28eb718fa035fee",
".git/objects/50/601e02abaf87de5f28a5191f701e9dbe462ddb": "8cd29b3bc6a97f35fe55800c7d8692e1",
".git/objects/68/43fddc6aef172d5576ecce56160b1c73bc0f85": "2a91c358adf65703ab820ee54e7aff37",
".git/objects/68/67a23d65253af4b92085f482bf7aa3c1de9b79": "ea8983f6c8139be96732f9c7ffb773f1",
".git/objects/57/dbea59e72089fbe413146f9a5d39aab6e0b811": "1ebf6d1fb14d4a0d9f4325b81b6c6d38",
".git/objects/57/e0a3079ca7132db225e8c608f5aa7e044cd2a0": "b009bc713a0e52455a036ec4e7e40a73",
".git/objects/6f/7661bc79baa113f478e9a717e0c4959a3f3d27": "985be3a6935e9d31febd5205a9e04c4e",
".git/objects/9e/62e28014647aad187e952be7f53d667824e80a": "166c16244465f9c6994f9e30b4ad10e3",
".git/objects/69/b2023ef3b84225f16fdd15ba36b2b5fc3cee43": "6ccef18e05a49674444167a08de6e407",
".git/objects/56/a71fc0ef12745c0a6d660a7e13bc2b44e107b1": "4b9d264f4a765d1c2d656608121f7ae3",
".git/objects/51/fd8e66a93ef8e27271e7053aba9dd06bdfbd1d": "71a96d5eea77534012321bfbff7dd4b1",
".git/objects/51/3ea55df452b6ba8c973a9e8a8d0037cd3dcd81": "6ddbec125e2dfcfc6e9d92c83f672b85",
".git/objects/51/03e757c71f2abfd2269054a790f775ec61ffa4": "d437b77e41df8fcc0c0e99f143adc093",
".git/objects/3d/43c1815205dd754ce312b8e452afa459843963": "544ab1e596ca418d653f8e1e4ad11613",
".git/objects/67/33a9ba95047621dbf75413c7e72c53079347f1": "601a1c4bbc105454f751cdcef224aa5f",
".git/objects/93/d5fd999f2e19d4c52f4f791324ff63336cd5d1": "f4923d8a74ec0558e3ee8a0f1a53cba9",
".git/objects/93/a3b71e77b8a24385d81f10b908cd801db1aed9": "03cbf03eddf9f7f8477657e4f9be6393",
".git/objects/93/b363f37b4951e6c5b9e1932ed169c9928b1e90": "c8d74fb3083c0dc39be8cff78a1d4dd5",
".git/objects/0e/1b0394d1b3d31d559ab90d6bfb880139869c0e": "6675a3367e8826427e4d340299529a3b",
".git/objects/60/fa34abcb06bec74ba267710fb1f804692703e3": "b1e2ec9374698e76f110d44553298586",
".git/objects/60/5588e161f2356d8aff045a235fdc88d618bfe1": "0868a0cd43a2ed7c9d58c94cb8268edd",
".git/objects/d9/faad6292feb4f9d1bfe8649ef435ea0fbe1a82": "3a18281b4d25b24b8a0acb83ec727969",
".git/objects/d9/5b1d3499b3b3d3989fa2a461151ba2abd92a07": "a072a09ac2efe43c8d49b7356317e52e",
".git/objects/ac/72d10ea9fa2c52abe17785fea560173341d5ee": "e0cf11aae99857010331b44b6ab0df6b",
".git/objects/ad/ced61befd6b9d30829511317b07b72e66918a1": "37e7fcca73f0b6930673b256fac467ae",
".git/objects/d7/7cfefdbe249b8bf90ce8244ed8fc1732fe8f73": "9c0876641083076714600718b0dab097",
".git/objects/d7/288a3ba0c9b29d4477fa08baf87d46cacc3d0d": "c4590fab77be3ed3a5801a73f8829321",
".git/objects/b3/a425249b207819e63bf9a2716fd16f63b0f7b7": "149bd288da71e467cfe68c146968a238",
".git/objects/d1/24bc8417db3a5c14ca508fb5b567dca3a21f24": "4e52bac786f326fc6d5b2f9914bd2b17",
".git/objects/e5/b9f4f7669ac7a942805621c75763f66d1d1096": "41f7ed0807becb36b5c6e8c73cacc9c7",
".git/objects/f3/3e0726c3581f96c51f862cf61120af36599a32": "afcaefd94c5f13d3da610e0defa27e50",
".git/objects/f3/2f5f294260a578aca7233a246c823857234831": "65da888d93dfc443104ceab9c7c651c2",
".git/objects/f3/26c9111c0ada48d3e962fcbece0b67850dc5ac": "65857ad6380b2ea8f52e43cbd5056293",
".git/objects/eb/f99755b91740fe4f6dd741bc298d0168e17a38": "0cc92b4b1aec8749e36cc87b73590a5c",
".git/objects/eb/36d2126961bc38f44cd7c492e0d5df533c9f9e": "e00a89a92c6dba4b83e10b2607c3c1d9",
".git/objects/eb/cb4a8d8e1f7f94bab65b93171edd649e2086d3": "93e9e51604334845355f934a0ec4c8ee",
".git/objects/c0/a41e39baffce45175028c11ce06cd6496a7594": "4e95db3c970030671d65e8a18f6a55ee",
".git/objects/ee/7dc8572c43deab0a1a2b85dee7afa87957266f": "3b0c131f3a5e202113a5c03c348ecd70",
".git/objects/c9/07113c49a5b057d3ab15f5443c5ebe324bb6ff": "44c000f2b20f4d61448d59e6eb339cd0",
".git/objects/fd/05cfbc927a4fedcbe4d6d4b62e2c1ed8918f26": "5675c69555d005a1a244cc8ba90a402c",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/ca/266d9db666e8f177d0791fa6f9ab30f4f92a8c": "b7cc9af3bb3a418bdaf718462240fb43",
".git/objects/ca/68daea42b461534f7986593b1524fd6a1e6a3d": "20c0eb50bb34ba7d76b88634299153dc",
".git/objects/c8/3af99da428c63c1f82efdcd11c8d5297bddb04": "144ef6d9a8ff9a753d6e3b9573d5242f",
".git/objects/fb/88931ed1f80e8ed3d275ce3569cc49f8b7aa1e": "90709d27eacc2cb37caaf38dce43a7bc",
".git/objects/c6/e7508a5f981fa27424057eaf7c4447f718e7f7": "18ab0d76f74108a59b2626c97e5a9795",
".git/objects/7c/3463b788d022128d17b29072564326f1fd8819": "37fee507a59e935fc85169a822943ba2",
".git/objects/16/2a8bc35d02d778be9c1eb95b184a7008accf76": "c07c5ddeded616cfaed49d99c1b7f00e",
".git/objects/42/3760d713e0b2ff89a112773dbf85247e13f432": "b5239df756adfacdea815e17f0720f47",
".git/objects/1f/689b86427722039c1113f7038dedea3280e515": "e2a2fdc3cdc336470a72c628e12ca2bf",
".git/objects/10/dca6eb2bd4b04aabbe534dc7d94740a76efd8b": "fdeeb426e8aa82b7bb4953f3b4bf5c67",
".git/objects/26/3533ebc3e2028faa39ffb21ec4313b92e6f591": "a136cbd26a0e50bf01ac590588a0b812",
".git/objects/21/3df02ba1d96f4bafd0a093aebd8ce411d06dcb": "9c87b4bfe504a8e70df2ae77ae9ab0e0",
".git/objects/2a/36e5537f37d683c23f946c4fca5b7873b945ad": "c61c03f76b1afef8bd1cdd1524b891b7",
".git/objects/88/c4543b90f713048c534ffd2b539bf8cab29e1b": "3c1b07a4740951378527d414b257b7b7",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/38/1f3ca221194081734e184ec805d28314e942b8": "414cb4759238df77a59be83a504cce02",
".git/objects/65/45d92047e79c99dec1b7238eea5a4d0f78cf92": "171d96a973b4f41e9bba9e622d887dcc",
".git/objects/62/ca93f7751da8a4ad1842d04fba60ed012dc6ab": "35e7e4dafb493e7d11e3d9ee4bebc1d2",
".git/objects/62/76a0fd8651378a35bac2599f52138fc8d75b90": "1e7e1150efb069517e7928b4bdb4852e",
".git/objects/3a/8cda5335b4b2a108123194b84df133bac91b23": "1636ee51263ed072c69e4e3b8d14f339",
".git/objects/53/5cdb438ee4c67e9a5a3d8be5909349dc76f3cd": "42929829c1b600406586f726c6548204",
".git/objects/3f/53b39afb4e7028d531646f9a1ebd2a79e7c325": "eb4ea6fa368453abab118a70b1473f75",
".git/objects/30/c82027680afafa6e139a45dcee5be696ff8d51": "d633bee2dfbf9cf98fe0fed5f65ea667",
".git/objects/5b/63aec3117588c84731abebeb1895029146d6f4": "da9c5a2fdf49017cdf924608f0e6d7cd",
".git/objects/5b/426583b8b78a0537c102db9f27ae7697685733": "abcaa13bf9dff7f53f9dc641b8f0f0c7",
".git/objects/5b/4008f740f873ccfc855d4d0074cb455d1c2937": "50a41c4e89ccdffeb83a43cd17d456cb",
".git/objects/08/27c17254fd3959af211aaf91a82d3b9a804c2f": "360dc8df65dabbf4e7f858711c46cc09",
".git/objects/06/2d9669ee33d4f0fba4c41ee36edd3cb1f1b3d4": "0d946b3f9eaeca9a550abf2e35998c35",
".git/objects/97/aaa66c9f7fb757ba8701367b9f23472a88e44e": "e780176c50e60d477ab220b711e69e8f",
".git/objects/bf/79621aa0e55095f0b32322cfbbba8d5832fc59": "ed47b57169fde1aca338b63a23aceb73",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d4/fafc3e10668648a8e19fc75cfbcdc7f6c1b7fd": "f65fb895f66f83f415689afdd885bd35",
".git/objects/a0/47f78afb169f3add148d1d785d74a1027116c6": "d92ec7555d3a716e84bf422b4ac166a6",
".git/objects/b8/c37c68a3253372510d203e5b5849c97eeef403": "6b0662c05e1a0dd7833325be91bac3cf",
".git/objects/dd/4728e48649f3c2d27a099cca12557e304460ea": "44712b065b5fd33bd478800a5390b87c",
".git/objects/a9/53f97477c331e7bdf4a01d8062182185de0e54": "55c73d5227684032e12016e804476864",
".git/objects/b7/9d7abcff1778da0b3efc97dd50f8447a9a06de": "34379645da0af7079cd2c7555f5e18a3",
".git/objects/b0/8adb58548b5c5ed27bd9e7f4c1fb4e008c3dfb": "7623127a45d7716174c9adcec47d5486",
".git/objects/b9/1ec4d17d8ddf23e5749ffa709e72a24d3156a0": "0860674c0b06a22fce9a23bf6b375361",
".git/objects/b9/3e39bd49dfaf9e225bb598cd9644f833badd9a": "666b0d595ebbcc37f0c7b61220c18864",
".git/objects/c3/fa5b992aeacb88263ef8a46eb293f7b7f5c966": "6b90552231e6e144f52a1c422df8c777",
".git/objects/e6/eb8f689cbc9febb5a913856382d297dae0d383": "466fce65fb82283da16cdd7c93059ff3",
".git/objects/f7/d9117669f31c28bef29f551b1f5c9b0d166ad7": "29b55e72446929921f789610fd5fe6f6",
".git/objects/fa/54f1fbb5254b2fd10cf77d292356687ccd491f": "44d27cbd96ad0c9c022454eaf48b55d4",
".git/objects/fa/c198ba7fe6b5cd6952bc39cd54a559c6935541": "97c8b0e0fd122dbe5de8f6de2f7dadd7",
".git/objects/f6/e6c75d6f1151eeb165a90f04b4d99effa41e83": "95ea83d65d44e4c524c6d51286406ac8",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/f1/27db29c280853444ce52e231ba146e37d7914e": "6dd77fd738d83db4452942db131ff376",
".git/objects/ce/56dd4ba0c46f54ef503325d80fab2ec64bb42c": "0f48947eb65b15b7b77c1efac2158e7a",
".git/objects/46/4ab5882a2234c39b1a4dbad5feba0954478155": "2e52a767dc04391de7b4d0beb32e7fc4",
".git/objects/1b/00078f99b6ac3c44a5cd6883af1fc21d8b7338": "ecb9f60132e735f41880c27ee74ab556",
".git/objects/70/085fd84b7dac153506f2d7d9c7f344d4b2aca4": "66ff2da412fb06dd4ba25d3adcf1ae9a",
".git/objects/84/3ca69114ba2a3260f20eb05eb8aa4314606876": "2b49bdde955c716cb43f7c030ccc1324",
".git/objects/15/ebe3da823b6f4d9a831a99d04a185791af1d7f": "4b1c38105f8c1e18c1e0a8863110c3ca",
".git/objects/85/95d47a628643c148c2ff853302efb6f818afed": "f0779a3ff13aad2bfdbc88b4a9c37d48",
".git/objects/85/7442f04cd2e549c55b9d5b5efa72fc2a394909": "110904937328609cbbe550ba2a9c0a95",
".git/objects/85/63aed2175379d2e75ec05ec0373a302730b6ad": "997f96db42b2dde7c208b10d023a5a8e",
".git/objects/71/ea3349bee756cce3cfdb14f20e4aa83db86d2e": "099fbd971c556e4396b0701e6c9a1ff2",
".git/objects/49/fc7d60d53d5a0265a0afda9942b98092b60a91": "3ba3bcc8b641537b853424c90986997b",
".git/objects/2b/f9d21d937183ab7d2d0fc7a808ef65393942e8": "649e1bf4478f2e49c5340977ba57bc90",
".git/objects/7a/2278ccea28b21586b264463b45166d7190d27e": "e80957f79fb0fb54215ddbff8957f7df",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "0b2805782a98904ab3e7c45035c6c169",
".git/logs/refs/heads/main": "40c3fd137143b06a0fbb6509de5e0396",
".git/logs/refs/remotes/origin/main": "9dff473b4075ee23bc4efa190f8388d2",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-commit.sample": "305eadbbcd6f6d2567e033ad12aabbc4",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/refs/heads/main": "e1fd5875890450c96628edfe38b6ac42",
".git/refs/remotes/origin/main": "e1fd5875890450c96628edfe38b6ac42",
".git/index": "7c56e03899c74f2c691983c6767ba994",
".git/COMMIT_EDITMSG": "b3fd01c65f608d2be32b53a953f24d89",
".git/FETCH_HEAD": "4b85a9d2e29493db224d23b0d4b3459c",
"assets/NOTICES": "0fafa96b34287c262ca066e9a7fe6945",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/AssetManifest.bin.json": "735c3d08c2e86523798e411ee50c33fc",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"assets/AssetManifest.bin": "fa0898dcf1ca08f76e1956819f253b66",
"assets/fonts/MaterialIcons-Regular.otf": "931ed57238fccf9f855868314b69069e",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01"};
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
