const archive = {
  "rows": [
    {
      "case": "wood",
      "rect": [
        170,
        170,
        320,
        320
      ],
      "prompt": "把咖啡杯换成一只青梨。",
      "labels": {
        "X": "planned",
        "Y": "direct"
      },
      "preference": "Y",
      "reason": "两边都去掉了咖啡杯，桌纹和阴影自然。Y 的果柄、上窄下宽的轮廓更容易辨认。X 像圆梨，也符合要求。",
      "title": "桌面青梨",
      "width": 626,
      "height": 626,
      "box": [
        90,
        90,
        570,
        570
      ],
      "files": {
        "src": "images/wood-before.webp",
        "direct": "images/wood-direct.png",
        "direct-patch": "images/wood-direct-patch.png",
        "planned": "images/wood-planned.png",
        "planned-patch": "images/wood-planned-patch.png"
      },
      "direct": {
        "mode": "direct",
        "seed": 20261223,
        "plan_s": 0,
        "ok": true,
        "qwen_s": 15.525,
        "total_s": 15.532,
        "before_blend": {
          "pixels": 128000,
          "changed": 127990,
          "over_8": 92654
        },
        "after_blend": {
          "pixels": 289476,
          "changed": 0,
          "over_8": 0
        }
      },
      "planned": {
        "mode": "planned",
        "seed": 20261223,
        "plan_s": 1.514,
        "ok": true,
        "advice": "保持原图构图、光影和背景不变，将画面中的咖啡杯完整替换为一只青梨；青梨大小、位置和透视与原咖啡杯协调，杯子的轮廓、杯口和杯柄全部去除，不留残影或阴影残留。青梨呈自然黄绿色，表皮带轻微斑点和柔和明暗过渡，光影方向、反光与周围桌面保持一致，遮挡关系自然，整体真实照片质感。",
        "qwen_s": 14.127,
        "total_s": 15.648,
        "before_blend": {
          "pixels": 128000,
          "changed": 127992,
          "over_8": 96965
        },
        "after_blend": {
          "pixels": 289476,
          "changed": 0,
          "over_8": 0
        }
      }
    },
    {
      "case": "fabric",
      "rect": [
        136,
        142,
        352,
        352
      ],
      "prompt": "把黑色眼镜盒换成一个合上的酒红色皮夹，正面只有一枚圆形金色按扣，保持原来的斜放角度，蓝白格子布纹不要变。",
      "labels": {
        "X": "planned",
        "Y": "direct"
      },
      "preference": "X",
      "reason": "两张都有酒红皮面、单枚圆形金扣和连续的格纹。X 的占地和斜放角度更接近原眼镜盒，Y 的皮夹略大、倾斜更多。",
      "title": "格纹皮夹",
      "width": 626,
      "height": 626,
      "box": [
        48,
        54,
        576,
        582
      ],
      "files": {
        "src": "images/fabric-before.webp",
        "direct": "images/fabric-direct.png",
        "direct-patch": "images/fabric-direct-patch.png",
        "planned": "images/fabric-planned.png",
        "planned-patch": "images/fabric-planned-patch.png"
      },
      "direct": {
        "mode": "direct",
        "seed": 20261224,
        "plan_s": 0,
        "ok": true,
        "qwen_s": 12.659,
        "total_s": 12.669,
        "before_blend": {
          "pixels": 154880,
          "changed": 154721,
          "over_8": 47327
        },
        "after_blend": {
          "pixels": 267972,
          "changed": 0,
          "over_8": 0
        }
      },
      "planned": {
        "mode": "planned",
        "seed": 20261224,
        "plan_s": 1.181,
        "ok": true,
        "advice": "将原图中的黑色眼镜盒替换为一个合上的酒红色皮夹，正面仅有一枚圆形金色按扣，无其他图案或文字；保持皮夹原来的斜放角度、大小和位置，与周围物体的遮挡关系及光影基本一致。蓝白格子布纹及其他背景保持不变。",
        "qwen_s": 12.741,
        "total_s": 13.931,
        "before_blend": {
          "pixels": 154880,
          "changed": 154730,
          "over_8": 42374
        },
        "after_blend": {
          "pixels": 267972,
          "changed": 0,
          "over_8": 0
        }
      }
    },
    {
      "case": "wall",
      "rect": [
        170,
        150,
        300,
        300
      ],
      "prompt": "把画换成圆形挂钟，细黄铜边框，白底黑色阿拉伯数字，只有时针和分针，时间指向10点10分。保留墙面纹理和左侧光照。",
      "labels": {
        "X": "direct",
        "Y": "planned"
      },
      "preference": "tie",
      "reason": "两张都画出了金色细边、白底黑字、两根指针，读数约为 10 点 10 分。分钟刻度和字体略有区别，没有明显优劣。",
      "title": "指定时间",
      "width": 626,
      "height": 626,
      "box": [
        95,
        75,
        545,
        525
      ],
      "files": {
        "src": "images/wall-before.webp",
        "direct": "images/wall-direct.png",
        "direct-patch": "images/wall-direct-patch.png",
        "planned": "images/wall-planned.png",
        "planned-patch": "images/wall-planned-patch.png"
      },
      "direct": {
        "mode": "direct",
        "seed": 20261225,
        "plan_s": 0,
        "ok": true,
        "qwen_s": 15.094,
        "total_s": 15.1,
        "before_blend": {
          "pixels": 112500,
          "changed": 112477,
          "over_8": 42193
        },
        "after_blend": {
          "pixels": 301876,
          "changed": 0,
          "over_8": 0
        }
      },
      "planned": {
        "mode": "planned",
        "seed": 20261225,
        "plan_s": 1.21,
        "ok": true,
        "advice": "将画面中的画替换为一只圆形挂钟，细黄铜边框，白色表盘，黑色阿拉伯数字刻度，只保留时针和分针，两针指向10点10分；挂钟保持原有画面的位置、大小与透视关系，边缘自然贴合墙面，保留墙面纹理和左侧光照，不改变其他内容。",
        "qwen_s": 13.473,
        "total_s": 14.688,
        "before_blend": {
          "pixels": 112500,
          "changed": 112398,
          "over_8": 9460
        },
        "after_blend": {
          "pixels": 301876,
          "changed": 0,
          "over_8": 0
        }
      }
    },
    {
      "case": "grass",
      "rect": [
        132,
        162,
        360,
        360
      ],
      "prompt": "把红帐篷换成黄色圆顶帐篷。",
      "labels": {
        "X": "direct",
        "Y": "planned"
      },
      "preference": "Y",
      "reason": "Y 留住了拉绳和门帘，背景接近原图。X 把选区上缘的树林重画了一遍，山脚出现横向断层。两张帐篷都换成了黄色。",
      "title": "山间帐篷",
      "width": 626,
      "height": 626,
      "box": [
        42,
        72,
        582,
        612
      ],
      "files": {
        "src": "images/grass-before.webp",
        "direct": "images/grass-direct.png",
        "direct-patch": "images/grass-direct-patch.png",
        "planned": "images/grass-planned.png",
        "planned-patch": "images/grass-planned-patch.png"
      },
      "direct": {
        "mode": "direct",
        "seed": 20261226,
        "plan_s": 0,
        "ok": true,
        "qwen_s": 12.532,
        "total_s": 12.542,
        "before_blend": {
          "pixels": 162000,
          "changed": 162000,
          "over_8": 162000
        },
        "after_blend": {
          "pixels": 262276,
          "changed": 0,
          "over_8": 0
        }
      },
      "planned": {
        "mode": "planned",
        "seed": 20261226,
        "plan_s": 1.162,
        "ok": true,
        "advice": "将画面中的红色帐篷替换为黄色圆顶帐篷，保留原位置、大小、朝向及与周围景物的遮挡关系；新帐篷采用圆顶结构、黄色篷布，并匹配原图的光线方向与明暗阴影，保持周边环境及其他物体不变。",
        "qwen_s": 14.289,
        "total_s": 15.46,
        "before_blend": {
          "pixels": 162000,
          "changed": 161887,
          "over_8": 94413
        },
        "after_blend": {
          "pixels": 262276,
          "changed": 0,
          "over_8": 0
        }
      }
    },
    {
      "case": "perfume",
      "rect": [
        884,
        372,
        607,
        535
      ],
      "prompt": "把柠檬换成一整颗和半颗紫皮无花果。整颗在左后方，半颗在右前方，红色切面朝镜头。保留香水瓶、标签和向右投射的阴影。",
      "labels": {
        "X": "planned",
        "Y": "direct"
      },
      "preference": "tie",
      "reason": "两张都把果实的数量和前后关系画对了，却都在选区里凭空多画了一瓶香水，投影也有断边。两张均不适合直接交付。",
      "title": "香水静物",
      "width": 1536,
      "height": 1024,
      "box": [
        733,
        221,
        1536,
        1024
      ],
      "files": {
        "src": "images/perfume-before.webp",
        "direct": "images/perfume-direct.png",
        "direct-patch": "images/perfume-direct-patch.png",
        "planned": "images/perfume-planned.png",
        "planned-patch": "images/perfume-planned-patch.png"
      },
      "direct": {
        "mode": "direct",
        "seed": 20261227,
        "plan_s": 0,
        "ok": true,
        "qwen_s": 12.249,
        "total_s": 12.273,
        "before_blend": {
          "pixels": 320064,
          "changed": 320064,
          "over_8": 320062
        },
        "after_blend": {
          "pixels": 1248119,
          "changed": 0,
          "over_8": 0
        }
      },
      "planned": {
        "mode": "planned",
        "seed": 20261227,
        "plan_s": 1.335,
        "ok": true,
        "advice": "将画面中的柠檬替换为紫皮无花果：左后方放置一整颗紫皮无花果，右前方放置半颗紫皮无花果，半颗的红色切面朝向镜头，切面纹理清晰。完整保留香水瓶、瓶身标签及向右投射的阴影，其他构图、背景、光线和物体位置不变，确保无花果与原场景的透视、遮挡和光影自然融合。",
        "qwen_s": 13.538,
        "total_s": 14.897,
        "before_blend": {
          "pixels": 320064,
          "changed": 320064,
          "over_8": 320064
        },
        "after_blend": {
          "pixels": 1248119,
          "changed": 0,
          "over_8": 0
        }
      }
    },
    {
      "case": "cat",
      "rect": [
        240,
        64,
        790,
        790
      ],
      "prompt": "把整个头换成写实的橘色虎斑猫头，正面看镜头，保留原来的圆框眼镜。猫耳完整露出，下巴和黄色围巾自然衔接，外套、围巾和背景不要动。",
      "labels": {
        "X": "planned",
        "Y": "direct"
      },
      "preference": "X",
      "reason": "两张都有虎斑猫、双耳和圆眼镜，围巾上方都还露出一小截人颈。Y 右侧衣领在选区底边突然断开，X 的外套轮廓较自然。",
      "title": "眼镜猫头",
      "width": 1254,
      "height": 1254,
      "box": [
        43,
        0,
        1227,
        1051
      ],
      "files": {
        "src": "images/cat-before.webp",
        "direct": "images/cat-direct.png",
        "direct-patch": "images/cat-direct-patch.png",
        "planned": "images/cat-planned.png",
        "planned-patch": "images/cat-planned-patch.png"
      },
      "direct": {
        "mode": "direct",
        "seed": 20261228,
        "plan_s": 0,
        "ok": true,
        "qwen_s": 16.623,
        "total_s": 16.665,
        "before_blend": {
          "pixels": 620284,
          "changed": 619772,
          "over_8": 150331
        },
        "after_blend": {
          "pixels": 948416,
          "changed": 0,
          "over_8": 0
        }
      },
      "planned": {
        "mode": "planned",
        "seed": 20261228,
        "plan_s": 1.922,
        "ok": true,
        "advice": "保持人物身体、动作、黄色围巾、外套及背景完全不变，仅将整个头部替换为写实的橘色虎斑猫头。猫头正面朝向镜头，双眼直视镜头，面部毛色与虎斑纹自然清晰；完整保留原来的圆框眼镜，使其自然架在猫鼻梁和眼部位置，镜框不遮挡关键五官。两只猫耳完整露出，不被头发、眼镜或画面边缘遮挡。猫下巴与黄色围巾自然衔接，颈部毛发和围巾之间形成合理遮挡与接触阴影；头部比例、朝向和透视与原有身体协调，光影、清晰度及照片质感与原图一致，避免卡通化。",
        "qwen_s": 14.576,
        "total_s": 16.54,
        "before_blend": {
          "pixels": 620284,
          "changed": 619765,
          "over_8": 149922
        },
        "after_blend": {
          "pixels": 948416,
          "changed": 0,
          "over_8": 0
        }
      }
    }
  ]
};
const codeExamples = [
  [
    "让模型看到周围环境",
    "按原图坐标生成蒙版，在选区外留出 64 至 256 像素背景。",
    "providers.py · context_box",
    "left, top, right, bottom = bounds\n# 按选区大小留出上下文，把扩展量约束在 64 到 256 像素。\nmargin = max(64, min(256, max(right - left, bottom - top) // 4))\nreturn (max(0, left - margin), max(0, top - margin),\n        min(mask.width, right + margin), min(mask.height, bottom + margin))",
    "边距取选区长边的四分之一，限制在原图范围内。小图可能完整发送，大图则通常只发送局部。"
  ],
  [
    "让生成结果留在选区内",
    "距离变换计算内侧权重，柔化接缝，细笔画保留中心。",
    "providers.py · _inward_alpha",
    "dist = cv2.distanceTransform(binary, cv2.DIST_L2, 5)\nnp.minimum(dist, 2 * radius, out=dist)\npeak = cv2.dilate(dist, kernel)\nwidth = np.maximum(1.0, peak * 0.5)\n# 像素中心到边界约为 dist - 0.5。平滑插值让两端的斜率趋于零。\nt = np.clip((dist - 0.5) / (width - 0.5), 0.0, 1.0)\n# 大选区旁的细笔画也要保留中心，不能按邻近大块的宽度淡出整笔。\nridge = (dist > 0) & (dist == cv2.dilate(dist, None))\nt[ridge] = 1.0\nweight = t * t * (3.0 - 2.0 * t)",
    "距离越靠近边缘，原图权重越高。过渡只向内展开，最宽 40 像素。圈外使用原图，模型改错背景也不会覆盖它。"
  ],
  [
    "重复提交不重复入队",
    "在 SQLite 写事务内核对请求编号和内容指纹，再预留额度。",
    "store.py · reserve",
    "connection.execute(\"BEGIN IMMEDIATE\")\nold = connection.execute(\"SELECT * FROM tasks WHERE request_key=?\", (request[\"request_key\"],)).fetchone()\n# 重放相同内容复用原任务。相同编号用于其他内容时报告冲突。\nif old:\n    if old[\"fingerprint\"] != fingerprint:\n        raise EditorError(\"duplicate_conflict\", \"此请求编号已用于其他内容，请重新提交。\", 409)\n    return old[\"id\"], False",
    "相同编号与内容返回旧任务，编号相同而内容不同则拒绝。网络超时不自动重试，避免重复付费。SSE 将处理进度推回页面。"
  ]
];
