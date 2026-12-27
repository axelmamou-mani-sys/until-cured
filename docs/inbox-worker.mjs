// Offline test adapter. Import only the reviewed local sources.
import { bundle } from './build-worker.mjs'
const source = Buffer.from(bundle()).toString('base64')
const {default: worker} = await import('data:text/javascript;base64,'+source)
export default worker
