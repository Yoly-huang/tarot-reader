class TarotDeck {
    constructor() {
        this.cards = getAllCards();
    }

    shuffle() {
        for (let i = this.cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
        }
        return this;
    }

    draw(count) {
        if (count > this.cards.length) {
            throw new Error(`Cannot draw ${count} cards from deck with ${this.cards.length} cards`);
        }
        return this.cards.splice(0, count);
    }

    reset() {
        this.cards = getAllCards();
        return this;
    }
}

function shuffleDeck() {
    const deck = new TarotDeck();
    return deck.shuffle();
}

function drawCards(count) {
    const deck = new TarotDeck();
    deck.shuffle();
    return deck.draw(count);
}

function drawCardWithReversal() {
    const deck = new TarotDeck();
    deck.shuffle();
    const card = deck.draw(1)[0];
    const isReversed = Math.random() < 0.3;
    return {
        ...card,
        isReversed: isReversed
    };
}

function drawCardsWithReversal(count) {
    const deck = new TarotDeck();
    deck.shuffle();
    const cards = deck.draw(count);
    return cards.map(card => ({
        ...card,
        isReversed: Math.random() < 0.3
    }));
}

class TarotInterpreter {
    constructor() {
        this.elementalBalance = {
            fire: 0,
            water: 0,
            air: 0,
            earth: 0
        };
        this.majorArcanaCount = 0;
        this.minorArcanaCount = 0;
        this.reversedCount = 0;
        this.uprightCount = 0;
    }

    analyzeSpread(spreadData) {
        this.resetAnalysis();
        
        spreadData.cards.forEach(card => {
            this.analyzeCard(card);
        });

        return {
            elementalBalance: this.elementalBalance,
            majorArcanaCount: this.majorArcanaCount,
            minorArcanaCount: this.minorArcanaCount,
            reversedCount: this.reversedCount,
            uprightCount: this.uprightCount,
            overallTrend: this.determineOverallTrend(),
            dominantElement: this.getDominantElement(),
            arcanaBalance: this.getArcanaBalance()
        };
    }

    analyzeCard(card) {
        if (card.id <= 21) {
            this.majorArcanaCount++;
        } else {
            this.minorArcanaCount++;
        }

        if (card.isReversed) {
            this.reversedCount++;
        } else {
            this.uprightCount++;
        }

        if (card.element) {
            const element = this.mapElement(card.element);
            if (element) {
                this.elementalBalance[element]++;
            }
        }
    }

    mapElement(element) {
        const elementMap = {
            '火': 'fire',
            '水': 'water',
            '风': 'air',
            '土': 'earth',
            'fire': 'fire',
            'water': 'water',
            'air': 'air',
            'earth': 'earth',
            '白羊座': 'fire',
            '狮子座': 'fire',
            '射手座': 'fire',
            '巨蟹座': 'water',
            '天蝎座': 'water',
            '双鱼座': 'water',
            '双子座': 'air',
            '天秤座': 'air',
            '水瓶座': 'air',
            '金牛座': 'earth',
            '处女座': 'earth',
            '摩羯座': 'earth',
            '太阳': 'fire',
            '月亮': 'water',
            '水星': 'air',
            '金星': 'water',
            '火星': 'fire',
            '木星': 'fire',
            '土星': 'earth',
            '天王星': 'air',
            '海王星': 'water',
            '冥王星': 'earth'
        };
        return elementMap[element] || null;
    }

    resetAnalysis() {
        this.elementalBalance = {
            fire: 0,
            water: 0,
            air: 0,
            earth: 0
        };
        this.majorArcanaCount = 0;
        this.minorArcanaCount = 0;
        this.reversedCount = 0;
        this.uprightCount = 0;
    }

    determineOverallTrend() {
        const total = this.majorArcanaCount + this.minorArcanaCount;
        if (total === 0) return 'neutral';

        const majorRatio = this.majorArcanaCount / total;
        const reversedRatio = this.reversedCount / total;

        if (majorRatio > 0.5) {
            return 'major_influence';
        } else if (reversedRatio > 0.5) {
            return 'challenges';
        } else if (reversedRatio < 0.2) {
            return 'positive';
        } else {
            return 'balanced';
        }
    }

    getDominantElement() {
        const elements = this.elementalBalance;
        let dominant = null;
        let maxCount = 0;

        for (const [element, count] of Object.entries(elements)) {
            if (count > maxCount) {
                maxCount = count;
                dominant = element;
            }
        }

        return dominant;
    }

    getArcanaBalance() {
        const total = this.majorArcanaCount + this.minorArcanaCount;
        if (total === 0) return 'balanced';

        const majorRatio = this.majorArcanaCount / total;
        
        if (majorRatio > 0.6) {
            return 'major_dominant';
        } else if (majorRatio < 0.3) {
            return 'minor_dominant';
        } else {
            return 'balanced';
        }
    }
}

function interpretCard(card, position) {
    const meaning = card.isReversed ? card.reversed : card.upright;
    
    return {
        cardName: card.name,
        position: position.name,
        positionDescription: position.description,
        isReversed: card.isReversed,
        meaning: meaning.meaning,
        advice: meaning.advice,
        keywords: card.keywords,
        element: card.element,
        isMajorArcana: card.id <= 21
    };
}

function generateDetailedReport(question, spreadData, analysis) {
    const report = {
        question: question,
        spreadType: spreadData.type,
        spreadName: spreadData.name,
        analysis: analysis,
        cardInterpretations: spreadData.cards.map(card => 
            interpretCard(card, card.position)
        ),
        summary: generateSummary(analysis, spreadData),
        recommendations: generateRecommendations(analysis, spreadData),
        elementInterpretation: interpretElements(analysis),
        arcanaInterpretation: interpretArcana(analysis),
        combinedAnalysis: analyzeCardCombinations(spreadData.cards),
        thematicAnalysis: analyzeThemes(spreadData.cards),
        timelineAnalysis: analyzeTimeline(spreadData.cards)
    };

    return report;
}

function generateSummary(analysis, spreadData) {
    let summary = `根据${spreadData.name}的解读，`;
    
    switch (analysis.overallTrend) {
        case 'positive':
            summary += '整体趋势积极向上，大部分牌面显示正位，预示着良好的发展前景。';
            break;
        case 'challenges':
            summary += '目前面临一些挑战和阻碍，需要积极应对和调整。';
            break;
        case 'major_influence':
            summary += '大阿卡纳牌占主导地位，表明这是一个重要的转折点，受到命运力量的强烈影响。';
            break;
        case 'balanced':
            summary += '整体能量平衡，既有积极因素也有需要注意的地方。';
            break;
        default:
            summary += '情况较为复杂，需要综合考虑各方面的因素。';
    }

    // 添加更详细的总结
    if (spreadData.cards.length > 1) {
        const majorCards = spreadData.cards.filter(card => card.id <= 21);
        if (majorCards.length > 0) {
            summary += ` 牌阵中出现了${majorCards.length}张大阿卡纳牌，`;
            if (majorCards.length === 1) {
                summary += `其中"${majorCards[0].name}"代表了核心主题。`;
            } else {
                summary += '它们共同构成了主要的人生课题和挑战。';
            }
        }
    }

    return summary;
}

function generateRecommendations(analysis, spreadData) {
    const recommendations = [];

    if (analysis.dominantElement) {
        const elementAdvice = {
            fire: '建议保持热情和行动力，但要注意控制冲动，避免过于激进。在行动前制定清晰的计划，确保能量得到有效引导。',
            water: '建议关注情感需求，保持内心的敏感和直觉，但不要让情绪主导决策。平衡情感与理性，寻求内心的平静与清晰。',
            air: '建议加强理性思考，保持清晰的逻辑，但不要忽视情感因素。通过沟通和表达来解决问题，保持开放的心态接受新观念。',
            earth: '建议脚踏实地，注重实际效果，但也要保持一定的灵活性。建立稳固的基础，同时为可能的变化做好准备。'
        };
        recommendations.push(elementAdvice[analysis.dominantElement]);
    }

    if (analysis.reversedCount > analysis.uprightCount) {
        recommendations.push('逆位牌较多，表明可能存在一些内在阻碍或外部挑战，需要耐心和毅力来克服。建议反思当前的思维模式和行为方式，寻找突破点。');
    } else if (analysis.uprightCount > analysis.reversedCount) {
        recommendations.push('正位牌占主导，表明当前处于有利的发展阶段，建议抓住机会，积极行动，充分利用现有资源。');
    }

    if (analysis.majorArcanaCount > spreadData.cards.length / 2) {
        recommendations.push('大阿卡纳牌占主导，说明这是一个重要的生命阶段，需要认真对待每一个决定。关注个人成长和灵魂进化的课题。');
    }

    // 分析关键牌的建议
    const keyCards = spreadData.cards.filter(card => card.id <= 21 || card.keywords.includes('关键') || card.keywords.includes('重要'));
    keyCards.forEach(card => {
        const advice = card.isReversed ? card.reversed.advice : card.upright.advice;
        recommendations.push(`"${card.name}"提示：${advice}`);
    });

    return recommendations;
}

function interpretElements(analysis) {
    const interpretations = [];
    const elements = analysis.elementalBalance;
    const total = Object.values(elements).reduce((a, b) => a + b, 0);

    if (total === 0) return [];

    // 计算元素比例
    const elementRatios = {
        fire: elements.fire / total,
        water: elements.water / total,
        air: elements.air / total,
        earth: elements.earth / total
    };

    // 主要元素分析
    const sortedElements = Object.entries(elementRatios)
        .sort((a, b) => b[1] - a[1])
        .filter(([_, ratio]) => ratio > 0);

    if (sortedElements.length > 0) {
        const primaryElement = sortedElements[0][0];
        const elementInterpretations = {
            fire: '火元素占主导：充满激情和动力，行动力强，具有领导才能和创造力。适合采取主动，追求目标，但需要注意控制冲动和脾气，避免过度消耗能量。',
            water: '水元素占主导：情感丰富，直觉敏锐，富有同情心和创造力。适合从事需要情感投入和直觉的活动，但要注意不要被情绪左右，保持情感的平衡。',
            air: '风元素占主导：思维清晰，逻辑性强，善于沟通和表达。适合从事需要思考和交流的活动，但要注意不要过于理性而忽视情感因素，保持思维的灵活性。',
            earth: '土元素占主导：脚踏实地，务实稳重，注重实际效果和物质基础。适合从事需要耐心和毅力的活动，但要注意保持一定的灵活性，避免过于固执。'
        };
        interpretations.push(elementInterpretations[primaryElement]);

        // 次要元素分析
        if (sortedElements.length > 1 && sortedElements[1][1] > 0.2) {
            const secondaryElement = sortedElements[1][0];
            const secondaryInterpretations = {
                fire: '火元素作为辅助：增加行动力和热情，帮助实现目标。',
                water: '水元素作为辅助：增强情感连接和直觉能力，带来创造力。',
                air: '风元素作为辅助：提升思维能力和沟通技巧，促进理解。',
                earth: '土元素作为辅助：提供稳定性和实际支持，确保计划的可行性。'
            };
            interpretations.push(secondaryInterpretations[secondaryElement]);
        }
    }

    // 元素平衡分析
    const elementValues = Object.values(elements);
    const isBalanced = elementValues.every(value => value === 0 || (value / total) < 0.4);
    if (isBalanced && total > 0) {
        interpretations.push('元素分布较为均衡，各方面能量协调。这种平衡状态有利于全面发展，建议保持各方面的平衡，避免过度偏向某一元素。');
    }

    return interpretations;
}

function interpretArcana(analysis) {
    const interpretations = [];

    switch (analysis.arcanaBalance) {
        case 'major_dominant':
            interpretations.push('大阿卡纳牌占主导：这是一个重要的生命阶段，受到命运和宇宙力量的深刻影响。你的选择和行动将产生长远的影响，建议关注个人成长和灵魂进化的课题。大阿卡纳牌代表了人生的重大转变和灵性成长的机会。');
            break;
        case 'minor_dominant':
            interpretations.push('小阿卡纳牌占主导：关注日常生活中的具体事务和细节，通过实际行动来改善现状。这是一个专注于现实问题和日常挑战的时期，建议脚踏实地，注重细节，通过具体的行动来实现目标。');
            break;
        case 'balanced':
            interpretations.push('大小阿卡纳牌平衡：既有宏观的人生指引，也有具体的行动建议，需要兼顾长远目标和短期行动。这种平衡状态有利于全面发展，建议同时关注灵性成长和现实生活，将理想与实践相结合。');
            break;
    }

    return interpretations;
}

function analyzeCardCombinations(cards) {
    const combinations = [];
    
    // 分析相邻牌的关系
    for (let i = 0; i < cards.length - 1; i++) {
        const card1 = cards[i];
        const card2 = cards[i + 1];
        
        let combinationInterpretation = `"${card1.name}"与"${card2.name}"的组合：`;
        
        // 基于牌的类型和状态分析组合意义
        if (card1.id <= 21 && card2.id <= 21) {
            combinationInterpretation += '两张大阿卡纳牌的组合代表了重要的人生课题和精神成长的机会，它们共同揭示了当前生命阶段的核心主题。';
        } else if (card1.id <= 21 && card2.id > 21) {
            combinationInterpretation += '大阿卡纳牌与小阿卡纳牌的组合表明，精神层面的指引需要通过具体的行动来实现，理想与现实需要相结合。';
        } else {
            combinationInterpretation += '两张小阿卡纳牌的组合关注于具体的生活领域和日常挑战，它们共同提供了实际的行动建议。';
        }
        
        // 分析正逆位组合
        if (card1.isReversed && card2.isReversed) {
            combinationInterpretation += '两张牌均为逆位，表明当前可能面临多重挑战，需要反思和调整。';
        } else if (!card1.isReversed && !card2.isReversed) {
            combinationInterpretation += '两张牌均为正位，表明当前处于有利的发展阶段，能量流动顺畅。';
        } else {
            combinationInterpretation += '正逆位牌的组合表明当前处于转变期，既有挑战也有机遇，需要平衡和整合。';
        }
        
        combinations.push(combinationInterpretation);
    }
    
    // 分析整体牌组的能量
    if (cards.length > 2) {
        const uprightCount = cards.filter(card => !card.isReversed).length;
        const reversedCount = cards.filter(card => card.isReversed).length;
        const majorCount = cards.filter(card => card.id <= 21).length;
        
        let overallEnergy = '整体牌组能量分析：';
        
        if (uprightCount > reversedCount) {
            overallEnergy += '整体能量积极向上，虽然可能存在一些挑战，但总体趋势向好。';
        } else if (reversedCount > uprightCount) {
            overallEnergy += '整体能量较为压抑，需要面对和解决一些内在或外在的阻碍。';
        } else {
            overallEnergy += '整体能量平衡，既有积极因素也有需要注意的地方，需要保持平衡。';
        }
        
        if (majorCount > 0) {
            overallEnergy += ` 牌组中包含${majorCount}张大阿卡纳牌，表明当前阶段具有重要的精神意义和成长机会。`;
        }
        
        combinations.push(overallEnergy);
    }
    
    return combinations;
}

function analyzeThemes(cards) {
    const themes = [];
    
    // 分析牌组中的主题
    const keywords = [];
    cards.forEach(card => {
        if (card.keywords) {
            keywords.push(...card.keywords);
        }
    });
    
    // 统计关键词频率
    const keywordCount = {};
    keywords.forEach(keyword => {
        keywordCount[keyword] = (keywordCount[keyword] || 0) + 1;
    });
    
    // 找出主要主题
    const sortedKeywords = Object.entries(keywordCount)
        .sort((a, b) => b[1] - a[1])
        .filter(([_, count]) => count > 1);
    
    if (sortedKeywords.length > 0) {
        themes.push(`主要主题：${sortedKeywords.map(([keyword]) => keyword).join('、')}。这些主题在牌组中反复出现，是当前需要关注的核心问题。`);
    }
    
    // 分析情感基调
    const emotionalTone = analyzeEmotionalTone(cards);
    if (emotionalTone) {
        themes.push(emotionalTone);
    }
    
    // 分析行动建议
    const actionTheme = analyzeActionTheme(cards);
    if (actionTheme) {
        themes.push(actionTheme);
    }
    
    return themes;
}

function analyzeEmotionalTone(cards) {
    let positiveCount = 0;
    let negativeCount = 0;
    let neutralCount = 0;
    
    cards.forEach(card => {
        const meaning = card.isReversed ? card.reversed.meaning : card.upright.meaning;
        // 简单的情感倾向分析
        const positiveWords = ['成功', '希望', '喜悦', '爱', '和平', '繁荣', '成长', '机会'];
        const negativeWords = ['挑战', '困难', '冲突', '损失', '恐惧', '阻碍', '结束', '悲伤'];
        
        let isPositive = false;
        let isNegative = false;
        
        for (const word of positiveWords) {
            if (meaning.includes(word)) {
                isPositive = true;
                break;
            }
        }
        
        for (const word of negativeWords) {
            if (meaning.includes(word)) {
                isNegative = true;
                break;
            }
        }
        
        if (isPositive) positiveCount++;
        else if (isNegative) negativeCount++;
        else neutralCount++;
    });
    
    if (positiveCount > negativeCount) {
        return '情感基调积极：牌组传递出希望、成长和积极向上的能量，当前时期有利于追求目标和实现愿望。';
    } else if (negativeCount > positiveCount) {
        return '情感基调挑战：牌组暗示当前可能面临一些困难和挑战，需要勇气和决心来克服。';
    } else {
        return '情感基调平衡：牌组呈现出平衡的情感状态，既有机会也有挑战，需要保持客观和平衡的心态。';
    }
}

function analyzeActionTheme(cards) {
    const actionKeywords = {
        '行动': ['行动', '勇气', '冒险', '创造', '主动'],
        '反思': ['反思', '内省', '冥想', '思考', '规划'],
        '合作': ['合作', '关系', '团队', '交流', '连接'],
        '转变': ['转变', '变化', '转型', '更新', '成长']
    };
    
    const actionCounts = {
        '行动': 0,
        '反思': 0,
        '合作': 0,
        '转变': 0
    };
    
    cards.forEach(card => {
        const advice = card.isReversed ? card.reversed.advice : card.upright.advice;
        
        Object.entries(actionKeywords).forEach(([action, keywords]) => {
            for (const keyword of keywords) {
                if (advice.includes(keyword) || card.keywords.includes(keyword)) {
                    actionCounts[action]++;
                    break;
                }
            }
        });
    });
    
    const dominantAction = Object.entries(actionCounts)
        .sort((a, b) => b[1] - a[1])[0];
    
    if (dominantAction[1] > 0) {
        return `行动主题：${dominantAction[0]}。牌组建议你在当前时期注重${dominantAction[0]}，这将有助于应对挑战和实现目标。`;
    }
    
    return null;
}

function analyzeTimeline(cards) {
    const timeline = [];
    
    if (cards.length >= 3) {
        // 分析过去-现在-未来的趋势
        const pastCards = cards.slice(0, Math.floor(cards.length / 3));
        const presentCards = cards.slice(Math.floor(cards.length / 3), Math.floor(cards.length * 2 / 3));
        const futureCards = cards.slice(Math.floor(cards.length * 2 / 3));
        
        // 分析过去
        const pastUpright = pastCards.filter(card => !card.isReversed).length;
        const pastReversed = pastCards.filter(card => card.isReversed).length;
        let pastAnalysis = '过去：';
        if (pastUpright > pastReversed) {
            pastAnalysis += '过去的经历总体积极，为当前状况奠定了良好基础。';
        } else if (pastReversed > pastUpright) {
            pastAnalysis += '过去可能经历了一些挑战或困难，这些经历塑造了当前的状况。';
        } else {
            pastAnalysis += '过去的经历既有积极也有挑战，形成了平衡的背景。';
        }
        timeline.push(pastAnalysis);
        
        // 分析现在
        const presentUpright = presentCards.filter(card => !card.isReversed).length;
        const presentReversed = presentCards.filter(card => card.isReversed).length;
        let presentAnalysis = '现在：';
        if (presentUpright > presentReversed) {
            presentAnalysis += '当前状况总体有利，能量流动顺畅，是采取行动的好时机。';
        } else if (presentReversed > presentUpright) {
            presentAnalysis += '当前可能面临一些挑战或阻碍，需要谨慎应对和调整。';
        } else {
            presentAnalysis += '当前状况平衡，既有机会也有挑战，需要保持警觉和平衡。';
        }
        timeline.push(presentAnalysis);
        
        // 分析未来
        const futureUpright = futureCards.filter(card => !card.isReversed).length;
        const futureReversed = futureCards.filter(card => card.isReversed).length;
        let futureAnalysis = '未来：';
        if (futureUpright > futureReversed) {
            futureAnalysis += '未来趋势积极，只要保持当前的方向和努力，有望实现目标。';
        } else if (futureReversed > futureUpright) {
            futureAnalysis += '未来可能面临一些挑战，需要提前准备和规划，以应对可能的困难。';
        } else {
            futureAnalysis += '未来趋势平衡，既有机会也有挑战，需要保持灵活和适应能力。';
        }
        timeline.push(futureAnalysis);
    }
    
    return timeline;
}

function formatReportHTML(report) {
    let html = `
        <h4>解读摘要</h4>
        <p>${report.summary}</p>

        <h4>牌面解读</h4>
    `;

    report.cardInterpretations.forEach((interpretation, index) => {
        html += `
            <div class="card-interpretation" style="margin-bottom: 25px; padding-bottom: 20px; border-bottom: 1px solid #f0f0f0;">
                <h5 style="margin-bottom: 15px; font-size: 1.1em;">${index + 1}. ${interpretation.position} - ${interpretation.cardName}</h5>
                <p style="margin-bottom: 10px;"><strong>位置含义：</strong>${interpretation.positionDescription}</p>
                <p style="margin-bottom: 10px;"><strong>牌面状态：</strong>${interpretation.isReversed ? '逆位' : '正位'}</p>
                <p style="margin-bottom: 10px;"><strong>核心含义：</strong>${interpretation.meaning}</p>
                <p style="margin-bottom: 10px;"><strong>建议：</strong>${interpretation.advice}</p>
                <p style="margin-bottom: 0;"><strong>关键词：</strong>${interpretation.keywords.join('、')}</p>
            </div>
        `;
    });

    // 多牌结合分析
    if (report.combinedAnalysis && report.combinedAnalysis.length > 0) {
        html += `
            <h4>牌面组合分析</h4>
        `;
        report.combinedAnalysis.forEach(analysis => {
            html += `<p style="margin-bottom: 12px;">${analysis}</p>`;
        });
    }

    // 主题分析
    if (report.thematicAnalysis && report.thematicAnalysis.length > 0) {
        html += `
            <h4>主题分析</h4>
        `;
        report.thematicAnalysis.forEach(theme => {
            html += `<p style="margin-bottom: 12px;">${theme}</p>`;
        });
    }

    // 时间线分析
    if (report.timelineAnalysis && report.timelineAnalysis.length > 0) {
        html += `
            <h4>时间线分析</h4>
        `;
        report.timelineAnalysis.forEach(timeline => {
            html += `<p style="margin-bottom: 12px;">${timeline}</p>`;
        });
    }

    html += `
        <h4>元素分析</h4>
    `;

    if (report.elementInterpretation.length > 0) {
        report.elementInterpretation.forEach(interpretation => {
            html += `<p style="margin-bottom: 12px;">${interpretation}</p>`;
        });
    } else {
        html += `<p>元素分布较为均衡，各方面能量协调。</p>`;
    }

    html += `
        <h4>阿卡纳分析</h4>
    `;

    report.arcanaInterpretation.forEach(interpretation => {
        html += `<p style="margin-bottom: 12px;">${interpretation}</p>`;
    });

    html += `
        <h4>综合建议</h4>
        <ul style="margin-bottom: 20px;">
    `;

    report.recommendations.forEach(recommendation => {
        html += `<li style="margin-bottom: 10px;">${recommendation}</li>`;
    });

    html += `
        </ul>

        <h4>统计信息</h4>
        <ul>
            <li>大阿卡纳牌：${report.analysis.majorArcanaCount}张</li>
            <li>小阿卡纳牌：${report.analysis.minorArcanaCount}张</li>
            <li>正位牌：${report.analysis.uprightCount}张</li>
            <li>逆位牌：${report.analysis.reversedCount}张</li>
            <li>火元素：${report.analysis.elementalBalance.fire}张</li>
            <li>水元素：${report.analysis.elementalBalance.water}张</li>
            <li>风元素：${report.analysis.elementalBalance.air}张</li>
            <li>土元素：${report.analysis.elementalBalance.earth}张</li>
        </ul>
    `;

    return html;
}
