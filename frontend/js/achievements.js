// -*- coding: utf-8 -*-
/**
 * 赛博消消乐 - 成就管理器
 */

class AchievementManager {
    constructor() {
        this.unlockedAchievements = {};
        this.stats = {
            totalLevelsCompleted: 0,
            maxCombo: 0,
            totalStars: 0,
            totalItemsUsed: 0,
            totalPointsEarned: 0,
            perfectClears: 0,
            fastClears: 0
        };
    }
    
    init() {
        this.loadFromProgress();
    }
    
    loadFromProgress() {
        if (gameEngine && gameEngine.playerProgress) {
            const progress = gameEngine.playerProgress;
            this.unlockedAchievements = progress.achievements || {};
            this.stats = {
                totalLevelsCompleted: Object.keys(progress.completedLevels || {}).length,
                maxCombo: progress.maxCombo || 0,
                totalStars: progress.totalStars || 0,
                totalItemsUsed: progress.totalItemsUsed || 0,
                totalPointsEarned: progress.totalPointsEarned || 0,
                perfectClears: progress.perfectClears || 0,
                fastClears: progress.fastClears || 0
            };
        }
    }
    
    saveToProgress() {
        if (gameEngine && gameEngine.playerProgress) {
            gameEngine.playerProgress.achievements = { ...this.unlockedAchievements };
            gameEngine.playerProgress.maxCombo = this.stats.maxCombo;
            gameEngine.playerProgress.totalItemsUsed = this.stats.totalItemsUsed;
            gameEngine.playerProgress.totalPointsEarned = this.stats.totalPointsEarned;
            gameEngine.playerProgress.perfectClears = this.stats.perfectClears;
            gameEngine.playerProgress.fastClears = this.stats.fastClears;
            gameEngine.saveProgress();
        }
    }
    
    getAllAchievements() {
        const achievements = [];
        for (const [type, config] of Object.entries(AchievementConfig)) {
            achievements.push({
                ...config,
                isUnlocked: !!this.unlockedAchievements[type],
                unlockedAt: this.unlockedAchievements[type] || null
            });
        }
        return achievements;
    }
    
    isUnlocked(achievementType) {
        return !!this.unlockedAchievements[achievementType];
    }
    
    unlock(achievementType) {
        if (this.unlockedAchievements[achievementType]) {
            return false;
        }
        
        const config = AchievementConfig[achievementType];
        if (!config) return false;
        
        this.unlockedAchievements[achievementType] = new Date().toISOString();
        this.saveToProgress();
        
        eventBus.emit(GameEvents.ACHIEVEMENT_UNLOCK, {
            type: achievementType,
            config
        });
        
        return true;
    }
    
    checkLevelComplete(levelId, stars, movesLeft, maxMoves, score) {
        const newlyUnlocked = [];
        
        if (!this.isUnlocked(AchievementType.FIRST_WIN)) {
            if (this.unlock(AchievementType.FIRST_WIN)) {
                newlyUnlocked.push(AchievementType.FIRST_WIN);
            }
        }
        
        if (stars >= 3) {
            if (!this.isUnlocked(AchievementType.PERFECT_CLEAR)) {
                if (this.unlock(AchievementType.PERFECT_CLEAR)) {
                    newlyUnlocked.push(AchievementType.PERFECT_CLEAR);
                }
            }
            this.stats.perfectClears++;
        }
        
        const movesPercent = movesLeft / maxMoves;
        if (movesPercent >= 0.5) {
            if (!this.isUnlocked(AchievementType.SPEED_DEMON)) {
                if (this.unlock(AchievementType.SPEED_DEMON)) {
                    newlyUnlocked.push(AchievementType.SPEED_DEMON);
                }
            }
            this.stats.fastClears++;
        }
        
        if (this.stats.totalLevelsCompleted >= 10) {
            if (!this.isUnlocked(AchievementType.LEVEL_MASTER)) {
                if (this.unlock(AchievementType.LEVEL_MASTER)) {
                    newlyUnlocked.push(AchievementType.LEVEL_MASTER);
                }
            }
        }
        
        if (this.stats.totalStars >= 30) {
            if (!this.isUnlocked(AchievementType.STARS_COLLECTOR)) {
                if (this.unlock(AchievementType.STARS_COLLECTOR)) {
                    newlyUnlocked.push(AchievementType.STARS_COLLECTOR);
                }
            }
        }
        
        this.saveToProgress();
        return newlyUnlocked;
    }
    
    checkCombo(combo) {
        if (combo > this.stats.maxCombo) {
            this.stats.maxCombo = combo;
            this.saveToProgress();
        }
        
        if (combo >= 5) {
            if (!this.isUnlocked(AchievementType.COMBO_KING)) {
                if (this.unlock(AchievementType.COMBO_KING)) {
                    return [AchievementType.COMBO_KING];
                }
            }
        }
        return [];
    }
    
    checkItemUse() {
        this.stats.totalItemsUsed++;
        this.saveToProgress();
        
        if (this.stats.totalItemsUsed >= 20) {
            if (!this.isUnlocked(AchievementType.ITEM_MASTER)) {
                if (this.unlock(AchievementType.ITEM_MASTER)) {
                    return [AchievementType.ITEM_MASTER];
                }
            }
        }
        return [];
    }
    
    checkPointsEarned(points) {
        this.stats.totalPointsEarned += points;
        this.saveToProgress();
        
        if (this.stats.totalPointsEarned >= 1000) {
            if (!this.isUnlocked(AchievementType.POINTS_MILLIONAIRE)) {
                if (this.unlock(AchievementType.POINTS_MILLIONAIRE)) {
                    return [AchievementType.POINTS_MILLIONAIRE];
                }
            }
        }
        return [];
    }
    
    incrementLevelCount() {
        this.stats.totalLevelsCompleted = Object.keys(gameEngine.playerProgress.completedLevels || {}).length;
    }
    
    updateStarCount(totalStars) {
        this.stats.totalStars = totalStars;
        if (totalStars >= 30) {
            if (!this.isUnlocked(AchievementType.STARS_COLLECTOR)) {
                if (this.unlock(AchievementType.STARS_COLLECTOR)) {
                    return [AchievementType.STARS_COLLECTOR];
                }
            }
        }
        return [];
    }
    
    getUnlockCount() {
        return Object.keys(this.unlockedAchievements).length;
    }
    
    getTotalCount() {
        return Object.keys(AchievementConfig).length;
    }
    
    formatUnlockDate(isoString) {
        if (!isoString) return '';
        const date = new Date(isoString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${year}-${month}-${day} ${hours}:${minutes}`;
    }
}

const achievementManager = new AchievementManager();
