/* eslint-disable */
/* tslint:disable */

/**
 * Mock Service Worker (2.0.11).
 * @see https://github.com/mswjs/msw
 * - Please do NOT modify this file.
 * - Please do NOT serve this file on production.
 */

const INTEGRITY_CHECKSUM = '223d48bc0e0c6027e96f1f3b6c7d18c7'
const IS_MOCKED_RESPONSE = Symbol('isMockedResponse')
const activeClientIds = new Set()

self.addEventListener('install', function () {
  self.skipWaiting()
})

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim())
})

self.addEventListener('message', async function (event) {
  const clientId = event.source.id

  if (!clientId || !event.data) {
    return
  }

  const allClients = await self.clients.matchAll({
    type: 'window',
  })

  switch (event.data) {
    case 'KEEPALIVE_REQUEST': {
      sendToClient(clientId, {
        type: 'KEEPALIVE_RESPONSE',
      })
      break
    }

    case 'INTEGRITY_CHECK_REQUEST': {
      sendToClient(clientId, {
        type: 'INTEGRITY_CHECK_RESPONSE',
        payload: INTEGRITY_CHECKSUM,
      })
      break
    }

    case 'MOCK_ACTIVATE': {
      activeClientIds.add(clientId)

      sendToClient(clientId, {
        type: 'MOCKING_ENABLED',
        payload: true,
      })
      break
    }

    case 'MOCK_DEACTIVATE': {
      activeClientIds.delete(clientId)
      break
    }

    case 'CLIENT_CLOSED': {
      activeClientIds.delete(clientId)

      const remainingClients = allClients.filter((client) => {
        return client.id !== clientId
      })

      if (remainingClients.length === 0) {
        self.registration.unregister()
      }

      break
    }
  }
})

self.addEventListener('fetch', function (event) {
  const { request } = event

  if (request.mode === 'navigate') {
    return
  }

  if (request.cache === 'only-if-cached' && request.mode !== 'same-origin') {
    return
  }

  if (activeClientIds.size === 0) {
    return
  }

  const requestId = crypto.randomUUID()

  event.respondWith(
    handleRequest(event, requestId).catch((error) => {
      if (error.name === 'NetworkError') {
        console.warn(
          '[MSW] Successfully emulated a network error for the "%s %s" request.',
          request.method,
          request.url,
        )
        return
      }

      console.error(
        '[MSW] Caught an exception from the "%s %s" request (%s). This is probably not a problem with Mock Service Worker. There is likely an additional logging output above.',
        request.method,
        request.url,
        `${error.name}: ${error.message}`,
      )
    }),
  )
})

async function handleRequest(event, requestId) {
  const client = await event.target.clients.get(event.clientId)

  if (!client) {
    return passthrough(event.request)
  }

  const response = await getResponse(event, client, requestId)

  if (client.frameType === 'top-level') {
    const clonedResponse = response.clone()
    sendToClient(client.id, {
      type: 'RESPONSE',
      payload: {
        requestId,
        type: clonedResponse.type,
        ok: clonedResponse.ok,
        status: clonedResponse.status,
        statusText: clonedResponse.statusText,
        body:
          clonedResponse.body === null ? null : await clonedResponse.text(),
        headers: Object.fromEntries(clonedResponse.headers.entries()),
      },
    })
  }

  return response
}

async function getResponse(event, client, requestId) {
  const { request } = event
  const requestClone = request.clone()

  function passthrough() {
    const headers = Object.fromEntries(requestClone.headers.entries())

    delete headers['x-msw-intention']

    return fetch(requestClone, { headers })
  }

  sendToClient(client.id, {
    type: 'REQUEST',
    payload: {
      id: requestId,
      url: request.url,
      mode: request.mode,
      method: request.method,
      headers: Object.fromEntries(request.headers.entries()),
      cache: request.cache,
      credentials: request.credentials,
      destination: request.destination,
      integrity: request.integrity,
      redirect: request.redirect,
      referrer: request.referrer,
      referrerPolicy: request.referrerPolicy,
      body: await request.text(),
      keepalive: request.keepalive,
    },
  })

  const responsePromise = new Promise((resolve, reject) => {
    function listener(event) {
      if (event.data && event.data.type === 'MOCK_RESPONSE') {
        const { payload } = event.data

        if (payload.requestId !== requestId) {
          return
        }

        self.removeEventListener('message', listener)

        if (payload.type === 'error') {
          reject(payload.error)
        } else {
          resolve(payload)
        }
      }
    }

    self.addEventListener('message', listener)
  })

  const timeoutPromise = new Promise((resolve) => {
    setTimeout(() => {
      resolve(passthrough())
    }, 5000)
  })

  const response = await Promise.race([responsePromise, timeoutPromise])

  if (typeof response === 'undefined') {
    return passthrough()
  }

  if (response.type === 'error') {
    return Response.error()
  }

  if (response.type === 'opaque') {
    return new Response(null, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    })
  }

  const responseInit = {
    status: response.status,
    statusText: response.statusText,
    headers: new Headers(response.headers),
  }

  responseInit.headers.set('x-powered-by', 'msw')

  const mockedResponse = new Response(response.body, responseInit)

  Reflect.defineProperty(mockedResponse, IS_MOCKED_RESPONSE, {
    value: true,
    enumerable: true,
  })

  return mockedResponse
}

function sendToClient(clientId, message) {
  return new Promise((resolve, reject) => {
    const channel = new MessageChannel()

    channel.port1.onmessage = (event) => {
      if (event.data && event.data.error) {
        return reject(event.data.error)
      }

      resolve(event.data)
    }

    self.clients
      .get(clientId)
      .then((client) => {
        if (!client) {
          return
        }

        client.postMessage(message, [channel.port2])
      })
      .catch(reject)
  })
}
