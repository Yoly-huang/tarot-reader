const spreadSystem = {
    single: {
        name: "单张牌阵",
        nameEn: "Single Card Spread",
        description: "适合快速获得对问题的直接答案或指引",
        cardCount: 1,
        positions: [
            {
                name: "核心指引",
                nameEn: "Core Guidance",
                description: "针对你问题的核心答案和指引"
            }
        ]
    },
    three: {
        name: "三张牌阵",
        nameEn: "Three Card Spread",
        description: "探索问题的过去、现在和未来，了解事情的发展脉络",
        cardCount: 3,
        positions: [
            {
                name: "过去",
                nameEn: "Past",
                description: "影响当前情况的因素和过去的经历"
            },
            {
                name: "现在",
                nameEn: "Present",
                description: "当前的状况和正在发生的事情"
            },
            {
                name: "未来",
                nameEn: "Future",
                description: "可能的发展趋势和结果"
            }
        ]
    },
    celtic: {
        name: "凯尔特十字牌阵",
        nameEn: "Celtic Cross Spread",
        description: "最经典的塔罗牌阵之一，全面深入地分析复杂问题",
        cardCount: 10,
        positions: [
            {
                name: "现状",
                nameEn: "Present Situation",
                description: "当前的核心情况和问题"
            },
            {
                name: "挑战",
                nameEn: "Challenge",
                description: "你面临的挑战和障碍"
            },
            {
                name: "目标",
                nameEn: "Goal",
                description: "你希望达到的目标或潜意识中的期望"
            },
            {
                name: "过去",
                nameEn: "Past",
                description: "已经过去的影响当前情况的因素"
            },
            {
                name: "近期影响",
                nameEn: "Recent Past",
                description: "近期发生的事情对现状的影响"
            },
            {
                name: "未来影响",
                nameEn: "Near Future",
                description: "近期可能发生的事情"
            },
            {
                name: "自身态度",
                nameEn: "Your Attitude",
                description: "你对当前情况的态度和看法"
            },
            {
                name: "外部环境",
                nameEn: "External Environment",
                description: "周围环境和他人对你的影响"
            },
            {
                name: "希望与恐惧",
                nameEn: "Hopes and Fears",
                description: "你内心深处的希望和恐惧"
            },
            {
                name: "最终结果",
                nameEn: "Final Outcome",
                description: "如果按照当前趋势发展，最终可能的结果"
            }
        ]
    },
    love: {
        name: "爱情牌阵",
        nameEn: "Love Spread",
        description: "专门用于分析感情问题的牌阵，深入了解感情状况",
        cardCount: 5,
        positions: [
            {
                name: "你的感受",
                nameEn: "Your Feelings",
                description: "你对这段关系或感情的真实感受"
            },
            {
                name: "对方的感受",
                nameEn: "Their Feelings",
                description: "对方对这段关系或感情的感受"
            },
            {
                name: "关系现状",
                nameEn: "Relationship Status",
                description: "当前关系的真实状况"
            },
            {
                name: "关系挑战",
                nameEn: "Relationship Challenges",
                description: "关系中需要面对的挑战和问题"
            },
            {
                name: "关系展望",
                nameEn: "Relationship Outlook",
                description: "关系未来的发展趋势"
            }
        ]
    },
    career: {
        name: "事业牌阵",
        nameEn: "Career Spread",
        description: "专门用于分析工作和职业发展的牌阵",
        cardCount: 5,
        positions: [
            {
                name: "当前状况",
                nameEn: "Current Situation",
                description: "你当前的工作或职业状况"
            },
            {
                name: "你的优势",
                nameEn: "Your Strengths",
                description: "你在职业发展中的优势和资源"
            },
            {
                name: "面临的挑战",
                nameEn: "Challenges",
                description: "你在职业发展中需要面对的挑战"
            },
            {
                name: "发展机会",
                nameEn: "Opportunities",
                description: "你面临的职业发展机会"
            },
            {
                name: "未来展望",
                nameEn: "Future Outlook",
                description: "你职业发展的未来趋势和建议"
            }
        ]
    }
};

function getSpread(spreadType) {
    return spreadSystem[spreadType];
}

function getAllSpreads() {
    return Object.keys(spreadSystem).map(key => ({
        type: key,
        ...spreadSystem[key]
    }));
}

function createSpread(spreadType, cards) {
    const spread = getSpread(spreadType);
    if (!spread) {
        throw new Error(`Unknown spread type: ${spreadType}`);
    }

    if (cards.length !== spread.cardCount) {
        throw new Error(`Expected ${spread.cardCount} cards for ${spread.name}, got ${cards.length}`);
    }

    return {
        type: spreadType,
        name: spread.name,
        description: spread.description,
        cards: cards.map((card, index) => ({
            ...card,
            position: spread.positions[index],
            positionIndex: index
        }))
    };
}
