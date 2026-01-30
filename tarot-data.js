const tarotData = {
    majorArcana: [
        {
            id: 0,
            name: "愚者",
            nameEn: "The Fool",
            keywords: ["新的开始", "冒险", "天真", "自由", "潜力"],
            upright: {
                meaning: "新的开始、冒险、天真、自由、潜力、自发性、乐观",
                advice: "现在是开始新冒险的好时机，相信你的直觉，不要害怕未知"
            },
            reversed: {
                meaning: "鲁莽、冒险、不负责任、愚蠢、轻率、缺乏计划",
                advice: "需要更加谨慎，避免冲动行事，三思而后行"
            },
            element: "风",
            number: 0
        },
        {
            id: 1,
            name: "魔术师",
            nameEn: "The Magician",
            keywords: ["创造力", "技能", "意志力", "行动", "专注"],
            upright: {
                meaning: "创造力、技能、意志力、行动、专注、实现目标、能力",
                advice: "你拥有实现目标所需的所有资源和能力，现在开始行动吧"
            },
            reversed: {
                meaning: "欺骗、操纵、缺乏技能、意志薄弱、无能",
                advice: "需要提升自己的技能，避免欺骗他人，诚实地面对自己的能力"
            },
            element: "水星",
            number: 1
        },
        {
            id: 2,
            name: "女祭司",
            nameEn: "The High Priestess",
            keywords: ["直觉", "神秘", "潜意识", "智慧", "内在知识"],
            upright: {
                meaning: "直觉、神秘、潜意识、智慧、内在知识、灵性、秘密",
                advice: "倾听你的内心声音，相信你的直觉，探索你的内在智慧"
            },
            reversed: {
                meaning: "忽视直觉、压抑情感、表面化、缺乏洞察力",
                advice: "不要忽视你的直觉，需要深入探索自己的内心世界"
            },
            element: "月亮",
            number: 2
        },
        {
            id: 3,
            name: "女皇",
            nameEn: "The Empress",
            keywords: ["丰饶", "母性", "创造力", "自然", "养育"],
            upright: {
                meaning: "丰饶、母性、创造力、自然、养育、美丽、繁荣",
                advice: "拥抱你的创造力，享受生活的美好，照顾好自己和他人"
            },
            reversed: {
                meaning: "依赖、缺乏创造力、阻碍、不和谐、空虚",
                advice: "需要培养自己的创造力，避免过度依赖他人"
            },
            element: "金星",
            number: 3
        },
        {
            id: 4,
            name: "皇帝",
            nameEn: "The Emperor",
            keywords: ["权威", "结构", "控制", "父亲", "稳定"],
            upright: {
                meaning: "权威、结构、控制、父亲、稳定、领导力、组织",
                advice: "建立秩序和结构，承担责任，展现你的领导力"
            },
            reversed: {
                meaning: "专制、缺乏纪律、混乱、控制欲、固执",
                advice: "需要平衡权威与灵活性，避免过度控制"
            },
            element: "白羊座",
            number: 4
        },
        {
            id: 5,
            name: "教皇",
            nameEn: "The Hierophant",
            keywords: ["传统", "智慧", "精神指导", "信仰", "学习"],
            upright: {
                meaning: "传统、智慧、精神指导、信仰、学习、机构、从众",
                advice: "寻求导师的指导，学习传统智慧，尊重既定的价值观"
            },
            reversed: {
                meaning: "反叛、非传统、新的信念、自由思考、打破规则",
                advice: "不要害怕质疑传统，寻找属于自己的道路"
            },
            element: "金牛座",
            number: 5
        },
        {
            id: 6,
            name: "恋人",
            nameEn: "The Lovers",
            keywords: ["爱情", "选择", "和谐", "关系", "价值观"],
            upright: {
                meaning: "爱情、选择、和谐、关系、价值观、伙伴关系、决定",
                advice: "做出重要的选择，珍惜你的关系，遵循你的价值观"
            },
            reversed: {
                meaning: "不和谐、分离、错误的选择、诱惑、缺乏承诺",
                advice: "需要重新评估你的选择和关系，确保它们符合你的真实价值观"
            },
            element: "双子座",
            number: 6
        },
        {
            id: 7,
            name: "战车",
            nameEn: "The Chariot",
            keywords: ["胜利", "意志力", "决心", "控制", "行动"],
            upright: {
                meaning: "胜利、意志力、决心、控制、行动、成功、自律",
                advice: "保持专注和决心，克服障碍，朝着目标前进"
            },
            reversed: {
                meaning: "失控、缺乏方向、失败、攻击性、冲动",
                advice: "需要重新评估你的方向，控制你的情绪和冲动"
            },
            element: "巨蟹座",
            number: 7
        },
        {
            id: 8,
            name: "力量",
            nameEn: "Strength",
            keywords: ["勇气", "耐心", "同情心", "内在力量", "控制"],
            upright: {
                meaning: "勇气、耐心、同情心、内在力量、控制、韧性、温和",
                advice: "用内在力量和耐心面对挑战，以同情心对待自己和他人"
            },
            reversed: {
                meaning: "软弱、自我怀疑、缺乏纪律、恐惧、不安全感",
                advice: "需要培养内在力量，克服自我怀疑和恐惧"
            },
            element: "狮子座",
            number: 8
        },
        {
            id: 9,
            name: "隐士",
            nameEn: "The Hermit",
            keywords: ["内省", "孤独", "智慧", "寻求", "指引"],
            upright: {
                meaning: "内省、孤独、智慧、寻求、指引、反思、内在成长",
                advice: "花时间独处反思，寻求内在的智慧和答案"
            },
            reversed: {
                meaning: "孤独、孤立、迷失、拒绝建议、固执",
                advice: "不要过度孤立自己，寻求他人的建议和支持"
            },
            element: "处女座",
            number: 9
        },
        {
            id: 10,
            name: "命运之轮",
            nameEn: "Wheel of Fortune",
            keywords: ["命运", "变化", "周期", "转折点", "运气"],
            upright: {
                meaning: "命运、变化、周期、转折点、运气、好时机、命运",
                advice: "接受生活的变化，相信命运的安排，抓住机遇"
            },
            reversed: {
                meaning: "厄运、抗拒变化、坏时机、失控、循环",
                advice: "学会适应变化，不要抗拒命运的安排"
            },
            element: "木星",
            number: 10
        },
        {
            id: 11,
            name: "正义",
            nameEn: "Justice",
            keywords: ["正义", "公平", "真理", "因果", "平衡"],
            upright: {
                meaning: "正义、公平、真理、因果、平衡、法律、责任",
                advice: "做出公正的决定，对自己的行为负责，寻求真相"
            },
            reversed: {
                meaning: "不公正、缺乏责任、不诚实、偏见、失衡",
                advice: "需要反思你的行为，确保公平和正义"
            },
            element: "天秤座",
            number: 11
        },
        {
            id: 12,
            name: "倒吊人",
            nameEn: "The Hanged Man",
            keywords: ["牺牲", "等待", "新视角", "放下", "暂停"],
            upright: {
                meaning: "牺牲、等待、新视角、放下、暂停、反思、接受",
                advice: "学会等待和放下，从新的角度看待问题"
            },
            reversed: {
                meaning: "停滞、拒绝牺牲、拖延、无谓的牺牲",
                advice: "不要无谓地等待，需要采取行动或改变你的方法"
            },
            element: "海王星",
            number: 12
        },
        {
            id: 13,
            name: "死神",
            nameEn: "Death",
            keywords: ["结束", "转变", "重生", "放手", "过渡"],
            upright: {
                meaning: "结束、转变、重生、放手、过渡、新的开始、改变",
                advice: "接受结束，拥抱转变，为新的开始做好准备"
            },
            reversed: {
                meaning: "抗拒改变、停滞、无法放手、恐惧改变",
                advice: "不要害怕改变，学会放手过去，迎接新的开始"
            },
            element: "天蝎座",
            number: 13
        },
        {
            id: 14,
            name: "节制",
            nameEn: "Temperance",
            keywords: ["平衡", "和谐", "耐心", "适度", "融合"],
            upright: {
                meaning: "平衡、和谐、耐心、适度、融合、自我控制、平静",
                advice: "在生活中寻求平衡，保持耐心和适度"
            },
            reversed: {
                meaning: "失衡、过度、缺乏耐心、不和谐、冲突",
                advice: "需要重新平衡你的生活，避免极端行为"
            },
            element: "射手座",
            number: 14
        },
        {
            id: 15,
            name: "恶魔",
            nameEn: "The Devil",
            keywords: ["束缚", "成瘾", "物质主义", "诱惑", "控制"],
            upright: {
                meaning: "束缚、成瘾、物质主义、诱惑、控制、依赖、欲望",
                advice: "认识到你的束缚和成瘾，努力打破枷锁"
            },
            reversed: {
                meaning: "解放、打破束缚、克服成瘾、觉醒、自由",
                advice: "这是摆脱束缚和成瘾的好时机，追求真正的自由"
            },
            element: "摩羯座",
            number: 15
        },
        {
            id: 16,
            name: "高塔",
            nameEn: "The Tower",
            keywords: ["突变", "灾难", "觉醒", "破坏", "启示"],
            upright: {
                meaning: "突变、灾难、觉醒、破坏、启示、混乱、转变",
                advice: "接受突然的变化，这可能是必要的觉醒和转变"
            },
            reversed: {
                meaning: "避免灾难、延迟的痛苦、恐惧改变、抗拒",
                advice: "不要抗拒必要的改变，虽然痛苦但可能是有益的"
            },
            element: "火星",
            number: 16
        },
        {
            id: 17,
            name: "星星",
            nameEn: "The Star",
            keywords: ["希望", "灵感", "和平", "更新", "指引"],
            upright: {
                meaning: "希望、灵感、和平、更新、指引、治愈、乐观",
                advice: "保持希望和乐观，相信未来会更好"
            },
            reversed: {
                meaning: "绝望、缺乏信心、消极、失望、怀疑",
                advice: "不要失去希望，即使在困难时期也要保持信心"
            },
            element: "水瓶座",
            number: 17
        },
        {
            id: 18,
            name: "月亮",
            nameEn: "The Moon",
            keywords: ["幻觉", "恐惧", "焦虑", "直觉", "潜意识"],
            upright: {
                meaning: "幻觉、恐惧、焦虑、直觉、潜意识、不确定性、隐藏",
                advice: "相信你的直觉，面对你的恐惧，探索你的潜意识"
            },
            reversed: {
                meaning: "揭示真相、释放恐惧、清晰、克服焦虑",
                advice: "真相即将被揭示，释放你的恐惧和焦虑"
            },
            element: "双鱼座",
            number: 18
        },
        {
            id: 19,
            name: "太阳",
            nameEn: "The Sun",
            keywords: ["成功", "快乐", "积极", "活力", "清晰"],
            upright: {
                meaning: "成功、快乐、积极、活力、清晰、乐观、成就",
                advice: "享受成功和快乐，保持积极的心态"
            },
            reversed: {
                meaning: "暂时的挫折、过度乐观、缺乏清晰、内部冲突",
                advice: "即使遇到挫折也要保持积极，不要过度乐观"
            },
            element: "太阳",
            number: 19
        },
        {
            id: 20,
            name: "审判",
            nameEn: "Judgement",
            keywords: ["觉醒", "重生", "决定", "召唤", "救赎"],
            upright: {
                meaning: "觉醒、重生、决定、召唤、救赎、评价、转变",
                advice: "面对你的过去，做出重要的决定，迎接新的开始"
            },
            reversed: {
                meaning: "自我怀疑、拒绝召唤、忽视教训、缺乏觉醒",
                advice: "不要忽视生活的召唤，勇敢面对你的过去"
            },
            element: "冥王星",
            number: 20
        },
        {
            id: 21,
            name: "世界",
            nameEn: "The World",
            keywords: ["完成", "成就", "整合", "旅行", "圆满"],
            upright: {
                meaning: "完成、成就、整合、旅行、圆满、成功、满足",
                advice: "庆祝你的成就，享受圆满的感觉，准备迎接新的旅程"
            },
            reversed: {
                meaning: "未完成、缺乏完成、停滞、不完整、延迟",
                advice: "需要完成未竟的事业，不要满足于不完整的结果"
            },
            element: "土星",
            number: 21
        }
    ],
    minorArcana: {
        wands: [
            {
                id: 22,
                name: "权杖王牌",
                nameEn: "Ace of Wands",
                suit: "wands",
                element: "火",
                keywords: ["新的开始", "灵感", "创造力", "行动"],
                upright: {
                    meaning: "新的开始、灵感、创造力、行动、热情、机会",
                    advice: "抓住新的机会，用热情和创造力开始新的项目"
                },
                reversed: {
                    meaning: "延误、缺乏动力、缺乏方向、挫折",
                    advice: "需要找到你的动力和方向，不要让挫折阻止你"
                },
                number: 1
            },
            {
                id: 23,
                name: "权杖二",
                nameEn: "Two of Wands",
                suit: "wands",
                element: "火",
                keywords: ["规划", "决定", "发现", "未来"],
                upright: {
                    meaning: "规划、决定、发现、未来、探索、选择",
                    advice: "为未来做好规划，做出明智的决定"
                },
                reversed: {
                    meaning: "恐惧未知、缺乏计划、犹豫不决、停滞",
                    advice: "不要害怕未知，制定计划并采取行动"
                },
                number: 2
            },
            {
                id: 24,
                name: "权杖三",
                nameEn: "Three of Wands",
                suit: "wands",
                element: "火",
                keywords: ["扩张", "远见", "进展", "合作"],
                upright: {
                    meaning: "扩张、远见、进展、合作、展望、等待结果",
                    advice: "保持远见，期待你的努力带来的成果"
                },
                reversed: {
                    meaning: "延迟、挫折、缺乏进展、失望",
                    advice: "耐心等待，不要因为延迟而放弃"
                },
                number: 3
            },
            {
                id: 25,
                name: "权杖四",
                nameEn: "Four of Wands",
                suit: "wands",
                element: "火",
                keywords: ["庆祝", "和谐", "稳定", "家"],
                upright: {
                    meaning: "庆祝、和谐、稳定、家、团聚、成就",
                    advice: "庆祝你的成就，享受和谐与稳定"
                },
                reversed: {
                    meaning: "缺乏和谐、不稳定、过渡、冲突",
                    advice: "努力恢复和谐，度过过渡期"
                },
                number: 4
            },
            {
                id: 26,
                name: "权杖五",
                nameEn: "Five of Wands",
                suit: "wands",
                element: "火",
                keywords: ["冲突", "竞争", "挣扎", "分歧"],
                upright: {
                    meaning: "冲突、竞争、挣扎、分歧、挑战、对抗",
                    advice: "面对冲突和竞争，坚持你的立场"
                },
                reversed: {
                    meaning: "避免冲突、妥协、放下、内部冲突",
                    advice: "学会妥协，避免不必要的冲突"
                },
                number: 5
            },
            {
                id: 27,
                name: "权杖六",
                nameEn: "Six of Wands",
                suit: "wands",
                element: "火",
                keywords: ["胜利", "成功", "骄傲", "认可"],
                upright: {
                    meaning: "胜利、成功、骄傲、认可、成就、领导力",
                    advice: "享受你的成功和认可，保持谦逊"
                },
                reversed: {
                    meaning: "虚假的成功、傲慢、缺乏自信、失败",
                    advice: "不要傲慢，保持谦逊和自信"
                },
                number: 6
            },
            {
                id: 28,
                name: "权杖七",
                nameEn: "Seven of Wands",
                suit: "wands",
                element: "火",
                keywords: ["防御", "挑战", "坚持", "勇气"],
                upright: {
                    meaning: "防御、挑战、坚持、勇气、保护、立场",
                    advice: "坚守你的立场，勇敢面对挑战"
                },
                reversed: {
                    meaning: "感到不知所措、放弃、防御不足、缺乏自信",
                    advice: "不要放弃，增强你的防御和信心"
                },
                number: 7
            },
            {
                id: 29,
                name: "权杖八",
                nameEn: "Eight of Wands",
                suit: "wands",
                element: "火",
                keywords: ["速度", "行动", "进展", "旅行"],
                upright: {
                    meaning: "速度、行动、进展、旅行、快速、消息",
                    advice: "快速行动，抓住机会，期待好消息"
                },
                reversed: {
                    meaning: "延误、挫折、缺乏进展、焦虑",
                    advice: "不要因为延误而焦虑，保持耐心"
                },
                number: 8
            },
            {
                id: 30,
                name: "权杖九",
                nameEn: "Nine of Wands",
                suit: "wands",
                element: "火",
                keywords: ["韧性", "坚持", "准备", "警惕"],
                upright: {
                    meaning: "韧性、坚持、准备、警惕、力量、毅力",
                    advice: "保持韧性，你已经接近成功了"
                },
                reversed: {
                    meaning: "疲惫、缺乏信心、脆弱、放弃",
                    advice: "不要放弃，你比想象中更强大"
                },
                number: 9
            },
            {
                id: 31,
                name: "权杖十",
                nameEn: "Ten of Wands",
                suit: "wands",
                element: "火",
                keywords: ["负担", "责任", "压力", "过度"],
                upright: {
                    meaning: "负担、责任、压力、过度、劳累、努力",
                    advice: "学会分担负担，不要承担太多责任"
                },
                reversed: {
                    meaning: "释放负担、授权、寻求帮助、解脱",
                    advice: "寻求帮助，释放不必要的负担"
                },
                number: 10
            },
            {
                id: 32,
                name: "权杖侍从",
                nameEn: "Page of Wands",
                suit: "wands",
                element: "火",
                keywords: ["热情", "探索", "消息", "创意"],
                upright: {
                    meaning: "热情、探索、消息、创意、新想法、活力",
                    advice: "保持热情，探索新的可能性"
                },
                reversed: {
                    meaning: "缺乏热情、拖延、无聊、缺乏创意",
                    advice: "重新点燃你的热情，寻找新的灵感"
                },
                number: 11
            },
            {
                id: 33,
                name: "权杖骑士",
                nameEn: "Knight of Wands",
                suit: "wands",
                element: "火",
                keywords: ["行动", "冒险", "冲动", "热情"],
                upright: {
                    meaning: "行动、冒险、冲动、热情、快速、能量",
                    advice: "勇敢行动，追求你的冒险"
                },
                reversed: {
                    meaning: "鲁莽、缺乏方向、冲动、不耐烦",
                    advice: "控制你的冲动，确保有明确的方向"
                },
                number: 12
            },
            {
                id: 34,
                name: "权杖王后",
                nameEn: "Queen of Wands",
                suit: "wands",
                element: "火",
                keywords: ["自信", "魅力", "领导力", "热情"],
                upright: {
                    meaning: "自信、魅力、领导力、热情、创造力、独立",
                    advice: "展现你的自信和领导力，用热情感染他人"
                },
                reversed: {
                    meaning: "自我中心、控制欲、缺乏自信、嫉妒",
                    advice: "保持自信但不要自我中心"
                },
                number: 13
            },
            {
                id: 35,
                name: "权杖国王",
                nameEn: "King of Wands",
                suit: "wands",
                element: "火",
                keywords: ["领导力", "愿景", "行动", "权威"],
                upright: {
                    meaning: "领导力、愿景、行动、权威、创造力、魅力",
                    advice: "发挥你的领导力，实现你的愿景"
                },
                reversed: {
                    meaning: "专制、冲动、傲慢、缺乏远见",
                    advice: "避免专制，保持谦逊和远见"
                },
                number: 14
            }
        ],
        cups: [
            {
                id: 36,
                name: "圣杯王牌",
                nameEn: "Ace of Cups",
                suit: "cups",
                element: "水",
                keywords: ["新的情感", "爱", "直觉", "灵感"],
                upright: {
                    meaning: "新的情感、爱、直觉、灵感、治愈、精神",
                    advice: "敞开心扉，接受新的情感和灵感"
                },
                reversed: {
                    meaning: "情感阻塞、缺乏爱、压抑情感、空虚",
                    advice: "不要压抑你的情感，学会表达和释放"
                },
                number: 1
            },
            {
                id: 37,
                name: "圣杯二",
                nameEn: "Two of Cups",
                suit: "cups",
                element: "水",
                keywords: ["关系", "爱", "和谐", "合作"],
                upright: {
                    meaning: "关系、爱、和谐、合作、伙伴关系、连接",
                    advice: "珍惜你的关系，与他人建立和谐的联系"
                },
                reversed: {
                    meaning: "关系破裂、不和谐、缺乏信任、分离",
                    advice: "努力修复关系，重建信任和和谐"
                },
                number: 2
            },
            {
                id: 38,
                name: "圣杯三",
                nameEn: "Three of Cups",
                suit: "cups",
                element: "水",
                keywords: ["庆祝", "友谊", "快乐", "社交"],
                upright: {
                    meaning: "庆祝、友谊、快乐、社交、团聚、喜悦",
                    advice: "与朋友一起庆祝，享受社交的快乐"
                },
                reversed: {
                    meaning: "过度放纵、社交孤立、缺乏庆祝、孤独",
                    advice: "不要过度放纵，但也要享受社交的乐趣"
                },
                number: 3
            },
            {
                id: 39,
                name: "圣杯四",
                nameEn: "Four of Cups",
                suit: "cups",
                element: "水",
                keywords: ["不满", "反思", "冷漠", "机会"],
                upright: {
                    meaning: "不满、反思、冷漠、机会、内省、厌倦",
                    advice: "花时间反思，但不要错过机会"
                },
                reversed: {
                    meaning: "觉醒、新的机会、重新参与、感恩",
                    advice: "重新参与生活，感恩你所拥有的"
                },
                number: 4
            },
            {
                id: 40,
                name: "圣杯五",
                nameEn: "Five of Cups",
                suit: "cups",
                element: "水",
                keywords: ["失落", "悲伤", "遗憾", "接受"],
                upright: {
                    meaning: "失落、悲伤、遗憾、接受、失望、哀悼",
                    advice: "接受失落，但不要忘记还有希望"
                },
                reversed: {
                    meaning: "接受现实、向前看、恢复、希望",
                    advice: "从失落中恢复，向前看"
                },
                number: 5
            },
            {
                id: 41,
                name: "圣杯六",
                nameEn: "Six of Cups",
                suit: "cups",
                element: "水",
                keywords: ["怀旧", "童年", "记忆", "纯真"],
                upright: {
                    meaning: "怀旧、童年、记忆、纯真、快乐回忆、重聚",
                    advice: "珍惜美好的回忆，但不要沉溺于过去"
                },
                reversed: {
                    meaning: "困在过去、无法前进、不成熟的依恋",
                    advice: "不要让过去阻碍你的未来"
                },
                number: 6
            },
            {
                id: 42,
                name: "圣杯七",
                nameEn: "Seven of Cups",
                suit: "cups",
                element: "水",
                keywords: ["选择", "幻想", "幻觉", "欲望"],
                upright: {
                    meaning: "选择、幻想、幻觉、欲望、可能性、困惑",
                    advice: "在众多选择中做出明智的决定，不要被幻想迷惑"
                },
                reversed: {
                    meaning: "清晰、做出选择、现实、专注",
                    advice: "保持清晰，专注于现实"
                },
                number: 7
            },
            {
                id: 43,
                name: "圣杯八",
                nameEn: "Eight of Cups",
                suit: "cups",
                element: "水",
                keywords: ["离开", "放弃", "寻求", "转变"],
                upright: {
                    meaning: "离开、放弃、寻求、转变、失望、前进",
                    advice: "勇敢地离开不再适合你的情况，寻求更好的"
                },
                reversed: {
                    meaning: "害怕离开、停滞、缺乏勇气、被困",
                    advice: "克服恐惧，勇敢地做出改变"
                },
                number: 8
            },
            {
                id: 44,
                name: "圣杯九",
                nameEn: "Nine of Cups",
                suit: "cups",
                element: "水",
                keywords: ["满足", "愿望", "幸福", "成功"],
                upright: {
                    meaning: "满足、愿望、幸福、成功、满足感、享受",
                    advice: "享受你的成功和幸福，感恩你所拥有的"
                },
                reversed: {
                    meaning: "不满足、贪婪、缺乏感恩、过度",
                    advice: "学会满足，不要贪婪"
                },
                number: 9
            },
            {
                id: 45,
                name: "圣杯十",
                nameEn: "Ten of Cups",
                suit: "cups",
                element: "水",
                keywords: ["和谐", "家庭", "幸福", "完成"],
                upright: {
                    meaning: "和谐、家庭、幸福、完成、满足、爱",
                    advice: "享受家庭的和谐与幸福，珍惜你的关系"
                },
                reversed: {
                    meaning: "家庭冲突、不和谐、破碎的关系、缺乏幸福",
                    advice: "努力修复家庭关系，恢复和谐"
                },
                number: 10
            },
            {
                id: 46,
                name: "圣杯侍从",
                nameEn: "Page of Cups",
                suit: "cups",
                element: "水",
                keywords: ["创造力", "直觉", "敏感", "消息"],
                upright: {
                    meaning: "创造力、直觉、敏感、消息、情感、艺术",
                    advice: "相信你的直觉和创造力，表达你的情感"
                },
                reversed: {
                    meaning: "情感不成熟、缺乏创造力、压抑情感",
                    advice: "培养你的创造力和情感表达"
                },
                number: 11
            },
            {
                id: 47,
                name: "圣杯骑士",
                nameEn: "Knight of Cups",
                suit: "cups",
                element: "水",
                keywords: ["浪漫", "情感", "魅力", "追求"],
                upright: {
                    meaning: "浪漫、情感、魅力、追求、理想主义、艺术",
                    advice: "追求你的浪漫理想，用情感打动他人"
                },
                reversed: {
                    meaning: "情绪化、不切实际、逃避现实、欺骗",
                    advice: "保持现实，不要过于情绪化"
                },
                number: 12
            },
            {
                id: 48,
                name: "圣杯王后",
                nameEn: "Queen of Cups",
                suit: "cups",
                element: "水",
                keywords: ["直觉", "同情心", "情感智慧", "治愈"],
                upright: {
                    meaning: "直觉、同情心、情感智慧、治愈、爱、理解",
                    advice: "用你的直觉和同情心帮助他人"
                },
                reversed: {
                    meaning: "情绪不稳定、缺乏同情心、依赖、不安全感",
                    advice: "培养情感稳定性和独立性"
                },
                number: 13
            },
            {
                id: 49,
                name: "圣杯国王",
                nameEn: "King of Cups",
                suit: "cups",
                element: "水",
                keywords: ["情感控制", "智慧", "平衡", "领导力"],
                upright: {
                    meaning: "情感控制、智慧、平衡、领导力、同情心、稳定",
                    advice: "保持情感的平衡和智慧，用领导力帮助他人"
                },
                reversed: {
                    meaning: "情绪不稳定、操纵、缺乏控制、不诚实",
                    advice: "学会控制你的情绪，避免操纵他人"
                },
                number: 14
            }
        ],
        swords: [
            {
                id: 50,
                name: "宝剑王牌",
                nameEn: "Ace of Swords",
                suit: "swords",
                element: "风",
                keywords: ["新的开始", "清晰", "真相", "力量"],
                upright: {
                    meaning: "新的开始、清晰、真相、力量、突破、决心",
                    advice: "追求真相，保持清晰的思维"
                },
                reversed: {
                    meaning: "混乱、缺乏清晰、失败、困惑",
                    advice: "寻求清晰，避免混乱和困惑"
                },
                number: 1
            },
            {
                id: 51,
                name: "宝剑二",
                nameEn: "Two of Swords",
                suit: "swords",
                element: "风",
                keywords: ["决策", "犹豫", "平衡", "选择"],
                upright: {
                    meaning: "决策、犹豫、平衡、选择、僵局、困境",
                    advice: "做出艰难的决定，打破僵局"
                },
                reversed: {
                    meaning: "信息过载、无法决定、混乱、压力",
                    advice: "整理你的思绪，做出决定"
                },
                number: 2
            },
            {
                id: 52,
                name: "宝剑三",
                nameEn: "Three of Swords",
                suit: "swords",
                element: "风",
                keywords: ["心碎", "悲伤", "痛苦", "失落"],
                upright: {
                    meaning: "心碎、悲伤、痛苦、失落、伤害、背叛",
                    advice: "接受痛苦，让它成为你成长的一部分"
                },
                reversed: {
                    meaning: "恢复、释放痛苦、继续前进、治愈",
                    advice: "从痛苦中恢复，继续前进"
                },
                number: 3
            },
            {
                id: 53,
                name: "宝剑四",
                nameEn: "Four of Swords",
                suit: "swords",
                element: "风",
                keywords: ["休息", "恢复", "反思", "和平"],
                upright: {
                    meaning: "休息、恢复、反思、和平、休息期、冥想",
                    advice: "花时间休息和恢复，反思你的处境"
                },
                reversed: {
                    meaning: "恢复期结束、准备行动、焦虑、不安",
                    advice: "休息期即将结束，准备行动"
                },
                number: 4
            },
            {
                id: 54,
                name: "宝剑五",
                nameEn: "Five of Swords",
                suit: "swords",
                element: "风",
                keywords: ["冲突", "失败", "背叛", "竞争"],
                upright: {
                    meaning: "冲突、失败、背叛、竞争、不道德、胜利",
                    advice: "避免不道德的行为，学会公平竞争"
                },
                reversed: {
                    meaning: "放下冲突、寻求和平、妥协、恢复",
                    advice: "放下冲突，寻求和平与和解"
                },
                number: 5
            },
            {
                id: 55,
                name: "宝剑六",
                nameEn: "Six of Swords",
                suit: "swords",
                element: "风",
                keywords: ["过渡", "离开", "旅行", "恢复"],
                upright: {
                    meaning: "过渡、离开、旅行、恢复、改变、平静",
                    advice: "接受过渡，向更好的地方移动"
                },
                reversed: {
                    meaning: "被困、无法前进、抵抗改变、困难",
                    advice: "不要抵抗改变，勇敢地向前移动"
                },
                number: 6
            },
            {
                id: 56,
                name: "宝剑七",
                nameEn: "Seven of Swords",
                suit: "swords",
                element: "风",
                keywords: ["欺骗", "策略", "逃避", "背叛"],
                upright: {
                    meaning: "欺骗、策略、逃避、背叛、不诚实、聪明",
                    advice: "避免欺骗和不诚实，用正当手段解决问题"
                },
                reversed: {
                    meaning: "被揭穿、承认错误、寻求帮助、诚实",
                    advice: "承认错误，寻求帮助和解决方案"
                },
                number: 7
            },
            {
                id: 57,
                name: "宝剑八",
                nameEn: "Eight of Swords",
                suit: "swords",
                element: "风",
                keywords: ["束缚", "限制", "恐惧", "无助"],
                upright: {
                    meaning: "束缚、限制、恐惧、无助、自我限制、困境",
                    advice: "认识到你的自我限制，打破心理枷锁"
                },
                reversed: {
                    meaning: "释放、打破限制、觉醒、自由",
                    advice: "打破你的限制，获得自由"
                },
                number: 8
            },
            {
                id: 58,
                name: "宝剑九",
                nameEn: "Nine of Swords",
                suit: "swords",
                element: "风",
                keywords: ["焦虑", "担忧", "噩梦", "恐惧"],
                upright: {
                    meaning: "焦虑、担忧、噩梦、恐惧、压力、失眠",
                    advice: "面对你的恐惧和焦虑，寻求帮助"
                },
                reversed: {
                    meaning: "恢复、释放焦虑、希望、清晰",
                    advice: "释放你的焦虑，希望即将到来"
                },
                number: 9
            },
            {
                id: 59,
                name: "宝剑十",
                nameEn: "Ten of Swords",
                suit: "swords",
                element: "风",
                keywords: ["结束", "背叛", "失败", "痛苦"],
                upright: {
                    meaning: "结束、背叛、失败、痛苦、谷底、新的开始",
                    advice: "接受结束，这是新的开始的前奏"
                },
                reversed: {
                    meaning: "恢复、避免最坏情况、希望、抵抗",
                    advice: "避免最坏的情况，保持希望"
                },
                number: 10
            },
            {
                id: 60,
                name: "宝剑侍从",
                nameEn: "Page of Swords",
                suit: "swords",
                element: "风",
                keywords: ["好奇心", "观察", "消息", "学习"],
                upright: {
                    meaning: "好奇心、观察、消息、学习、智力、调查",
                    advice: "保持好奇心，继续学习和探索"
                },
                reversed: {
                    meaning: "八卦、缺乏专注、肤浅、不诚实",
                    advice: "避免八卦，保持专注和诚实"
                },
                number: 11
            },
            {
                id: 61,
                name: "宝剑骑士",
                nameEn: "Knight of Swords",
                suit: "swords",
                element: "风",
                keywords: ["行动", "野心", "逻辑", "速度"],
                upright: {
                    meaning: "行动、野心、逻辑、速度、决心、直接",
                    advice: "用逻辑和决心追求你的目标"
                },
                reversed: {
                    meaning: "鲁莽、冲动、缺乏方向、攻击性",
                    advice: "控制你的冲动，确保有明确的方向"
                },
                number: 12
            },
            {
                id: 62,
                name: "宝剑王后",
                nameEn: "Queen of Swords",
                suit: "swords",
                element: "风",
                keywords: ["独立", "清晰", "智慧", "直接"],
                upright: {
                    meaning: "独立、清晰、智慧、直接、公正、边界",
                    advice: "保持独立和清晰，设立健康的边界"
                },
                reversed: {
                    meaning: "冷酷、批评、孤立、缺乏同情心",
                    advice: "不要过于冷酷，保持同情心"
                },
                number: 13
            },
            {
                id: 63,
                name: "宝剑国王",
                nameEn: "King of Swords",
                suit: "swords",
                element: "风",
                keywords: ["权威", "智力", "逻辑", "公正"],
                upright: {
                    meaning: "权威、智力、逻辑、公正、清晰、决策",
                    advice: "用你的智慧和逻辑做出公正的决定"
                },
                reversed: {
                    meaning: "滥用权力、操纵、缺乏逻辑、不公正",
                    advice: "避免滥用权力，保持公正和逻辑"
                },
                number: 14
            }
        ],
        pentacles: [
            {
                id: 64,
                name: "星币王牌",
                nameEn: "Ace of Pentacles",
                suit: "pentacles",
                element: "土",
                keywords: ["新的机会", "繁荣", "物质", "稳定"],
                upright: {
                    meaning: "新的机会、繁荣、物质、稳定、财富、成功",
                    advice: "抓住新的机会，追求物质和财务的稳定"
                },
                reversed: {
                    meaning: "错失机会、缺乏繁荣、不稳定、贪婪",
                    advice: "不要错失机会，避免贪婪"
                },
                number: 1
            },
            {
                id: 65,
                name: "星币二",
                nameEn: "Two of Pentacles",
                suit: "pentacles",
                element: "土",
                keywords: ["平衡", "适应", "灵活性", "多任务"],
                upright: {
                    meaning: "平衡、适应、灵活性、多任务、变化、管理",
                    advice: "学会平衡不同的责任，保持灵活性"
                },
                reversed: {
                    meaning: "失衡、压力、不堪重负、缺乏灵活性",
                    advice: "重新平衡你的生活，减轻压力"
                },
                number: 2
            },
            {
                id: 66,
                name: "星币三",
                nameEn: "Three of Pentacles",
                suit: "pentacles",
                element: "土",
                keywords: ["团队合作", "技能", "协作", "成就"],
                upright: {
                    meaning: "团队合作、技能、协作、成就、工作、学习",
                    advice: "与他人合作，发挥你的技能"
                },
                reversed: {
                    meaning: "缺乏合作、低质量、技能不足、冲突",
                    advice: "改进你的技能，学会与他人合作"
                },
                number: 3
            },
            {
                id: 67,
                name: "星币四",
                nameEn: "Four of Pentacles",
                suit: "pentacles",
                element: "土",
                keywords: ["控制", "稳定", "占有", "贪婪"],
                upright: {
                    meaning: "控制、稳定、占有、贪婪、保守、安全",
                    advice: "保持稳定，但不要过于控制或贪婪"
                },
                reversed: {
                    meaning: "慷慨、释放、分享、开放",
                    advice: "学会分享和释放，不要过于保守"
                },
                number: 4
            },
            {
                id: 68,
                name: "星币五",
                nameEn: "Five of Pentacles",
                suit: "pentacles",
                element: "土",
                keywords: ["贫困", "困难", "缺乏", "孤立"],
                upright: {
                    meaning: "贫困、困难、缺乏、孤立、失去、挣扎",
                    advice: "面对困难，寻求帮助和支持"
                },
                reversed: {
                    meaning: "恢复、找到支持、希望、改善",
                    advice: "寻找支持和希望，情况正在改善"
                },
                number: 5
            },
            {
                id: 69,
                name: "星币六",
                nameEn: "Six of Pentacles",
                suit: "pentacles",
                element: "土",
                keywords: ["慷慨", "慈善", "分享", "平衡"],
                upright: {
                    meaning: "慷慨、慈善、分享、平衡、给予、接受",
                    advice: "学会慷慨和分享，保持给予和接受的平衡"
                },
                reversed: {
                    meaning: "不平等、自私、债务、不公平",
                    advice: "避免自私和不公平，追求平衡"
                },
                number: 6
            },
            {
                id: 70,
                name: "星币七",
                nameEn: "Seven of Pentacles",
                suit: "pentacles",
                element: "土",
                keywords: ["耐心", "投资", "评估", "等待"],
                upright: {
                    meaning: "耐心、投资、评估、等待、成长、收获",
                    advice: "保持耐心，评估你的投资和努力"
                },
                reversed: {
                    meaning: "缺乏耐心、放弃、失望、不满足",
                    advice: "不要放弃，保持耐心和希望"
                },
                number: 7
            },
            {
                id: 71,
                name: "星币八",
                nameEn: "Eight of Pentacles",
                suit: "pentacles",
                element: "土",
                keywords: ["技能", "勤奋", "专注", "工匠精神"],
                upright: {
                    meaning: "技能、勤奋、专注、工匠精神、工作、质量",
                    advice: "专注于你的工作，不断提升你的技能"
                },
                reversed: {
                    meaning: "缺乏技能、懒惰、缺乏专注、低质量",
                    advice: "提升你的技能，保持专注和勤奋"
                },
                number: 8
            },
            {
                id: 72,
                name: "星币九",
                nameEn: "Nine of Pentacles",
                suit: "pentacles",
                element: "土",
                keywords: ["富足", "独立", "成功", "享受"],
                upright: {
                    meaning: "富足、独立、成功、享受、奢华、自信",
                    advice: "享受你的成功和独立，保持自信"
                },
                reversed: {
                    meaning: "过度消费、缺乏自信、依赖、不满足",
                    advice: "保持适度，避免过度消费"
                },
                number: 9
            },
            {
                id: 73,
                name: "星币十",
                nameEn: "Ten of Pentacles",
                suit: "pentacles",
                element: "土",
                keywords: ["财富", "家庭", "遗产", "稳定"],
                upright: {
                    meaning: "财富、家庭、遗产、稳定、繁荣、长期成功",
                    advice: "享受你的财富和家庭，为未来做好准备"
                },
                reversed: {
                    meaning: "家庭冲突、财务问题、不稳定、失去",
                    advice: "解决家庭和财务问题，恢复稳定"
                },
                number: 10
            },
            {
                id: 74,
                name: "星币侍从",
                nameEn: "Page of Pentacles",
                suit: "pentacles",
                element: "土",
                keywords: ["学习", "专注", "实用性", "消息"],
                upright: {
                    meaning: "学习、专注、实用性、消息、学生、勤奋",
                    advice: "保持专注和学习，追求实用的目标"
                },
                reversed: {
                    meaning: "缺乏专注、懒惰、不切实际、拖延",
                    advice: "提高专注力，避免拖延"
                },
                number: 11
            },
            {
                id: 75,
                name: "星币骑士",
                nameEn: "Knight of Pentacles",
                suit: "pentacles",
                element: "土",
                keywords: ["稳定", "勤奋", "可靠", "耐心"],
                upright: {
                    meaning: "稳定、勤奋、可靠、耐心、努力、坚持",
                    advice: "保持稳定和勤奋，坚持你的目标"
                },
                reversed: {
                    meaning: "固执、缺乏进展、懒惰、停滞",
                    advice: "不要过于固执，保持灵活性"
                },
                number: 12
            },
            {
                id: 76,
                name: "星币王后",
                nameEn: "Queen of Pentacles",
                suit: "pentacles",
                element: "土",
                keywords: ["养育", "实用", "富足", "关怀"],
                upright: {
                    meaning: "养育、实用、富足、关怀、家庭、慷慨",
                    advice: "用你的资源和能力关怀他人"
                },
                reversed: {
                    meaning: "自私、缺乏关怀、物质主义、不安全感",
                    advice: "不要过于物质主义，学会关怀他人"
                },
                number: 13
            },
            {
                id: 77,
                name: "星币国王",
                nameEn: "King of Pentacles",
                suit: "pentacles",
                element: "土",
                keywords: ["财富", "成功", "稳定", "领导力"],
                upright: {
                    meaning: "财富、成功、稳定、领导力、商业、繁荣",
                    advice: "用你的财富和成功帮助他人"
                },
                reversed: {
                    meaning: "贪婪、腐败、滥用权力、不稳定",
                    advice: "避免贪婪和腐败，保持正直"
                },
                number: 14
            }
        ]
    }
};

function getAllCards() {
    const allCards = [...tarotData.majorArcana];
    allCards.push(...tarotData.minorArcana.wands);
    allCards.push(...tarotData.minorArcana.cups);
    allCards.push(...tarotData.minorArcana.swords);
    allCards.push(...tarotData.minorArcana.pentacles);
    return allCards;
}

function getCardById(id) {
    const allCards = getAllCards();
    return allCards.find(card => card.id === id);
}
