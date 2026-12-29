'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "1155c7233d27a6ea921e3c53462bf0c4",
"version.json": "8af3590e167c33e507c3d7dba6134547",
"index.html": "6edd69fdd1de7007729c79e8436d78a0",
"/": "6edd69fdd1de7007729c79e8436d78a0",
"main.dart.js": "e036216436022e940d9000e1f547a11e",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"favicon.png": "d894c3e0de3af5ce00601c470817eb00",
"icons/Icon-192.png": "e66929205e9fb208971445e601b03358",
"icons/Icon-maskable-192.png": "e19c10a5b64785a7e5de22b6ab4567db",
"icons/Icon-maskable-512.png": "94f082911142f1991d2708dfd25f67c9",
"icons/Icon-512.png": "0a27264cc22e1425cb5326086959b6d6",
"manifest.json": "56abcdcfed74744b138b1ef8e59e016d",
".git/ORIG_HEAD": "b1592216338a8a21249a608ed3596a1b",
".git/config": "8d26970fc1de7ba241bb1e05da198421",
".git/objects/92/0f68b1c1b8fd4b8f921a2d36bb38a5110b26ea": "0fb22f06648b53941bfdbd68a8ae06dd",
".git/objects/3e/b41d5c8e1e13d9fbd0bfae915830d15a6a4f69": "cab9b3506c55ea2fb9b27fd4b01ac515",
".git/objects/68/43fddc6aef172d5576ecce56160b1c73bc0f85": "2a91c358adf65703ab820ee54e7aff37",
".git/objects/57/dbea59e72089fbe413146f9a5d39aab6e0b811": "1ebf6d1fb14d4a0d9f4325b81b6c6d38",
".git/objects/6f/7661bc79baa113f478e9a717e0c4959a3f3d27": "985be3a6935e9d31febd5205a9e04c4e",
".git/objects/6a/c2d340a26494297b9d037ed795cd82acc28800": "5965e75f274fff2adb29072605d13b98",
".git/objects/69/b2023ef3b84225f16fdd15ba36b2b5fc3cee43": "6ccef18e05a49674444167a08de6e407",
".git/objects/51/03e757c71f2abfd2269054a790f775ec61ffa4": "d437b77e41df8fcc0c0e99f143adc093",
".git/objects/58/1bc41da335fca86aba912ae097784ac4f91d45": "c517c4bae4a300f20752f42636969462",
".git/objects/93/d5fd999f2e19d4c52f4f791324ff63336cd5d1": "f4923d8a74ec0558e3ee8a0f1a53cba9",
".git/objects/93/0a8f137ae1276270f994feb56faa9cdc03b879": "4e375fd0ae35bb77a7d8748becc7a591",
".git/objects/93/b363f37b4951e6c5b9e1932ed169c9928b1e90": "c8d74fb3083c0dc39be8cff78a1d4dd5",
".git/objects/0e/1b0394d1b3d31d559ab90d6bfb880139869c0e": "6675a3367e8826427e4d340299529a3b",
".git/objects/60/c198210820d9efe1b322b6a13a8f0cc40467eb": "8e0b821338c2a4fae6497637164a2e8a",
".git/objects/d9/5b1d3499b3b3d3989fa2a461151ba2abd92a07": "a072a09ac2efe43c8d49b7356317e52e",
".git/objects/ad/ced61befd6b9d30829511317b07b72e66918a1": "37e7fcca73f0b6930673b256fac467ae",
".git/objects/d7/7cfefdbe249b8bf90ce8244ed8fc1732fe8f73": "9c0876641083076714600718b0dab097",
".git/objects/d7/288a3ba0c9b29d4477fa08baf87d46cacc3d0d": "c4590fab77be3ed3a5801a73f8829321",
".git/objects/d0/519a7e2779f693c1bf954c9dcecce67a8c78b4": "8a9e1a9dc7b60fd2a913280e7f6b8691",
".git/objects/b3/a425249b207819e63bf9a2716fd16f63b0f7b7": "149bd288da71e467cfe68c146968a238",
".git/objects/da/2e50b905d6ead7d5ab36faed1b232b8d5d2e49": "8879a569c36295f36111e7547ec8978a",
".git/objects/a2/9e05f0c94a3e7d93b6a50a4f7ef01f22dcbc70": "cc14716762d3e8b9af5670696d7b8e61",
".git/objects/e5/cc64217997e45a3e83db5090f2d0eb0fa05d1b": "d2c6a0716e378aa18bfba3034bf773cd",
".git/objects/f3/3e0726c3581f96c51f862cf61120af36599a32": "afcaefd94c5f13d3da610e0defa27e50",
".git/objects/eb/f99755b91740fe4f6dd741bc298d0168e17a38": "0cc92b4b1aec8749e36cc87b73590a5c",
".git/objects/ee/7dc8572c43deab0a1a2b85dee7afa87957266f": "3b0c131f3a5e202113a5c03c348ecd70",
".git/objects/fd/05cfbc927a4fedcbe4d6d4b62e2c1ed8918f26": "5675c69555d005a1a244cc8ba90a402c",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/f5/54f4844ff4206b11d77aa98af45e31dfc0b32e": "89e9adfcd0202856abbf0a0806d53a37",
".git/objects/ca/266d9db666e8f177d0791fa6f9ab30f4f92a8c": "b7cc9af3bb3a418bdaf718462240fb43",
".git/objects/c8/3af99da428c63c1f82efdcd11c8d5297bddb04": "144ef6d9a8ff9a753d6e3b9573d5242f",
".git/objects/ed/7178e015ca58dbbeac607938d475e086c89402": "47335450cd7a7aa5c74bdfc32e946cb1",
".git/objects/7c/3463b788d022128d17b29072564326f1fd8819": "37fee507a59e935fc85169a822943ba2",
".git/objects/1f/b76ea6edfdbbe0c34193f187140f7df31e99d2": "01141c8fe37ed9bc077856ecaad4246b",
".git/objects/10/dca6eb2bd4b04aabbe534dc7d94740a76efd8b": "fdeeb426e8aa82b7bb4953f3b4bf5c67",
".git/objects/2a/6ffd61dde5b18169a3cb4145ff70d504ad784c": "241a6961306ddad80c86a1dd69cb6d13",
".git/objects/88/c4543b90f713048c534ffd2b539bf8cab29e1b": "3c1b07a4740951378527d414b257b7b7",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/38/1f3ca221194081734e184ec805d28314e942b8": "414cb4759238df77a59be83a504cce02",
".git/objects/38/e8bef8007d9272574ee7a78210819cde0799f9": "e82fcb839888bd57ced12e915dff2905",
".git/objects/96/d553a743d7668228ffceb6c28858eda99b4928": "3fdc677050f11d3a14edddf4c7e8015d",
".git/objects/3a/8cda5335b4b2a108123194b84df133bac91b23": "1636ee51263ed072c69e4e3b8d14f339",
".git/objects/08/27c17254fd3959af211aaf91a82d3b9a804c2f": "360dc8df65dabbf4e7f858711c46cc09",
".git/objects/08/08566f3ce32da411e64da4758e8335fe144f3b": "39971288293bbb737d29e695cc2dc1c7",
".git/objects/6d/5515706d30ff6d12dc2e8f1a631aaccd01f892": "6d9c527c80cbaaee9c6795e9a4763650",
".git/objects/6c/60ca3cfa034a867255aea4560251109d364bdf": "12f63216bd006804ebe3a9ff6ac1e3fd",
".git/objects/52/bf284d0b6cb532e3579f08dff470979346def7": "fdd5381d6dd70f6e04846524ec6de4cd",
".git/objects/0f/90d0be17d5429a0197fab82ca5186663a0cdf9": "1b6b65732b9bd484b2c4f3fb31c16c19",
".git/objects/90/bcd3823c60834ad5be096a9e0c2ada864e7bf4": "bacfb8856163fa418f2b90aed5233ebf",
".git/objects/bf/eb24dbf85df218efc84066150daf693da27a7d": "46521fdb8619c77ba33e0e79523f2fc8",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d4/fafc3e10668648a8e19fc75cfbcdc7f6c1b7fd": "f65fb895f66f83f415689afdd885bd35",
".git/objects/a7/3796cf412b68327a518c981e3c50f74cc39a42": "8a9eb12ab96631a58242da1c9b072992",
".git/objects/b1/de716dda7599ff845859d8ee9c5e8c1ad1a26d": "fbb928e6e8d6c4eb88bc9b3b83b87e5e",
".git/objects/dd/4728e48649f3c2d27a099cca12557e304460ea": "44712b065b5fd33bd478800a5390b87c",
".git/objects/dc/79f6cf87bf7669215902885634c4594bdd6a0e": "30b4b80098ace0fd302c5b1315de59f5",
".git/objects/dc/90bc4a8305ca00cc5c40fe966f7e9a0d204434": "8d96e0b72a6f430f270a571dddd0e3f2",
".git/objects/aa/13b83fda95780d6a6a161117263eeea56af45b": "6a1ea51c56b045e7b3505266a71c5825",
".git/objects/db/3bb68c0699e8ccaf59ea8ac68a44d8e07e62af": "5949bcd4bcf3ca95d5fad49aba2330d8",
".git/objects/b9/3e39bd49dfaf9e225bb598cd9644f833badd9a": "666b0d595ebbcc37f0c7b61220c18864",
".git/objects/e1/24970eb269b040b73296b3847e902a7dc287ff": "bb0ed9a93b5cc794a4fbab41efe588ad",
".git/objects/e6/eb8f689cbc9febb5a913856382d297dae0d383": "466fce65fb82283da16cdd7c93059ff3",
".git/objects/e6/9de29bb2d1d6434b8b29ae775ad8c2e48c5391": "c70c34cbeefd40e7c0149b7a0c2c64c2",
".git/objects/c2/422a204af4b811f74bc16a429be57f4d014827": "bb87c5c27d3b974a08d5ebdf14b2a70f",
".git/objects/f6/e6c75d6f1151eeb165a90f04b4d99effa41e83": "95ea83d65d44e4c524c6d51286406ac8",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/ce/56dd4ba0c46f54ef503325d80fab2ec64bb42c": "0f48947eb65b15b7b77c1efac2158e7a",
".git/objects/46/4ab5882a2234c39b1a4dbad5feba0954478155": "2e52a767dc04391de7b4d0beb32e7fc4",
".git/objects/1b/00078f99b6ac3c44a5cd6883af1fc21d8b7338": "ecb9f60132e735f41880c27ee74ab556",
".git/objects/1e/b0cb28d159bdc07b3dabc645de3650fdeab542": "81c83a8d102d3bb4a8d35853d2578ceb",
".git/objects/84/3ca69114ba2a3260f20eb05eb8aa4314606876": "2b49bdde955c716cb43f7c030ccc1324",
".git/objects/24/1b0e6f26139fe545eca1d06af126c9347cf400": "af6943d0996046e9b51b4f8ab2d78f98",
".git/objects/4f/e683423bc06ca08f1d04605bf133bb503f155e": "523ec11e351bbd8245a41efa20332e2f",
".git/objects/85/63aed2175379d2e75ec05ec0373a302730b6ad": "997f96db42b2dde7c208b10d023a5a8e",
".git/objects/2e/802cb8d76d663382da0973b562c40aa98f5837": "63101acbe28977909ca33b8c465e5f3f",
".git/objects/47/9bdad14c93c1955f18e49c8aaeeb6efe3988ae": "d78931b7013d6e6910830dc4d6295758",
".git/objects/8b/bae6e6771025a1cede1f1fe958beb170e47679": "2037f08d88b8a90f2e03bb4a10ad3d75",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "026843d946f25404c731dfe9acc1c11d",
".git/logs/refs/heads/gh-pages": "cd633c73b7ea57982a63148094f5bd58",
".git/logs/refs/heads/main": "8f1693d8166d57c2ff40414745253b73",
".git/logs/refs/remotes/origin/main": "7ebab884969f2881448eb784701f590e",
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
".git/refs/heads/gh-pages": "698ad93d686757dfbf53bc9e826891fa",
".git/refs/heads/main": "f70e0917de46ef20ffa3a9655c8054c7",
".git/refs/remotes/origin/main": "f70e0917de46ef20ffa3a9655c8054c7",
".git/index": "4b401eb9fec83d98cf3f96a8680d789e",
".git/COMMIT_EDITMSG": "c31d1e09b9c25d08e4c332ecd63ec1a9",
".git/FETCH_HEAD": "2712969ceaa8411dc1488d3f13b60e6c",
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
