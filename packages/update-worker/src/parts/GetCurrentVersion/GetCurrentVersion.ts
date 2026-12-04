import { RendererWorker } from '@lvce-editor/rpc-registry'

export const getCurrentVersion = async (): Promise<string> => {
  const override: unknown = await RendererWorker.getPreference('update.emulateCurrentVersion')
  if (typeof override === 'string' && /^\d+\.\d+\.\d+$/.test(override)) {
    return override
  }
  return RendererWorker.invoke('Process.getVersion')
}
