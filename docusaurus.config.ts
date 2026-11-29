import type { Config } from '@docusaurus/types';
const config: Config = {
 title: 'Laravel Packages', tagline: 'Documentation for Laravel packages by Abolfazl Rastegar', favicon: 'img/favicon.ico',
 url: 'https://docs.abolfazlrastegar.ir', baseUrl: '/', organizationName: 'abolfazlrastegar', projectName: 'laravel-packages-docs',
 onBrokenLinks: 'throw', onBrokenMarkdownLinks: 'warn',
 i18n: { defaultLocale: 'en', locales: ['en','fa'], localeConfigs: { en: {label:'English',direction:'ltr',htmlLang:'en-US'}, fa:{label:'فارسی',direction:'rtl',htmlLang:'fa-IR'} } },
 presets: [['classic',{docs:{sidebarPath:'./sidebars.ts',routeBasePath:'/',editUrl:'https://github.com/abolfazlrastegar/laravel-packages-docs/tree/main/'},blog:false,theme:{customCss:'./src/css/custom.css'}}]],
 themeConfig: { navbar:{title:'Laravel Packages',items:[{type:'docSidebar',sidebarId:'packages',position:'left',label:'Packages'},{href:'https://github.com/abolfazlrastegar',label:'GitHub',position:'right'}]}, footer:{style:'dark',copyright:'Copyright © '+new Date().getFullYear()+' Abolfazl Rastegar.'}, colorMode:{defaultMode:'light',respectPrefersColorScheme:true,disableSwitch:false},prism:{} }
}; export default config;