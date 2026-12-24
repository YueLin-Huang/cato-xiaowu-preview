// 仅替换已有成片的字段。所有 URL 都相对 hyl/Cab2HomeV20.dc.html。
(() => {
  const root = '../assets/hyl-v20/'
  const scene = (id, n, x, y, v = {}) => ({
    n, x, y, p: root + id + '.webp', s: root + id + '-s.webp', v
  })
  // 每条成片压了三份：av1 最小，旧 iPhone 和 Safari 用 hevc，都放不了才用 h264。原片不在网站里
  const can = c => document.createElement('video').canPlayType('video/mp4; codecs="' + c + '"') === 'probably'
  const codec = new URLSearchParams(location.search).get('codec') || (can('av01.0.08M.10') ? 'av1' : can('hvc1.1.6.L120.90') ? 'hevc' : 'h264')
  // 带 ~ 的是同一条的第二份，自己接自己时也能叠着淡入淡出
  function deskClips() {
    const v = {}, f = n => '../assets/hyl-desk-r02/' + codec + '/' + n + '.mp4'
    v.write = v['write~'] = f('01')
    ;['02','03','04','05','06','07','08','09','10','11','12','14','15','16','17','18'].forEach(n => { v['n' + n] = f(n) })
    v['n07~'] = f('07'); v['n16~'] = f('16')
    return v
  }
  // 目前只有默认待机的场景：循环待机，界面点了没反应。补了别的视频后，照书桌那样写 plan 并去掉 quiet
  const idle = (id, n, x, y) => {
    const u = '../assets/hyl-idle/', w = u + codec + '/' + id + '.mp4'
    return { n, x, y, p: u + id + '.webp', s: u + id + '-s.webp', v: { write: w, 'write~': w }, plan: { idle: [] }, quiet: true }
  }
  const scenes = {
    desk: {
      ...scene('desk', '书桌', .55, .455),
      p: '../assets/hyl-desk-r02/poster.webp', s: '../assets/hyl-desk-r02/poster-s.webp',
      v: deskClips(),
      // 《动画交互》书桌分表：编号就是表里的行号，write 是 01 默认待机
      plan: { idle: ['n02','n03','n04','n05'], type: 'n06', think: 'n07', reply: ['n08','n09','n10','n11','n12'], nag: 'n14', due: 'n15', empty: 'n16', leave: 'n17', back: 'n18' },
      // 收到消息的通知条：左上角放在画面哪里（1080×1920 的像素）
      note: [116, 1285],
      // 预览页点「收到消息」「发一条消息」时随机用一句
      lines: ['明天下午三点提醒我交报告', '中午12点提醒我吃饭', '周五晚上七点和小林吃火锅', '明天记得买牛奶', '小咪我喝水了', '好累呀', '打车花了23元', '小咪在吗'],
      // 通用回应说的话：[放到第几秒弹, 说什么]，卡在做完、表情满意的那一下
      say: {
        n08: [3, '任务完成！老大今天真能干喵'],
        n09: [3.2, '搞定啦，又少一件事喵'],
        n10: [6.6, '都记好啦，老大真靠谱喵'],
        n11: [3.2, '都理清楚啦，老大好会安排喵'],
        n12: [1.8, '哇，老大也太厉害了喵']
      },
      // 待机、空镜每隔 0.2 秒和自己第一帧差多少，越小越适合切走
      soft: { write: [0.0, 1.5, 1.9, 2.1, 2.4, 2.9, 3.3, 3.8, 4.0, 4.2, 4.3, 4.4, 4.5, 4.6, 4.8, 4.9, 5.0, 5.0, 5.2, 5.4, 5.2, 5.3, 5.4, 5.4, 5.5, 5.6, 5.6, 5.6, 5.5, 5.5, 5.4, 5.3, 5.5, 5.3, 5.1, 5.1, 5.0, 4.9, 4.8, 4.7, 4.5, 4.4, 4.1, 3.6, 3.1, 2.7, 2.3, 2.1, 2.0, 2.0], n16: [0.0, 1.6, 3.6, 5.7, 8.4, 12.1, 15.0, 15.7, 14.1, 10.5, 9.3, 14.1, 22.5, 27.8, 31.4, 33.0, 33.2, 21.7, 11.3, 8.4, 9.3, 9.1, 7.1, 4.2, 2.4, 2.0] },
      // 这几条成片的画面比 01 小一圈，显示时放大对齐：[倍数, 右移, 下移]，单位是 1080×1920 的像素
      fix: { n04: [1.0272,2,-14.2], n05: [1.0277,1.3,-13.8], n11: [1.0289,1.3,-14.6], n15: [1.0233,1.9,-11.4], n18: [1.0292,.6,-15.8] }
    },
    loft: idle('loft', '阁楼', .53, .40),
    kitchen: idle('kitchen', '厨房', .52, .42),
    bath: idle('bath', '浴室', .535, .41),
    chef: idle('chef', '面包房', .515, .36),
    office: idle('office', '工位', .66, .49),
    read: idle('read', '窗边', .505, .456),
    crib: idle('crib', '婴儿床', .514, .545),
    white: { n: '原版演示', x: .55, y: .45, p: '../assets/house2-poster.jpg', s: '../assets/home/white-s.jpg',
      v: {write:'../assets/house2-write-hq.mp4', daze:'../assets/house2-daze-al.mp4', type:'../assets/house2-type2-al.mp4'} }
  }
  const query = new URLSearchParams(location.search)
  let key = query.get('scene')
  try { if (!key) key = localStorage.getItem('hyl-v20-scene') } catch {}
  window.__desk = Object.hasOwn(scenes,key) ? key : 'desk'
  window.hylPreview = {
    scenes,
    test: query.get('test') === '1',
    alt: u => /\/(av1|hevc)\//.test(u || '') ? u.replace(/\/(av1|hevc)\//, '/h264/') : '',   // 放不了时换成哪份
    delay: Math.max(0,Math.min(60000,Number(query.get('delay') ?? 500) || 0)),
    apply(key) {
      const s = scenes[key], h = document.documentElement
      h.style.setProperty('--room', 'url("' + new URL(s.p,location.href).href + '")')
      h.style.setProperty('--cx', (100*s.x)+'%')
      h.style.setProperty('--cy', (100*s.y)+'%')
      h.dataset.room = key
      h.toggleAttribute('data-quiet', Boolean(s.quiet))
      h.classList.toggle('dk-white',key==='white')
      if (s.done) {
        const image = new Image()
        image.src = s.done
        h.style.setProperty('--done', 'url("' + image.src + '")')
      }
    }
  }
  window.hylPreview.apply(window.__desk)
})()
