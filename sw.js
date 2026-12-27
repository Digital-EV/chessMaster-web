const version = "4f77dd8bacb242925ec72ea7c78eda522be166de54690b25167362087d53bae2", files = {"assets/index-DNd7Xv3r.js":"sha256-9Quc21+wQagHt6dCfZgW1p4sZtmCa7g9WsMXwnRhGe0=","assets/index-_JpWlNNQ.css":"sha256-GQX44843Pl/uZPjjpe1Sno34DtYx7Vy17aimU5279XE=","assets/library-book-fI5U0m1m.js":"sha256-jMUI/dNpe7boAYJK1gcyJi3SWFr+D699HfWGDLcGahg=","assets/lichess-DKpoQDNn.js":"sha256-QlCNSJm6uSAdJgV5y0xPb3MjfDIpUQvoHh9EdGPPEjU=","assets/lora-cyrillic-ext-wght-normal-YcVxMP-u.woff2":"sha256-DlI+S8PGMI8AKjII6imQy09kKC1Pu2fBL1cm0Ttm7vY=","assets/lora-cyrillic-wght-normal-UWPuZLjM.woff2":"sha256-xX2co71C5rwJO63HdE3SBZp49mo6TcbKQFdEgMhw9VM=","assets/lora-latin-ext-wght-normal-C2Wlntb9.woff2":"sha256-Ki2cIsmGMIaiP1AT/t4UKFhTIYErJfJmJULDnQKWfF4=","assets/lora-latin-wght-normal-BiLcIKcI.woff2":"sha256-3bjGYDUQTiM/wCRmkYOq03OLbaoW3u4uuxJBvQ+YrOE=","assets/lora-math-wght-normal-sOy7rEfW.woff2":"sha256-qMTLd4q2IC0iveoszI1+fK+ALP4KfON997IS+CNBRo8=","assets/lora-symbols-wght-normal-DQ5VrUkH.woff2":"sha256-LfUhmerFbi7HpzXmCbsVG9q3lCLD5zlI9LZYDGa7WlA=","assets/lora-vietnamese-wght-normal-CfJ7gtf3.woff2":"sha256-mMIt6F9ug7zWrhpEPhLiVvvI3nFCvsT3awWfj/nCeX4=","assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2":"sha256-RHxJWDsbc1zG9WYVHbHSQ1TOxBB2xV3ZhFXPvenoBsE=","assets/manrope-greek-wght-normal-DYTlBpHj.woff2":"sha256-5QfBCcMXibM5lGRrRX7iiGOTJFFjVyUGB8mxOYGG4Gk=","assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2":"sha256-L3M1EZB1sgefHYglMLvBhyhGFhK/kHQyA9c6dKSPTZs=","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2":"sha256-jC3vAkwb8xqs82JK48TXASabTsPcdlwEgwg58NNrLZ4=","assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2":"sha256-2/ZNlzs5h4RN8wmSyT9H0krIk17oybHjIJQq6xs2dwM=","assets/opening-materials-BRrBYe37.js":"sha256-Uug5ExASShT8aI4cic3XtK2G/JMtUQpv7N+/PJBEPfo=","chess.webmanifest":"sha256-IooWHbgsSfli4k5MT7LLGpEbWtiVBeQhfJYBeeT7RaE=","index.html":"sha256-3CGNWmxd8s8ap5VPa9wRpKmjZU7ortpJe1IamtLwCT8=","knight-192.png":"sha256-kMn+u+xYymXnNfQi8GmI0ZIusOusxfURTYG4L8chYr4=","knight-512.png":"sha256-bsv2BJNAsntnyNRwcmGUCp7EQAJ8GfJ97tRnvF7fUlk=","knight.svg":"sha256-J4sf/COqFysMK/cfvAVC3VZYQKKcZkGvUpInd0p3+xQ=","licenses/cc0.txt":"sha256-Nv/Z3AhdUpp+YOEnbXOuWgMLAgMT5sVAhZOmrirzlnM=","licenses/chess-js.txt":"sha256-Czo8K0Qyomuxj50G9buk3gFbzJgDBrfbKLBgJUleIYY=","licenses/lora.txt":"sha256-lIrtdlFg97l0EFYGwhmUcVoXH4n8pI5Xvx4KI6ygvvE=","licenses/lucide.txt":"sha256-Zo3MUoA0gOCgJrMRQKTK5mh3JmPNdk5ZkdJS7vA/mNs=","licenses/manrope.txt":"sha256-Y4vNSdxl1E6bfEJxR6znkp3OfxtR6jbIQcAMH9UA3yE=","licenses/react.txt":"sha256-2m03A+0Ry+Qr0hLHJZV8mNojy/8ZmMBfpLPZdtGljpM=","licenses/vite.txt":"sha256-43PC50zTQrnnTQuIE6j93zyXiFFWaaecKsI4GVZz04s=","stockfish/Copying.txt":"sha256-Czg9WmPaZE9ijZnDOXbqZIftiaqlnwsyV5kt6sEXHms=","stockfish/SOURCE.txt":"sha256-oBPnJTSSYVna1vvbmq9Hrqt1R6F3vKTK13La6bK/C1Y=","stockfish/stockfish-19-lite-single.js":"sha256-Lsuod1DcTb1HCFwZdWEJgPDO26h+urLkepH0O6XDQEw=","stockfish/stockfish-19-lite-single.wasm":"sha256-7k8RW9stMsrflsraEEoFtewlfXrW9XWCGQtJvHHwlt4="}
// The build supplies files and version. Browsers keep the previous worker in
// control until all of its windows close and the next install has succeeded.
const scope = self.registration.scope
const prefix = 'chessMaster:' + scope + ':'
const name = prefix + version
const assets = Object.entries(files).map(([path, integrity]) =>
  new Request(new URL(path, scope), { integrity, cache: 'reload', redirect: 'error' }))

async function install() {
  const cache = await caches.open(name)
  // addAll commits the complete, integrity-checked batch or nothing.
  await cache.addAll(assets)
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

self.addEventListener('fetch', event => {
  const {request} = event
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return
  const path = request.url.slice(scope.length).split('?')[0] || 'index.html'
  if (!Object.hasOwn(files, path)) return
  event.respondWith(caches.match(scope + path, { cacheName: name })
    .then(response => response || fetch(request)))
})
