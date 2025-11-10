import { defineConfig, devices, expect } from '@playwright/test';
import { TIMEOUT } from 'dns';


const config=({
  testDir: './tests',
  timeout: 40*1000,
  expect :{
    timeout:40*1000,
  },
  reporter:'html',
  use:{
    browserName:'chromium',
    headless:false

  },
});
module.exports= config