const questionAnalyzer = {
    patterns: {
        love: {
            keywords: ['爱', '感情', '恋爱', '爱情', '男朋友', '女朋友', '老公', '老婆', '伴侣', '前任', '暗恋', '表白', '分手', '复合', '婚姻', '结婚', '单身', '桃花', '缘分', '心动', '喜欢', '爱上', '感情生活', '情感', '亲密关系', '约会', '相亲', '对象', '男女朋友'],
            spread: 'love',
            confidence: 0
        },
        career: {
            keywords: ['工作', '职业', '事业', '职场', '升职', '加薪', '跳槽', '求职', '面试', '创业', '老板', '同事', '公司', '行业', '发展', '前景', '转行', '失业', '辞职', '项目', '业绩', '目标', '成就', '领导', '团队', '管理', '技能', '能力', '机会'],
            spread: 'career',
            confidence: 0
        },
        complex: {
            keywords: ['为什么', '如何', '怎样', '应该', '能不能', '会怎样', '未来', '命运', '人生', '选择', '决定', '建议', '帮助', '指导', '分析', '解读', '详细', '全面', '深入', '复杂', '多方面', '综合', '整体', '全面分析', '详细解读'],
            spread: 'celtic',
            confidence: 0
        },
        timeBased: {
            keywords: ['过去', '现在', '未来', '发展', '趋势', '变化', '过程', '经历', '成长', '演变', '时间', '阶段', '时期', '历程', '故事', '经历'],
            spread: 'three',
            confidence: 0
        },
        simple: {
            keywords: ['今天', '明天', '现在', '目前', '简单', '快速', '直接', '一个', '一张', '单张', '简单', '直接', '明确', '清晰', '答案', '指引', '建议', '提示'],
            spread: 'single',
            confidence: 0
        }
    }
};

function analyzeQuestion(question) {
    const lowerQuestion = question.toLowerCase();
    
    const scores = {};
    
    for (const [category, data] of Object.entries(questionAnalyzer.patterns)) {
        let matchCount = 0;
        let totalMatches = 0;
        
        for (const keyword of data.keywords) {
            if (lowerQuestion.includes(keyword.toLowerCase())) {
                matchCount++;
                totalMatches += keyword.length;
            }
        }
        
        if (matchCount > 0) {
            scores[category] = {
                spread: data.spread,
                matchCount: matchCount,
                totalMatches: totalMatches,
                confidence: matchCount / data.keywords.length
            };
        }
    }
    
    if (Object.keys(scores).length === 0) {
        return {
            spread: 'single',
            reason: '问题较为简单，使用单张牌阵提供直接指引',
            confidence: 0.5
        };
    }
    
    const sortedScores = Object.entries(scores)
        .sort((a, b) => b[1].confidence - a[1].confidence);
    
    const bestMatch = sortedScores[0][1];
    const category = sortedScores[0][0];
    
    let reason = '';
    switch (category) {
        case 'love':
            reason = '检测到感情相关问题，使用专门的爱情牌阵深入分析';
            break;
        case 'career':
            reason = '检测到事业相关问题，使用专门的事业牌阵提供职业指导';
            break;
        case 'complex':
            reason = '问题较为复杂，使用凯尔特十字牌阵进行全面深入的分析';
            break;
        case 'timeBased':
            reason = '问题涉及时间维度，使用三张牌阵分析过去、现在和未来';
            break;
        case 'simple':
            reason = '问题较为直接，使用单张牌阵提供明确的指引';
            break;
    }
    
    return {
        spread: bestMatch.spread,
        reason: reason,
        confidence: bestMatch.confidence,
        matchedKeywords: bestMatch.matchCount
    };
}

function getQuestionType(question) {
    const analysis = analyzeQuestion(question);
    const spreadTypes = {
        'single': '简单问题',
        'three': '时间维度问题',
        'celtic': '复杂问题',
        'love': '感情问题',
        'career': '事业问题'
    };
    
    return {
        type: spreadTypes[analysis.spread] || '一般问题',
        ...analysis
    };
}

function shouldUseComplexSpread(question) {
    const analysis = analyzeQuestion(question);
    return analysis.spread === 'celtic' || analysis.spread === 'love' || analysis.spread === 'career';
}

function getSpreadRecommendation(question) {
    const analysis = analyzeQuestion(question);
    const spread = getSpread(analysis.spread);
    
    return {
        recommendedSpread: analysis.spread,
        spreadName: spread.name,
        spreadDescription: spread.description,
        reason: analysis.reason,
        confidence: analysis.confidence,
        cardCount: spread.cardCount,
        alternativeSpreads: Object.keys(questionAnalyzer.patterns)
            .filter(key => questionAnalyzer.patterns[key].spread !== analysis.spread)
            .map(key => ({
                type: questionAnalyzer.patterns[key].spread,
                name: getSpread(questionAnalyzer.patterns[key].spread).name
            }))
    };
}
