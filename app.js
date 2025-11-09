class Character {
  constructor(name, hp, attack, defence) {
    this.name = name;
    this.hp = hp;
    this.attack = attack;
    this.defence = defence;
    this.maxHp = hp;
    this.isAlive = true;
  }

  takeDemage(demage) {
    const actualDemage = Math.max(demage - this.defence, 0);
    this.hp -= actualDemage;
    if (this.hp <= 0) {
      this.hp = 0;
      this.isAlive = false;
    }
    return actualDemage;
  }

  heal(amount) {
    this.hp = Math.min(this.hp + amount, this.maxHp);
  }

  getHpPercentage() {
    return (this.hp / this.maxHp) * 100;
  }
}

class Player extends Character {
  constructor() {
    super("Savasci", 100, 20, 5);
    this.level = 1;
  }

  levelUp() {
    this.level++;
    this.maxHp += 20;
    this.hp = this.maxHp;
    this.attack += 3;
    this.defence += 1;
  }

  attackEnemy(target) {
    const damage = this.attack + Math.floor(Math.random() * 10);
    const isCritical = Math.random() < 0.25;
    const finalDemage = isCritical ? damage * 2 : damage;
    const actualDemage = target.takeDemage(finalDemage);
    return { damage: actualDemage, isCritical: isCritical };
  }
}

class Enemy extends Character {
  constructor(level = 1) {
    const baseHp = 100 + (level - 1) * 20;
    const baseAttack = 20 + (level - 1) * 3;
    const baseDefence = 5 + (level - 1) * 1;
    super("Ejderha", baseHp, baseAttack, baseDefence);
    this.level = level;
  }
  attackEnemy(target) {
    const damage = this.attack + Math.floor(Math.random() * 8);
    const isCritical = Math.random() < 0.2;
    const finalDemage = isCritical ? damage * 2 : damage;
    const actualDemage = target.takeDemage(finalDemage);
    return { damage: actualDemage, isCritical: isCritical };
  }
}

class Game {
  constructor() {
    this.player = new Player();
    this.enemy = new Enemy(this.player.level);
    this.healCount = 3;
    this.updateUI();
    this.updateActionLog(`Savaş Başladı! İlk Hamleni Yap`);
  }

  updateActionLog(message) {
    document.getElementById("action-log").textContent = message;
  }

  playerAttack() {
    if (!this.player.isAlive || !this.enemy.isAlive) return;
    const result = this.player.attackEnemy(this.enemy);
    if (result.isCritical) {
      this.updateActionLog(
        `KRİTİK VURUŞ! ${this.player.name} ${result.damage} hasar verdi`
      );
    } else {
      this.updateActionLog(`${this.player.name} ${result.damage} hasar verdi`);
    }
    this.updateUI();
    if (!this.enemy.isAlive) {
      this.gameOver(true);
      return;
    }

    setTimeout(() => {
      this.enemyAttack();
    }, 1000);
  }

  enemyAttack() {
    if (!this.player.isAlive || !this.enemy.isAlive) return;

    const result = this.enemy.attackEnemy(this.player);
    if (result.isCritical) {
      this.updateActionLog(
        `KRİTİK VURUŞ! ${this.enemy.name} ${result.damage} hasar verdi`
      );
    } else {
      this.updateActionLog(`${this.enemy.name} ${result.damage} hasar verdi`);
    }

    this.updateUI();

    if (!this.player.isAlive) {
      this.gameOver(false);
      return;
    }
  }

  playerHeal() {
    if (!this.player.isAlive || !this.enemy.isAlive || this.healCount <= 0)
      return;
    this.healCount--;
    this.player.heal(30 + (this.player.level)*2);
    this.updateActionLog(`${this.player.name} iyileşti.`);
    this.updateUI();

    setTimeout(() => {
      this.enemyAttack();
    }, 1000);
  }

  gameOver(playerWon) {
    const gameOverDiv = document.getElementById("gameOver");
    document.querySelector(".attack-btn").disabled = true;
    document.querySelector(".heal-btn").disabled = true;
    if (playerWon) {
      this.player.levelUp();
      this.enemy = new Enemy(this.player.level);
      this.healCount = 3;
      gameOverDiv.className = "game-over win";
      gameOverDiv.textContent = `Seviye atladınız! ${this.player.level}`;
      this.updateActionLog(
        `Daha güçlü bir ${this.enemy.name} ile savaşacaksınız`
      );

      setTimeout(() => {
        document.querySelector(".attack-btn").disabled = false;
        document.querySelector(".heal-btn").disabled = false;
        gameOverDiv.innerHTML = "";
        gameOverDiv.className = "";
        this.updateUI();
        this.updateActionLog(`Seviye ${this.player.level} başladı.`);
      }, 3000);
    } else {
      gameOverDiv.className = "game-over lose";
      gameOverDiv.textContent = `Kaybettiniz! ${this.player.level}'e ulaştınız.`;
    }
  }

  updateUI() {
    document.getElementById("currentLevel").textContent = this.player.level;
    document.getElementById("playerHp").textContent = this.player.hp;
    document.getElementById("playerMaxHp").textContent = this.player.maxHp;
    document.getElementById("playerAttack").textContent = this.player.attack;
    document.getElementById("playerDefense").textContent = this.player.defence;
    const playerPercentage = this.player.getHpPercentage();
    document.getElementById("playerHpBar").textContent =
      Math.round(playerPercentage) + "%";
    document.getElementById("playerHpBar").style.width = playerPercentage + "%";

    document.getElementById("enemyHp").textContent = this.enemy.hp;
    document.getElementById("enemyMaxHp").textContent = this.enemy.maxHp;
    document.getElementById("enemyAttack").textContent = this.enemy.attack;
    document.getElementById("enemyDefense").textContent = this.enemy.defence;
    const enemyPercentage = this.enemy.getHpPercentage();
    document.getElementById("enemyHpBar").textContent =
      Math.round(enemyPercentage) + "%";
    document.getElementById("enemyHpBar").style.width = enemyPercentage + "%";
    const healBtn = document.querySelector(".heal-btn");
    if (this.healCount <= 0) {
      healBtn.disabled = true;
      healBtn.textContent = "İyileşme yapılamıyor.";
    } else {
      healBtn.disabled = false;
      healBtn.textContent = `İyileş (%${30 + (this.player.level)*2}) [Kalan: ${this.healCount}]`;
    }
  }
  reset() {
    this.player = new Player();
    this.enemy = new Enemy(this.player.level);
    this.healCount = 3;
    document.getElementById("gameOver").innerHTML = "";
    document.getElementById("gameOver").className = "";
    document.querySelector(".attack-btn").disabled = false;
    document.querySelector(".heal-btn").disabled = false;
    this.updateUI();
  }
}

const game = new Game();
