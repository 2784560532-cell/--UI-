export const assetPaths = {
  logo: "/assets/brand-logo.png",
  hero: "/assets/hero-banner.png",
  heroVideo: "/assets/hero-video-muted.mp4",
  reference: "/assets/reference-homepage.png",
};

const coinAlgentPath = "/assets/students/coin-algent";
const yiduZhixunPath = "/assets/students/yidu-zhixun";
const bulaEnglishPath = "/assets/students/bula-english";
const yLinkPath = "/assets/students/y-link";
const xiaonaofuYomiPath = "/assets/students/xiaonaofu-yomi";
const whiteDream2Path = "/assets/students/white-dream-2";
const eggWatchXiaonaofuPath = "/assets/students/egg-watch-xiaonaofu";
const mingdianModelGifPath = "/assets/students/mingdian-model-gif";
const wanjieStylePath = "/assets/students/wanjie-style";
const digitalIdentityPath = "/assets/students/digital-identity";
const xingguangAiPath = "/assets/students/xingguang-ai";
const xiaonaofuYomiExtraPath = "/assets/students/xiaonaofu-yomi-extra";
const overseasLivePath = "/assets/students/overseas-live";
const miaoduoPaintingPath = "/assets/students/miaoduo-painting";
const whiteDream1Path = "/assets/students/xiaonaofu-white-dream-1";
const werewolfKillingPath = "/assets/students/werewolf-killing";
const sportsUiLanguagePath = "/assets/students/sports-ui-language";
const listeningXiaonaofuPath = "/assets/students/listening-xiaonaofu";

export const allWorks = [
  {
    slug: "listening-xiaonaofu",
    title: "《听说x小脑府》心理咨询app风格设定",
    summary: "听说与小脑府的心理咨询产品及 APP UI 视觉设定",
    category: "APP Design",
    thumbnail: `${listeningXiaonaofuPath}/thumb.png`,
    detailImages: [
      "1.gif", "2.gif", "3.gif", "4.gif", "5.gif", "6.gif", "7.gif",
      "8.gif", "9.gif", "10.gif", "11.gif",
    ].map((file) => `${listeningXiaonaofuPath}/${file}`),
  },
  {
    slug: "sports-ui-language",
    title: "体育赛事UI设计语言提炼",
    summary: "体育赛事产品的 UI 设计语言与界面视觉提炼",
    category: "Sports UI Design",
    thumbnail: `${sportsUiLanguagePath}/thumb.png`,
    detailImages: [
      "1.1.jpg", "1.2.jpg", "1.3.jpg", "1.4.jpg", "1.5.jpg", "1.6.png",
      "1.7.jpg", "1.8.jpg", "1.9.jpg", "1.10.gif", "1.11.gif", "1.12.jpg",
    ].map((file) => `${sportsUiLanguagePath}/${file}`),
  },
  {
    slug: "xiaonaofu-werewolf-killing",
    title: "《小脑府x狼人杀》游戏界面设计",
    summary: "小脑府与狼人杀的游戏界面视觉设计",
    category: "Game UI Design",
    thumbnail: `${werewolfKillingPath}/thumb.png`,
    detailImages: [
      "1.png", "2.png", "3.gif", "4.png", "5.png", "6.png",
    ].map((file) => `${werewolfKillingPath}/${file}`),
  },
  {
    slug: "xiaonaofu-white-dream-2",
    title: "【APP项目】《小脑府x白日梦2.0》App风格设定",
    summary: "小脑府与白日梦 2.0 的品牌风格及 APP UI 视觉设定",
    category: "APP Design",
    thumbnail: `${whiteDream2Path}/thumb.png`,
    detailImages: [
      "1.png", "2.gif", "3.png", "4.png", "5.gif", "6.gif", "7.gif",
      "8.png", "9.png", "10.png", "11.png",
    ].map((file) => `${whiteDream2Path}/${file}`),
  },
  {
    slug: "y-link",
    title: "【APP项目】Y-Link 品牌设定与UI视觉全案",
    summary: "Y-Link 品牌设定与 APP UI 视觉设计",
    category: "APP Design",
    thumbnail: `${yLinkPath}/thumb.png`,
    detailImages: [
      "0.png", "1.png", "2.png", "2.1.png", "3.png", "4.png", "5.png",
      "6.png", "7.png", "8.png", "9.png", "10.png", "11.png", "12.png",
      "13.png", "14.png", "15.png", "16.png", "17.png", "18.png", "19.png",
      "20.png", "21.png", "22.png",
    ].map((file) => `${yLinkPath}/${file}`),
  },
  {
    slug: "coin-algent",
    title: "【APP项目】CoinAlgent",
    summary: "CoinAlgent 数字资产服务 APP 界面设计",
    category: "APP Design",
    thumbnail: `${coinAlgentPath}/thumb.png`,
    detailImages: [
      "1.gif", "2.gif", "3.gif", "4.gif", "5.gif", "6.gif", "7.gif",
      "7.1.gif", "7.2.gif", "7.3.gif", "7.4.gif", "8.gif", "9.gif",
      "10.gif", "11.gif", "12.gif", "13.gif", "14.gif", "15.gif",
      "16.gif", "17.gif", "18.gif", "19.gif", "20.gif", "21.gif",
      "22.gif", "22.png", "23.gif", "24.gif", "25.gif", "26.gif", "27.png",
    ].map((file) => `${coinAlgentPath}/${file}`),
  },
  {
    slug: "yidu-zhixun",
    title: "医渡智循",
    summary: "医疗健康服务 APP 界面设计",
    category: "APP Design",
    thumbnail: `${yiduZhixunPath}/thumb.gif`,
    detailImages: [
      "01.gif", "02.gif", "03.gif", "04.gif", "05.gif", "06.gif", "07.gif", "08.gif",
      "09.gif", "09.1.gif", "09.2.gif", "10.gif", "10.1.gif", "11.gif", "12.gif",
      "13.gif", "14.gif", "15.gif", "16.gif", "17.gif", "17.1.gif", "18.gif", "19.gif", "20.gif",
    ].map((file) => `${yiduZhixunPath}/${file}`),
  },
  {
    slug: "bula-english",
    title: "布拉英语",
    summary: "英语学习 APP 界面设计",
    category: "APP Design",
    thumbnail: `${bulaEnglishPath}/thumb.png`,
    detailImages: [
      "1.png", "2.png", "3.png", "4.png", "5.png", "6.png", "7.png", "8.png", "9.png",
      "10.png", "11.png", "12.png", "13.png", "14.png", "14.1.gif", "14.2.gif", "14.3.gif",
      "15.png", "16.png", "17.png", "18.png", "19.png", "20.png", "21.png",
    ].map((file) => `${bulaEnglishPath}/${file}`),
  },
  {
    slug: "xiaonaofu-yomi",
    title: "【APP项目】小脑府&YOMI风格设定",
    summary: "小脑府与 YOMI 的品牌风格及 APP UI 视觉设定",
    category: "APP Design",
    thumbnail: `${xiaonaofuYomiPath}/thumb.png`,
    detailImages: [
      "1.png", "2.png", "3.png", "4.png", "5.png", "6.png", "7.png", "8.png",
      "9.png", "9-GIF.gif", "10.png", "11.png", "12.png", "13.png", "14.png",
      "15.png", "16.png", "17.png", "18.png", "19.png", "20.png", "21.png",
      "22.png", "23.png",
    ].map((file) => `${xiaonaofuYomiPath}/${file}`),
  },
  {
    slug: "egg-watch-xiaonaofu",
    title: "《蛋仔手表&小脑府》图标设计",
    summary: "蛋仔手表与小脑府的图标视觉设计",
    category: "Icon Design",
    thumbnail: `${eggWatchXiaonaofuPath}/thumb.png`,
    detailImages: [
      "1.gif", "2.gif", "3.gif", "4.gif", "5.gif", "6.gif", "7.gif", "8.gif",
      "9.gif", "10.gif", "11.gif", "12.gif", "13.gif", "14.gif", "15.gif", "16.gif",
    ].map((file) => `${eggWatchXiaonaofuPath}/${file}`),
  },
  {
    slug: "mingdian-model-app",
    title: "明电大模型APP风格设定",
    summary: "明电大模型的品牌风格及 APP UI 视觉设定",
    category: "APP Design",
    thumbnail: `${mingdianModelGifPath}/thumb.png`,
    detailImages: [
      "1.webp", "2.gif", "3.gif", "4.gif", "5.webp", "6.webp", "7.webp", "8.webp",
      "9.webp", "10.webp", "11.webp", "12.webp", "13.webp", "14.webp", "15.webp",
      "16.webp", "17.webp", "18.webp", "19.webp", "20.webp", "21.gif", "22.webp",
      "23.webp", "24.gif", "25.webp", "26.webp", "27.gif", "28.gif", "29.gif",
      "30.webp", "31.webp",
    ].map((file) => `${mingdianModelGifPath}/${file}`),
  },
  {
    slug: "wanjie-style",
    title: "《玩界风格设定》",
    summary: "玩界产品的品牌风格及 APP UI 视觉设定",
    category: "APP Design",
    thumbnail: `${wanjieStylePath}/14.gif`,
    detailImages: [
      "1.gif", "2.gif", "3.gif", "4.gif", "5.gif", "6.gif", "7.gif", "8.gif",
      "9.gif", "10.gif", "11.gif", "12.gif", "12.1.gif", "12.2.gif", "12.3.gif",
      "13.gif", "14.gif", "15.gif", "16.gif", "17.gif", "18.gif", "19.gif", "20.gif",
      "21.gif", "22.gif", "23.gif", "24.gif", "25.gif", "26.gif", "27.gif", "28.gif", "29.gif",
    ].map((file) => `${wanjieStylePath}/${file}`),
  },
  {
    slug: "digital-identity-miniapp",
    title: "【APP项目】数字身份小程序 -菜心设计铺",
    summary: "数字身份小程序的产品与界面视觉设计",
    category: "APP Design",
    thumbnail: `${digitalIdentityPath}/cover.webp`,
    detailImages: [
      "1.png", "2.png", "3.png", "4.png", "5.png", "6.png", "7.png", "8.png",
      "9.png", "10.png", "11.png", "12.png", "13.png", "14.png", "15.png", "16.png",
      "17.png", "18.1.png", "19.png", "20-cropped.png",
    ].map((file) => `${digitalIdentityPath}/${file}`),
  },
  {
    slug: "xingguang-ai",
    title: "【APP项目】芯光智算 -菜心设计铺",
    summary: "芯光智算的 AI 产品与 APP UI 视觉设计",
    category: "APP Design",
    thumbnail: `${xingguangAiPath}/thumb.png`,
    detailImages: [
      "0.gif", "0.1.png", "0.2.png", "1.png", "2.png", "3.png", "4.png", "5.gif",
      "6.png", "7.png", "8.png", "9.png", "10.png", "11.gif", "12.gif", "13.gif",
      "14.png", "15.png", "16.png", "17.png", "18.png", "19.png", "20.png",
    ].map((file) => `${xingguangAiPath}/${file}`),
  },
  {
    slug: "xiaonaofu-yomi-extra",
    title: "《小脑府&YOMI》风格设定番外篇",
    summary: "小脑府与 YOMI 的品牌风格及 UI 视觉设定番外篇",
    category: "APP Design",
    thumbnail: `${xiaonaofuYomiExtraPath}/4-封面.jpg`,
    detailImages: [
      "4-封面.jpg", "5-目录.jpg", "6-颜色.jpg", "7-字体.jpg", "8-吉祥物手稿.jpg",
      "9-吉祥物.jpg", "10-引导页.jpg", "11-3D图标.jpg", "12-首页.jpg", "13-主图标.jpg",
      "14-我的.jpg", "15-其他页面.jpg", "16-登录注册.jpg", "17-其他页面.jpg", "18-所有页面.jpg", "19-封底.jpg",
    ].map((file) => `${xiaonaofuYomiExtraPath}/${file}`),
  },
  {
    slug: "overseas-live",
    title: "【APP项目】海外直播 -菜心设计铺",
    summary: "海外直播产品的视觉与 APP UI 设计",
    category: "APP Design",
    thumbnail: `${overseasLivePath}/6ae1b95c47b4exso5nvg6s6284.webp`,
    detailImages: [
      "1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg",
      "9.1.gif", "9.2.gif", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg", "15.jpg",
      "16.jpg", "17.jpg", "18.jpg",
    ].map((file) => `${overseasLivePath}/${file}`),
  },
  {
    slug: "miaoduo-painting",
    title: "妙多绘画APP风格设定",
    summary: "妙多绘画 AI 创作产品的 APP UI 视觉设定",
    category: "APP Design",
    thumbnail: `${miaoduoPaintingPath}/thumb-0-horse-no-text.png`,
    detailImages: [
      "0.png", "2.png", "3.png", "4.png", "4.1.png", "5.png", "6.png", "7.png",
      "8.png", "8.1.png", "8.2.png", "9.png", "10.png", "11.png", "12.png", "13.png",
      "14.png", "15.png", "16.png", "17.png", "18.png", "19.png", "19.1.gif", "20.png",
      "21.png", "22.png", "23.png",
    ].map((file) => `${miaoduoPaintingPath}/${file}`),
  },
  {
    slug: "xiaonaofu-white-dream-1",
    title: "《小脑府x白日梦1.0》",
    summary: "小脑府与白日梦 1.0 的 APP 风格设定与界面视觉设计",
    category: "APP Design",
    thumbnail: `${whiteDream1Path}/cover.png`,
    detailImages: [
      "1.webp", "2.webp", "3.webp", "4.webp", "5.webp",
      "6.webp", "7.webp", "8.webp", "9.webp", "10.webp",
    ].map((file) => `${whiteDream1Path}/${file}`),
  },
];
