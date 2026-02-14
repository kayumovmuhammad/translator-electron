import { ConveyorApi } from '@/lib/preload/shared'

export class AppApi extends ConveyorApi {
  version = () => this.invoke('version')
  fetch = (url: string, options?: { method?: string; headers?: Record<string, string>; body?: string }) =>
    this.invoke('fetch', url, options)
}
