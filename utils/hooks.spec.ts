
import { Before, After, world, setDefaultTimeout, Status } from '@cucumber/cucumber';
import { chromium, firefox, webkit } from '@playwright/test';
import { CustomWorld } from './fixtures';
import { readFile } from 'fs/promises';

setDefaultTimeout(60000);

Before({ name: 'Launch browser and initialize page' }, async () => {
  const currentWorld = world as CustomWorld;
  const browserName = process.env.BROWSER || 'chrome';

  if (browserName === 'chrome') {
    currentWorld.browser = await chromium.launch({
      channel: 'chrome',
      headless: false,
      args: ['--start-maximized']
    });
  } else if (browserName === 'firefox') {
    currentWorld.browser = await firefox.launch({
      headless: false
    });
  } else if (browserName === 'webkit') {
    currentWorld.browser = await webkit.launch({
      headless: false
    });
  } else {
    throw new Error('Invalid browser name: ' + browserName);
  }

  currentWorld.context = await currentWorld.browser.newContext({
    viewport: null,
    recordVideo: {
      dir: 'videos/',
      size: {
        width: 1280,
        height: 720
      }
    }
  });

  currentWorld.page = await currentWorld.context.newPage();
  console.log('Executing on browser: ' + browserName);
});

After({ name: 'Capture final screenshot and video recording' }, async ({ result }) => {
  const currentWorld = world as CustomWorld;
  const video = currentWorld.page?.video();

  try {
    if (result?.status === Status.PASSED && currentWorld.page && !currentWorld.page.isClosed()) {
      const screenshot = await currentWorld.page.screenshot();
      await currentWorld.attach(screenshot, 'image/png');
    }
  } finally {
    try {
      if (currentWorld.context) {
        await currentWorld.context.close();
      }

      if (result?.status === Status.PASSED && video) {
        const videoPath = await video.path();
        await currentWorld.attach(await readFile(videoPath), 'video/webm');
      }
    } finally {
      if (currentWorld.browser) {
        await currentWorld.browser.close();
      }
    }
  }
});
