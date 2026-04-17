---
name: code-review
description: "Vue 2 SPA daima shencha jineng. Hangai Vue 2 moshi, Vuex Store sheji, Vue Router peizhi, Element UI zuijia shijian, anquanxing, xingneng he keweihuxing. Shiyong yu Vue 2.5.2 + Vue Router + Vuex + Element UI + Webpack 3 xiangmu."
---

# Vue 2 daima shencha jineng

Vue 2 SPA yingyong chengxu de quanmian daima shencha zhinan, jiyu Element UI, Vue Router, Vuex he Webpack 3 jishu zhan.

## he shi shi yong

### bi xu shi yong
- ti jiao huo shen cha Pull Request
- he bing daima dao zhu fen zhi
- daima zhiliang shenji
- bu shu qian jiancha
- anquan lou dong shaicha

### tui jian shi yong
- diedai kaifa zhong de zi wo shencha
- chuli jishu fuzhai shi
- xingneng youhua gongzuo
- xin chengyuan rushi shi

## shencha leibie

### 1. Vue 2 moshi (yanzhong)

| guize | biaozhun zuofa | bimian zuofa | yanzhong chengdu |
|------|----------|----------|----------|
| Options API | shiyong Options API (data, methods, computed, watch) | shiyong Composition API yufa | gao |
| zujian mingming | zujian shiyong PascalCase, moban zhong shiyong kebab-case | mingming buyizhi | zhong |
| Props jiaoyan | dingyi prop leixing he jiaoyanqi | wei leixinghua de props | gao |
| shuju chushihua | data() fanhui baohanchu shi zhuangtai de duixiang hanshu | zhijie xiugai props | yanzhong |
| shengmingzhouqi gouzi | shiyong shiydang de gouzi (created, mounted, beforeDestroy) | shijian jiantingqi daozhi neicun xielou | gao |
| v-for yu key | shizhong shiyong :key peihe weiyi biaoshifu | shiyong index zuowei key | gao |
| zuoyongyu yangshi | shiyong scoped yangshi huo CSS mokuai | quanju yangshi wuran | zhong |

### 2. Vuex Store (gao)

| guize | biaozhun zuofa | bimian zuofa | yanzhong chengdu |
|------|----------|----------|----------|
| zhuangtai bubianxing | juedui bu zhijie xiugai state | state.count++ | yanzhong |
| Mutations | shiyong mutations chuli tongbu zhuangtai biangeng | zai mutations zhong shiyong yibu daima | yanzhong |
| Actions | shiyong actions chuli yibu caozuo | zhijie cong yibu daima tiaoyong mutations | gao |
| Getters | shiyong getters huoqu jisuan zhuangtai | zai zujian zhong chongfu jisuan | zhong |
| mokuai mingming kongjian | shiyong namespaced mokuai | quanju mingming kongjian wuran | zhong |

### 3. Vue Router (gao)

| guize | biaozhun zuofa | bimian zuofa | yanzhong chengdu |
|------|----------|----------|----------|
| luyou mingming | shiyong mingming luyou peihe lujing bieming | daodao shiyong yingbianma lujing | zhong |
| daohang shouwei | shiyong beforeEnter, beforeRouteEnter | wei baohu de mingan lujing | yanzhong |
| lanjiazai | shiyong dongtai daoru jiazai lujing | jiang suoyou lujing dadao zai yiqi | gao |
| 404 chuli | dingyi tongpei fuhao lujing zuowei houbei | weizhi lujing meiyou houtui fangan | zhong |

### 4. Element UI (zhong)

| guize | biaozhun zuofa | bimian zuofa | yanzhong chengdu |
|------|----------|----------|----------|
| biaodan yanzheng | shiyong el-form peihe rules prop | shoudong yanzheng luoji | gao |
| shendu xuanzeqi | shiyong ::v-deep huo >>> caozuo scoped yangshi | man Yong !important | zhong |
| biaoge xunihua | dui da biaoge jinxing xuni gundong | xuanran 1000+ hang shuju | gao |
| duihua kuang guanli | guangbi shi zhengque xiaohui duihua kuang | duihua kuang daozhi de neicun xielou | gao |

### 5. anquanxing (yanzhong)

| guize | biaozhun zuofa | bimian zuofa | yanzhong chengdu |
|------|----------|----------|----------|
| XSS fanghu | qingli yonghu shuru, zhuanhuan shuchu | dui buke xin neirong shiyong v-html | yanzhong |
| renzheng | anquan cunchu token, shiyong httpOnly cookies | shiyong localStorage cunchu mingan shuju | yanzhong |
| CSRF baohu | dui zhuangtai biangeng qingqiu shiyong CSRF token | que shao CSRF baohu | yanzhong |
| shuru yanzheng | zai fuwuduan yanzheng suoyou yonghu shuru | xinren kehuduan shuju | yanzhong |
| miyao guanli | shiyong huanjing bianliang | yingbianma API miyao | yanzhong |

### 6. xingneng (gao)

| guize | biaozhun zuofa | bimian zuofa | yanzhong chengdu |
|------|----------|----------|----------|
| zujian lanjiazai | shiyong dongtai daoru jiazai zhongxing zujian | yicixing daoru suoyou neirong | gao |
| tupian youhua | shiyong lanjiazai he WebP geshi | da chima wei youhua tupian | gao |
| liebiao xuanran | dui da liebiao shiyong xuni gundong | xuanran 100+ ge xiangmu | gao |
| shijian qingli | zai beforeDestroy zhong yichu shijian jianting | neicun xielou | yanzhong |
| fangdou/jieliu | dui shuru chuliqi jinxing fangdou | pinfan chufa API qingqiu | zhong |

### 7. ceshi (gao)

| guize | biaozhun zuofa | bimian zuofa | yanzhong chengdu |
|------|----------|----------|----------|
| danyuan ceshi fugai | ceshi guanjian yewu luoji | heixin gongneng meiyou ceshi | gao |
| zujian ceshi | ceshi zujian xuanran he jiaohu | queshao zujian ceshi | zhong |
| Mock shiyong | Mock waibu yilai | zai ceshi zhong tiaoyong zhen shi API | zhong |

## kuaisu jiancha qingdan

### hebing qian jiancha qingdan
- [ ] meiyou console.log/debugger yuju
- [ ] suoyou ESLint cuowu yi jiejue
- [ ] meiyou yingbianma de pingju huo miyao
- [ ] Props you leixing dingyi
- [ ] neicun xielou yi xiufu (shijian jianting, dingishi)
- [ ] yibu caozuo you cuowu bianjie
- [ ] yi shixian jiazai zhuangtai
- [ ] ceshi yi tianjia/gengxin

### anquan jiancha qingdan
- [ ] meiyou dui yonghu neirong shiyong v-html
- [ ] API tiaoyong tongguo zhengque de duandian
- [ ] renzheng token chuli anquan
- [ ] yilai xiang shi zuixin de

### xingneng jiancha qingdan
- [ ] luyou lanjiazai
- [ ] tupian lanjiazai
- [ ] da liebiao xunihua
- [ ] API tiaoyong yi fangdou

## changjian wenti biaoji

### yanzhong wenti (zuzhi hebing)
- anquan lou dong (XSS, zhuru, baolu miyao)
- neicun xielou (wei guanjbi de shijian jianting, dingshiqi)
- renzheng/shouquan raoguo
- pohuai shengchan gongneng

### gao youxianji wenti (bixu xiufu)
- wei jiejue de ESLint cuowu
- queshao de cuowu chuli
- xingneng wenti
- ceshi shibai

### zhong youxianji wenti (yinggai chuli)
- daima chongfu
- queshao prop yanzheng
- mingming buyizhi

## shencha gongzuo liucheng

1. lejie shangxiawen - yuedu PR miaoshu, jiancha guanlian issue
2. daima jiancha - shencha biangeng wenjian, yunxing npm run lint he npm test
3. anquan shencha - jiancha baolu miyao, yanzheng shuru qingli
4. xingneng shencha - jiancha dadao daxiao, chazhao neicun xielou
5. fankui - an yanzhong chengdu fenlei, tigong ke caozuo de fankui

## Vue 2 zhengque yu cuowu moshi

### zhengque moshi
javascript
// Props jiaoyan
props: {
  title: { type: String, required: true },
  items: { type: Array, default: () => [] }
}

// shijian qingli
beforeDestroy() {
  window.removeEventListener('resize', this.handleResize)
  clearInterval(this.timer)
}

### cuowu moshi
javascript
// cuowu: zhijie xiugai prop
this.initialCount = 10  // buyao zheyang zuo

// cuowu: zai mutation zhong shiyong yibu
mutations: {
  async updateUser(state, user) {
    const data = await api.getUser(user.id)  // buyao zheyang zuo
  }
}

// cuowu: shiyong index zuowei key
v-for="(item, index) in items" :key="index"  // buyao zheyang zuo

## zongjie

shencha daima shi, youxian kaolv:
1. anquanxing - yonghu shuju he xitong wanzhengxing
2. wendingxing - buhui daozhi bengkui huo shuju diushi
3. keweihuxing - qita kaifa zhe neng lijie he xiugai
4. xingneng - yonghu tixian he ziyuan shiyong
5. kedu xing - daima qingxi, yitu mingque
