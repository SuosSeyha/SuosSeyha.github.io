'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "ec75e573113dd566711fba6cdad514ac",
".git/config": "c957abf3495ffaabf0dc9f3428693300",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/FETCH_HEAD": "d41d8cd98f00b204e9800998ecf8427e",
".git/gk/config": "91351f7c471cc4453dc1ce6eedd8f034",
".git/HEAD": "4cf2d64e44205fe628ddd534e1151b58",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "04864cfd2562e2d4cd06e4613349c7d5",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "c20e748f610ce8cce8e541d97f9907b9",
".git/logs/refs/heads/master": "c20e748f610ce8cce8e541d97f9907b9",
".git/logs/refs/remotes/origin/HEAD": "eb51b621d439acab3d7b3ea19310627f",
".git/logs/refs/remotes/origin/master": "93054adf36db8f265d7a0f72e5122a64",
".git/objects/00/18f535545d5c93c727910d29fbaf4984b82599": "673223b74887b0a5d09964ce67729c09",
".git/objects/02/1d4f3579879a4ac147edbbd8ac2d91e2bc7323": "6671e3fcde3751a7ca9aafa6f0680928",
".git/objects/05/7a6ac38f2b3414d13596cf890954dda8c3b416": "124bc23527e53e7ffca8e5d6283b9016",
".git/objects/0c/1a48994807579dd5642ada71b355eb3437a239": "b17b8f89f86b627e72c7d6527a3c25af",
".git/objects/0e/ac9827303b44a67a37b797d56c4550eeccc336": "8e8d31d7415cf714b6640e9fb71af32b",
".git/objects/11/9610be92509980a0cadf0de7f2dfd96240f190": "fb6d1a4145ad55bc53aa42bd78d1cc6b",
".git/objects/11/de6f7d0cb66c4eb11906aa5c09193a06a8b050": "c91f3878273e166f3e14425a1bedb549",
".git/objects/1c/15e4208686f6dfa381744499bfe77babdb9aa9": "545b4d360ee9265588a7a8479687ad24",
".git/objects/1c/cbdf1daf8fee6cdac48e062ba3a480b50256af": "07018cf70e90861ed3ae93466693b363",
".git/objects/1c/f54fc088d0dcb0dc6ee5b11f4c6679dda77250": "0dd412212cc6a796b075e17317d3c5bb",
".git/objects/20/3a3ff5cc524ede7e585dff54454bd63a1b0f36": "1eaf6fbe076294c3f0daf90d55e4254a",
".git/objects/22/b55c2349cea5cbe82beb44bff10c545ff25aa9": "707bdd89fe2294624ae45099eccd3951",
".git/objects/25/32c4144e0cbcb779d1625a6ac98f400c9f18c5": "59170dfd748c4b9fa2aaa2bb38d2bcd2",
".git/objects/26/905421ecba0e0c3703b97119bc488eac1e69b6": "02eb530f9b87fe4786dd9e1f3158122a",
".git/objects/29/f22f56f0c9903bf90b2a78ef505b36d89a9725": "fea60a4487346b57a5566c176c3edf3d",
".git/objects/31/ee8870552768110f5cc332322bf48a1840b3ca": "84f15c9abc995231d0bed6597770ea76",
".git/objects/34/b16bd0f93e550e8cbffc6f2b4c7b88986e2c91": "5b7e482c1a03514433dfa45ae5ad5c24",
".git/objects/3e/12730f05bb031f159dfe899e3fb51c83beff24": "97a16941977b0f070b4f5eb759c820b5",
".git/objects/3f/41264c6fe64da93d16fc57ebdeb614167c8efc": "3425741cc2349ab5612160c1421fee60",
".git/objects/40/f1694ba4c97cdfaaa99a6459feab9a24614586": "d8c573e15bec8452da8236d327ae81c1",
".git/objects/42/20166e47796edbb84a04b9cea583fe7b5fb9f7": "75f8dc922b58fd4f51be153ac3e93ed8",
".git/objects/48/dbf72f288112da5f73e0ca05c36fca04de1f55": "0a755deca6acbae5fe3a605acd779ecc",
".git/objects/49/9ff48e9f6adc229140ba9b103caf4609a097fe": "c2c00ce110e7ddb91836f4688545f502",
".git/objects/4d/bf9da7bcce5387354fe394985b98ebae39df43": "889bc03fb6a15e508732478b9100196e",
".git/objects/4f/fbe6ec4693664cb4ff395edf3d949bd4607391": "cfcbae98ed59ea0e225d141b40bcf512",
".git/objects/5a/a77463852fd4968058c8a2474a1b4a4c610ed9": "6538ea39fd226bfc665b7fbcddca32af",
".git/objects/5a/d58dc7313895ca7067096a273a3f59fb7f3cf7": "fdd78f61d98ba560bd1111c348156e9d",
".git/objects/5b/916ddebd9fba6539906d22133c9ed8717a025b": "0830c1be29448cb6d00ef7ff675ac164",
".git/objects/63/d617e83196775760e2cdf6a0b2e1e9818e8f6a": "1fc7de6349d10cd9cf77c18627152270",
".git/objects/6a/974c7c6c71e5882fe0a915a69ea33a13141993": "210e79967278690079f0030a527bb768",
".git/objects/6a/c715c1960de2515229d88bd991e5492d19c684": "54a73ceb99387b2f4e06c500fcaf2107",
".git/objects/74/fce7ebedfd2c5672db4da95384e96405f8ab30": "81873aad6cda7e0ddf78f27b492bc424",
".git/objects/78/debc41cb9211926e684da0fa8d622039dec982": "dac5f71ac0c2ed4082fe9721cd35bec7",
".git/objects/79/ba7ea0836b93b3f178067bcd0a0945dbc26b3f": "5a97e1409617516f21f4a27552287f75",
".git/objects/7a/6c1911dddaea52e2dbffc15e45e428ec9a9915": "2e52b2703dcf92f5b2f87b4661347cc3",
".git/objects/88/cfd48dff1169879ba46840804b412fe02fefd6": "e35fdc55764d9ed14315f6ff50093ab3",
".git/objects/89/e0b8edba57ff4394a9abdbfe1d05d765538843": "22d2983a383fd4b85661807d979b5350",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "b25b26893b8f92a4f583677ba27f0a7f",
".git/objects/8c/99266130a89547b4344f47e08aacad473b14e0": "e33c70e0eae492a795d978ed34591073",
".git/objects/90/28a6559731ce32f5520bc1baa6690586faaf7e": "d7887d535c458c243c452a98ff180f43",
".git/objects/98/0d49437042d93ffa850a60d02cef584a35a85c": "673571ee0bcce7e10d7ca6c90f04f5d6",
".git/objects/99/1c8979d168007b04f944492bb3d263764319ef": "0c8aad8fb3fe9611f0ffb4f15f4b1639",
".git/objects/9b/3ef5f169177a64f91eafe11e52b58c60db3df2": "7fef652fbe034911f76c4da9e817e225",
".git/objects/9c/b9fb7f994e3d25e796a9324dbdd978a6174cde": "d43e9b5df8ca70ba663a350b53b01381",
".git/objects/9e/3b4630b3b8461ff43c272714e00bb47942263e": "5f22e4867814a2022aa2a916bbf3efef",
".git/objects/a0/ff70757674a6172420858493b3792e9e6daca6": "fc3d32fe4cecef9d6643f5ff0616e2c1",
".git/objects/a1/3837a12450aceaa5c8e807c32e781831d67a8f": "d3184f8d69b8aa198a5a7a210764ede9",
".git/objects/a7/e243cd471fe2bb576edd833b0a5596ead9254a": "5f8cb3e2d129c4478ff3664ec9d66866",
".git/objects/b6/b8806f5f9d33389d53c2868e6ea1aca7445229": "b11768e6a8ca60bad07211a36372d59f",
".git/objects/b7/49bfef07473333cf1dd31e9eed89862a5d52aa": "b0c549c0aed479932cf26d094f76630e",
".git/objects/b9/2a0d854da9a8f73216c4a0ef07a0f0a44e4373": "9de9f2c6fa0aea6ee34b79162e9fc361",
".git/objects/c4/016f7d68c0d70816a0c784867168ffa8f419e1": "34d9bb262a1db8360a1db06f4cea5edc",
".git/objects/c6/915206057d5115b4d3449ee5ff5234126b6c56": "8209ab873dfc5ee32b94d4f5e7469596",
".git/objects/ca/3bba02c77c467ef18cffe2d4c857e003ad6d5d": "b8a36c8cfabd566efa7afcbb37489693",
".git/objects/cd/72aee958b52d4acc687ab45b09dde82c2ac48d": "39148c4dd0e536ebc5d2552ec5d5bb07",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "9dbf5b01e391c548c8343be8d1d4b04e",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "5a9f3522bf38ba5dd54f15a0f75cb0d7",
".git/objects/d7/e34a0b6448f63e08ae6cc5d4eb28d259fa68b5": "b09af47b959b7c4bb325dce4f0694a03",
".git/objects/e2/c6023d1001f0aaf6620e903bbdea417c6f46a1": "8f06ff3d0662846940a486bfe6fbd2dc",
".git/objects/e3/e9ee754c75ae07cc3d19f9b8c1e656cc4946a1": "106795fa29d3132a3f1d0f67e5156ccc",
".git/objects/e5/951dfb943474a56e611d9923405cd06c2dd28d": "b1bfda8eb29e326a32fc89e9c85ae8dd",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "01d8a507be49f15714be4d17b6947e52",
".git/objects/ed/1201abfb9f5a5f7870d23a2e7bfd9e431fbbb1": "a20d46a8f0f2a352a5038b2985078fa2",
".git/objects/ed/b55d4deb8363b6afa65df71d1f9fd8c7787f22": "9c41d2761da53894e11f717877b1707a",
".git/objects/f2/04823a42f2d890f945f70d88b8e2d921c6ae26": "aa30b45014e5ab878c26ecce9ea89743",
".git/objects/f6/eb01fe1d1a932803b22376fae5a522a4406035": "be6a27dc2197add98771945a5fdc1008",
".git/objects/f8/892bd1ec112614e72c70d04306dd7868ef077a": "52f9128f8ae0f132b318448cf62fd7fd",
".git/objects/fe/3b987e61ed346808d9aa023ce3073530ad7426": "8758ec0601c68cfa14e5aa0bd1db956b",
".git/refs/heads/master": "5026f0f4767d2631b5eac0799f191352",
".git/refs/remotes/origin/HEAD": "73a00957034783b7b5c8294c54cd3e12",
".git/refs/remotes/origin/master": "6c3be7c9b3da80ea052ecec90fda6406",
"assets/AssetManifest.bin": "70211359c0956ec03cccc42374dcac4c",
"assets/AssetManifest.bin.json": "952af36e1e7daedc584314cac5f33b78",
"assets/AssetManifest.json": "6ceed10a3e4bff7c2baae7cdda01a10b",
"assets/assets/images/bg_image.png": "a26513e69634750ee78ba654b1843017",
"assets/assets/images/bg_image1.png": "c9329d9f17dde859f956b24745bcac41",
"assets/assets/images/image_profile.png": "e2035f2153663de1a9b419f765ca3599",
"assets/assets/images/image_profile1.png": "1bcb8b43f07df0467a8257476fbac9f9",
"assets/assets/images/Sha.png": "df1d64a69284e8ec4b684ea98e0448a6",
"assets/assets/jsons/ai_bot.json": "0ef38f76ab47f7f2434ffccf7d46227b",
"assets/assets/jsons/Animation%2520-%25201704258667794.json": "7dc87b189e206597efc806d253f1e6c2",
"assets/assets/jsons/Background_shooting_star.json": "4b454c2fff2332f3a00f00c820523fcf",
"assets/assets/jsons/bg_night.json": "cacfe4d1d254d8d9f98679c0e2b9620b",
"assets/FontManifest.json": "917ec41e4ee304b2df4ce761db78d783",
"assets/fonts/MaterialIcons-Regular.otf": "84d7d0dd2660c01a69a5dff5dd985c95",
"assets/fonts/Play-Bold.ttf": "6a82d0104d58be230604d30b6159322c",
"assets/fonts/Play-Regular.ttf": "a83df317dd89c7dd5388a152a26b2236",
"assets/fonts/Sha-Bold.ttf": "6a82d0104d58be230604d30b6159322c",
"assets/fonts/Sha-Regular.ttf": "a83df317dd89c7dd5388a152a26b2236",
"assets/NOTICES": "8f2d204735e265f6cba8bba1db8fce13",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "5f72d664707e4d711a1c0c240912cd50",
"assets/packages/iconsax/lib/assets/fonts/iconsax.ttf": "071d77779414a409552e0584dcbfd03d",
"assets/packages/theme_button/assets/animation.json": "40957a8820f980d0aae51f2fff5c70a9",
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
"flutter_bootstrap.js": "8fd024c5a967940141b4f7238dc15d7f",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"icons/Sha.png": "df1d64a69284e8ec4b684ea98e0448a6",
"index.html": "56e2e6ea2c43518fff91ab2a4363b59e",
"/": "56e2e6ea2c43518fff91ab2a4363b59e",
"main.dart.js": "66102b79b07d2f274266f4570b232ddd",
"manifest.json": "ff85fef90c1286a948e09180c7c83f6f",
"version.json": "b21435fa51c7939915f79f256a19f010"};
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
