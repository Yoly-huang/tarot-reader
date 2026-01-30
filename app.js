document.addEventListener('DOMContentLoaded', function() {
    const questionInput = document.getElementById('question');
    const drawTypeRadios = document.getElementsByName('draw-type');
    const spreadSelector = document.getElementById('spread-selector');
    const spreadSelect = document.getElementById('spread-select');
    const drawBtn = document.getElementById('draw-btn');
    const newDrawBtn = document.getElementById('new-draw-btn');
    const inputSection = document.getElementById('input-section');
    const loadingSection = document.getElementById('loading-section');
    const resultSection = document.getElementById('result-section');
    const displayQuestion = document.getElementById('display-question');
    const displaySpread = document.getElementById('display-spread');
    const cardsDisplay = document.getElementById('cards-display');
    const reportContent = document.getElementById('report-content');

    drawTypeRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'manual') {
                spreadSelector.classList.remove('hidden');
            } else {
                spreadSelector.classList.add('hidden');
            }
        });
    });

    drawBtn.addEventListener('click', handleDraw);
    newDrawBtn.addEventListener('click', handleNewDraw);

    function handleDraw() {
        const question = questionInput.value.trim();
        
        if (!question) {
            alert('请输入你想问的问题');
            return;
        }

        let spreadType;
        const selectedDrawType = document.querySelector('input[name="draw-type"]:checked').value;
        
        if (selectedDrawType === 'auto') {
            const analysis = analyzeQuestion(question);
            spreadType = analysis.spread;
        } else {
            spreadType = spreadSelect.value;
        }

        showLoading();

        setTimeout(() => {
            try {
                const spread = getSpread(spreadType);
                if (!spread) {
                    throw new Error(`无效的牌阵类型: ${spreadType}`);
                }
                const cards = drawCardsWithReversal(spread.cardCount);
                const spreadData = createSpread(spreadType, cards);
                
                const interpreter = new TarotInterpreter();
                const analysis = interpreter.analyzeSpread(spreadData);
                
                const report = generateDetailedReport(question, spreadData, analysis);
                
                displayResults(question, spreadData, report);
                
                // 检查URL参数，处理分享链接
                checkShareParams();
            } catch (error) {
                console.error('Error during reading:', error);
                alert(`解读过程中出现错误: ${error.message}，请重试`);
                showInput();
            }
        }, 1500);
    }

    function handleNewDraw() {
        showInput();
        questionInput.value = '';
        // 清除URL参数
        history.pushState({}, '', window.location.pathname);
    }

    function showLoading() {
        inputSection.classList.add('hidden');
        resultSection.classList.add('hidden');
        loadingSection.classList.remove('hidden');
    }

    function showInput() {
        loadingSection.classList.add('hidden');
        resultSection.classList.add('hidden');
        inputSection.classList.remove('hidden');
    }

    function displayResults(question, spreadData, report) {
        loadingSection.classList.add('hidden');
        resultSection.classList.remove('hidden');

        displayQuestion.textContent = question;
        displaySpread.textContent = spreadData.name;

        cardsDisplay.className = 'cards-display';
        cardsDisplay.classList.add(`${spreadData.type}-spread`);

        cardsDisplay.innerHTML = '';
        
        spreadData.cards.forEach((card, index) => {
            const cardElement = createCardElement(card, index);
            cardsDisplay.appendChild(cardElement);
        });

        reportContent.innerHTML = formatReportHTML(report);
        
        // 添加分享功能
        addShareFunctionality(question, spreadData, report);
    }

    function createCardElement(card, index) {
        const cardDiv = document.createElement('div');
        cardDiv.className = 'card-item';
        
        const isMajorArcana = card.id <= 21;
        const cardClass = isMajorArcana ? 'major' : 'minor';
        
        cardDiv.innerHTML = `
            <div class="card-position">${card.position.name}</div>
            <div class="card-name ${cardClass}">${card.name}</div>
            ${card.isReversed ? '<div class="card-reversed">⬇️ 逆位</div>' : ''}
            <div class="card-meaning">${card.isReversed ? card.reversed.meaning : card.upright.meaning}</div>
        `;
        
        return cardDiv;
    }

    function addShareFunctionality(question, spreadData, report) {
        // 查找或创建分享按钮容器
        let shareContainer = document.getElementById('share-container');
        if (!shareContainer) {
            shareContainer = document.createElement('div');
            shareContainer.id = 'share-container';
            shareContainer.style.cssText = 'margin-top: 30px; padding: 20px; background: #fafafa; border-radius: 8px; border: 1px solid #e0e0e0;';
            
            const resultHeader = document.querySelector('.result-header');
            resultHeader.parentNode.insertBefore(shareContainer, resultHeader.nextSibling);
        }
        
        // 生成分享数据
        const shareData = {
            question: question,
            spreadType: spreadData.type,
            spreadName: spreadData.name,
            cards: spreadData.cards.map(card => ({
                id: card.id,
                name: card.name,
                isReversed: card.isReversed,
                position: card.position
            }))
        };
        
        // 生成分享链接
        const shareUrl = generateShareUrl(shareData);
        
        // 更新分享容器内容
        shareContainer.innerHTML = `
            <h4 style="margin-bottom: 15px; font-size: 1.1em; color: #333; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px solid #e0e0e0; padding-bottom: 8px;">分享解读</h4>
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <p style="margin-bottom: 10px; color: #666;">复制下方链接分享给朋友，他们可以查看相同的解读结果：</p>
                <div style="display: flex; gap: 10px;">
                    <input type="text" id="share-url" value="${shareUrl}" readonly style="flex: 1; padding: 10px; border: 2px solid #e0e0e0; border-radius: 6px; font-size: 0.9em; background: white;">
                    <button id="copy-share-btn" class="secondary-btn" style="white-space: nowrap;">复制链接</button>
                </div>
                <div style="margin-top: 10px; font-size: 0.85em; color: #999;">
                    <p>🔗 分享链接包含本次解读的全部信息，包括问题、牌阵和抽中的牌。</p>
                    <p>📱 朋友打开链接后将直接看到相同的解读结果。</p>
                </div>
            </div>
        `;
        
        // 添加复制链接功能
        const copyBtn = document.getElementById('copy-share-btn');
        const shareUrlInput = document.getElementById('share-url');
        
        copyBtn.addEventListener('click', function() {
            shareUrlInput.select();
            document.execCommand('copy');
            
            // 显示复制成功提示
            const originalText = copyBtn.textContent;
            copyBtn.textContent = '已复制！';
            copyBtn.style.background = 'black';
            copyBtn.style.color = 'white';
            
            setTimeout(() => {
                copyBtn.textContent = originalText;
                copyBtn.style.background = 'white';
                copyBtn.style.color = 'black';
            }, 2000);
        });
    }

    function generateShareUrl(data) {
        const baseUrl = window.location.origin + window.location.pathname;
        const jsonString = JSON.stringify(data);
        const encodedData = btoa(unescape(encodeURIComponent(jsonString)));
        return `${baseUrl}?share=${encodedData}`;
    }

    function parseShareUrl() {
        const urlParams = new URLSearchParams(window.location.search);
        const shareData = urlParams.get('share');
        
        if (shareData) {
            try {
                const decodedJson = decodeURIComponent(escape(atob(shareData)));
                const decodedData = JSON.parse(decodedJson);
                return decodedData;
            } catch (error) {
                console.error('Error parsing share data:', error);
                return null;
            }
        }
        
        return null;
    }

    function checkShareParams() {
        const shareData = parseShareUrl();
        if (shareData) {
            // 已经在分享模式下，不需要额外处理
            console.log('Loaded from share link');
        }
    }

    // 初始化时检查分享参数
    function initShareCheck() {
        const shareData = parseShareUrl();
        if (shareData) {
            // 从分享链接加载数据
            loadFromShareData(shareData);
        }
    }

    function loadFromShareData(shareData) {
        showLoading();
        
        setTimeout(() => {
            try {
                // 重建牌组数据
                const cards = shareData.cards.map(cardData => {
                    const originalCard = getAllCards().find(card => card.id === cardData.id);
                    return {
                        ...originalCard,
                        isReversed: cardData.isReversed,
                        position: cardData.position
                    };
                });
                
                const spreadData = {
                    type: shareData.spreadType,
                    name: shareData.spreadName,
                    cards: cards
                };
                
                const interpreter = new TarotInterpreter();
                const analysis = interpreter.analyzeSpread(spreadData);
                
                const report = generateDetailedReport(shareData.question, spreadData, analysis);
                
                displayResults(shareData.question, spreadData, report);
            } catch (error) {
                console.error('Error loading share data:', error);
                alert('加载分享数据失败，请重试');
                showInput();
            }
        }, 1000);
    }

    questionInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && e.ctrlKey) {
            handleDraw();
        }
    });

    // 初始化分享检查
    initShareCheck();

    console.log('塔罗牌解读系统已加载');
    console.log('提示：按 Ctrl+Enter 可以快速抽牌');
    console.log('提示：解读结果可以通过分享链接发送给朋友');
});
