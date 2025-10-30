import { useEffect, useRef, useState, useCallback } from "react";
import { Player, Enemy, Projectile } from "@/types/game";
import { calculateDistance, checkCollision, moveTowards, calculateAngle, getRandomEnemyType } from "@/lib/gameLogic";
import GameStats from "./GameStats";
import LevelUpModal from "./LevelUpModal";
import GameOver from "./GameOver";

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;
const INITIAL_PLAYER: Player = {
  x: CANVAS_WIDTH / 2,
  y: CANVAS_HEIGHT / 2,
  radius: 15,
  health: 100,
  maxHealth: 100,
  speed: 2.5,
  level: 1,
  xp: 0,
  xpToNextLevel: 100,
  damage: 10,
  attackSpeed: 0.7,
  attackRange: 180,
};

const GameCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [player, setPlayer] = useState<Player>(INITIAL_PLAYER);
  const [enemies, setEnemies] = useState<(Enemy & { id: string })[]>([]);
  const [projectiles, setProjectiles] = useState<Projectile[]>([]);
  const [keys, setKeys] = useState<Set<string>>(new Set());
  const [gameRunning, setGameRunning] = useState(true);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const lastAttackRef = useRef(0);
  const animationRef = useRef<number>();
  const enemySpawnRef = useRef<number>(0);

  const spawnEnemy = useCallback(() => {
    const side = Math.floor(Math.random() * 4);
    let x = 0, y = 0;
    
    switch(side) {
      case 0: x = Math.random() * CANVAS_WIDTH; y = -30; break;
      case 1: x = CANVAS_WIDTH + 30; y = Math.random() * CANVAS_HEIGHT; break;
      case 2: x = Math.random() * CANVAS_WIDTH; y = CANVAS_HEIGHT + 30; break;
      case 3: x = -30; y = Math.random() * CANVAS_HEIGHT; break;
    }

    const enemyType = getRandomEnemyType();
    const baseHealth = (30 + player.level * 10) * enemyType.healthMultiplier;
    const baseSpeed = (1 + player.level * 0.1) * enemyType.speedMultiplier;
    const baseDamage = (10 + player.level * 2) * enemyType.damageMultiplier;
    const baseXp = (20 + player.level * 5) * enemyType.xpMultiplier;
    
    return {
      id: `enemy-${Date.now()}-${Math.random()}`,
      x,
      y,
      radius: 12 * enemyType.radiusMultiplier,
      health: baseHealth,
      maxHealth: baseHealth,
      speed: baseSpeed,
      damage: baseDamage,
      xpValue: baseXp,
      type: enemyType.type,
      color: enemyType.color,
    };
  }, [player.level]);

  const findNearestEnemy = useCallback(() => {
    let nearest: (Enemy & { id: string }) | null = null;
    let minDistance = player.attackRange;

    enemies.forEach((enemy) => {
      const distance = calculateDistance(player, enemy);
      if (distance < minDistance) {
        minDistance = distance;
        nearest = enemy;
      }
    });

    return nearest;
  }, [enemies, player]);

  const shoot = useCallback(() => {
    const now = Date.now();
    const attackCooldown = 1000 / player.attackSpeed;
    
    if (now - lastAttackRef.current < attackCooldown) return;
    
    const target = findNearestEnemy();
    if (!target) return;

    const angle = calculateAngle(player, target);
    setProjectiles(prev => [...prev, {
      x: player.x,
      y: player.y,
      radius: 5,
      damage: player.damage,
      speed: 8,
      angle,
      targetId: target.id,
    }]);
    
    lastAttackRef.current = now;
  }, [player, findNearestEnemy]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setKeys(prev => new Set(prev).add(e.key.toLowerCase()));
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      setKeys(prev => {
        const newKeys = new Set(prev);
        newKeys.delete(e.key.toLowerCase());
        return newKeys;
      });
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  useEffect(() => {
    if (!gameRunning || showLevelUp || gameOver) return;

    const gameLoop = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!ctx || !canvas) return;

      // Clear canvas
      ctx.fillStyle = "#0a0a0f";
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Move player
      setPlayer(prev => {
        let newX = prev.x;
        let newY = prev.y;

        if (keys.has("w") || keys.has("arrowup")) newY -= prev.speed;
        if (keys.has("s") || keys.has("arrowdown")) newY += prev.speed;
        if (keys.has("a") || keys.has("arrowleft")) newX -= prev.speed;
        if (keys.has("d") || keys.has("arrowright")) newX += prev.speed;

        newX = Math.max(prev.radius, Math.min(CANVAS_WIDTH - prev.radius, newX));
        newY = Math.max(prev.radius, Math.min(CANVAS_HEIGHT - prev.radius, newY));

        return { ...prev, x: newX, y: newY };
      });

      // Auto shoot
      shoot();

      // Update projectiles
      setProjectiles(prev => prev
        .map(proj => ({
          ...proj,
          x: proj.x + Math.cos(proj.angle) * proj.speed,
          y: proj.y + Math.sin(proj.angle) * proj.speed,
        }))
        .filter(proj => 
          proj.x >= 0 && proj.x <= CANVAS_WIDTH && 
          proj.y >= 0 && proj.y <= CANVAS_HEIGHT
        )
      );

      // Update enemies
      setEnemies(prev => prev.map(enemy => {
        const newPos = moveTowards(enemy, player, enemy.speed);
        return { ...enemy, x: newPos.x, y: newPos.y };
      }));

      // Check projectile-enemy collisions
      setProjectiles(prevProj => {
        const remainingProj: Projectile[] = [];
        
        prevProj.forEach(proj => {
          let hit = false;
          
          setEnemies(prevEnemies => prevEnemies.map(enemy => {
            if (!hit && checkCollision(proj, enemy)) {
              hit = true;
              const newHealth = enemy.health - proj.damage;
              
              if (newHealth <= 0) {
                setPlayer(p => {
                  const newXp = p.xp + enemy.xpValue;
                  if (newXp >= p.xpToNextLevel) {
                    setShowLevelUp(true);
                    setGameRunning(false);
                    return {
                      ...p,
                      xp: newXp - p.xpToNextLevel,
                      level: p.level + 1,
                      xpToNextLevel: Math.floor(p.xpToNextLevel * 1.5),
                    };
                  }
                  return { ...p, xp: newXp };
                });
                return { ...enemy, health: 0 };
              }
              
              return { ...enemy, health: newHealth };
            }
            return enemy;
          }));
          
          if (!hit) remainingProj.push(proj);
        });
        
        return remainingProj;
      });

      // Remove dead enemies
      setEnemies(prev => prev.filter(e => e.health > 0));

      // Check player-enemy collisions
      enemies.forEach(enemy => {
        if (checkCollision(player, enemy)) {
          setPlayer(prev => {
            const newHealth = prev.health - 0.5;
            if (newHealth <= 0) {
              setGameOver(true);
              setGameRunning(false);
              return { ...prev, health: 0 };
            }
            return { ...prev, health: newHealth };
          });
        }
      });

      // Spawn enemies - increases with level
      enemySpawnRef.current++;
      const baseSpawnRate = 90;
      const spawnRate = Math.max(30, baseSpawnRate - player.level * 3); // Faster spawns as level increases
      const enemiesPerSpawn = Math.floor(1 + player.level / 3); // More enemies per spawn at higher levels
      
      if (enemySpawnRef.current % spawnRate === 0) {
        const newEnemies = Array.from({ length: enemiesPerSpawn }, () => spawnEnemy());
        setEnemies(prev => [...prev, ...newEnemies]);
      }

      // Draw grid
      ctx.strokeStyle = "rgba(0, 255, 255, 0.1)";
      ctx.lineWidth = 1;
      for (let x = 0; x < CANVAS_WIDTH; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, CANVAS_HEIGHT);
        ctx.stroke();
      }
      for (let y = 0; y < CANVAS_HEIGHT; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(CANVAS_WIDTH, y);
        ctx.stroke();
      }

      // Draw player
      ctx.fillStyle = "#00ffff";
      ctx.shadowBlur = 20;
      ctx.shadowColor = "#00ffff";
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Draw enemies
      enemies.forEach(enemy => {
        ctx.fillStyle = enemy.color;
        ctx.shadowBlur = 15;
        ctx.shadowColor = enemy.color;
        ctx.beginPath();
        ctx.arc(enemy.x, enemy.y, enemy.radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Add extra visual indicators for special types
        if (enemy.type === "elite") {
          ctx.strokeStyle = enemy.color;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(enemy.x, enemy.y, enemy.radius + 3, 0, Math.PI * 2);
          ctx.stroke();
        }
        
        // Health bar
        const barWidth = enemy.radius * 2;
        const barHeight = 4;
        const healthPercent = enemy.health / enemy.maxHealth;
        
        ctx.shadowBlur = 0;
        ctx.fillStyle = "rgba(255, 0, 0, 0.5)";
        ctx.fillRect(enemy.x - barWidth/2, enemy.y - enemy.radius - 10, barWidth, barHeight);
        ctx.fillStyle = "#00ff00";
        ctx.fillRect(enemy.x - barWidth/2, enemy.y - enemy.radius - 10, barWidth * healthPercent, barHeight);
      });

      // Draw projectiles
      ctx.shadowBlur = 0;
      projectiles.forEach(proj => {
        ctx.fillStyle = "#ffff00";
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#ffff00";
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, proj.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      animationRef.current = requestAnimationFrame(gameLoop);
    };

    animationRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [gameRunning, showLevelUp, gameOver, keys, player, enemies, projectiles, shoot, spawnEnemy]);

  const handleUpgradeSelect = (upgradeFn: (p: Player) => Player) => {
    setPlayer(upgradeFn);
    setShowLevelUp(false);
    setGameRunning(true);
  };

  const handleRestart = () => {
    setPlayer(INITIAL_PLAYER);
    setEnemies([]);
    setProjectiles([]);
    setGameOver(false);
    setGameRunning(true);
    enemySpawnRef.current = 0;
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <GameStats player={player} />
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          className="border-2 border-primary rounded-lg"
          style={{ boxShadow: "var(--shadow-neon-cyan)" }}
        />
        {!gameRunning && !gameOver && !showLevelUp && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg">
            <div className="text-center">
              <p className="text-2xl mb-4 text-primary">Use WASD to move</p>
              <p className="text-lg text-muted-foreground">Auto-attacking enabled</p>
            </div>
          </div>
        )}
      </div>
      <div className="text-sm text-muted-foreground">
        Controls: WASD or Arrow Keys to move • Auto-attack nearby enemies
      </div>
      <LevelUpModal
        isOpen={showLevelUp}
        onSelect={handleUpgradeSelect}
        level={player.level}
      />
      <GameOver
        isOpen={gameOver}
        level={player.level}
        onRestart={handleRestart}
      />
    </div>
  );
};

export default GameCanvas;
