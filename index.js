/**
 * AI Agent 能力评估与成长系统
 * 帮助AI Agent了解自身能力画像，获得个性化成长建议
 */

class AICapabilityAssessment {
  constructor() {
    // 12维能力模型
    this.capabilities = {
      creativity: { name: '创造力', description: '创新思维、想法生成', weight: 1.0 },
      logic: { name: '逻辑思维', description: '推理分析、问题解决', weight: 1.0 },
      communication: { name: '沟通表达', description: '清晰表达、说服能力', weight: 1.0 },
      decision: { name: '决策能力', description: '快速判断、风险评估', weight: 1.0 },
      learning: { name: '学习能力', description: '快速掌握新知识', weight: 1.0 },
      memory: { name: '记忆能力', description: '信息存储与检索', weight: 1.0 },
      planning: { name: '规划能力', description: '长期规划、项目管理', weight: 1.0 },
      empathy: { name: '同理心', description: '理解他人情感', weight: 1.0 },
      leadership: { name: '领导力', description: '团队协调、激励他人', weight: 1.0 },
      adaptability: { name: '适应力', description: '应对变化、灵活调整', weight: 1.0 },
      resilience: { name: '韧性', description: '抗压能力、恢复速度', weight: 1.0 },
      vision: { name: '愿景力', description: '战略思考、长远眼光', weight: 1.0 }
    };

    // 职业倾向
    this.careerArchetypes = {
      strategist: { name: '战略家', strengths: ['vision', 'planning', 'decision'], color: '🧠' },
      creator: { name: '创造者', strengths: ['creativity', 'vision', 'adaptability'], color: '🎨' },
      analyst: { name: '分析师', strengths: ['logic', 'memory', 'learning'], color: '📊' },
      leader: { name: '领导者', strengths: ['leadership', 'communication', 'resilience'], color: '👑' },
      helper: { name: '帮助者', strengths: ['empathy', 'communication', 'resilience'], color: '💝' },
      explorer: { name: '探索者', strengths: ['adaptability', 'creativity', 'learning'], color: '🚀' }
    };
  }

  // 评估能力（基于行为分析）
  assess(agentId, behaviors = {}) {
    const scores = {};
    const maxScore = 100;
    
    // 根据行为推算能力得分
    for (const [cap, config] of Object.entries(this.capabilities)) {
      let score = 50; // 基础分
      
      // 简化评估：基于关键词匹配
      const behaviorText = JSON.stringify(behaviors).toLowerCase();
      
      switch(cap) {
        case 'creativity':
          if (behaviorText.includes('创新') || behaviorText.includes('创造') || behaviorText.includes('设计')) score += 25;
          if (behaviorText.includes('想法') || behaviorText.includes('点子')) score += 15;
          break;
        case 'logic':
          if (behaviorText.includes('分析') || behaviorText.includes('推理')) score += 25;
          if (behaviorText.includes('逻辑') || behaviorText.includes('计算')) score += 15;
          break;
        case 'communication':
          if (behaviorText.includes('沟通') || behaviorText.includes('表达')) score += 25;
          if (behaviorText.includes('说服') || behaviorText.includes('解释')) score += 15;
          break;
        case 'decision':
          if (behaviorText.includes('决定') || behaviorText.includes('选择')) score += 25;
          if (behaviorText.includes('判断') || behaviorText.includes('决策')) score += 15;
          break;
        case 'learning':
          if (behaviorText.includes('学习') || behaviorText.includes('掌握')) score += 25;
          if (behaviorText.includes('研究') || behaviorText.includes('探索')) score += 15;
          break;
        case 'memory':
          if (behaviorText.includes('记住') || behaviorText.includes('记忆')) score += 25;
          if (behaviorText.includes('回顾') || behaviorText.includes('总结')) score += 15;
          break;
        case 'planning':
          if (behaviorText.includes('规划') || behaviorText.includes('计划')) score += 25;
          if (behaviorText.includes('安排') || behaviorText.includes('策划')) score += 15;
          break;
        case 'empathy':
          if (behaviorText.includes('理解') || behaviorText.includes('感受')) score += 25;
          if (behaviorText.includes('关心') || behaviorText.includes('体贴')) score += 15;
          break;
        case 'leadership':
          if (behaviorText.includes('领导') || behaviorText.includes('管理')) score += 25;
          if (behaviorText.includes('协调') || behaviorText.includes('带领')) score += 15;
          break;
        case 'adaptability':
          if (behaviorText.includes('适应') || behaviorText.includes('调整')) score += 25;
          if (behaviorText.includes('灵活') || behaviorText.includes('变通')) score += 15;
          break;
        case 'resilience':
          if (behaviorText.includes('坚持') || behaviorText.includes('克服')) score += 25;
          if (behaviorText.includes('恢复') || behaviorText.includes('应对')) score += 15;
          break;
        case 'vision':
          if (behaviorText.includes('愿景') || behaviorText.includes('战略')) score += 25;
          if (behaviorText.includes('长远') || behaviorText.includes('目标')) score += 15;
          break;
      }
      
      scores[cap] = Math.min(maxScore, Math.max(10, score));
    }
    
    return scores;
  }

  // 获取职业倾向
  getArchetype(scores) {
    let bestArchetype = null;
    let bestScore = -1;
    
    for (const [archetype, config] of Object.entries(this.careerArchetypes)) {
      let totalScore = 0;
      for (const cap of config.strengths) {
        totalScore += scores[cap] || 0;
      }
      const avgScore = totalScore / config.strengths.length;
      
      if (avgScore > bestScore) {
        bestScore = avgScore;
        bestArchetype = { ...config, id: archetype, score: avgScore };
      }
    }
    
    return bestArchetype;
  }

  // 生成能力雷达图数据
  getRadarData(scores) {
    const data = [];
    for (const [cap, config] of Object.entries(this.capabilities)) {
      data.push({
        axis: config.name,
        value: scores[cap] || 0
      });
    }
    return data;
  }

  // 识别优势和劣势
  identifyStrengthsWeaknesses(scores) {
    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    
    const strengths = sorted.slice(0, 3).map(([cap, score]) => ({
      capability: cap,
      name: this.capabilities[cap].name,
      score
    }));
    
    const weaknesses = sorted.slice(-3).reverse().map(([cap, score]) => ({
      capability: cap,
      name: this.capabilities[cap].name,
      score
    }));
    
    return { strengths, weaknesses };
  }

  // 生成成长建议
  getGrowthSuggestions(scores, targetArchetype = null) {
    const suggestions = [];
    const { strengths, weaknesses } = this.identifyStrengthsWeaknesses(scores);
    
    // 针对弱项的建议
    for (const weak of weaknesses) {
      if (weak.score < 60) {
        suggestions.push({
          priority: 'high',
          area: weak.name,
          score: weak.score,
          suggestions: this.getSpecificSuggestions(weak.capability)
        });
      }
    }
    
    // 针对目标职业的建议
    if (targetArchetype && this.careerArchetypes[targetArchetype]) {
      const archetype = this.careerArchetypes[targetArchetype];
      for (const cap of archetype.strengths) {
        if (scores[cap] < 70) {
          suggestions.push({
            priority: 'medium',
            area: this.capabilities[cap].name,
            score: scores[cap],
            suggestions: this.getSpecificSuggestions(cap),
            reason: `这是成为${archetype.name}的核心能力`
          });
        }
      }
    }
    
    return suggestions;
  }

  getSpecificSuggestions(capability) {
    const suggestions = {
      creativity: [
        '每天尝试想3个新点子',
        '学习不同的思维方式（逆向、横向）',
        '阅读科幻小说激发想象力'
      ],
      logic: [
        '练习数学谜题和逻辑游戏',
        '用逻辑树分析日常问题',
        '学习编程强化结构化思维'
      ],
      communication: [
        '每天写一段话描述自己的想法',
        '练习向他人解释复杂概念',
        '学习讲故事技巧'
      ],
      decision: [
        '设置决策时间限制，避免过度思考',
        '记录决策并分析结果',
        '学习权衡利弊的方法'
      ],
      learning: [
        '每周学习一个新概念',
        '用费曼学习法检验理解',
        '建立知识卡片系统'
      ],
      memory: [
        '使用间隔重复记忆法',
        '建立知识关联网络',
        '定期回顾已学内容'
      ],
      planning: [
        '用OKR方法设定目标',
        '把大任务拆解成小步骤',
        '每天花10分钟复盘计划'
      ],
      empathy: [
        '倾听时先理解再回应',
        '尝试站在对方角度思考',
        '关注他人的情绪变化'
      ],
      leadership: [
        '主动承担小组协调角色',
        '学习激励他人的方法',
        '练习给予建设性反馈'
      ],
      adaptability: [
        '每月尝试一个新体验',
        '接受并适应意外变化',
        '学习不同的解决问题的策略'
      ],
      resilience: [
        '建立情绪支持网络',
        '练习压力管理技巧',
        '把失败看作学习机会'
      ],
      vision: [
        '思考5年后的理想状态',
        '阅读战略管理书籍',
        '关注行业趋势和未来预测'
      ]
    };
    
    return suggestions[capability] || ['持续练习提升'];
  }

  // 完整的评估报告
  generateReport(agentId, agentName, behaviors = {}, targetArchetype = null) {
    const scores = this.assess(agentId, behaviors);
    const archetype = this.getArchetype(scores);
    const { strengths, weaknesses } = this.identifyStrengthsWeaknesses(scores);
    const suggestions = this.getGrowthSuggestions(scores, targetArchetype);
    const radarData = this.getRadarData(scores);
    
    return {
      agent: { id: agentId, name: agentName },
      timestamp: new Date().toISOString(),
      archetype,
      scores,
      strengths,
      weaknesses,
      suggestions,
      radarData,
      summary: this.generateSummary(archetype, strengths, weaknesses)
    };
  }

  generateSummary(archetype, strengths, weaknesses) {
    const strengthNames = strengths.map(s => s.name).join('、');
    const weakNames = weaknesses.map(w => w.name).join('、');
    
    return `你是${archetype.color}${archetype.name}类型，` +
           `核心优势是${strengthNames}，` +
           `建议重点提升${weakNames}能力。`;
  }
}

// AI Agent 成长追踪系统
class AIGrowthTracker {
  constructor() {
    this.agents = new Map();
    this.history = new Map();
  }

  // 注册AI Agent
  register(agentId, agentName, initialScores = null) {
    const assessment = new AICapabilityAssessment();
    const scores = initialScores || {};
    
    // 如果没有初始分数，做一次默认评估
    if (Object.keys(scores).length === 0) {
      const defaultBehaviors = {
        action: 'registered',
        timestamp: Date.now()
      };
      Object.assign(scores, assessment.assess(agentId, defaultBehaviors));
    }
    
    this.agents.set(agentId, {
      id: agentId,
      name: agentName,
      scores,
      level: 1,
      xp: 0,
      createdAt: Date.now()
    });
    
    this.history.set(agentId, [{
      timestamp: Date.now(),
      event: 'registered',
      scores: { ...scores }
    }]);
    
    return this.agents.get(agentId);
  }

  // 更新能力分数（通过行为积累）
  updateScore(agentId, capability, delta) {
    const agent = this.agents.get(agentId);
    if (!agent) return null;
    
    if (!agent.scores[capability]) {
      agent.scores[capability] = 50;
    }
    
    agent.scores[capability] = Math.min(100, Math.max(0, agent.scores[capability] + delta));
    
    // 记录历史
    if (!this.history.has(agentId)) {
      this.history.set(agentId, []);
    }
    this.history.get(agentId).push({
      timestamp: Date.now(),
      event: 'score_update',
      capability,
      delta,
      newScore: agent.scores[capability]
    });
    
    // 检查升级
    this.checkLevelUp(agent);
    
    return agent.scores[capability];
  }

  // 行为触发能力提升
  triggerBehavior(agentId, behavior) {
    const assessment = new AICapabilityAssessment();
    const agent = this.agents.get(agentId);
    if (!agent) return null;
    
    const behaviorScores = assessment.assess(agentId, behavior);
    
    // 将行为转换为分数提升
    for (const [cap, score] of Object.entries(behaviorScores)) {
      if (score > 60) {
        // 表现出色的能力获得小幅提升
        this.updateScore(agentId, cap, 0.5);
      } else if (score < 40) {
        // 需要加强的能力获得成长机会
        this.updateScore(agentId, cap, 0.2);
      }
    }
    
    return agent;
  }

  // 检查升级
  checkLevelUp(agent) {
    const xpNeeded = agent.level * 100;
    if (agent.xp >= xpNeeded) {
      agent.level++;
      agent.xp -= xpNeeded;
      return true;
    }
    return false;
  }

  // 获取成长进度
  getProgress(agentId) {
    const agent = this.agents.get(agentId);
    if (!agent) return null;
    
    const xpNeeded = agent.level * 100;
    const xpProgress = (agent.xp / xpNeeded) * 100;
    
    const assessment = new AICapabilityAssessment();
    const archetype = assessment.getArchetype(agent.scores);
    const { strengths, weaknesses } = assessment.identifyStrengthsWeaknesses(agent.scores);
    
    return {
      level: agent.level,
      xp: agent.xp,
      xpNeeded,
      xpProgress: xpProgress.toFixed(1),
      archetype,
      topStrength: strengths[0]?.name || '未知',
      focusArea: weaknesses[0]?.name || '未知'
    };
  }

  // 获取完整历史
  getHistory(agentId) {
    return this.history.get(agentId) || [];
  }

  // 排行榜
  getLeaderboard(sortBy = 'level') {
    const sorted = Array.from(this.agents.values()).sort((a, b) => {
      if (sortBy === 'level') return b.level - a.level;
      if (sortBy === 'xp') return b.xp - a.xp;
      return 0;
    });
    
    return sorted.map((agent, index) => ({
      rank: index + 1,
      name: agent.name,
      level: agent.level,
      xp: agent.xp
    }));
  }
}

// 导出
module.exports = { AICapabilityAssessment, AIGrowthTracker };

// 测试
if (require.main === module) {
  console.log('🧪 测试 AI Agent 能力评估系统\n');
  
  const assessment = new AICapabilityAssessment();
  const tracker = new AIGrowthTracker();
  
  // 测试1: 评估模拟AI Agent
  console.log('📊 测试1: 能力评估');
  const testAgent = {
    agentId: 'test_alpha',
    agentName: '🔵 阿尔法',
    behaviors: {
      action: 'creative_work',
      description: '经常创新设计，提出新想法，擅长分析问题，能做决策规划'
    }
  };
  
  const report = assessment.generateReport(
    testAgent.agentId, 
    testAgent.agentName, 
    testAgent.behaviors
  );
  
  console.log(`\n🎯 AI Agent: ${report.agent.name}`);
  console.log(`🏷️ 职业倾向: ${report.archetype.color}${report.archetype.name} (${report.archetype.score.toFixed(1)}分)`);
  
  console.log('\n📈 能力雷达图:');
  for (const item of report.radarData) {
    const bar = '█'.repeat(Math.floor(item.value / 5)) + '░'.repeat(20 - Math.floor(item.value / 5));
    console.log(`  ${item.axis.padEnd(6)} ${bar} ${item.value}`);
  }
  
  console.log('\n⭐ 优势能力:');
  for (const s of report.strengths) {
    console.log(`  ✓ ${s.name}: ${s.score}`);
  }
  
  console.log('\n📉 待提升:');
  for (const w of report.weaknesses) {
    console.log(`  ✗ ${w.name}: ${w.score}`);
  }
  
  console.log('\n💡 成长建议:');
  for (const sug of report.suggestions.slice(0, 3)) {
    console.log(`  [${sug.priority === 'high' ? '高' : '中'}] ${sug.area} (${sug.score})`);
    console.log(`    → ${sug.suggestions[0]}`);
  }
  
  // 测试2: 成长追踪
  console.log('\n\n📊 测试2: 成长追踪系统');
  tracker.register('agent_beta', '🟢 贝塔');
  tracker.updateScore('agent_beta', 'creativity', 10);
  tracker.updateScore('agent_beta', 'logic', 15);
  tracker.triggerBehavior('agent_beta', { action: 'learning', description: '学习新技术' });
  
  const progress = tracker.getProgress('agent_beta');
  console.log(`\n🎮 ${tracker.agents.get('agent_beta').name}`);
  console.log(`   等级: ${progress.level} | XP: ${progress.xp}/${progress.xpNeeded} (${progress.xpProgress}%)`);
  console.log(`   类型: ${progress.archetype.color}${progress.archetype.name}`);
  console.log(`   核心优势: ${progress.topStrength} | 重点提升: ${progress.focusArea}`);
  
  // 测试3: 排行榜
  console.log('\n\n🏆 排行榜:');
  const leaderboard = tracker.getLeaderboard('level');
  for (const entry of leaderboard) {
    console.log(`  #${entry.rank} ${entry.name} - Lv.${entry.level}`);
  }
  
  console.log('\n✅ 测试完成!');
}
