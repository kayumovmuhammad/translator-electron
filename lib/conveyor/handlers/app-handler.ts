import { type App } from 'electron'
import { handle } from '@/lib/main/shared'

export const registerAppHandlers = (app: App) => {
  // App operations
  handle('version', () => app.getVersion())

  // Fetch via main process (bypasses CORS)
  handle('fetch', async (url, options) => {
    const resp = await fetch(url, {
      method: options?.method ?? 'GET',
      headers: options?.headers,
      body: options?.body,
    })
    return await resp.json()
  })
}
