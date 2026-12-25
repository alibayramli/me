import { existsSync } from 'node:fs'
import { join } from 'node:path'

// Windows Application Control can block Puppeteer's downloaded Chrome.
const edgePath =
  process.platform === 'win32'
    ? [process.env['ProgramFiles(x86)'], process.env.ProgramFiles]
        .filter(Boolean)
        .map((root) => join(root, 'Microsoft', 'Edge', 'Application', 'msedge.exe'))
        .find(existsSync)
    : undefined

export default { executablePath: edgePath }
