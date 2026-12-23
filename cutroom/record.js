const archive = {
  "sources": {
    "cao": {
      "title": "VOA专访中国玻璃大王曹德旺.webm",
      "author": "美国之音中文网",
      "license": "Public domain (US)",
      "page": "https://commons.wikimedia.org/wiki/File:VOA专访中国玻璃大王曹德旺.webm"
    },
    "cats": {
      "title": "Cheetahs (Acinonyx jubatus) female with juvenile ....webm",
      "author": "Bernard DUPONT",
      "license": "CC BY-SA 2.0",
      "page": "https://commons.wikimedia.org/wiki/File:Cheetahs_(Acinonyx_jubatus)_female_with_juvenile_....webm"
    },
    "giraffe": {
      "title": "Giraffe (Giraffa camelopardalis) male ....webm",
      "author": "Bernard DUPONT",
      "license": "CC BY-SA 2.0",
      "page": "https://commons.wikimedia.org/wiki/File:Giraffe_(Giraffa_camelopardalis)_male_....webm"
    },
    "rhino": {
      "title": "Black Rhino (Diceros bicornis bicornis) browsing ....webm",
      "author": "Bernard DUPONT",
      "license": "CC BY-SA 2.0",
      "page": "https://commons.wikimedia.org/wiki/File:Black_Rhino_(Diceros_bicornis_bicornis)_browsing_....webm"
    },
    "tofu": {
      "title": "厨师长教你川菜麻婆豆腐的正宗做法.webm",
      "author": "美食作家王刚",
      "license": "CC BY 3.0",
      "page": "https://commons.wikimedia.org/wiki/File:厨师长教你川菜麻婆豆腐的正宗做法.webm"
    },
    "cross": {
      "title": "Shibuya crossing time-lapse 2019-01-05.webm",
      "author": "Asanagi",
      "license": "CC0 1.0",
      "page": "https://commons.wikimedia.org/wiki/File:Shibuya_crossing_time-lapse_2019-01-05.webm"
    },
    "train": {
      "title": "Tokyo - Kawagoe train passing by platform.webm",
      "author": "franck injapan",
      "license": "CC0 1.0",
      "page": "https://commons.wikimedia.org/wiki/File:Tokyo_-_Kawagoe_train_passing_by_platform.webm"
    },
    "rice": {
      "title": "Cooking Chicken and Rice.webm",
      "author": "Alabama Extension",
      "license": "CC0 1.0",
      "page": "https://commons.wikimedia.org/wiki/File:Cooking_Chicken_and_Rice.webm"
    }
  },
  "examples": [
    {
      "key": "safari",
      "title": "草原动物观察",
      "kind": "自然观察",
      "parts": [
        [
          "cats",
          6,
          7.5
        ],
        [
          "giraffe",
          0,
          7.5
        ],
        [
          "rhino",
          4,
          7.5
        ]
      ],
      "poster": 10,
      "queries": [
        "草地上的长颈鹿",
        "一只灰色的犀牛",
        "非洲草原上的猎豹"
      ],
      "duration": 22.5,
      "results": [
        {
          "key": "safari",
          "q": "草地上的长颈鹿",
          "version": 1,
          "range": {
            "startMs": 7500,
            "endMs": 15001
          },
          "frame": 13750,
          "subtitles": 0
        },
        {
          "key": "safari",
          "q": "一只灰色的犀牛",
          "version": 2,
          "range": {
            "startMs": 15000,
            "endMs": 22500
          },
          "frame": 18750,
          "subtitles": 0
        },
        {
          "key": "safari",
          "q": "非洲草原上的猎豹",
          "version": 3,
          "range": {
            "startMs": 0,
            "endMs": 7501
          },
          "frame": 6250,
          "subtitles": 0
        }
      ]
    },
    {
      "key": "tokyo",
      "title": "东京街头与车站",
      "kind": "旅行随拍",
      "parts": [
        [
          "cross",
          1,
          12
        ],
        [
          "train",
          4,
          12
        ]
      ],
      "poster": 18,
      "queries": [
        "穿过斑马线的人群",
        "站台旁的绿色列车",
        "戴口罩的车站工作人员"
      ],
      "duration": 24,
      "results": [
        {
          "key": "tokyo",
          "q": "穿过斑马线的人群",
          "version": 1,
          "range": {
            "startMs": 0,
            "endMs": 10000
          },
          "frame": 3600,
          "subtitles": 0
        },
        {
          "key": "tokyo",
          "q": "站台旁的绿色列车",
          "version": 2,
          "range": {
            "startMs": 21600,
            "endMs": 24000
          },
          "frame": 22800,
          "subtitles": 0
        },
        {
          "key": "tokyo",
          "q": "戴口罩的车站工作人员",
          "version": 3,
          "range": {
            "startMs": 19200,
            "endMs": 21601
          },
          "frame": 20400,
          "subtitles": 0
        }
      ]
    },
    {
      "key": "recipe",
      "title": "麻婆豆腐的备料技巧",
      "kind": "教程讲解",
      "parts": [
        [
          "tofu",
          10.1,
          29
        ]
      ],
      "poster": 21,
      "queries": [
        "豆腥味",
        "牛肉粒",
        "滑嫩"
      ],
      "lines": [
        [
          0,
          3.34,
          "首先在豆腐碗中加入适量的盐。"
        ],
        [
          3.34,
          8.26,
          "碗中倒入90度的开水，将豆腐浸泡5分钟备用。"
        ],
        [
          8.26,
          12.26,
          "豆腐用盐开水浸泡之后可以有效去除豆腥味。"
        ],
        [
          12.26,
          15.7,
          "去除腥味的同时还能使豆腐更加的滑嫩。"
        ],
        [
          15.7,
          18.58,
          "首先我们选择鲜牛肉50克。"
        ],
        [
          18.58,
          21.9,
          "然后把牛肉切成大小均匀的牛肉粒备用。"
        ],
        [
          21.9,
          28.95,
          "最好选择带一点点肥油的牛肉，这样的牛肉末炒出来才不会发柴，吃起来才会更香。"
        ]
      ],
      "duration": 29,
      "results": [
        {
          "key": "recipe",
          "q": "豆腥味",
          "version": 1,
          "range": {
            "startMs": 8260,
            "endMs": 12260
          },
          "subtitles": 7,
          "quote": "豆腐用盐开水浸泡之后可以有效去除豆腥味。"
        },
        {
          "key": "recipe",
          "q": "牛肉粒",
          "version": 2,
          "range": {
            "startMs": 18580,
            "endMs": 21900
          },
          "subtitles": 7,
          "quote": "然后把牛肉切成大小均匀的牛肉粒备用。"
        },
        {
          "key": "recipe",
          "q": "滑嫩",
          "version": 3,
          "range": {
            "startMs": 12260,
            "endMs": 15700
          },
          "subtitles": 7,
          "quote": "去除腥味的同时还能使豆腐更加的滑嫩。"
        }
      ]
    },
    {
      "key": "interview",
      "title": "曹德旺谈制造成本",
      "kind": "人物访谈",
      "parts": [
        [
          "cao",
          103.75,
          45.3
        ]
      ],
      "poster": 2,
      "queries": [
        "制造业成本",
        "制造环节",
        "保护好"
      ],
      "lines": [
        [
          0,
          7.05,
          "那说到成本问题，您曾经说过中国的制造业成本是比美国要高的，您现在还这么认为吗？"
        ],
        [
          7.07,
          10.52,
          "应该是这样讲，这个表述上有问题。"
        ],
        [
          10.53,
          17.56,
          "在制造成本这一块呢，制造环节，美国没有优势。"
        ],
        [
          30.92,
          33.96,
          "那中国企业就没有竞争力。"
        ],
        [
          34,
          37.5,
          "我提这个意见不是对中国不满。"
        ],
        [
          37.52,
          45.25,
          "我们要提醒中国呢，要注意怎么样保护好我们国家的竞争力。"
        ]
      ],
      "duration": 45.3,
      "results": [
        {
          "key": "interview",
          "q": "制造业成本",
          "version": 1,
          "range": {
            "startMs": 0,
            "endMs": 7050
          },
          "subtitles": 6,
          "quote": "那说到成本问题，您曾经说过中国的制造业成本是比美国要高的，您现在还这么认为吗？"
        },
        {
          "key": "interview",
          "q": "制造环节",
          "version": 2,
          "range": {
            "startMs": 10530,
            "endMs": 17560
          },
          "subtitles": 6,
          "quote": "在制造成本这一块呢，制造环节，美国没有优势。"
        },
        {
          "key": "interview",
          "q": "保护好",
          "version": 3,
          "range": {
            "startMs": 37520,
            "endMs": 45250
          },
          "subtitles": 6,
          "quote": "我们要提醒中国呢，要注意怎么样保护好我们国家的竞争力。"
        }
      ]
    },
    {
      "key": "kitchen",
      "title": "从煮饭到翻炒",
      "kind": "日常记录",
      "parts": [
        [
          "rice",
          0,
          27.6
        ]
      ],
      "poster": 13,
      "queries": [
        "西兰花炒鸡肉",
        "往白色锅里倒水",
        "锅里炒饭"
      ],
      "duration": 27.6,
      "results": [
        {
          "key": "kitchen",
          "q": "西兰花炒鸡肉",
          "version": 1,
          "range": {
            "startMs": 9200,
            "endMs": 13801
          },
          "frame": 12650,
          "subtitles": 0
        },
        {
          "key": "kitchen",
          "q": "往白色锅里倒水",
          "version": 2,
          "range": {
            "startMs": 0,
            "endMs": 4601
          },
          "frame": 3450,
          "subtitles": 0
        },
        {
          "key": "kitchen",
          "q": "锅里炒饭",
          "version": 3,
          "range": {
            "startMs": 20700,
            "endMs": 27600
          },
          "frame": 26450,
          "subtitles": 0
        }
      ]
    }
  ],
  "licenses": {
    "CC0 1.0": "https://creativecommons.org/publicdomain/zero/1.0/",
    "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
    "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
    "Public domain (US)": "https://commons.wikimedia.org/wiki/File:VOA专访中国玻璃大王曹德旺.webm#Licensing"
  },
  "agent": {
    "results": [
      {
        "Task": 1,
        "Calls": 5,
        "Expected": "s02",
        "Selected": [
          "s02"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "只选一段讲空调噪声导致对白重录的原话，不要其他拍摄问题。",
        "citations": [
          "现场收音混进了空调的嗡嗡声，只好重录对白。"
        ]
      },
      {
        "Task": 2,
        "Calls": 5,
        "Expected": "s10",
        "Selected": [
          "s10"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "找骑手送到后发现饮料洒漏的那一句，排除店内点单的内容。",
        "citations": [
          "外卖杯盖不严，骑手送到时饮料已经洒了一半。"
        ]
      },
      {
        "Task": 3,
        "Calls": 5,
        "Expected": "s13",
        "Selected": [
          "s13"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "只保留校运会因天气延期的原因和新日期所在的那一句。",
        "citations": [
          "暴雨淹了跑道，校运会只好推迟到下周六。"
        ]
      },
      {
        "Task": 4,
        "Calls": 5,
        "Expected": "s20",
        "Selected": [
          "s20"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "只要讲护照遗失后被送回的片段，不要回酒店的交通安排。",
        "citations": [
          "登机前发现护照落在出租车上，司机又给送了回来。"
        ]
      },
      {
        "Task": 5,
        "Calls": 5,
        "Expected": "s27",
        "Selected": [
          "s27"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "只保留网站故障使作业截止时间推迟的那一句。",
        "citations": [
          "交作业的网站突然崩溃，助教把截止日期延长了两天。"
        ]
      },
      {
        "Task": 6,
        "Calls": 5,
        "Expected": "s01,s06",
        "Selected": [
          "s01",
          "s06"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "read_context",
          "get_video_duration",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "合成一条短片，先说首映时字幕看不清，再说导出前检查人名。只要这两句。",
        "citations": [
          "首映结束才发现，后排观众根本看不清字幕。",
          "导出成片前，剪辑师逐句检查了人名和错别字。"
        ]
      },
      {
        "Task": 7,
        "Calls": 5,
        "Expected": "s08,s11",
        "Selected": [
          "s08",
          "s11"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "read_context",
          "get_video_duration",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "用两段原话介绍门店经营，先讲午休排队时怎么放菜单，再讲打烊前如何处理剩余面包。合成一条，不要拿铁优惠。",
        "citations": [
          "午休时点单队伍太长，我们把菜单提前贴在入口。",
          "打烊前半小时，没卖完的面包统一打五折。"
        ]
      },
      {
        "Task": 8,
        "Calls": 5,
        "Expected": "s15,s17",
        "Selected": [
          "s15",
          "s17"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "read_context",
          "get_video_duration",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "只取终点发水和马拉松名额抽签这两句，按原片先后合成一条，排除进场安排。",
        "citations": [
          "志愿者在终点摆了两排桌子，给选手分发饮用水。",
          "马拉松报名人数翻倍，主办方决定抽签分配名额。"
        ]
      },
      {
        "Task": 9,
        "Calls": 5,
        "Expected": "s21,s24",
        "Selected": [
          "s21",
          "s24"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "read_context",
          "get_video_duration",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "合成一条旅行经历，只保留山区离线导航准备和民宿隔音问题，按原片顺序，不要行李损坏。",
        "citations": [
          "山区没有手机信号，出发前我下载了离线地图。",
          "民宿的隔音很差，隔壁聊天一直吵到凌晨。"
        ]
      },
      {
        "Task": 10,
        "Calls": 5,
        "Expected": "s31,s35",
        "Selected": [
          "s31",
          "s35"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "read_context",
          "get_video_duration",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "按原片顺序把两个技术措施剪在一起，只取登录故障后的代码回滚和支付防重复扣款两句。",
        "citations": [
          "发布新版本后登录接口报错，我们立刻回滚了代码。",
          "为了防止重复扣款，支付接口会核对每笔交易的流水号。"
        ]
      },
      {
        "Task": 11,
        "Calls": 5,
        "Expected": "s03",
        "Selected": [
          "s03"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "保留夜间外拍时供电中断、又找不到替换电源的那一句，跳过录音的事。",
        "citations": [
          "拍夜景时电池突然没电，备用的也落在了宾馆。"
        ]
      },
      {
        "Task": 12,
        "Calls": 4,
        "Expected": "s04,s05",
        "Selected": [
          "s04",
          "s05"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "read_context",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "把如何调整影片开场节奏和如何在学校宣传预告的两条做法剪成一条，按原顺序，不要校对工作。",
        "citations": [
          "我们删掉了片头的长介绍，把冲突提前到第一秒。",
          "在校门口放了一张带二维码的海报，扫码就能看预告片。"
        ]
      },
      {
        "Task": 13,
        "Calls": 5,
        "Expected": "s07",
        "Selected": [
          "s07"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "只取咖啡店开张时因器材出故障而暂停售卖的那段。",
        "citations": [
          "开店第一天磨豆机坏了，咖啡只能暂停供应。"
        ]
      },
      {
        "Task": 14,
        "Calls": 5,
        "Expected": "s09,s12",
        "Selected": [
          "s09",
          "s12"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "read_context",
          "get_video_duration",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "剪成一条门店片段，先说新人找不到冷柜里的原料，再说自带杯购买咖啡能省多少钱，不要面包优惠。",
        "citations": [
          "燕麦奶放在冷藏柜最里面，新来的店员总是找不到。",
          "常客拿自己的杯子来买拿铁，每杯能减两块钱。"
        ]
      },
      {
        "Task": 15,
        "Calls": 4,
        "Expected": "-",
        "Selected": null,
        "Tools": [
          "find_segments",
          "read_context",
          "find_segments"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": true,
        "prompt": "只保留咖啡店经理明确承诺给洒漏饮料的顾客全额退款的那句话。",
        "citations": []
      },
      {
        "Task": 16,
        "Calls": 4,
        "Expected": "s14",
        "Selected": [
          "s14"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "我记得有人冲刺时失误，名次掉了两位。只取说明这件事的原话。",
        "citations": [
          "接力赛最后一棒掉了棒，我们从第一滑到第三。"
        ]
      },
      {
        "Task": 17,
        "Calls": 5,
        "Expected": "s13,s16",
        "Selected": [
          "s13",
          "s16"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "find_segments",
          "read_context",
          "get_video_duration",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "剪一条学校体育活动的组织措施。保留改期通知和避免入场拥挤的措施，跳过输赢名次，按原片排序。",
        "citations": [
          "暴雨淹了跑道，校运会只好推迟到下周六。",
          "为避免拥堵，领队让运动员分批进场热身。"
        ]
      },
      {
        "Task": 18,
        "Calls": 5,
        "Expected": "s18",
        "Selected": [
          "s18"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "只找裁判借助视频复核后让运动成绩作废的那一段。",
        "citations": [
          "裁判看完慢动作回放，取消了那次跳远的成绩。"
        ]
      },
      {
        "Task": 19,
        "Calls": 5,
        "Expected": "s19,s23",
        "Selected": [
          "s19",
          "s23"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "read_context",
          "get_video_duration",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "旅途里的交通麻烦剪两句，先是没赶上最后一班轨道交通，再是到站后箱子只能拎着走，不要丢护照那句。",
        "citations": [
          "我们错过了末班地铁，只能拼车回酒店。",
          "行李箱的轮子在车站摔坏了，只能一路提着走。"
        ]
      },
      {
        "Task": 20,
        "Calls": 3,
        "Expected": "-",
        "Selected": null,
        "Tools": [
          "find_segments",
          "find_segments"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": true,
        "prompt": "只取主办方宣布马拉松前三名各自奖金金额的原话。",
        "citations": []
      },
      {
        "Task": 21,
        "Calls": 6,
        "Expected": "s22",
        "Selected": [
          "s22"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "find_segments",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "只要讲原计划看展，碰上休馆后换了户外活动的那段。",
        "citations": [
          "博物馆周一闭馆，我们临时改去河边骑车。"
        ]
      },
      {
        "Task": 22,
        "Calls": 5,
        "Expected": "s25,s29",
        "Selected": [
          "s25",
          "s29"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "read_context",
          "read_context",
          "get_video_duration",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "学生办事提醒剪成一条。先保留几点开始订自习座位，再保留选修课何时不能补选，排除交作业的延期消息。",
        "citations": [
          "图书馆的座位每天早上七点开放预约。",
          "选课系统允许退课，但第二周以后就不能再加课了。"
        ]
      },
      {
        "Task": 23,
        "Calls": 5,
        "Expected": "s26",
        "Selected": [
          "s26"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "只剪出期末考核从书面考试换成小组汇报的内容。",
        "citations": [
          "老师把期末笔试改成了三人一组的课堂展示。"
        ]
      },
      {
        "Task": 24,
        "Calls": 5,
        "Expected": "s28,s30",
        "Selected": [
          "s28",
          "s30"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "read_context",
          "get_video_duration",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "先选答辩设备出问题时用什么继续讲，再选实验室改善空气的做法，按出现顺序合成一条。",
        "citations": [
          "答辩现场投影仪失灵，我拿出打印好的讲义继续讲。",
          "实验室新增了通风柜，做实验时不再有刺鼻的气味。"
        ]
      },
      {
        "Task": 25,
        "Calls": 3,
        "Expected": "-",
        "Selected": null,
        "Tools": [
          "find_segments",
          "find_segments"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": true,
        "prompt": "从旅行采访中只选出航空公司通知航班取消并安排改签的片段。",
        "citations": []
      },
      {
        "Task": 26,
        "Calls": 5,
        "Expected": "s32",
        "Selected": [
          "s32"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "只保留查询订单慢时如何从数据库层面加速的那一句。",
        "citations": [
          "数据库加上联合索引后，订单列表终于不再卡顿。"
        ]
      },
      {
        "Task": 27,
        "Calls": 6,
        "Expected": "s33,s34",
        "Selected": [
          "s33",
          "s34"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "read_context",
          "get_video_duration",
          "get_video_duration",
          "submit_edit_plan:rejected",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "想要两条关于网络通信的片段，短信为什么收不到，以及网络不好怎么把照片发出去，保持原顺序。",
        "citations": [
          "短信验证码被运营商拦截，用户一直收不到。",
          "图片上传之前先压缩，弱网环境也能顺利发送。"
        ]
      },
      {
        "Task": 28,
        "Calls": 5,
        "Expected": "s36",
        "Selected": [
          "s36"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "只取夜间存储空间耗尽后通知值班人员的那句话，不要支付故障。",
        "citations": [
          "凌晨的备份任务占满了磁盘，告警邮件发给了值班同事。"
        ]
      },
      {
        "Task": 29,
        "Calls": 5,
        "Expected": "s02,s03",
        "Selected": [
          "s02",
          "s03"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "read_context",
          "get_video_duration",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "选出拍摄期的两次意外，一次是声音有杂音，一次是夜里设备断电。按原片顺序，不要后期剪辑。",
        "citations": [
          "现场收音混进了空调的嗡嗡声，只好重录对白。",
          "拍夜景时电池突然没电，备用的也落在了宾馆。"
        ]
      },
      {
        "Task": 30,
        "Calls": 4,
        "Expected": "-",
        "Selected": null,
        "Tools": [
          "find_segments",
          "read_context",
          "find_segments"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": true,
        "prompt": "只取老师公布期末小组汇报各成员具体分数的片段。",
        "citations": []
      },
      {
        "Task": 31,
        "Calls": 5,
        "Expected": "s05",
        "Selected": [
          "s05"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "只截取讲如何让路过校门的同学用手机观看宣传视频的原话。",
        "citations": [
          "在校门口放了一张带二维码的海报，扫码就能看预告片。"
        ]
      },
      {
        "Task": 32,
        "Calls": 5,
        "Expected": "s07,s10",
        "Selected": [
          "s07",
          "s10"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "read_context",
          "get_video_duration",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "把店里无法供应咖啡和外送途中饮品洒出来两起问题合成一条，去掉排队的部分。",
        "citations": [
          "开店第一天磨豆机坏了，咖啡只能暂停供应。",
          "外卖杯盖不严，骑手送到时饮料已经洒了一半。"
        ]
      },
      {
        "Task": 33,
        "Calls": 5,
        "Expected": "s09",
        "Selected": [
          "s09"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "新人找不到放在冰箱深处的配料，保留这一句，别带上点单排队。",
        "citations": [
          "燕麦奶放在冷藏柜最里面，新来的店员总是找不到。"
        ]
      },
      {
        "Task": 34,
        "Calls": 5,
        "Expected": "s14,s18",
        "Selected": [
          "s14",
          "s18"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "read_context",
          "get_video_duration",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "两次运动成绩受影响的情况都保留，包括接力时的失误和跳远的判罚，按原序合并，去掉天气原因。",
        "citations": [
          "接力赛最后一棒掉了棒，我们从第一滑到第三。",
          "裁判看完慢动作回放，取消了那次跳远的成绩。"
        ]
      },
      {
        "Task": 35,
        "Calls": 3,
        "Expected": "-",
        "Selected": null,
        "Tools": [
          "find_segments",
          "find_segments"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": true,
        "prompt": "剪出导演明确说出这部电影最终累计票房金额的那一段。",
        "citations": []
      },
      {
        "Task": 36,
        "Calls": 5,
        "Expected": "s19",
        "Selected": [
          "s19"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "单独保留错过夜里最后一班车后大家怎么回住处的回答，别选跟证件相关的内容。",
        "citations": [
          "我们错过了末班地铁，只能拼车回酒店。"
        ]
      },
      {
        "Task": 37,
        "Calls": 5,
        "Expected": "s20,s22",
        "Selected": [
          "s20",
          "s22"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "read_context",
          "get_video_duration",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "只要两句旅行中改变计划的经历，先是遗失的出境证件被送回来，再是去不了博物馆后改做了什么。",
        "citations": [
          "登机前发现护照落在出租车上，司机又给送了回来。",
          "博物馆周一闭馆，我们临时改去河边骑车。"
        ]
      },
      {
        "Task": 38,
        "Calls": 5,
        "Expected": "s28",
        "Selected": [
          "s28"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "哪段说演示设备坏了之后改用纸质资料救场？只留那句话。",
        "citations": [
          "答辩现场投影仪失灵，我拿出打印好的讲义继续讲。"
        ]
      },
      {
        "Task": 39,
        "Calls": 5,
        "Expected": "s32,s36",
        "Selected": [
          "s32",
          "s36"
        ],
        "Tools": [
          "find_segments",
          "read_context",
          "read_context",
          "get_video_duration",
          "get_video_duration",
          "submit_edit_plan"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": false,
        "prompt": "剪出两个运维相关片段，先说订单页面卡顿怎么解决，后说凌晨磁盘告警的原因。不要登录回滚。",
        "citations": [
          "数据库加上联合索引后，订单列表终于不再卡顿。",
          "凌晨的备份任务占满了磁盘，告警邮件发给了值班同事。"
        ]
      },
      {
        "Task": 40,
        "Calls": 3,
        "Expected": "-",
        "Selected": null,
        "Tools": [
          "find_segments",
          "find_segments"
        ],
        "Exact": true,
        "PlanError": false,
        "NoEvidence": true,
        "prompt": "只剪出工程师报告数据库备份最终恢复成功且耗时多少分钟的原句。",
        "citations": []
      }
    ],
    "before": {
      "correct": 38,
      "requests": 223,
      "answered": 34,
      "abstentions": 4,
      "negativeRequests": 56,
      "negativeFinds": 40,
      "negativeCalls": [
        12,
        12,
        10,
        5,
        11,
        6
      ],
      "negativeSearches": [
        8,
        10,
        7,
        3,
        8,
        4
      ],
      "misses": [
        15,
        20
      ]
    },
    "after": {
      "correct": 40,
      "requests": 190,
      "answered": 34,
      "abstentions": 6,
      "negativeRequests": 20,
      "negativeFinds": 12,
      "negativeCalls": [
        4,
        3,
        3,
        4,
        3,
        3
      ],
      "negativeSearches": [
        2,
        2,
        2,
        2,
        2,
        2
      ],
      "misses": []
    }
  }
};
const codeExamples = [
  [
    "哪里出现了这句话？",
    "把关键词和语义两个排序合并，兼顾原词和不同问法。",
    "internal/studio/retrieval.go · rankMatches",
    "values := make([]float64, len(rows))\n\tfor _, list := range [][]int{lexical, semantic} {\n\t\tfor rank, i := range list[:min(64, len(list))] {\n\t\t\tvalues[i] += 1 / float64(20+rank)\n\t\t}\n\t}",
    "每个榜单取前 64 个候选，以排名的倒数加权。这样就能合并量纲不同的两种分数。实际使用的混合检索在下方用绿色标出。"
  ],
  [
    "搜不到，什么时候停？",
    "限次检索，缓存同一轮内的相同查询，避免反复请求。",
    "internal/studio/search_guard.go · agentSearch",
    "g.attempts++\n\tadded := len(t.found) - before\n\tif added == 0 {\n\t\tg.stale++\n\t} else {\n\t\tg.stale = 0\n\t}\n\tg.closed = g.attempts >= g.limit || g.stale >= 2",
    "Go 端统计新增候选。连续两次没有新片段或用完预算后，关闭搜索，仍允许核对已有证据。Eino 负责组织模型与工具调用，MCP 提供工具接口。"
  ],
  [
    "只改一段，为什么能复用？",
    "按素材、时间范围、字幕和输出规格识别已渲染的片段。",
    "internal/studio/model.go · RenderKey",
    "func RenderKey(p Project, clip Clip, subtitles []Segment) string {\n\tprofile := profileFor(clip.Aspect)\n\tif clip.editorialOrder() {\n\t\tprofile += \"-assembly-seek-v1\"\n\t}\n\tpayload := struct {\n\t\tProject, Asset, Profile string\n\t\tRanges                  []Range\n\t\tCaptions                []Segment\n\t}{p.ID, p.AssetHash, profile, clip.Ranges, Remap(subtitles, clip.Ranges)}\n\tblob, _ := json.Marshal(payload)\n\treturn fmt.Sprintf(\"%x\", sha256.Sum256(blob))\n}",
    "先给每个片段计算唯一的渲染键，已存在的成片直接复用。工作台验证中，两版各两段，第二段不变，只生成了三份文件。该轮规划用模拟响应，FFmpeg 实际执行。"
  ]
];
