const archive = {
  "sources": {
    "cao": {
      "title": "VOA专访中国玻璃大王曹德旺.webm",
      "author": "美国之音中文网",
      "license": "Public domain (US)",
      "page": "https://commons.wikimedia.org/wiki/File:VOA专访中国玻璃大王曹德旺.webm"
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
    "rice": {
      "title": "Cooking Chicken and Rice.webm",
      "author": "Alabama Extension",
      "license": "CC0 1.0",
      "page": "https://commons.wikimedia.org/wiki/File:Cooking_Chicken_and_Rice.webm"
    },
    "bird": {
      "title": "Fieldfare (Turdus pilaris) feeding chicks.webm",
      "author": "Lubo Ondrasko",
      "license": "CC BY 3.0",
      "page": "https://commons.wikimedia.org/wiki/File:Fieldfare_(Turdus_pilaris)_feeding_chicks.webm"
    }
  },
  "examples": [
    {
      "key": "safari",
      "title": "松枝间的鸟巢",
      "kind": "自然观察",
      "duration": 82.32,
      "parts": [
        [
          "bird",
          0,
          82.32
        ]
      ],
      "queries": [
        "亲鸟低头给雏鸟喂食",
        "亲鸟站在松枝上抬头张望",
        "亲鸟在巢边低下头"
      ],
      "results": [
        {
          "key": "safari",
          "q": "亲鸟低头给雏鸟喂食",
          "version": 1,
          "note": "亲鸟衔着食物落到巢边，雏鸟伸长脖子。前后几秒能看到它连续低头投喂。",
          "frame": 7234,
          "samples": 165,
          "similarity": 0.46687,
          "peaks": [
            7234,
            21702,
            76582
          ],
          "range": {
            "startMs": 720,
            "endMs": 13760
          }
        },
        {
          "key": "safari",
          "q": "亲鸟站在松枝上抬头张望",
          "version": 2,
          "note": "喂食后，亲鸟直起身子，抬头转向一侧。留意它和雏鸟的距离怎么变。",
          "frame": 30682,
          "samples": 165,
          "similarity": 0.49454,
          "peaks": [
            30682,
            33177,
            36170
          ],
          "range": {
            "startMs": 24160,
            "endMs": 37200
          }
        },
        {
          "key": "safari",
          "q": "亲鸟在巢边低下头",
          "version": 3,
          "note": "松枝挡住了部分鸟巢。看下方露出的黄色小嘴，再看亲鸟怎样低头靠近，最后抬头离开。",
          "frame": 75584,
          "samples": 165,
          "similarity": 0.47839,
          "peaks": [
            75584,
            5238,
            15216
          ],
          "range": {
            "startMs": 69080,
            "endMs": 82120
          }
        }
      ]
    },
    {
      "key": "interview",
      "title": "曹德旺谈成本与投资",
      "kind": "人物访谈",
      "duration": 223.28,
      "parts": [
        [
          "cao",
          0,
          223.28
        ]
      ],
      "queries": [
        "中美制造业成本该怎么比？",
        "哪些开支影响企业竞争力？",
        "福耀准备在美国投多少钱？"
      ],
      "results": [
        {
          "key": "interview",
          "q": "中美制造业成本该怎么比？",
          "version": 1,
          "note": "先听他纠正问题的前提，再听他把生产和销售分开算。物流、交易和制度成本都在回答的后半段。",
          "unit": 4,
          "semantic": [
            0.682423,
            0.730611,
            0.703462,
            0.798643,
            0.869497,
            0.714259,
            0.772308
          ],
          "range": {
            "startMs": 103760,
            "endMs": 148720
          }
        },
        {
          "key": "interview",
          "q": "哪些开支影响企业竞争力？",
          "version": 2,
          "note": "记者追问怎样保护竞争力。曹德旺先谈税费，再谈物流成本，直到记者把话题转到福耀的投资计划。",
          "unit": 5,
          "semantic": [
            0.725426,
            0.859398,
            0.732668,
            0.788417,
            0.802195,
            0.711689,
            0.790649
          ],
          "range": {
            "startMs": 148720,
            "endMs": 172560
          }
        },
        {
          "key": "interview",
          "q": "福耀准备在美国投多少钱？",
          "version": 3,
          "note": "这段从投资的目的讲起，接着谈完整供应链、计划总额和已经投入的资金，最后才说还要投多少。",
          "unit": 6,
          "semantic": [
            0.747877,
            0.671855,
            0.622914,
            0.698593,
            0.716127,
            0.632064,
            0.809911
          ],
          "range": {
            "startMs": 172560,
            "endMs": 223200
          }
        }
      ],
      "lines": [
        [
          0,
          28.44,
          "有报道提到福耀集团内部的文化冲突和安全隐患。您有什么样的回应？",
          "当时我已经在美国，参加选择美国论坛。"
        ],
        [
          28.44,
          68.48,
          "所以您认为这个问题是真实存在的？",
          "没有采访过我们公司任何高管。历史上也发生过这些问题。"
        ],
        [
          68.48,
          81.2,
          "至于工会的问题呢，我做玻璃生意，人家是做工会生意。",
          "大家都在推销。"
        ],
        [
          81.2,
          103.76,
          "你说中美文化有没有冲突？那是肯定的。",
          "连我英语都讲不清楚。中国派来的一部分管理干部，我们也控制很严。主要是成本的问题。"
        ],
        [
          103.76,
          148.72,
          "中国的制造业成本是比美国要高的，您现在还这么认为吗？",
          "制造环节美国没有优势。销售环节要加进物流成本、交易成本和制度成本。"
        ],
        [
          148.72,
          172.56,
          "那怎么样保护好竞争力呢？",
          "从要素成本来分析，税费收得比较高，物流成本比较高。"
        ],
        [
          172.56,
          223.2,
          "福耀集团在美国的投资和发展，您有一个什么样的计划？",
          "建一个完整的产业的供应链。我们要投二十亿美金。后面的三到五年时间还要再投十亿美金下来。"
        ]
      ],
      "captions": [
        [
          103.76,
          "那说到成本问题，您曾经说过"
        ],
        [
          105.9,
          "中国的制造业成本是比美国要高的。"
        ],
        [
          109,
          "您现在还这么认为吗？"
        ],
        [
          111.1,
          "应该是这样讲，这个表述上有问题。"
        ],
        [
          114.5,
          "在制造成本这一块呢，"
        ],
        [
          117,
          "制造环节，美国没有优势。"
        ],
        [
          122.15,
          "这个……应该是中国的便宜。"
        ],
        [
          126.4,
          "那从销售环节，"
        ],
        [
          129.5,
          "它要加进物流成本、交易成本跟制度成本。"
        ],
        [
          135.0,
          "那中国企业就没有竞争力。"
        ],
        [
          137.7,
          "我提这个意见不是对中国不满。"
        ],
        [
          141.5,
          "我们要提醒中国人要注意，"
        ],
        [
          144.8,
          "怎么样保护好我们国家的竞争力。"
        ],
        [
          148.72,
          "那怎么样保护好竞争力呢？"
        ],
        [
          151.3,
          "从要素成本来分析的时候，"
        ],
        [
          155.0,
          "我们要做的文章是很多。"
        ],
        [
          157.5,
          "包括美国那边，我们也有看法的。"
        ],
        [
          161.3,
          "就是我们税费收得比较高。"
        ],
        [
          165.35,
          "这就是交易制度成本的一个形成。"
        ],
        [
          170.4,
          "第二个，我们物流成本比较高。"
        ],
        [
          172.56,
          "那接下来对于福耀集团在美国的投资和发展，"
        ],
        [
          176.5,
          "您有一个什么样的计划？"
        ],
        [
          179.2,
          "我认为福耀是一个国际性的公司。"
        ],
        [
          182.95,
          "而且我们跟很多汽车厂签有战略合作协议，"
        ],
        [
          187.8,
          "有责任，也有义务来保护他们的安全。"
        ],
        [
          192.1,
          "我们整个在美国投资，"
        ],
        [
          195,
          "是准备建一个完整的产业的供应链。"
        ],
        [
          201,
          "那在这种情况下呢，"
        ],
        [
          204,
          "我们要投二十亿美金才可以。"
        ],
        [
          207.7,
          "我现在才花了六年时间，"
        ],
        [
          210.6,
          "才花掉我十个亿美金。"
        ],
        [
          213.2,
          "后面的三到五年时间呢，"
        ],
        [
          215.7,
          "因为我们总的这二十亿，计划十年时间花。"
        ],
        [
          220.45,
          "还要再投十亿美金下来。"
        ],
        [
          223.2,
          ""
        ]
      ]
    },
    {
      "key": "recipe",
      "title": "麻婆豆腐的三个关键步骤",
      "kind": "教程讲解",
      "duration": 177.969,
      "parts": [
        [
          "tofu",
          0,
          177.969
        ]
      ],
      "queries": [
        "豆腐怎样去腥又滑嫩？",
        "选什么牛肉炒出来不柴？",
        "如何分三次给豆腐勾芡？"
      ],
      "results": [
        {
          "key": "recipe",
          "q": "豆腐怎样去腥又滑嫩？",
          "version": 1,
          "note": "从选嫩豆腐、切块到加盐和热水浸泡，最后解释为什么这样做能改善味道和口感。",
          "unit": 1,
          "semantic": [
            0.713274,
            0.837977,
            0.685847,
            0.65352,
            0.614259,
            0.63328,
            0.558211,
            0.601917,
            0.776382,
            0.689997,
            0.722939
          ],
          "range": {
            "startMs": 4320,
            "endMs": 26040
          }
        },
        {
          "key": "recipe",
          "q": "选什么牛肉炒出来不柴？",
          "version": 2,
          "note": "先看牛肉怎么切，再听师傅解释为什么要带一点肥油，才不容易炒柴。",
          "unit": 2,
          "semantic": [
            0.63614,
            0.6442,
            0.856044,
            0.594196,
            0.522451,
            0.696362,
            0.558047,
            0.647252,
            0.638444,
            0.606454,
            0.730572
          ],
          "range": {
            "startMs": 26040,
            "endMs": 39080
          }
        },
        {
          "key": "recipe",
          "q": "如何分三次给豆腐勾芡？",
          "version": 3,
          "note": "保留豆腐下锅、三次勾芡与最后推锅的连续过程，可以对照每一次什么时候离火。",
          "unit": 8,
          "semantic": [
            0.692817,
            0.803724,
            0.679681,
            0.677313,
            0.61708,
            0.60471,
            0.561786,
            0.611628,
            0.798433,
            0.674131,
            0.750535
          ],
          "range": {
            "startMs": 110440,
            "endMs": 146560
          }
        }
      ],
      "lines": [
        [
          0,
          4.32,
          "麻婆豆腐的家常做法。",
          "大家好，我是王刚。"
        ],
        [
          4.32,
          26.04,
          "选择嫩豆腐，切成小正方形，碗中加入盐和九十度开水。",
          "用盐开水浸泡可以去除豆腥味，还能使豆腐更加滑嫩。"
        ],
        [
          26.04,
          39.08,
          "选择鲜牛肉，切成大小均匀的牛肉粒。",
          "最好选择带一点点肥油的牛肉，炒出来不会发柴，吃起来才会更香。"
        ],
        [
          39.08,
          47.88,
          "麻婆豆腐的配料。",
          "蒜苗、小葱、郫县豆瓣酱、永川豆豉。"
        ],
        [
          47.88,
          61.84,
          "把泡好的豆腐沥干水分。",
          "锅烧热以后加入适量的油滑锅。"
        ],
        [
          61.84,
          77.32,
          "牛肉粒下锅小火爆炒一分钟，加入青花椒。",
          "让花椒中的麻味和牛肉末的香味融合。"
        ],
        [
          77.32,
          100.2,
          "加入豆瓣酱和永川豆豉，炒香炒出红油。",
          "加入姜葱末和辣椒面，加适量的清水。"
        ],
        [
          100.2,
          110.44,
          "下一步开始调味。",
          "加入盐、味精、花椒面、胡椒粉和白糖，加入老抽调底色。"
        ],
        [
          110.44,
          146.56,
          "豆腐下锅小火烧至四分钟。第二分钟水淀粉勾薄芡，第三分钟离火勾芡，第四分钟最后一次勾芡。",
          "轻轻推动豆腐，防止粘锅或烧糊。"
        ],
        [
          146.56,
          163.8,
          "淋上花椒油装盘，撒上花椒面和大蒜叶。",
          "麻婆豆腐制作完成。"
        ],
        [
          163.8,
          177.96,
          "想知道麻婆豆腐为什么要离火勾芡。",
          "评论区的回复，本期视频就到这里。"
        ]
      ]
    },
    {
      "key": "tokyo",
      "title": "涩谷路口的一个傍晚",
      "kind": "旅行随拍",
      "duration": 34.64,
      "parts": [
        [
          "cross",
          0,
          34.64
        ]
      ],
      "queries": [
        "路口停着一辆橙色巴士",
        "粉色大屏幕",
        "马路上行人密集地穿过斑马线"
      ],
      "results": [
        {
          "key": "tokyo",
          "q": "路口停着一辆橙色巴士",
          "version": 1,
          "note": "看右下方，橙色巴士靠在路边。车流从它面前通过，行人随后走上斑马线。",
          "frame": 6680,
          "samples": 70,
          "similarity": 0.3746,
          "peaks": [
            6680,
            742,
            247
          ],
          "range": {
            "startMs": 2480,
            "endMs": 10880
          }
        },
        {
          "key": "tokyo",
          "q": "粉色大屏幕",
          "version": 2,
          "note": "同一个机位，注意左侧楼上的广告屏。画面变成粉红色时，下方车辆正在通行。",
          "frame": 18062,
          "samples": 70,
          "similarity": 0.38997,
          "peaks": [
            18062,
            20041,
            19546
          ],
          "range": {
            "startMs": 13840,
            "endMs": 22280
          }
        },
        {
          "key": "tokyo",
          "q": "马路上行人密集地穿过斑马线",
          "version": 3,
          "note": "两侧的行人汇到路中央，随后逐渐散开，路口重新让给车辆。",
          "frame": 23505,
          "samples": 70,
          "similarity": 0.45259,
          "peaks": [
            23505,
            24000,
            21526
          ],
          "range": {
            "startMs": 19280,
            "endMs": 27720
          }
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
    "怎样保留整段回答？",
    "先按问答或步骤分段，检索时同时考虑前后两部分。",
    "本页选片实验 · Python 排序片段",
    "# 每个单元包含问题和回答两条校订摘要\nscores = (query_vectors @ cue_vectors.T).reshape(n_queries, n_units, 2)\nsimilarity = scores.mean(axis=2)\n# 对查询中出现的相邻字对按文档频率加权\nfor i, cue in enumerate(cues):\n    coverage = sum(v for w, v in weights.items() if w in cue) / total\n    score = 0.64 * similarity[q, i] + 0.36 * coverage\n    ranked.append((score, i))\n_, chosen = max(ranked)\nstart, end = units[chosen][:2]",
    "访谈按原声人工核对了 7 个单元，教程按 11 个步骤整理。用项目的 Chinese-CLIP 文本编码器比较问题和回答的摘要，再结合短语覆盖率选出整段。边界经过人工复核。这组示例与下方的 Agent 评测分开。"
  ],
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
