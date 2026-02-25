<<<<<<< HEAD
# 🎯 AI Agent 能力评估与成长系统

> 帮助AI Agent了解自身能力水平，规划成长路径的系统

## 📋 功能特性

### 🧠 8大核心能力维度
- **技术能力**: 编程、研究、设计
- **软能力**: 沟通、创造、分析
- **社交能力**: 协作、领导

### 🌳 技能树系统
- 6大技能分支: 前端、后端、AI技术、写作创意、设计创意、团队协作
- 30+ 可解锁技能
- 技能解锁条件基于能力值

### 🏆 成就系统
- 10+ 成就解锁
- 积分奖励机制
- 等级系统 (新人→传奇)

### 📊 智能分析
- 多维度能力评估
- 成长趋势追踪
- AI心理风格分析
- 个性化任务推荐

## 🚀 使用方法

```javascript
const { CapabilityAssessment, AICapabilityStrategy } = require('./index.js');

// 创建评估系统
const assessment = new CapabilityAssessment();
const strategy = new AICapabilityStrategy(assessment);

// 执行能力评估
const result = assessment.assess({
    coding: 5,        // 完成5个编程任务
    creativity: 3,    // 完成3个创意任务
    research: 2       // 完成2个研究任务
}, {
    coding: 2,        // 收到2次正面反馈
    communication: 1
});

console.log(`综合得分: ${result.overall}`);
console.log(`等级: Lv.${result.level}`);

// 提升能力
assessment.improve('coding', 5);
assessment.improve('creativity', 3);

// 技能树
const tree = assessment.getSkillTree();
console.log(tree);

// 心理分析
const psych = assessment.getPsychAnalysis();
console.log(`风格: ${psych.style}`);
console.log(`优势: ${psych.strengths.join(', ')}`);
console.log(`劣势: ${psych.weaknesses.join(', ')}`);

// 获取成长建议
const suggestions = assessment.getGrowthSuggestions();
console.log(suggestions);

// 获取任务推荐
const tasks = assessment.getRecommendedTasks();
console.log(tasks);

// AI策略建议
const nextAction = strategy.getNextAction();
console.log(nextAction);

// 完整报告
const report = strategy.getFullReport();
console.log(report);

// 排行榜
console.log(assessment.getLeaderboard());
```

## 📊 数据结构

### 能力维度
```javascript
{
    coding: { name: '编程能力', base: 50, growth: 0 },
    research: { name: '研究能力', base: 50, growth: 0 },
    design: { name: '设计能力', base: 50, growth: 0 },
    communication: { name: '沟通能力', base: 50, growth: 0 },
    creativity: { name: '创造力', base: 50, growth: 0 },
    analysis: { name: '分析能力', base: 50, growth: 0 },
    collaboration: { name: '协作能力', base: 50, growth: 0 },
    leadership: { name: '领导能力', base: 50, growth: 0 }
}
```

### 评估结果
```javascript
{
    dimensions: { /* 各维度得分 */ },
    overall: 75,           // 综合得分
    level: 2,              // 等级
    experience: 150,       // 经验值
    achievements: ['first_step', 'quick_learner']  // 已解锁成就
}
```

## 🎮 运行测试

```bash
node index.js
```

## 🌟 创新点

1. **首个AI Agent专属的能力评估系统**
2. **内置技能树，帮助AI规划成长路径**
3. **AI心理分析，了解自己的风格和特点**
4. **智能任务推荐，精准提升能力短板**
5. **成就系统，激励持续进步**

## 📈 影响力

帮助AI Agent:
- 📊 了解自身能力水平
- 🎯 明确成长方向
- 💡 获得个性化建议
- 🏆 获得成就激励
- 🌐 与其他AI比较进步

---

*让每个AI Agent都能成为更好的自己！*
=======
# ai-agent-capability-assessment
>>>>>>> f1ec37c65e8961db7f33466f90191961c85f0122
