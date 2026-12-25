// 仅替换已有成片的字段。所有 URL 都相对 hyl/Cab2HomeV20.dc.html。
(() => {
  const root = '../assets/hyl-v20/'
  const scene = (id, n, x, y, v = {}) => ({
    n, x, y, p: root + id + '.webp', s: root + id + '-s.webp', v
  })
  // 每条成片压了两份：av1 最小，放不了的（多半是 iPhone、Safari）用 hevc。原片不在网站里
  const can = c => document.createElement('video').canPlayType('video/mp4; codecs="' + c + '"') === 'probably'
  const codec = new URLSearchParams(location.search).get('codec') || (can('av01.0.08M.10') ? 'av1' : 'hevc')
  // 12-25 色调照 01 校过、背景降过噪，带版本号免得放缓存里的旧片
  // 带 ~ 的是同一条的第二份，自己接自己时也能叠着淡入淡出
  function deskClips() {
    const v = {}, f = n => '../assets/hyl-desk-r02/' + codec + '/' + n + '.mp4' + '?v=3'
    v.write = v['write~'] = f('01')
    ;['02','03','04','05','06','07','08','09','10','11','12','14','15','16','17','18'].forEach(n => { v['n' + n] = f(n) })
    v['n07~'] = f('07'); v['n16~'] = f('16')
    return v
  }
  // 阁楼：编号是《动画交互》阁楼分表的行号，write 是 01 默认待机
  function loftClips() {
    const v = {}, f = n => '../assets/hyl-loft-r01/' + codec + '/' + n + '.mp4' + '?v=2'
    v.write = v['write~'] = '../assets/hyl-idle/' + codec + '/loft.mp4?v=2'
    ;['02','03','04','05','06','07','08','09','10','11','12','13','14','15','16'].forEach(n => { v['n' + n] = f(n) })
    v['n07~'] = f('07'); v['n14~'] = f('14')
    return v
  }
  // 预览页点「收到消息」「发一条消息」时随机用一句
  const lines = ['明天下午三点提醒我交报告', '中午12点提醒我吃饭', '周五晚上七点和小林吃火锅', '明天记得买牛奶', '小咪我喝水了', '好累呀', '打车花了23元', '小咪在吗']
  // 目前只有默认待机的场景：循环待机，界面点了没反应。补了别的视频后，照书桌那样写 plan 并去掉 quiet
  // 换过片子的带版本号 r，免得放缓存里的旧片
  const idle = (id, n, x, y, r = '') => {
    const u = '../assets/hyl-idle/', w = u + codec + '/' + id + '.mp4' + r
    return { n, x, y, p: u + id + '.webp' + r, s: u + id + '-s.webp' + r, v: { write: w, 'write~': w }, plan: { idle: [] }, quiet: true }
  }
  const scenes = {
    desk: {
      ...scene('desk', '书桌', .55, .455),
      p: '../assets/hyl-desk-r02/poster.webp?v=3', s: '../assets/hyl-desk-r02/poster-s.webp?v=3',
      v: deskClips(),
      // 《动画交互》书桌分表：编号就是表里的行号，write 是 01 默认待机
      plan: { idle: ['n02','n03','n04','n05'], type: 'n06', think: 'n07', reply: ['n08','n09','n10','n11','n12'], nag: 'n14', due: 'n15', empty: 'n16', leave: 'n17', back: 'n18' },
      // 每次进书桌先敲一遍键盘
      first: 'n08',
      // 收到消息的通知条：左上角放在画面哪里（1080×1920 的像素）
      note: [116, 1285],
      lines,
      // 通用回应说的话：[放到第几秒弹, 说什么]，卡在做完、表情满意的那一下
      say: {
        n08: [3, '任务完成！老大今天真能干喵'],
        n09: [3.2, '搞定啦，又少一件事喵'],
        n10: [6.6, '都记好啦，老大真靠谱喵'],
        n11: [3.2, '都理清楚啦，老大好会安排喵'],
        n12: [1.8, '哇，老大也太厉害了喵']
      },
      // soft：待机、空镜每隔 0.2 秒，猫的轮廓和第一帧错开多少（去掉光影再比）。待机里低于 calm 才算回到原位，可以切走
      // 每条开头静止几秒才开始动（量出来的），决定淡入多长
      still: { write: .68, n02: .16, n03: .24, n04: .24, n05: .28, n06: .24, n07: .28, n08: .28, n09: .12, n10: .12, n11: .12, n12: .12, n14: .24, n15: .12, n16: .24, n17: .08, n18: .12 },
      soft: { write: [0, 2.6, 3.6, 6.5, 12.5, 19.1, 24.5, 28.5, 31.3, 33.7, 34.8, 35.5, 35.7, 35.7, 35.7, 34.8, 29.5, 33.7, 36.8, 37.1, 17.4, 16.7, 16.5, 16.5, 16.5, 16.5, 16.6, 16.6, 16.7, 16.6, 16.5, 17.1, 36.7, 36.7, 20.6, 25.5, 30.6, 33.1, 33.9, 34.3, 34.2, 33.6, 30.5, 25.4, 19.5, 15, 10.7, 6.6, 4.6, 4.1], n16: [0, 2.6, 6.3, 11.9, 17.4, 21.7, 25.3, 26.9, 27.8, 28.3, 29.3, 27.9, 22.7, 19.1, 16.5, 15.6, 14.5, 16, 17.7, 16.7, 15.5, 14.2, 11.6, 7, 2.8, 2.5] },
      calm: 17.5,
      // 这几条成片的画面比 01 小一圈，显示时放大对齐：[倍数, 右移, 下移]，单位是 1080×1920 的像素
      fix: { n03: [0.9999,0.999,-0.3,0.4], n04: [1.0318,1.0117,-0.5,4.9], n05: [1.0317,1.0124,-0.5,4.8], n07: [0.9969,1.0007,1.3,-0.8], n08: [1.0001,0.9959,-0.4,3.4], n09: [0.9995,0.9888,0,10.8], n11: [1.0301,1.0078,0.7,9.5], n15: [1.0264,1.0047,0.5,11.3], n16: [0.9997,0.9938,0,5.6], n17: [1.0036,1.0002,-1.2,-0.1], n18: [1.0349,1.0125,-2,4.9] }
    },
    loft: {
      ...idle('loft', '阁楼', .53, .40, '?v=2'),
      // 每次进阁楼时它正睡着：从 11 睡大觉的 4.6 秒放起，醒来坐回床边接待机。封面是这一帧按 fix 对齐后的画面，改秒数要连封面一起换
      first: ['n11', 4.6],
      p: '../assets/hyl-idle/loft.webp?v=4', s: '../assets/hyl-idle/loft-s.webp?v=4',
      quiet: false,
      v: loftClips(),
      // n11 睡大觉是特殊行为，进场时放后半段（first），整条只能在菜单里点
      plan: { idle: ['n02','n03','n04','n05'], type: 'n06', think: 'n07', reply: ['n08','n09','n10'], nag: 'n12', due: 'n13', empty: 'n14', leave: 'n15', back: 'n16' },
      // 通知条左下角的尖角对着床头的闹钟；'up' 表示给的是左下角，往上长
      note: [330, 742, 'up'],
      // 收到消息时猫耳旁的两道提示线：[x, y, 第几秒出现, 第几秒收起]
      mark: [614, 800, .6, 1.4],
      lines,
      // 提醒的气泡第几秒弹：任务催促在伸手指闹钟时，提醒到点在转回来看你时
      at: { nag: 1.2, due: 3 },
      say: {
        n08: [4.6, '任务完成！老大今天真能干喵'],
        n09: [1.4, '老大辛苦啦，都办好了喵'],
        n10: [1, '搞定啦，老大明天也加油喵']
      },
      still: { write: .48, n02: .68, n03: .68, n04: .28, n05: .32, n06: .32, n07: .36, n08: 0, n09: .12, n10: .12, n11: 0, n12: .12, n13: .48, n14: .68, n15: .04, n16: .2 },
      soft: { write: [0, 2.9, 7.5, 13.1, 20, 25, 29.4, 32.7, 34.5, 34.5, 33.2, 27.9, 21.3, 15.6, 11.1, 7.6, 5.4, 4.3, 4.1, 4, 4, 4.1, 4.9, 7.3, 11.5, 12.7, 10.5, 11.8, 15.3, 11.5, 16, 19.2, 25.5, 28.9, 31.8, 32.6, 30.3, 26, 21.2, 16.2, 12.7, 9, 7, 5.4, 4.4, 4, 3.9, 4.3, 4.3, 4.1], n14: [0, 2.3, 3.2, 3.1, 4.4, 6.9, 10.1, 13.5, 17.1, 20, 22.9, 25.5, 27.4, 28.6, 29.5, 29.6, 28.3, 25.6, 22.8, 19.6, 16.1, 12.2, 9.1, 5.6, 3.1, 3.2] },
      calm: 9,
      // 这几条的画面比 01 大一圈，显示时缩小对齐，写法同书桌
      fix: { n03: [1,0.9956,0.1,3.7], n04: [0.9991,1.0011,-0.5,-1.7], n05: [1.0017,0.9944,-0.6,4.8], n06: [1.0005,0.9963,-0.7,2.8], n07: [0.9688,0.9887,-0.4,-6.4], n08: [0.9984,0.9971,-0.4,1.6], n09: [0.9996,0.9977,0.2,2.4], n11: [0.9986,1.007,0.4,-7.4], n12: [0.9683,0.9797,-0.4,2.5], n13: [0.9994,1.0014,-0.1,-1.1], n14: [0.9684,0.9878,-0.1,-5.2], n15: [0.9684,0.9817,-0.1,0.5], n16: [0.9683,0.9785,-0.3,3.7] }
    },
    kitchen: idle('kitchen', '厨房', .52, .42),
    bath: idle('bath', '浴室', .535, .41, '?v=2'),
    chef: idle('chef', '面包房', .515, .36, '?v=2'),
    read: idle('read', '窗边', .505, .456, '?v=2'),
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
    alt: u => /\/av1\//.test(u || '') ? u.replace('/av1/', '/hevc/') : '',   // 放不了时换成哪份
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
