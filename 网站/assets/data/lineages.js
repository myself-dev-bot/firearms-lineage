window.__DATA_LINEAGES__ = [
 {
  "id": "mauser",
  "name": "毛瑟栓动谱系",
  "en": "Mauser Bolt Line",
  "color": "#b08d57",
  "summary": "从 Gewehr 98 到 Kar98k，再到中国汉阳造/中正式、美国 M1903、日本三八式：毛瑟式枪机是 20 世纪栓动步枪的通用语法。",
  "nodes": [
   "gewehr-98",
   "kar98k",
   "hanyang-88",
   "type-24",
   "springfield-1903",
   "arisaka-38",
   "type-99-arisa"
  ],
  "edges": [
   [
    "gewehr-98",
    "kar98k",
    "缩短枪管"
   ],
   [
    "gewehr-98",
    "hanyang-88",
    "仿制/授权"
   ],
   [
    "hanyang-88",
    "type-24",
    "中国改进"
   ],
   [
    "gewehr-98",
    "springfield-1903",
    "借鉴闭锁"
   ],
   [
    "gewehr-98",
    "arisaka-38",
    "借鉴闭锁"
   ],
   [
    "arisaka-38",
    "type-99-arisa",
    "口径升级"
   ]
  ]
 },
 {
  "id": "browning",
  "name": "勃朗宁谱系",
  "en": "Browning Line",
  "color": "#8f3b2f",
  "summary": "M1911 → Hi-Power，BAR → M1919 → M2：勃朗宁把短后坐、导气和闭锁做成多条并行的工业线。",
  "nodes": [
   "m1911",
   "hi-power",
   "bar-m1918",
   "m1919",
   "m2"
  ],
  "edges": [
   [
    "m1911",
    "hi-power",
    "高容量改进"
   ],
   [
    "bar-m1918",
    "m1919",
    "气冷化"
   ],
   [
    "m1919",
    "m2",
    "放大到 .50"
   ]
  ]
 },
 {
  "id": "kalashnikov",
  "name": "卡拉什尼科夫谱系",
  "en": "Kalashnikov Line",
  "color": "#7d8b74",
  "summary": "AK-47 → AKM → AK-74；中国 56 式 → 81 式；以及个人工程师把 AK 放大到 .50 BMG 的 AK-50。",
  "nodes": [
   "ak47",
   "akm",
   "ak74",
   "type56",
   "type81",
   "ak50",
   "saiga12"
  ],
  "edges": [
   [
    "ak47",
    "akm",
    "冲压机匣"
   ],
   [
    "akm",
    "ak74",
    "小口径"
   ],
   [
    "ak47",
    "type56",
    "中国仿制"
   ],
   [
    "type56",
    "type81",
    "中国改进"
   ],
   [
    "ak47",
    "ak50",
    "个人工程师放大"
   ],
   [
    "ak47",
    "saiga12",
    "霰弹化"
   ]
  ]
 },
 {
  "id": "stoner",
  "name": "斯通纳/AR 谱系",
  "en": "Stoner / AR Line",
  "color": "#5f7f8f",
  "summary": "AR-10 → AR-15/M16 → M4：铝合金机匣、直接气吹、模块化，成为西方常用的步枪架构。",
  "nodes": [
   "ar10",
   "m16",
   "m4-carbine"
  ],
  "edges": [
   [
    "ar10",
    "m16",
    "缩小到 5.56"
   ],
   [
    "m16",
    "m4-carbine",
    "缩短枪管"
   ]
  ]
 },
 {
  "id": "maxim",
  "name": "后坐自动谱系",
  "en": "Recoil Line",
  "color": "#9b6b3f",
  "summary": "马克沁 → M1919 → M2；马克沁 → MG34 → MG42：后坐自动原理从水冷重机枪走到通用机枪。",
  "nodes": [
   "maxim-gun",
   "m1919",
   "m2",
   "mg34",
   "mg42"
  ],
  "edges": [
   [
    "maxim-gun",
    "m1919",
    "气冷化"
   ],
   [
    "m1919",
    "m2",
    "放大到 .50"
   ],
   [
    "maxim-gun",
    "mg34",
    "通用机枪"
   ],
   [
    "mg34",
    "mg42",
    "冲压化/高射速"
   ]
  ]
 },
 {
  "id": "smg",
  "name": "冲锋枪谱系",
  "en": "Submachine Gun Line",
  "color": "#a05a45",
  "summary": "MP18 → MP40 → Sten → M3；汤普森 → M3；PPSh-41 → PPS-43。冲锋枪在两次大战之间分叉成“精密”和“冲压”两条路。",
  "nodes": [
   "mp18",
   "mp40",
   "sten",
   "m3-grease-gun",
   "thompson",
   "ppsh41",
   "pps43"
  ],
  "edges": [
   [
    "mp18",
    "mp40",
    "德国改进"
   ],
   [
    "mp40",
    "sten",
    "英国简化"
   ],
   [
    "sten",
    "m3-grease-gun",
    "美国冲压"
   ],
   [
    "thompson",
    "m3-grease-gun",
    "美国替代"
   ],
   [
    "ppsh41",
    "pps43",
    "苏联简化"
   ]
  ]
 },
 {
  "id": "garand",
  "name": "加兰德/半自动谱系",
  "en": "Garand Line",
  "color": "#7f6f4f",
  "summary": "M1 Garand → M14；SVT-40 → SKS。半自动步枪在二战后被突击步枪取代，但导气式原理延续下来。",
  "nodes": [
   "m1-garand",
   "m14",
   "svt40",
   "sks"
  ],
  "edges": [
   [
    "m1-garand",
    "m14",
    "7.62 NATO/弹匣"
   ],
   [
    "svt40",
    "sks",
    "苏联半自动"
   ]
  ]
 },
 {
  "id": "lever",
  "name": "杠杆连发谱系",
  "en": "Lever Line",
  "color": "#9a7b4f",
  "summary": "火山 → 亨利 1860 → 温彻斯特 1873；斯宾塞是并行的军用杠杆线。",
  "nodes": [
   "volcanic-pistol",
   "henry-1860",
   "winchester-1873",
   "spencer-rifle"
  ],
  "edges": [
   [
    "volcanic-pistol",
    "henry-1860",
    "管状弹仓"
   ],
   [
    "henry-1860",
    "winchester-1873",
    "钢机匣/中心发火"
   ]
  ]
 },
 {
  "id": "revolver",
  "name": "转轮谱系",
  "en": "Revolver Line",
  "color": "#8a6a5a",
  "summary": "柯尔特 1851 → 雷明顿 1858 → 史密斯韦森 3 号；勒马特是复合转轮的旁支。",
  "nodes": [
   "colt-navy-1851",
   "remington-1858",
   "sw-no3",
   "lemat-revolver"
  ],
  "edges": [
   [
    "colt-navy-1851",
    "remington-1858",
    "封闭机匣"
   ],
   [
    "remington-1858",
    "sw-no3",
    "中心发火/折开"
   ]
  ]
 },
 {
  "id": "precision",
  "name": "精确射击谱系",
  "en": "Precision Line",
  "color": "#6f7f8f",
  "summary": "M40 → M24；M82 → QBU-10；SVD、AWM、CheyTac M200 是并行的精确射手/反器材路线。",
  "nodes": [
   "m40",
   "m24",
   "m82",
   "qbu10",
   "svd",
   "awm",
   "cheytac-m200",
   "serbu-bfg50"
  ],
  "edges": [
   [
    "m40",
    "m24",
    "美军狙击系统"
   ],
   [
    "m82",
    "qbu10",
    "中国反器材"
   ]
  ]
 },
 {
  "id": "bullpup",
  "name": "无托布局对照",
  "en": "Bullpup Layout",
  "color": "#7a7f6a",
  "summary": "FAMAS、AUG、QBZ-95 不是同一条血缘，而是同一布局思路的三国答案：把弹膛移到握把后方，缩短全枪。",
  "nodes": [
   "famas",
   "aug",
   "qbz95"
  ],
  "edges": []
 },
 {
  "id": "individual",
  "name": "个人工程师与小作坊",
  "en": "Individual & Workshop",
  "color": "#b07a4a",
  "summary": "AK-50（Brandon Herrera）、Gyrojet（Mainhardt）、Dardick、Jackhammer、Kolibri、BFG-50、CheyTac M200：这些不是国家制式，而是个人/小公司用低成本设计挑战大系统的样本。",
  "nodes": [
   "ak50",
   "gyrojet",
   "dardick",
   "jackhammer",
   "kolibri",
   "serbu-bfg50",
   "cheytac-m200",
   "uzi",
   "mac10",
   "suomi-kp31",
   "lahti-l39"
  ],
  "edges": [
   [
    "ak47",
    "ak50",
    "个人放大"
   ],
   [
    "uzi",
    "mac10",
    "紧凑化"
   ]
  ]
 }
];
