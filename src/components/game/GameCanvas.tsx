import { useEffect, useRef, useState, useCallback } from "react";
import { Player, Enemy, Projectile, PowerUp } from "@/types/game";
import { PlayerShape, AuraType } from "@/types/shop";
import { calculateDistance, checkCollision, moveTowards, calculateAngle, getRandomEnemyType, getBossEnemyType } from "@/lib/gameLogic";
import { getSkinBuff, getAuraBuff, applyBuffs } from "@/lib/shopBuffs";
import GameStats from "./GameStats";
import LevelUpModal from "./LevelUpModal";
import GameOver from "./GameOver";
import DevMenu from "./DevMenu";
import { Button } from "@/components/ui/button";

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;

interface GameCanvasProps {
  onBackToMenu: () => void;
  secretSkin?: boolean;
  onCoinsEarned?: (amount: number) => void;
  equippedSkin?: PlayerShape;
  equippedAura?: AuraType;
  isHardcoreMode?: boolean;
  onHardcoreAuraUnlock?: () => void;
  onGodAuraUnlock?: () => void;
  devModeActive?: boolean;
}

const GameCanvas = ({ onBackToMenu, secretSkin = false, onCoinsEarned, equippedSkin = "circle", equippedAura = "none", isHardcoreMode = false, onHardcoreAuraUnlock, onGodAuraUnlock, devModeActive = false }: GameCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [cameraX, setCameraX] = useState(0);
  const [cameraY, setCameraY] = useState(0);
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);
  const [touchMove, setTouchMove] = useState<{ x: number; y: number } | null>(null);
  
  // Apply skin and aura buffs to initial player
  const getInitialPlayer = useCallback((): Player => {
    const skinBuff = getSkinBuff(equippedSkin);
    const auraBuff = getAuraBuff(equippedAura);
    const buffedStats = applyBuffs(
      {
        speed: 2.5,
        damage: 10,
        health: 100,
        attackSpeed: 0.7,
        xpMultiplier: 1,
      },
      skinBuff,
      auraBuff
    );
    
    return {
      x: CANVAS_WIDTH / 2,
      y: CANVAS_HEIGHT / 2,
      radius: 15,
      health: buffedStats.health,
      maxHealth: buffedStats.health,
      speed: buffedStats.speed,
      level: 1,
      xp: 0,
      xpToNextLevel: 100,
      damage: buffedStats.damage,
      attackSpeed: buffedStats.attackSpeed,
      attackRange: 180,
      sawBlades: 0,
      pets: [],
      slowFieldRadius: 0,
      piercing: 0,
      multishot: 0,
      projectileSize: 1,
      xpMultiplier: buffedStats.xpMultiplier,
      healthRegen: 0,
      critChance: 0,
      critDamage: 2,
      godMode: false,
      shield: 0,
      damageBoost: 1,
      magnetRadius: 0,
    };
  }, [equippedSkin, equippedAura]);
  
  const [player, setPlayer] = useState<Player>(getInitialPlayer());
  const [enemies, setEnemies] = useState<(Enemy & { id: string })[]>([]);
  const [projectiles, setProjectiles] = useState<Projectile[]>([]);
  const [powerUps, setPowerUps] = useState<PowerUp[]>([]);
  const [sawBladeAngles, setSawBladeAngles] = useState<number[]>([]);
  const [keys, setKeys] = useState<Set<string>>(new Set());
  const [gameRunning, setGameRunning] = useState(true);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [showDevMenu, setShowDevMenu] = useState(false);
  const [wave, setWave] = useState(1);
  const [enemiesThisWave, setEnemiesThisWave] = useState(0);
  const [enemiesToSpawn, setEnemiesToSpawn] = useState(5);
  const [waveTransition, setWaveTransition] = useState(false);
  const [bossSpawned, setBossSpawned] = useState(false);
  const lastAttackRef = useRef(0);
  const animationRef = useRef<number>();
const enemySpawnRef = useRef<number>(0);
const hardcoreUnlockTriggered = useRef(false);

  const spawnEnemy = useCallback((isBoss: boolean = false) => {
    const side = Math.floor(Math.random() * 4);
    let x = 0, y = 0;
    
    // Spawn relative to camera position for infinite map
    switch(side) {
      case 0: x = cameraX + Math.random() * CANVAS_WIDTH; y = cameraY - 30; break;
      case 1: x = cameraX + CANVAS_WIDTH + 30; y = cameraY + Math.random() * CANVAS_HEIGHT; break;
      case 2: x = cameraX + Math.random() * CANVAS_WIDTH; y = cameraY + CANVAS_HEIGHT + 30; break;
      case 3: x = cameraX - 30; y = cameraY + Math.random() * CANVAS_HEIGHT; break;
    }

    const enemyType = isBoss ? getBossEnemyType() : getRandomEnemyType(wave);
    const hardcoreMultiplier = isHardcoreMode ? 2.5 : 1;
    const waveMultiplier = 1 + (wave * 0.15);
    const baseHealth = (50 + player.level * 15) * enemyType.healthMultiplier * hardcoreMultiplier * waveMultiplier;
    const baseSpeed = (1 + player.level * 0.1) * enemyType.speedMultiplier * (isHardcoreMode ? 1.3 : 1);
    const baseDamage = (10 + player.level * 2) * enemyType.damageMultiplier * hardcoreMultiplier;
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
      isShooter: enemyType.isShooter,
      shootRange: enemyType.shootRange,
      shootSpeed: enemyType.shootSpeed,
      shootCooldown: enemyType.shootCooldown,
      lastShot: 0,
      isBoss: isBoss,
    };
  }, [player.level, wave, isHardcoreMode, cameraX, cameraY]);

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

  const spawnPowerUp = useCallback((x: number, y: number) => {
    // 30% chance to drop a power-up
    if (Math.random() > 0.3) return;

    const types: PowerUp['type'][] = ["health", "shield", "damage", "magnet", "bomb"];
    const weights = [40, 20, 25, 10, 5]; // Health most common, bomb rarest
    
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    let random = Math.random() * totalWeight;
    
    let selectedType: PowerUp['type'] = "health";
    for (let i = 0; i < types.length; i++) {
      random -= weights[i];
      if (random <= 0) {
        selectedType = types[i];
        break;
      }
    }

    const powerUp: PowerUp = {
      id: `powerup-${Date.now()}-${Math.random()}`,
      type: selectedType,
      x,
      y,
      radius: 12,
      duration: selectedType === "health" ? undefined : 10000, // 10 seconds for temporary buffs
    };

    setPowerUps(prev => [...prev, powerUp]);
  }, []);

  const shoot = useCallback(() => {
    const now = Date.now();
    const attackCooldown = 1000 / player.attackSpeed;
    
    if (now - lastAttackRef.current < attackCooldown) return;
    
    const target = findNearestEnemy();
    if (!target) return;

    const angle = calculateAngle(player, target);
    const baseRadius = 5 * player.projectileSize;
    const finalDamage = player.damage * (player.damageBoost || 1);
    
    const newProjectiles = [{
      x: player.x,
      y: player.y,
      radius: baseRadius,
      damage: finalDamage,
      speed: 8,
      angle,
      targetId: target.id,
    }];

    // Add additional projectiles for multishot
    if (player.multishot > 0) {
      const spreadAngle = Math.PI / 8; // 22.5 degrees between shots
      for (let i = 1; i <= player.multishot; i++) {
        // Add projectiles on both sides
        newProjectiles.push({
          x: player.x,
          y: player.y,
          radius: baseRadius,
          damage: finalDamage,
          speed: 8,
          angle: angle + (spreadAngle * Math.ceil(i / 2) * (i % 2 === 0 ? -1 : 1)),
          targetId: target.id,
        });
      }
    }

    setProjectiles(prev => [...prev, ...newProjectiles]);
    
    lastAttackRef.current = now;
    
    // Pets shoot
    const updatedPets = player.pets.map(pet => {
      if (now - pet.lastAttack > 1000 / pet.attackSpeed) {
        const petTarget = findNearestEnemy();
        if (petTarget) {
          const petAngle = calculateAngle(pet, petTarget);
          setProjectiles(prev => [...prev, {
            x: pet.x,
            y: pet.y,
            radius: 4,
            damage: pet.damage,
            speed: 7,
            angle: petAngle,
            targetId: petTarget.id,
          }]);
        }
        return { ...pet, lastAttack: now };
      }
      return pet;
    });
    
    setPlayer(p => ({ ...p, pets: updatedPets }));
  }, [player, findNearestEnemy]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle dev menu with ` key
      if (e.key === "`" && devModeActive) {
        e.preventDefault();
        setShowDevMenu(prev => !prev);
        return;
      }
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
  }, [devModeActive]);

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

        // Keyboard controls
        if (keys.has("w") || keys.has("arrowup")) newY -= prev.speed;
        if (keys.has("s") || keys.has("arrowdown")) newY += prev.speed;
        if (keys.has("a") || keys.has("arrowleft")) newX -= prev.speed;
        if (keys.has("d") || keys.has("arrowright")) newX += prev.speed;

        // Touch controls
        if (touchMove && touchStart) {
          const dx = touchMove.x - touchStart.x;
          const dy = touchMove.y - touchStart.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance > 10) {
            const normalizedDx = dx / distance;
            const normalizedDy = dy / distance;
            newX += normalizedDx * prev.speed;
            newY += normalizedDy * prev.speed;
          }
        }

        // No boundaries - infinite map

        // Update pets to follow player with delay
        const updatedPets = prev.pets.map((pet, index) => {
          const offset = 40 + index * 30;
          const angle = (Date.now() / 1000 + index * (Math.PI * 2 / Math.max(prev.pets.length, 1))) % (Math.PI * 2);
          const targetX = newX + Math.cos(angle) * offset;
          const targetY = newY + Math.sin(angle) * offset;
          
          const moveSpeed = 4;
          const dx = targetX - pet.x;
          const dy = targetY - pet.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist > 5) {
            return {
              ...pet,
              x: pet.x + (dx / dist) * Math.min(moveSpeed, dist),
              y: pet.y + (dy / dist) * Math.min(moveSpeed, dist),
            };
          }
          return pet;
        });

        return { ...prev, x: newX, y: newY, pets: updatedPets };
      });

      // Update camera to follow player smoothly
      setCameraX(player.x - CANVAS_WIDTH / 2);
      setCameraY(player.y - CANVAS_HEIGHT / 2);

      // Health regeneration
      if (player.healthRegen > 0) {
        setPlayer(prev => ({
          ...prev,
          health: Math.min(prev.health + prev.healthRegen / 60, prev.maxHealth)
        }));
      }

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
        let speed = enemy.speed;
        
        // Apply slow field
        if (player.slowFieldRadius > 0) {
          const distToPlayer = calculateDistance(enemy, player);
          if (distToPlayer < player.slowFieldRadius) {
            speed *= 0.3; // 70% slow
          }
        }
        
        // Shooters keep distance, melee enemies chase
        const distToPlayer = calculateDistance(enemy, player);
        
        if (enemy.isShooter && enemy.shootRange) {
          const minDistance = enemy.shootRange * 0.7;
          if (distToPlayer < minDistance) {
            // Move away from player
            const angle = calculateAngle(player, enemy);
            return {
              ...enemy,
              x: enemy.x + Math.cos(angle) * speed,
              y: enemy.y + Math.sin(angle) * speed,
            };
          } else if (distToPlayer > enemy.shootRange) {
            // Move closer to player
            const newPos = moveTowards(enemy, player, speed);
            return { ...enemy, x: newPos.x, y: newPos.y };
          }
          return enemy;
        } else {
          const newPos = moveTowards(enemy, player, speed);
          return { ...enemy, x: newPos.x, y: newPos.y };
        }
      }));

      // Enemy shooting
      const now = Date.now();
      setEnemies(prev => prev.map(enemy => {
        if (enemy.isShooter && enemy.shootRange && enemy.shootCooldown && enemy.shootSpeed) {
          const distToPlayer = calculateDistance(enemy, player);
          if (distToPlayer <= enemy.shootRange && now - (enemy.lastShot || 0) > enemy.shootCooldown) {
            const angle = calculateAngle(enemy, player);
            setProjectiles(prevProj => [...prevProj, {
              x: enemy.x,
              y: enemy.y,
              radius: 4,
              damage: enemy.damage,
              speed: enemy.shootSpeed,
              angle,
              isEnemyProjectile: true,
            }]);
            return { ...enemy, lastShot: now };
          }
        }
        return enemy;
      }));

      // Check projectile-enemy collisions (player projectiles only)
      setProjectiles(prevProj => {
        const remainingProj: Projectile[] = [];
        
        prevProj.forEach(proj => {
          // Skip enemy projectiles for this check
          if (proj.isEnemyProjectile) {
            remainingProj.push(proj);
            return;
          }
          
          let hitCount = 0;
          const maxHits = 1 + player.piercing;
          
          setEnemies(prevEnemies => prevEnemies.map(enemy => {
            if (hitCount < maxHits && checkCollision(proj, enemy)) {
              hitCount++;
              
              // Apply critical strike
              const isCrit = Math.random() < player.critChance;
              const finalDamage = isCrit ? proj.damage * player.critDamage : proj.damage;
              
              const newHealth = enemy.health - finalDamage;
              
              if (newHealth <= 0) {
                // Spawn power-up at enemy location
                spawnPowerUp(enemy.x, enemy.y);
                
                setPlayer(p => {
                  const xpGained = enemy.xpValue * p.xpMultiplier;
                  const newXp = p.xp + xpGained;
                  if (newXp >= p.xpToNextLevel && !p.godMode) {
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
                // Award coins for killing enemy
                onCoinsEarned?.(Math.floor(enemy.xpValue / 10));
                return { ...enemy, health: 0 };
              }
              
              return { ...enemy, health: newHealth };
            }
            return enemy;
          }));
          
          if (hitCount < maxHits) remainingProj.push(proj);
        });
        
        return remainingProj;
      });

      // Check enemy projectile-player collisions
      setProjectiles(prev => prev.filter(proj => {
        if (proj.isEnemyProjectile && checkCollision(proj, player)) {
          setPlayer(p => {
            // Shield absorbs damage first
            if (p.shield && p.shield > 0) {
              const shieldDamage = Math.min(p.shield, proj.damage);
              return { ...p, shield: p.shield - shieldDamage };
            }
            
            const newHealth = p.health - proj.damage;
            if (newHealth <= 0) {
              setGameOver(true);
              setGameRunning(false);
              return { ...p, health: 0 };
            }
            return { ...p, health: newHealth };
          });
          return false;
        }
        return true;
      }));

      // Remove dead enemies
      setEnemies(prev => prev.filter(e => e.health > 0));

      // Update saw blade angles
      setSawBladeAngles(prev => {
        const angles = [];
        for (let i = 0; i < player.sawBlades; i++) {
          angles.push((Date.now() / 500 + (i * Math.PI * 2) / player.sawBlades) % (Math.PI * 2));
        }
        return angles;
      });

      // Check saw blade collisions
      sawBladeAngles.forEach((angle) => {
        const sawX = player.x + Math.cos(angle) * 60;
        const sawY = player.y + Math.sin(angle) * 60;
        
        setEnemies(prevEnemies => prevEnemies.map(enemy => {
          const dist = calculateDistance({ x: sawX, y: sawY }, enemy);
          if (dist < 15 + enemy.radius) {
            const newHealth = enemy.health - player.damage * 0.1; // Continuous damage
            if (newHealth <= 0) {
              spawnPowerUp(enemy.x, enemy.y);
              setPlayer(p => ({ ...p, xp: p.xp + enemy.xpValue }));
              onCoinsEarned?.(Math.floor(enemy.xpValue / 10));
              return { ...enemy, health: 0 };
            }
            return { ...enemy, health: newHealth };
          }
          return enemy;
        }));
      });

      // Check player-enemy collisions
      enemies.forEach(enemy => {
        if (checkCollision(player, enemy)) {
          setPlayer(prev => {
            // Shield absorbs damage first
            if (prev.shield && prev.shield > 0) {
              const shieldDamage = Math.min(prev.shield, 0.5);
              return { ...prev, shield: prev.shield - shieldDamage };
            }
            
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

      // Power-up collection and effects
      setPowerUps(prev => prev.filter(powerUp => {
        const magnetRange = player.magnetRadius || 0;
        const dist = calculateDistance(player, powerUp);
        
        // Auto-collect with magnet or manual collection
        if (dist < powerUp.radius + player.radius || (magnetRange > 0 && dist < magnetRange)) {
          // Apply power-up effect
          switch (powerUp.type) {
            case "health":
              setPlayer(p => ({
                ...p,
                health: Math.min(p.maxHealth, p.health + 50)
              }));
              break;
            case "shield":
              setPlayer(p => ({ ...p, shield: (p.shield || 0) + 30 }));
              setTimeout(() => {
                setPlayer(p => ({ ...p, shield: Math.max(0, (p.shield || 0) - 30) }));
              }, powerUp.duration);
              break;
            case "damage":
              setPlayer(p => ({ ...p, damageBoost: (p.damageBoost || 1) + 0.5 }));
              setTimeout(() => {
                setPlayer(p => ({ ...p, damageBoost: Math.max(1, (p.damageBoost || 1) - 0.5) }));
              }, powerUp.duration);
              break;
            case "magnet":
              setPlayer(p => ({ ...p, magnetRadius: 200 }));
              setTimeout(() => {
                setPlayer(p => ({ ...p, magnetRadius: 0 }));
              }, powerUp.duration);
              break;
            case "bomb":
              // Damage all enemies on screen
              setEnemies(prevEnemies => prevEnemies.map(enemy => {
                const bombDamage = 100;
                const newHealth = enemy.health - bombDamage;
                if (newHealth <= 0) {
                  spawnPowerUp(enemy.x, enemy.y);
                  setPlayer(p => ({ ...p, xp: p.xp + enemy.xpValue }));
                  onCoinsEarned?.(Math.floor(enemy.xpValue / 10));
                  return { ...enemy, health: 0 };
                }
                return { ...enemy, health: newHealth };
              }));
              break;
          }
          return false; // Remove power-up
        }
        return true; // Keep power-up
      }));

      // Wave-based enemy spawning
      if (!waveTransition) {
        const isBossWave = wave % 5 === 0;
        
        // Spawn boss at start of boss wave
        if (isBossWave && !bossSpawned) {
          const boss = spawnEnemy(true);
          setEnemies(prev => [...prev, boss]);
          setBossSpawned(true);
          // Show transition only for boss waves
          setWaveTransition(true);
          setTimeout(() => {
            setWaveTransition(false);
          }, 2000);
        }
        
        // Spawn regular enemies
        if (!isBossWave) {
          enemySpawnRef.current++;
          const spawnRate = 30; // Spawn every 30 frames (about 0.5 seconds - faster waves)
          
          if (enemySpawnRef.current % spawnRate === 0 && enemiesThisWave < enemiesToSpawn) {
            const enemiesPerSpawn = Math.min(2, enemiesToSpawn - enemiesThisWave);
            const newEnemies = Array.from({ length: enemiesPerSpawn }, () => spawnEnemy());
            setEnemies(prev => [...prev, ...newEnemies]);
            setEnemiesThisWave(prev => prev + enemiesPerSpawn);
          }
        }

        // Check if wave is complete
        const waveComplete = isBossWave 
          ? (bossSpawned && enemies.length === 0)
          : (enemiesThisWave >= enemiesToSpawn && enemies.length === 0);
          
        if (waveComplete) {
          // Silently increment wave without transition for regular waves
          setWave(prev => prev + 1);
          setEnemiesThisWave(0);
          setEnemiesToSpawn(prev => Math.floor(prev * 1.3) + 5);
          setBossSpawned(false);
        }
      }

      // Draw infinite grid with camera offset
      ctx.strokeStyle = "rgba(0, 255, 255, 0.1)";
      ctx.lineWidth = 1;
      
      const gridSize = 50;
      const startX = Math.floor(cameraX / gridSize) * gridSize;
      const startY = Math.floor(cameraY / gridSize) * gridSize;
      
      for (let x = startX; x < cameraX + CANVAS_WIDTH + gridSize; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x - cameraX, 0);
        ctx.lineTo(x - cameraX, CANVAS_HEIGHT);
        ctx.stroke();
      }
      for (let y = startY; y < cameraY + CANVAS_HEIGHT + gridSize; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y - cameraY);
        ctx.lineTo(CANVAS_WIDTH, y - cameraY);
        ctx.stroke();
      }

      // Draw player (apply camera offset to all positions)
      const playerScreenX = player.x - cameraX;
      const playerScreenY = player.y - cameraY;
      
      // Draw auras based on equipped aura
      const currentAura = secretSkin ? "rainbow" : (player.godMode ? "god" : equippedAura);
      
      if (currentAura === "hardcore") {
        const gradient = ctx.createRadialGradient(
          playerScreenX, playerScreenY, player.radius,
          playerScreenX, playerScreenY, player.radius + 45
        );
        gradient.addColorStop(0, "rgba(255, 0, 0, 0.5)");
        gradient.addColorStop(0.5, "rgba(0, 0, 0, 0.3)");
        gradient.addColorStop(1, "rgba(255, 0, 0, 0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(playerScreenX, playerScreenY, player.radius + 45, 0, Math.PI * 2);
        ctx.fill();
        
        // Pulsing ring
        const pulseSize = Math.sin(Date.now() / 150) * 3;
        ctx.strokeStyle = "rgba(255, 0, 0, 0.6)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(playerScreenX, playerScreenY, player.radius + 35 + pulseSize, 0, Math.PI * 2);
        ctx.stroke();
      } else if (currentAura === "rainbow") {
        const time = Date.now() / 1000;
        const colors = [
          { r: 0, g: 255, b: 255 },   // cyan
          { r: 255, g: 0, b: 255 },   // magenta
          { r: 255, g: 255, b: 0 },   // yellow
          { r: 0, g: 255, b: 0 },     // green
          { r: 255, g: 0, b: 0 },     // red
        ];
        
        for (let layer = 0; layer < 5; layer++) {
          const colorIndex = Math.floor((time * 2 + layer) % colors.length);
          const color = colors[colorIndex];
          const nextColorIndex = (colorIndex + 1) % colors.length;
          const nextColor = colors[nextColorIndex];
          const blend = ((time * 2 + layer) % 1);
          
          const r = Math.floor(color.r * (1 - blend) + nextColor.r * blend);
          const g = Math.floor(color.g * (1 - blend) + nextColor.g * blend);
          const b = Math.floor(color.b * (1 - blend) + nextColor.b * blend);
          
          const gradient = ctx.createRadialGradient(
            playerScreenX, playerScreenY, player.radius,
            playerScreenX, playerScreenY, player.radius + 35 - layer * 5
          );
          gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${0.3 - layer * 0.05})`);
          gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(playerScreenX, playerScreenY, player.radius + 35 - layer * 5, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (currentAura === "god") {
        ctx.shadowBlur = 40;
        ctx.shadowColor = "#ffffff";
        ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
        ctx.beginPath();
        ctx.arc(playerScreenX, playerScreenY, player.radius + 15, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.shadowBlur = 30;
        ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
        ctx.beginPath();
        ctx.arc(playerScreenX, playerScreenY, player.radius + 10, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.shadowBlur = 20;
        ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
        ctx.beginPath();
        ctx.arc(playerScreenX, playerScreenY, player.radius + 5, 0, Math.PI * 2);
        ctx.fill();
      } else if (currentAura !== "none") {
        const auraColors: Record<string, string> = {
          blue: "0, 255, 255",
          purple: "255, 0, 255",
          fire: "255, 102, 0",
          ice: "0, 255, 255",
          lightning: "255, 255, 0",
        };
        
        const color = auraColors[currentAura] || "0, 255, 255";
        const gradient = ctx.createRadialGradient(
          playerScreenX, playerScreenY, player.radius,
          playerScreenX, playerScreenY, player.radius + 30
        );
        gradient.addColorStop(0, `rgba(${color}, 0.4)`);
        gradient.addColorStop(1, `rgba(${color}, 0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(playerScreenX, playerScreenY, player.radius + 30, 0, Math.PI * 2);
        ctx.fill();
        
        const gradient2 = ctx.createRadialGradient(
          playerScreenX, playerScreenY, player.radius + 20,
          playerScreenX, playerScreenY, player.radius + 40
        );
        gradient2.addColorStop(0, `rgba(${color}, 0.2)`);
        gradient2.addColorStop(1, `rgba(${color}, 0)`);
        ctx.fillStyle = gradient2;
        ctx.beginPath();
        ctx.arc(playerScreenX, playerScreenY, player.radius + 40, 0, Math.PI * 2);
        ctx.fill();
      }
      
      ctx.shadowBlur = 0;
      
      // Player body with shape rendering
      const renderPlayerShape = () => {
        if (secretSkin) {
          const time = Date.now() / 1000;
          const hue = (time * 60) % 360;
          ctx.fillStyle = `hsl(${hue}, 100%, 50%)`;
          ctx.shadowBlur = 25;
          ctx.shadowColor = `hsl(${hue}, 100%, 50%)`;
        } else {
          ctx.fillStyle = player.godMode ? "#ffffff" : "#00ffff";
          ctx.shadowBlur = player.godMode ? 30 : 20;
          ctx.shadowColor = player.godMode ? "#ffffff" : "#00ffff";
        }
        
        const size = player.radius;
        ctx.beginPath();
        
        switch (equippedSkin) {
          case "circle":
            ctx.arc(playerScreenX, playerScreenY, size, 0, Math.PI * 2);
            break;
          case "square":
            ctx.rect(playerScreenX - size, playerScreenY - size, size * 2, size * 2);
            break;
          case "triangle":
            ctx.moveTo(playerScreenX, playerScreenY - size);
            ctx.lineTo(playerScreenX + size, playerScreenY + size);
            ctx.lineTo(playerScreenX - size, playerScreenY + size);
            ctx.closePath();
            break;
          case "hexagon":
            for (let i = 0; i < 6; i++) {
              const angle = (Math.PI / 3) * i;
              const x = playerScreenX + size * Math.cos(angle);
              const y = playerScreenY + size * Math.sin(angle);
              if (i === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.closePath();
            break;
          case "star":
            for (let i = 0; i < 10; i++) {
              const angle = (Math.PI / 5) * i - Math.PI / 2;
              const radius = i % 2 === 0 ? size : size / 2;
              const x = playerScreenX + radius * Math.cos(angle);
              const y = playerScreenY + radius * Math.sin(angle);
              if (i === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.closePath();
            break;
          case "diamond":
            ctx.moveTo(playerScreenX, playerScreenY - size);
            ctx.lineTo(playerScreenX + size * 0.7, playerScreenY);
            ctx.lineTo(playerScreenX, playerScreenY + size);
            ctx.lineTo(playerScreenX - size * 0.7, playerScreenY);
            ctx.closePath();
            break;
        }
        
        ctx.fill();
        
        // Draw shield effect if active
        if (player.shield && player.shield > 0) {
          ctx.strokeStyle = "rgba(0, 255, 255, 0.6)";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(playerScreenX, playerScreenY, size + 8, 0, Math.PI * 2);
          ctx.stroke();
        }
        
        ctx.shadowBlur = 0;
      };
      
      renderPlayerShape();

      // Draw slow field
      if (player.slowFieldRadius > 0) {
        ctx.strokeStyle = "rgba(0, 255, 255, 0.3)";
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.arc(playerScreenX, playerScreenY, player.slowFieldRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        
        ctx.fillStyle = "rgba(0, 255, 255, 0.05)";
        ctx.beginPath();
        ctx.arc(playerScreenX, playerScreenY, player.slowFieldRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw saw blades
      sawBladeAngles.forEach((angle) => {
        const sawX = playerScreenX + Math.cos(angle) * 60;
        const sawY = playerScreenY + Math.sin(angle) * 60;
        
        ctx.fillStyle = "#ffff00";
        ctx.shadowBlur = 15;
        ctx.shadowColor = "#ffff00";
        ctx.beginPath();
        ctx.arc(sawX, sawY, 15, 0, Math.PI * 2);
        ctx.fill();
        
        // Blade spikes
        ctx.strokeStyle = "#ffff00";
        ctx.lineWidth = 3;
        for (let i = 0; i < 8; i++) {
          const spikeAngle = angle * 5 + (i * Math.PI / 4);
          ctx.beginPath();
          ctx.moveTo(sawX, sawY);
          ctx.lineTo(
            sawX + Math.cos(spikeAngle) * 15,
            sawY + Math.sin(spikeAngle) * 15
          );
          ctx.stroke();
        }
      });
      
      ctx.shadowBlur = 0;

      // Draw pets
      player.pets.forEach((pet) => {
        const petScreenX = pet.x - cameraX;
        const petScreenY = pet.y - cameraY;
        
        ctx.fillStyle = "#00ff00";
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#00ff00";
        ctx.beginPath();
        ctx.arc(petScreenX, petScreenY, pet.radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Pet antenna
        ctx.strokeStyle = "#00ff00";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(petScreenX, petScreenY - pet.radius);
        ctx.lineTo(petScreenX, petScreenY - pet.radius - 5);
        ctx.stroke();
      });
      
      ctx.shadowBlur = 0;

      // Draw enemies
      enemies.forEach(enemy => {
        const enemyScreenX = enemy.x - cameraX;
        const enemyScreenY = enemy.y - cameraY;
        
        ctx.fillStyle = enemy.color;
        ctx.shadowBlur = 15;
        ctx.shadowColor = enemy.color;
        ctx.beginPath();
        ctx.arc(enemyScreenX, enemyScreenY, enemy.radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Add extra visual indicators for special types
        if (enemy.type === "elite") {
          ctx.strokeStyle = enemy.color;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(enemyScreenX, enemyScreenY, enemy.radius + 3, 0, Math.PI * 2);
          ctx.stroke();
        }
        
        // Add crosshair for shooter enemies
        if (enemy.isShooter) {
          ctx.strokeStyle = enemy.color;
          ctx.lineWidth = 2;
          const crosshairSize = 5;
          ctx.beginPath();
          ctx.moveTo(enemyScreenX - crosshairSize, enemyScreenY);
          ctx.lineTo(enemyScreenX + crosshairSize, enemyScreenY);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(enemyScreenX, enemyScreenY - crosshairSize);
          ctx.lineTo(enemyScreenX, enemyScreenY + crosshairSize);
          ctx.stroke();
        }
        
        // Health bar
        const barWidth = enemy.radius * 2;
        const barHeight = 4;
        const healthPercent = enemy.health / enemy.maxHealth;
        
        ctx.shadowBlur = 0;
        ctx.fillStyle = "rgba(255, 0, 0, 0.5)";
        ctx.fillRect(enemyScreenX - barWidth/2, enemyScreenY - enemy.radius - 10, barWidth, barHeight);
        ctx.fillStyle = "#00ff00";
        ctx.fillRect(enemyScreenX - barWidth/2, enemyScreenY - enemy.radius - 10, barWidth * healthPercent, barHeight);
      });

      // Draw power-ups
      powerUps.forEach(powerUp => {
        const powerUpScreenX = powerUp.x - cameraX;
        const powerUpScreenY = powerUp.y - cameraY;
        
        // Get color and icon based on type
        let color = "#ffffff";
        let icon = "";
        switch (powerUp.type) {
          case "health":
            color = "#00ff00";
            icon = "❤️";
            break;
          case "shield":
            color = "#00ffff";
            icon = "🛡️";
            break;
          case "damage":
            color = "#ff0000";
            icon = "⚔️";
            break;
          case "magnet":
            color = "#ffff00";
            icon = "🧲";
            break;
          case "bomb":
            color = "#ff6600";
            icon = "💣";
            break;
        }
        
        // Draw glow
        ctx.fillStyle = color;
        ctx.shadowBlur = 20;
        ctx.shadowColor = color;
        ctx.beginPath();
        ctx.arc(powerUpScreenX, powerUpScreenY, powerUp.radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw icon
        ctx.shadowBlur = 0;
        ctx.font = "20px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(icon, powerUpScreenX, powerUpScreenY);
        
        // Draw magnet radius if active
        if (player.magnetRadius && player.magnetRadius > 0) {
          ctx.strokeStyle = "rgba(255, 255, 0, 0.2)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(playerScreenX, playerScreenY, player.magnetRadius, 0, Math.PI * 2);
          ctx.stroke();
        }
      });

      // Draw projectiles
      ctx.shadowBlur = 0;
      projectiles.forEach(proj => {
        const projScreenX = proj.x - cameraX;
        const projScreenY = proj.y - cameraY;
        
        if (proj.isEnemyProjectile) {
          ctx.fillStyle = "#ff0000";
          ctx.shadowBlur = 8;
          ctx.shadowColor = "#ff0000";
        } else {
          ctx.fillStyle = "#ffff00";
          ctx.shadowBlur = 10;
          ctx.shadowColor = "#ffff00";
        }
        ctx.beginPath();
        ctx.arc(projScreenX, projScreenY, proj.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw boss wave announcement
      if (waveTransition) {
        ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        
        ctx.fillStyle = "#9900ff";
        ctx.font = "bold 48px monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.shadowBlur = 20;
        ctx.shadowColor = "#9900ff";
        ctx.fillText(`Wave ${wave}`, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2);
        
        ctx.font = "24px monospace";
        ctx.fillStyle = "#FFD700";
        ctx.shadowColor = "#FFD700";
        ctx.fillText("⚠️ BOSS INCOMING ⚠️", CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 50);
      }

      animationRef.current = requestAnimationFrame(gameLoop);
    };

    animationRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [gameRunning, showLevelUp, gameOver, keys, player, enemies, projectiles, shoot, spawnEnemy, cameraX, cameraY, touchMove, touchStart]);

  const handleUpgradeSelect = (upgradeFn: (p: Player) => Player) => {
    setPlayer(upgradeFn);
    setShowLevelUp(false);
    setGameRunning(true);
  };

  const handleRestart = () => {
    const initialPlayer = getInitialPlayer();
    setPlayer(initialPlayer);
    setCameraX(initialPlayer.x - CANVAS_WIDTH / 2);
    setCameraY(initialPlayer.y - CANVAS_HEIGHT / 2);
    setEnemies([]);
    setProjectiles([]);
    setPowerUps([]);
    setGameOver(false);
    setGameRunning(true);
    setWave(1);
    setEnemiesThisWave(0);
    setEnemiesToSpawn(5);
    setWaveTransition(false);
    setBossSpawned(false);
    enemySpawnRef.current = 0;
  };

  const handleContinue = () => {
    setPlayer(prev => ({ ...prev, health: prev.maxHealth }));
    setGameOver(false);
    setGameRunning(true);
  };

const handleMaxAbilities = () => {
  setPlayer(prev => ({
    ...prev,
    damage: prev.damage * 50,
    speed: prev.speed * 5,
    attackSpeed: prev.attackSpeed * 25,
    attackRange: prev.attackRange * 5,
    maxHealth: prev.maxHealth * 20,
    health: prev.maxHealth * 20,
    piercing: 999,
    multishot: 36,
    projectileSize: prev.projectileSize * 2,
    xpMultiplier: prev.xpMultiplier * 10,
    healthRegen: prev.healthRegen + 500,
    critChance: 1,
    critDamage: prev.critDamage * 10,
    sawBlades: prev.sawBlades + 20,
    slowFieldRadius: prev.slowFieldRadius + 800,
    godMode: true,
  }));
  onGodAuraUnlock?.();
};

const handleWaveSkip = (targetWave: number) => {
  setWave(targetWave);
  setEnemiesThisWave(0);
  setEnemiesToSpawn(Math.floor(10 * Math.pow(1.3, targetWave - 1)) + 5 * (targetWave - 1));
  setEnemies([]);
};

const handleDevSpawnEnemies = useCallback((count: number) => {
  const newEnemies = [];
  for (let i = 0; i < count; i++) {
    newEnemies.push(spawnEnemy(false));
  }
  setEnemies(prev => [...prev, ...newEnemies]);
}, [spawnEnemy]);

const handleDevClearEnemies = () => {
  setEnemies([]);
};

const handleDevAddCoins = (amount: number) => {
  onCoinsEarned?.(amount);
};

useEffect(() => {
  if (isHardcoreMode && wave >= 100 && !hardcoreUnlockTriggered.current) {
    onHardcoreAuraUnlock?.();
    hardcoreUnlockTriggered.current = true;
  }
}, [isHardcoreMode, wave, onHardcoreAuraUnlock]);

return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-full max-w-3xl flex justify-between items-center">
        <GameStats player={player} onMaxAbilities={handleMaxAbilities} wave={wave} isHardcoreMode={isHardcoreMode} onWaveSkip={handleWaveSkip} />
        <Button
          onClick={onBackToMenu}
          variant="outline"
          className="ml-4"
          size="sm"
        >
          Exit to Menu
        </Button>
      </div>
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          className="border-2 border-primary rounded-lg"
          style={{ boxShadow: "var(--shadow-neon-cyan)", touchAction: "none" }}
          onTouchStart={(e) => {
            const rect = canvasRef.current?.getBoundingClientRect();
            if (rect) {
              const touch = e.touches[0];
              setTouchStart({ x: touch.clientX - rect.left, y: touch.clientY - rect.top });
              setTouchMove({ x: touch.clientX - rect.left, y: touch.clientY - rect.top });
            }
          }}
          onTouchMove={(e) => {
            e.preventDefault();
            const rect = canvasRef.current?.getBoundingClientRect();
            if (rect) {
              const touch = e.touches[0];
              setTouchMove({ x: touch.clientX - rect.left, y: touch.clientY - rect.top });
            }
          }}
          onTouchEnd={() => {
            setTouchStart(null);
            setTouchMove(null);
          }}
        />
        {touchStart && touchMove && (
          <div
            className="absolute pointer-events-none"
            style={{
              left: touchStart.x,
              top: touchStart.y,
              transform: 'translate(-50%, -50%)'
            }}
          >
            <div className="w-20 h-20 rounded-full border-2 border-primary/30 bg-background/20 flex items-center justify-center">
              <div
                className="w-8 h-8 rounded-full bg-primary/60"
                style={{
                  transform: `translate(${Math.max(-30, Math.min(30, touchMove.x - touchStart.x))}px, ${Math.max(-30, Math.min(30, touchMove.y - touchStart.y))}px)`
                }}
              />
            </div>
          </div>
        )}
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
        Controls: WASD or Arrow Keys • Touch and drag to move • Auto-attack nearby enemies
        {devModeActive && " • Press ` (backtick) to open Dev Menu"}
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
        onBackToMenu={onBackToMenu}
        onContinue={handleContinue}
      />
      {devModeActive && (
        <DevMenu
          isOpen={showDevMenu}
          onClose={() => setShowDevMenu(false)}
          player={player}
          onUpdatePlayer={setPlayer}
          onSpawnEnemies={handleDevSpawnEnemies}
          onClearEnemies={handleDevClearEnemies}
          onAddCoins={handleDevAddCoins}
        />
      )}
    </div>
  );
};

export default GameCanvas;
