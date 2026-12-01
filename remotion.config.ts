import {Config} from "@remotion/cli/config";
// three.js в headless-Chrome: GPU-совместимый бэкенд
Config.setChromiumOpenGlRenderer("angle");
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
