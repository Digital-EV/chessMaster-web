const version = "4118b0dc40273bec71ec20881f5062484e3089be60f3c4e1f4364b08269524e3", files = {"assets/index-Y2NJBaLT.css":"sha256-GyqsE8j+ELIQStM2Jun8gxBwouLVgLFJDg0MdpBq4yo=","assets/index-hyrJUkIN.js":"sha256-iTm65XmzsVpNjj9Gidvhb50Afx6pGBgL1yLtHwbPcPA=","assets/library-book-D4D9SxYU.js":"sha256-iM8wy/oOOZ6aseyOrJSAHjMyYuJNJ4NV4A+aLdeQGp4=","assets/library-traps-Bcl0Xtba.js":"sha256-NI+QDZEmmDxipCw/+8kgzSenYmjBKXehocWMwqeN/vY=","assets/lichess-C8G7C4dr.js":"sha256-7Qxf4v76xMoqNaEKocrXOruE8ODVERbYsp5PjMW9OY4=","assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2":"sha256-RHxJWDsbc1zG9WYVHbHSQ1TOxBB2xV3ZhFXPvenoBsE=","assets/manrope-greek-wght-normal-DYTlBpHj.woff2":"sha256-5QfBCcMXibM5lGRrRX7iiGOTJFFjVyUGB8mxOYGG4Gk=","assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2":"sha256-L3M1EZB1sgefHYglMLvBhyhGFhK/kHQyA9c6dKSPTZs=","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2":"sha256-jC3vAkwb8xqs82JK48TXASabTsPcdlwEgwg58NNrLZ4=","assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2":"sha256-2/ZNlzs5h4RN8wmSyT9H0krIk17oybHjIJQq6xs2dwM=","assets/opening-materials-By0MQjlk.js":"sha256-8T//+S19jPfcGp2XMyfg78i76rDPxNQpZDCpdCJpApA=","chess.webmanifest":"sha256-vGRqVhrgDmTEkf7vbseaeyQJ/9lOjjRUExbrJujx7XY=","home.webp":"sha256-kKXFYn8bB8mik8Dsaw5WgrOc8FDz1+yDVW4ettFD82E=","index.html":"sha256-tNgwpwVmBVTXzzGdMraCPdRAae//nvDtUEeFs4GK+WU=","knight-192.png":"sha256-OsXUv3sRCtxzRzM+dbANrZceJtT7iUPdIMEDimLIsoA=","knight-512.png":"sha256-0kL3jDo3omwrJcoUbnASexKDrbbvNQa6CKa21cFGOdg=","knight.svg":"sha256-60luFtvuYlm66/007ZfNpBP6HrNfasHAfNa4ffAIvuA=","lesson.webp":"sha256-+3PZnGXNxTXK8bD8MsYkauzgIOINcnjglDKFIgm7Nus=","licenses/cc0.txt":"sha256-Nv/Z3AhdUpp+YOEnbXOuWgMLAgMT5sVAhZOmrirzlnM=","licenses/chess-js.txt":"sha256-Czo8K0Qyomuxj50G9buk3gFbzJgDBrfbKLBgJUleIYY=","licenses/lora.txt":"sha256-lIrtdlFg97l0EFYGwhmUcVoXH4n8pI5Xvx4KI6ygvvE=","licenses/lucide.txt":"sha256-Zo3MUoA0gOCgJrMRQKTK5mh3JmPNdk5ZkdJS7vA/mNs=","licenses/manrope.txt":"sha256-Y4vNSdxl1E6bfEJxR6znkp3OfxtR6jbIQcAMH9UA3yE=","licenses/react.txt":"sha256-2m03A+0Ry+Qr0hLHJZV8mNojy/8ZmMBfpLPZdtGljpM=","licenses/vite.txt":"sha256-43PC50zTQrnnTQuIE6j93zyXiFFWaaecKsI4GVZz04s=","stockfish/Copying.txt":"sha256-jOtLnuWt7d5Hsx6XXB2QxzrSe2sWWh3NgMfFRetluQM=","stockfish/SOURCE.txt":"sha256-WevwaPoNVI0BRSpzbCGQVSmyF0moTOQrV4OAqXqz0qQ=","stockfish/stockfish-19-lite-single.js":"sha256-Lsuod1DcTb1HCFwZdWEJgPDO26h+urLkepH0O6XDQEw=","stockfish/stockfish-19-lite-single.wasm":"sha256-7k8RW9stMsrflsraEEoFtewlfXrW9XWCGQtJvHHwlt4="}
// The build supplies files and version. Switch caches only after the whole
// release is verified. Never reload a running game to activate an update.
const scope = self.registration.scope
const prefix = 'chessMaster:' + scope + ':'
const name = prefix + version
const assets = Object.entries(files).map(([path, integrity]) =>
  new Request(new URL(path, scope), { integrity, cache: 'reload', redirect: 'error' }))

async function install() {
  const cache = await caches.open(name)
  // addAll commits the complete, integrity-checked batch or nothing.
  await cache.addAll(assets)
  await self.skipWaiting()
}
self.addEventListener('install', event => event.waitUntil(install()))

async function activate() {
  await self.clients.claim()
  for (const key of await caches.keys()) {
    if (key.startsWith(prefix) && key !== name) await caches.delete(key)
  }
}
self.addEventListener('activate', event => event.waitUntil(activate()))

async function check() {
  const cache = await caches.open(name)
  const present = new Set((await cache.keys()).map(request => request.url))
  if (assets.some(request => !present.has(request.url))) await install()
}
self.addEventListener('message', event => {
  if (event.data === 'check') event.waitUntil(check().then(
    () => event.ports[0].postMessage(true), () => event.ports[0].postMessage(false)))
})

async function openPage(request) {
  try {
    const response = await fetch(request, {cache: 'no-store', signal: AbortSignal.timeout(8000)})
    if (response.ok && response.headers.get('content-type')?.includes('text/html')) return response
  } catch { /* The server may be offline or unreachable. */ }
  return await caches.match(scope + 'index.html', {cacheName: name}) || Response.error()
}

self.addEventListener('fetch', event => {
  const {request} = event
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return
  const path = request.url.slice(scope.length).split('?')[0] || 'index.html'
  if (request.mode === 'navigate' && path === 'index.html') {
    event.respondWith(openPage(request))
    return
  }
  if (!Object.hasOwn(files, path)) return
  event.respondWith(caches.match(scope + path, { cacheName: name })
    .then(response => response || fetch(request)))
})
