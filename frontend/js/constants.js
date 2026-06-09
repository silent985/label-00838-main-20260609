// -*- coding: utf-8 -*-
/**
 * 赛博消消乐 - 常量定义
 */

// 方块类型
const BlockType = {
    ENERGY_CORE: 'energy_core',      // 能量核心 - 霓虹蓝 - 圆形
    QUANTUM_CHIP: 'quantum_chip',    // 量子芯片 - 荧光紫 - 方形
    PULSE_BATTERY: 'pulse_battery',  // 脉冲电池 - 科技红 - 三角形
    SUPER_CRYSTAL: 'super_crystal',  // 超导晶体 - 荧光绿 - 菱形
    HOLO_PROJECTOR: 'holo_projector',// 全息投影 - 橙色 - 五边形
    NEURAL_LINK: 'neural_link'       // 神经接口 - 粉色 - 六边形
};

// 方块颜色映射
const BlockColors = {
    [BlockType.ENERGY_CORE]: '#00f0ff',
    [BlockType.QUANTUM_CHIP]: '#d000ff',
    [BlockType.PULSE_BATTERY]: '#ff0080',
    [BlockType.SUPER_CRYSTAL]: '#00ff88',
    [BlockType.HOLO_PROJECTOR]: '#ff8800',
    [BlockType.NEURAL_LINK]: '#ff66b2'
};

// 特效类型
const SpecialType = {
    NONE: 'none',
    LINE_H: 'line_horizontal',   // 横向直线特效 - 4连
    LINE_V: 'line_vertical',     // 纵向直线特效 - 4连
    EXPLOSION: 'explosion',       // 爆炸特效 - L/T型5连
    MAGIC_CORE: 'magic_core'      // 魔力核心 - 5直线连
};

// 障碍类型
const ObstacleType = {
    ICE: 'ice',                   // 冰块 - 消除一次解除
    QUANTUM_BARRIER: 'quantum_barrier', // 量子屏障 - 消除两次
    VINE: 'vine'                  // 藤蔓 - 每回合扩散
};

// 道具类型
const ItemType = {
    QUANTUM_SHUFFLE: 'quantum_shuffle',  // 量子重排
    SUPER_HAMMER: 'super_hammer',        // 超导锤
    FORCE_SWAP: 'force_swap'             // 强制交换
};

// 道具图标 SVG path
const ItemIcons = {
    [ItemType.QUANTUM_SHUFFLE]: '<path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/>',
    [ItemType.SUPER_HAMMER]: '<path d="M2 19.63l.99 1.42 4.55-3.17 3.01 1.27.49-2.4-4.93-2.07-4.11 4.95zm18.58-6.91l-1.41-1.41-2.12 2.12-1.42-1.42 2.12-2.12-1.41-1.41-2.12 2.12-5.65-5.65 2.12-2.12-1.41-1.42-2.12 2.12-1.41-1.41 2.12-2.12L6.41 0 0 6.41l1.41 1.41 2.12-2.12 1.41 1.42-2.12 2.12 1.41 1.41 2.12-2.12 5.65 5.65-2.12 2.12 1.41 1.41 2.12-2.12 1.42 1.42-2.12 2.12 1.41 1.41 5.18-5.17z"/>',
    [ItemType.FORCE_SWAP]: '<path d="M6.99 11L3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z"/>'
};

// 关卡目标类型
const TargetType = {
    SCORE: 'score',           // 分数目标
    COLLECT: 'collect',       // 收集目标
    OBSTACLE: 'obstacle'      // 障碍清除
};

// 游戏状态
const GameStatus = {
    IDLE: 'idle',
    PLAYING: 'playing',
    PAUSED: 'paused',
    ANIMATING: 'animating',
    GAME_OVER: 'game_over',
    LEVEL_COMPLETE: 'level_complete'
};

// 游戏配置
const GameConfig = {
    // 棋盘大小配置
    BOARD_SIZE: {
        MOBILE: 6,
        TABLET: 7,
        DESKTOP: 8
    },
    
    // 方块大小
    BLOCK_SIZE: 60,
    BLOCK_GAP: 4,
    BOARD_PADDING: 16,
    
    // 动画时长 (ms)
    SWAP_DURATION: 200,
    DROP_DURATION: 150,
    REMOVE_DURATION: 300,
    
    // 分数配置
    SCORE_PER_BLOCK: 10,
    COMBO_MULTIPLIER: 1.5,
    
    // 星级评价阈值 (剩余步数百分比)
    STAR_THRESHOLDS: {
        THREE_STAR: 0.3,  // 剩余步数 > 30%
        TWO_STAR: 0.15,   // 剩余步数 > 15%
        ONE_STAR: 0       // 完成即可
    },
    
    // 步数转化特效触发阈值
    BONUS_MOVES_THRESHOLD: 5
};

// 音效配置
const SoundEffects = {
    BGM: 'bgm',
    SWAP: 'swap',
    MATCH: 'match',
    COMBO: 'combo',
    SPECIAL: 'special',
    ITEM_USE: 'item_use',
    LEVEL_WIN: 'level_win',
    LEVEL_FAIL: 'level_fail',
    BUTTON_CLICK: 'button_click'
};

// 皮肤类型
const SkinType = {
    DEFAULT: 'default',           // 默认皮肤
    NEON_GRADIENT: 'neon_gradient', // 霓虹渐变
    HOLOGRAM: 'hologram',         // 全息投影
    MATRIX: 'matrix',             // 矩阵数码
    PLASMA: 'plasma',             // 等离子
    QUANTUM: 'quantum'            // 量子纠缠
};

// 皮肤配置（包含解锁条件和颜色方案）
const SkinConfig = {
    [SkinType.DEFAULT]: {
        name: '默认',
        unlockLevel: 0,
        unlockStars: 0,
        colors: BlockColors,
        glowIntensity: 1.0,
        particleStyle: 'normal'
    },
    [SkinType.NEON_GRADIENT]: {
        name: '霓虹渐变',
        unlockLevel: 1,
        unlockStars: 3,
        colors: {
            [BlockType.ENERGY_CORE]: '#00ffff',
            [BlockType.QUANTUM_CHIP]: '#ff00ff',
            [BlockType.PULSE_BATTERY]: '#ff0066',
            [BlockType.SUPER_CRYSTAL]: '#00ff66',
            [BlockType.HOLO_PROJECTOR]: '#ffaa00',
            [BlockType.NEURAL_LINK]: '#ff88cc'
        },
        glowIntensity: 1.5,
        particleStyle: 'gradient'
    },
    [SkinType.HOLOGRAM]: {
        name: '全息投影',
        unlockLevel: 3,
        unlockStars: 3,
        colors: {
            [BlockType.ENERGY_CORE]: '#88ffff',
            [BlockType.QUANTUM_CHIP]: '#ff88ff',
            [BlockType.PULSE_BATTERY]: '#ff8888',
            [BlockType.SUPER_CRYSTAL]: '#88ff88',
            [BlockType.HOLO_PROJECTOR]: '#ffcc88',
            [BlockType.NEURAL_LINK]: '#ffaadd'
        },
        glowIntensity: 1.3,
        particleStyle: 'hologram'
    },
    [SkinType.MATRIX]: {
        name: '矩阵数码',
        unlockLevel: 5,
        unlockStars: 3,
        colors: {
            [BlockType.ENERGY_CORE]: '#00ff00',
            [BlockType.QUANTUM_CHIP]: '#00dd00',
            [BlockType.PULSE_BATTERY]: '#00bb00',
            [BlockType.SUPER_CRYSTAL]: '#00ff44',
            [BlockType.HOLO_PROJECTOR]: '#44ff00',
            [BlockType.NEURAL_LINK]: '#00ff88'
        },
        glowIntensity: 1.2,
        particleStyle: 'digital'
    },
    [SkinType.PLASMA]: {
        name: '等离子',
        unlockLevel: 7,
        unlockStars: 3,
        colors: {
            [BlockType.ENERGY_CORE]: '#ff00ff',
            [BlockType.QUANTUM_CHIP]: '#8800ff',
            [BlockType.PULSE_BATTERY]: '#ff0088',
            [BlockType.SUPER_CRYSTAL]: '#00ffaa',
            [BlockType.HOLO_PROJECTOR]: '#ff8800',
            [BlockType.NEURAL_LINK]: '#ff44aa'
        },
        glowIntensity: 1.8,
        particleStyle: 'plasma'
    },
    [SkinType.QUANTUM]: {
        name: '量子纠缠',
        unlockLevel: 10,
        unlockStars: 3,
        colors: {
            [BlockType.ENERGY_CORE]: '#00ffcc',
            [BlockType.QUANTUM_CHIP]: '#cc00ff',
            [BlockType.PULSE_BATTERY]: '#ff00cc',
            [BlockType.SUPER_CRYSTAL]: '#ccff00',
            [BlockType.HOLO_PROJECTOR]: '#ff6600',
            [BlockType.NEURAL_LINK]: '#ff00aa'
        },
        glowIntensity: 2.0,
        particleStyle: 'quantum'
    }
};

// 奖励配置
const RewardConfig = {
    // 每日登录奖励
    DAILY_LOGIN: {
        DAY_1: { [ItemType.QUANTUM_SHUFFLE]: 1 },
        DAY_2: { [ItemType.SUPER_HAMMER]: 1 },
        DAY_3: { [ItemType.FORCE_SWAP]: 1 },
        DAY_4: { [ItemType.QUANTUM_SHUFFLE]: 2, points: 50 },
        DAY_5: { [ItemType.SUPER_HAMMER]: 2, points: 50 },
        DAY_6: { [ItemType.FORCE_SWAP]: 2, points: 100 },
        DAY_7: { [ItemType.QUANTUM_SHUFFLE]: 3, [ItemType.SUPER_HAMMER]: 3, [ItemType.FORCE_SWAP]: 3, points: 200 }
    },
    
    // 积分兑换价格
    EXCHANGE_PRICES: {
        [ItemType.QUANTUM_SHUFFLE]: 100,
        [ItemType.SUPER_HAMMER]: 150,
        [ItemType.FORCE_SWAP]: 200
    },
    
    // 关卡通关积分奖励
    LEVEL_POINTS: {
        ONE_STAR: 10,
        TWO_STAR: 25,
        THREE_STAR: 50
    }
};

// 成就类型
const AchievementType = {
    FIRST_WIN: 'first_win',
    LEVEL_5_COMPLETE: 'level_5_complete',
    ALL_LEVELS_COMPLETE: 'all_levels_complete',
    ALL_THREE_STARS: 'all_three_stars',
    COMBO_5: 'combo_5',
    COMBO_10: 'combo_10',
    SCORE_10000: 'score_10000',
    SCORE_50000: 'score_50000',
    DAILY_STREAK_7: 'daily_streak_7',
    MAGIC_CORE_USE: 'magic_core_use',
    ITEM_USE_50: 'item_use_50',
    SKIN_COLLECTOR: 'skin_collector'
};

// 成就配置
const AchievementConfig = {
    [AchievementType.FIRST_WIN]: {
        name: '初出茅庐',
        description: '完成第一个关卡',
        icon: 'trophy',
        rarity: 'common',
        points: 10
    },
    [AchievementType.LEVEL_5_COMPLETE]: {
        name: '渐入佳境',
        description: '通关第5关',
        icon: 'star',
        rarity: 'common',
        points: 20
    },
    [AchievementType.ALL_LEVELS_COMPLETE]: {
        name: '赛博征服者',
        description: '通关所有关卡',
        icon: 'crown',
        rarity: 'epic',
        points: 100
    },
    [AchievementType.ALL_THREE_STARS]: {
        name: '完美主义者',
        description: '所有关卡获得3星评价',
        icon: 'diamond',
        rarity: 'legendary',
        points: 200
    },
    [AchievementType.COMBO_5]: {
        name: '连击新手',
        description: '达成5连击',
        icon: 'zap',
        rarity: 'common',
        points: 15
    },
    [AchievementType.COMBO_10]: {
        name: '连击大师',
        description: '达成10连击',
        icon: 'lightning',
        rarity: 'rare',
        points: 50
    },
    [AchievementType.SCORE_10000]: {
        name: '分数达人',
        description: '单局得分达到10000分',
        icon: 'target',
        rarity: 'rare',
        points: 30
    },
    [AchievementType.SCORE_50000]: {
        name: '分数传奇',
        description: '单局得分达到50000分',
        icon: 'award',
        rarity: 'epic',
        points: 80
    },
    [AchievementType.DAILY_STREAK_7]: {
        name: '坚持不懈',
        description: '连续登录7天',
        icon: 'calendar',
        rarity: 'rare',
        points: 40
    },
    [AchievementType.MAGIC_CORE_USE]: {
        name: '魔力觉醒',
        description: '使用魔力核心消除全屏同色方块',
        icon: 'sparkles',
        rarity: 'rare',
        points: 25
    },
    [AchievementType.ITEM_USE_50]: {
        name: '道具收藏家',
        description: '累计使用50次道具',
        icon: 'tool',
        rarity: 'epic',
        points: 60
    },
    [AchievementType.SKIN_COLLECTOR]: {
        name: '时尚达人',
        description: '解锁所有皮肤',
        icon: 'palette',
        rarity: 'legendary',
        points: 150
    }
};

// 成就稀有度颜色
const AchievementRarityColors = {
    common: '#888888',
    rare: '#00aaff',
    epic: '#aa00ff',
    legendary: '#ffaa00'
};

// 成就图标 SVG path
const AchievementIcons = {
    trophy: '<path d="M18 2V4H6V2H4v6c0 2.55 1.92 4.63 4.39 4.94C9.34 14.3 10.6 15.58 12.22 16.1L11 19H7v2h10v-2h-4l-1.22-2.9c1.62-.52 2.88-1.8 3.83-3.16C18.08 12.63 20 10.55 20 8V2h-2zm-2 6c0 1.1-.9 2-2 2H8c-1.1 0-2-.9-2-2V6h12v2z"/>',
    star: '<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>',
    crown: '<path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .55-.45 1-1 1H6c-.55 0-1-.45-1-1v-1h14v1z"/>',
    diamond: '<path d="M12 2L2 7l10 15 10-15L12 2zm0 2.82L19.31 7 12 17.88 4.69 7 12 4.82z"/>',
    zap: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
    lightning: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
    target: '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"/>',
    award: '<path d="M12 2C9.79 2 8 3.79 8 6c0 2.21 1.79 4 4 4s4-1.79 4-4c0-2.21-1.79-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm-1 11.4V22h2v-2.6c3.94-.49 7-3.85 7-7.9 0-.83-.12-1.63-.33-2.38-1.07.83-2.37 1.38-3.67 1.38-.37 0-.73-.03-1.08-.08-.13.61-.25 1.23-.3 1.87 1.15.26 2.28.77 3.22 1.48.23.17.42.38.6.6-.94 3.54-4.06 6.13-7.44 6.03zM7 9.12c-.35.05-.71.08-1.08.08-1.3 0-2.6-.55-3.67-1.38-.21.75-.33 1.55-.33 2.38 0 4.05 3.06 7.41 7 7.9V22h2v-2.6c-3.36.1-6.48-2.49-7.42-6.03.18-.22.37-.43.6-.6.94-.71 2.07-1.22 3.22-1.48-.05-.64-.17-1.26-.3-1.87z"/>',
    calendar: '<path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM9 10H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z"/>',
    sparkles: '<path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8 5.8 21.3l2.4-7.4L2 9.4h7.6z"/>',
    tool: '<path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/>',
    palette: '<path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>'
};

// 导出所有常量
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        BlockType,
        BlockColors,
        SpecialType,
        ObstacleType,
        ItemType,
        TargetType,
        GameStatus,
        GameConfig,
        SoundEffects,
        SkinType,
        SkinConfig,
        RewardConfig,
        AchievementType,
        AchievementConfig,
        AchievementRarityColors,
        AchievementIcons
    };
}
