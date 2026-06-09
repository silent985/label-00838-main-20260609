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
    LEVEL_MASTER: 'level_master',
    COMBO_KING: 'combo_king',
    PERFECT_CLEAR: 'perfect_clear',
    STARS_COLLECTOR: 'stars_collector',
    ITEM_MASTER: 'item_master',
    POINTS_MILLIONAIRE: 'points_millionaire',
    SPEED_DEMON: 'speed_demon'
};

// 成就配置
const AchievementConfig = {
    [AchievementType.FIRST_WIN]: {
        id: AchievementType.FIRST_WIN,
        name: '初战告捷',
        description: '完成第一个关卡',
        icon: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
        color: '#ffd700'
    },
    [AchievementType.LEVEL_MASTER]: {
        id: AchievementType.LEVEL_MASTER,
        name: '关卡大师',
        description: '完成10个关卡',
        icon: '<path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z"/>',
        color: '#00f0ff'
    },
    [AchievementType.COMBO_KING]: {
        id: AchievementType.COMBO_KING,
        name: '连击王者',
        description: '达成5连击',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        color: '#ff0080'
    },
    [AchievementType.PERFECT_CLEAR]: {
        id: AchievementType.PERFECT_CLEAR,
        name: '完美通关',
        description: '以3星评价完成任意关卡',
        icon: '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>',
        color: '#00ff88'
    },
    [AchievementType.STARS_COLLECTOR]: {
        id: AchievementType.STARS_COLLECTOR,
        name: '星辰收藏家',
        description: '累计获得30颗星星',
        icon: '<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>',
        color: '#d000ff'
    },
    [AchievementType.ITEM_MASTER]: {
        id: AchievementType.ITEM_MASTER,
        name: '道具达人',
        description: '使用道具20次',
        icon: '<path d="M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5C13 2.12 11.88 1 10.5 1S8 2.12 8 3.5V5H4c-1.1 0-1.99.9-1.99 2v3.8H3.5c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.49 1.21-2.7 2.7-2.7s2.7 1.21 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5c1.38 0 2.5-1.12 2.5-2.5S21.88 11 20.5 11z"/>',
        color: '#ff8800'
    },
    [AchievementType.POINTS_MILLIONAIRE]: {
        id: AchievementType.POINTS_MILLIONAIRE,
        name: '积分富豪',
        description: '累计获得1000积分',
        icon: '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.4h1.96c.1 1.05.82 1.87 2.65 1.87 1.96 0 2.4-.98 2.4-1.59 0-.83-.44-1.61-2.67-2.14-2.48-.6-4.18-1.62-4.18-3.67 0-1.72 1.39-2.84 3.11-3.21V4h2.67v1.95c1.86.45 2.79 1.86 2.85 3.39H14.3c-.05-1.11-.64-1.87-2.22-1.87-1.5 0-2.4.68-2.4 1.64 0 .84.65 1.39 2.67 1.91s4.18 1.39 4.18 3.91c-.01 1.83-1.38 2.83-3.12 3.16z"/>',
        color: '#ff66b2'
    },
    [AchievementType.SPEED_DEMON]: {
        id: AchievementType.SPEED_DEMON,
        name: '闪电侠',
        description: '在剩余50%步数以上完成关卡',
        icon: '<path d="M7 2v11h3v9l7-12h-4l4-8z"/>',
        color: '#ffff00'
    }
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
        AchievementConfig
    };
}
