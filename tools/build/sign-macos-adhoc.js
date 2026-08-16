const { execFileSync } = require('child_process');
const { join } = require('path');

/**
 * The local macOS build has no Apple Developer ID. Electron's bundled
 * signature becomes invalid once Teamcraft resources are packed, so apply an
 * ad-hoc signature before electron-builder places the app in the DMG.
 */
module.exports = async context => {
  if (context.electronPlatformName !== 'darwin') {
    return;
  }

  const appPath = join(context.appOutDir, `${context.packager.appInfo.productFilename}.app`);
  execFileSync('/usr/bin/codesign', [
    '--force',
    '--deep',
    '--sign',
    '-',
    '--timestamp=none',
    appPath
  ], { stdio: 'inherit' });
};
