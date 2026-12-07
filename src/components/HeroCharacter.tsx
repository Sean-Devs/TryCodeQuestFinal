import { motion, useReducedMotion } from 'motion/react';
import { ArmorSlotId } from '../types/game';

interface HeroCharacterProps {
  equippedArmor: ArmorSlotId[];
  characterSize: number;
  celebrateKey?: number;
  isClimbing?: boolean;
  variant?: 'stage' | 'portrait';
  className?: string;
}

interface PxProps {
  x: number;
  y: number;
  w?: number;
  h?: number;
  fill: string;
}

function Px({ x, y, w = 1, h = 1, fill }: PxProps) {
  return <rect x={x} y={y} width={w} height={h} fill={fill} />;
}

export function HeroCharacter({
  equippedArmor,
  characterSize,
  celebrateKey = 0,
  isClimbing = false,
  variant = 'stage',
  className = '',
}: HeroCharacterProps) {
  const prefersReducedMotion = useReducedMotion();
  const has = (id: ArmorSlotId) => equippedArmor.includes(id);

  // 5 Armor Tiers unlocked every 50 levels (50, 100, 150, 200, 250)
  const hasBoots = has('boots'); // Level 50
  const hasGloves = has('gloves'); // Level 100
  const hasChestAndShoulders = has('chest'); // Level 150
  const hasHelmetAndCape = has('helmet'); // Level 200
  const hasSwordAndCrown = has('sword'); // Level 250

  if (variant === 'portrait') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden rounded-full border border-[#24366B] bg-[#0B132B] ${className}`}
      >
        <svg
          viewBox="0 0 20 20"
          className="h-full w-full"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <Px x={0} y={0} w={20} h={20} fill="#0B132B" />

          {hasHelmetAndCape && (
            <>
              <Px x={3} y={13} w={14} h={7} fill="#5B21B6" />
              <Px x={4} y={14} w={12} h={6} fill="#6D28D9" />
            </>
          )}

          <Px
            x={5}
            y={14}
            w={10}
            h={6}
            fill={hasChestAndShoulders ? '#1E3A8A' : '#1D4ED8'}
          />
          {hasChestAndShoulders && (
            <>
              <Px x={3} y={13} w={3} h={3} fill="#7C3AED" />
              <Px x={3} y={13} w={3} h={1} fill="#38BDF8" />
              <Px x={14} y={13} w={3} h={3} fill="#7C3AED" />
              <Px x={14} y={13} w={3} h={1} fill="#38BDF8" />
              <Px x={9} y={16} w={2} h={2} fill="#A855F7" />
            </>
          )}

          <Px x={9} y={12} w={2} h={2} fill="#D9A066" />

          {!hasHelmetAndCape ? (
            <>
              <Px x={6} y={4} w={8} h={8} fill="#090E1F" />
              <Px x={6} y={4} w={8} h={3} fill="#1E293B" />
              <Px x={5} y={6} w={1} h={3} fill="#1E293B" />
              <Px x={14} y={6} w={1} h={3} fill="#1E293B" />
              <Px x={6} y={6} w={8} h={1} fill="#8B5CF6" />
              <Px x={6} y={7} w={8} h={5} fill="#F3C38A" />
              <Px x={7} y={8} w={1} h={2} fill="#090E1F" />
              <Px x={12} y={8} w={1} h={2} fill="#090E1F" />
              <Px x={9} y={11} w={2} h={1} fill="#C27D52" />
            </>
          ) : (
            <>
              <Px x={6} y={4} w={8} h={8} fill="#1E3A8A" />
              <Px x={5} y={6} w={1} h={5} fill="#0F172A" />
              <Px x={14} y={6} w={1} h={5} fill="#0F172A" />
              <Px x={7} y={4} w={6} h={1} fill="#38BDF8" />
              <Px x={6} y={7} w={8} h={2} fill="#38BDF8" />
              <Px x={7} y={7} w={6} h={1} fill="#BAE6FD" />
              <Px x={9} y={3} w={2} h={1} fill="#A855F7" />
            </>
          )}

          {hasSwordAndCrown && (
            <>
              <Px x={6} y={2} w={8} h={1} fill="#7C3AED" />
              <Px x={6} y={1} w={1} h={1} fill="#38BDF8" />
              <Px x={9} y={1} w={2} h={1} fill="#A855F7" />
              <Px x={13} y={1} w={1} h={1} fill="#38BDF8" />
            </>
          )}
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative flex items-end justify-center select-none ${className}`}>
      {/* Ground Pixel Shadow */}
      <div
        className="pointer-events-none absolute bottom-2 h-5 w-40 rounded-full opacity-75 blur-sm transition-transform duration-500"
        style={{
          background: hasSwordAndCrown
            ? 'radial-gradient(ellipse at center, rgba(168,85,247,0.65), rgba(56,189,248,0.35), transparent 72%)'
            : 'radial-gradient(ellipse at center, rgba(56,189,248,0.45), rgba(124,58,237,0.2), transparent 72%)',
          transform: `scaleX(${Math.min(1.3, characterSize * 0.92)})`,
        }}
      />

      <motion.div
        key={`pixel-hero-${celebrateKey}`}
        initial={celebrateKey > 0 && !prefersReducedMotion ? { y: -18, scale: characterSize * 0.9 } : false}
        animate={{
          y: 0,
          scale: characterSize,
        }}
        transition={{
          type: 'spring',
          stiffness: 200,
          damping: 14,
        }}
        style={{ transformOrigin: 'bottom center' }}
        className="relative z-10 flex items-end justify-center"
      >
        {celebrateKey > 0 && !prefersReducedMotion && (
          <motion.div
            initial={{ opacity: 0.9, scale: 0.55 }}
            animate={{ opacity: 0, scale: 1.5 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 m-auto h-36 w-36 rounded-full border-2 border-[#38BDF8] shadow-[0_0_24px_rgba(168,85,247,0.7)]"
          />
        )}

        <motion.svg
          viewBox="0 0 24 28"
          className="h-[196px] w-[168px] drop-shadow-[0_10px_18px_rgba(7,11,26,0.9)]"
          shapeRendering="crispEdges"
          animate={
            prefersReducedMotion
              ? undefined
              : isClimbing
                ? { y: [-2, 2, -2], rotate: [-3, 3, -3] }
                : { y: [0, -3, 0], rotate: 0 }
          }
          transition={
            isClimbing
              ? { duration: 0.35, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
          }
          role="img"
          aria-label="Your 2D pixel art character"
        >
          {/* Optional Pixel Climbing Rope behind character during scroll climb */}
          {isClimbing && (
            <g opacity="0.75">
              <Px x={11} y={0} w={2} h={28} fill="#38BDF8" />
              <Px x={10} y={4} w={4} h={1} fill="#8B5CF6" />
              <Px x={10} y={10} w={4} h={1} fill="#8B5CF6" />
              <Px x={10} y={16} w={4} h={1} fill="#8B5CF6" />
              <Px x={10} y={22} w={4} h={1} fill="#8B5CF6" />
            </g>
          )}

          {/* LEVEL 250: PIXEL LIGHT SPARKLES AROUND CHARACTER */}
          {hasSwordAndCrown && (
            <g>
              <Px x={2} y={5} fill="#38BDF8" />
              <Px x={1} y={6} fill="#7DD3FC" />
              <Px x={3} y={6} fill="#7DD3FC" />
              <Px x={2} y={7} fill="#38BDF8" />

              <Px x={21} y={2} fill="#A855F7" />
              <Px x={2} y={18} fill="#C084FC" />
              <Px x={22} y={19} fill="#38BDF8" />
            </g>
          )}

          {/* LEVEL 200: PURPLE PIXEL CAPE (BEHIND BODY) */}
          {hasHelmetAndCape && (
            <g>
              <Px x={6} y={13} w={12} h={10} fill="#4C1D95" />
              <Px x={5} y={15} w={14} h={9} fill="#5B21B6" />
              <Px x={4} y={18} w={16} h={6} fill="#6D28D9" />
              <Px x={4} y={24} w={16} h={1} fill="#38BDF8" />
            </g>
          )}

          {/* LEGS & LEVEL 50 BLUE BOOTS */}
          <g transform={isClimbing ? 'translate(0,-1)' : undefined}>
            <Px x={8} y={20} w={3} h={3} fill="#0F172A" />
            <Px x={13} y={20} w={3} h={3} fill="#0F172A" />

            {!hasBoots ? (
              <>
                <Px x={8} y={23} w={3} h={2} fill="#334155" />
                <Px x={7} y={25} w={4} h={1} fill="#1E293B" />
                <Px x={13} y={23} w={3} h={2} fill="#334155" />
                <Px x={13} y={25} w={4} h={1} fill="#1E293B" />
              </>
            ) : (
              <>
                <Px x={8} y={21} w={3} h={1} fill="#38BDF8" />
                <Px x={13} y={21} w={3} h={1} fill="#38BDF8" />
                <Px x={8} y={22} w={3} h={3} fill="#1E3A8A" />
                <Px x={13} y={22} w={3} h={3} fill="#1E3A8A" />
                <Px x={7} y={24} w={4} h={2} fill="#0284C7" />
                <Px x={13} y={24} w={4} h={2} fill="#0284C7" />
                <Px x={7} y={25} w={4} h={1} fill="#A855F7" />
                <Px x={13} y={25} w={4} h={1} fill="#A855F7" />
              </>
            )}
          </g>

          {/* TORSO & LEVEL 150 CHEST + SHOULDER ARMOR */}
          <g>
            {!hasChestAndShoulders ? (
              <>
                <Px x={8} y={13} w={8} h={7} fill="#1D4ED8" />
                <Px x={8} y={13} w={8} h={1} fill="#3B82F6" />
                <Px x={10} y={15} fill="#7DD3FC" />
                <Px x={13} y={15} fill="#7DD3FC" />
                <Px x={11} y={16} w={2} h={1} fill="#BAE6FD" />
                <Px x={8} y={19} w={8} h={1} fill="#0F172A" />
                <Px x={11} y={19} w={2} h={1} fill="#38BDF8" />
              </>
            ) : (
              <>
                <Px x={8} y={13} w={8} h={7} fill="#1E3A8A" />
                <Px x={8} y={13} w={8} h={1} fill="#38BDF8" />
                <Px x={8} y={14} w={1} h={5} fill="#0F172A" />
                <Px x={15} y={14} w={1} h={5} fill="#0F172A" />
                <Px x={11} y={15} w={2} h={2} fill="#A855F7" />
                <Px x={11} y={15} w={1} h={1} fill="#E9D5FF" />
                <Px x={8} y={19} w={8} h={1} fill="#7C3AED" />
                <Px x={11} y={19} w={2} h={1} fill="#38BDF8" />

                <Px x={4} y={12} w={4} h={3} fill="#6D28D9" />
                <Px x={4} y={12} w={4} h={1} fill="#38BDF8" />
                <Px x={5} y={13} w={2} h={1} fill="#A855F7" />

                <Px x={16} y={12} w={4} h={3} fill="#6D28D9" />
                <Px x={16} y={12} w={4} h={1} fill="#38BDF8" />
                <Px x={17} y={13} w={2} h={1} fill="#A855F7" />
              </>
            )}
          </g>

          {/* LEFT ARM & LEVEL 100 ARM GLOVES */}
          <g transform={isClimbing ? 'translate(0,-2)' : undefined}>
            <Px x={6} y={14} w={2} h={3} fill={hasGloves ? '#1E3A8A' : '#1D4ED8'} />
            {!hasGloves ? (
              <Px x={6} y={17} w={2} h={2} fill="#F3C38A" />
            ) : (
              <>
                <Px x={5} y={16} w={3} h={3} fill="#0284C7" />
                <Px x={5} y={16} w={3} h={1} fill="#7DD3FC" />
              </>
            )}
          </g>

          {/* RIGHT ARM, LEVEL 100 GLOVES & LEVEL 250 LIGHT SWORD */}
          <g transform={isClimbing ? 'translate(0,-1)' : undefined}>
            <Px x={16} y={14} w={2} h={3} fill={hasGloves ? '#1E3A8A' : '#1D4ED8'} />

            {!hasSwordAndCrown ? (
              <>
                <Px x={19} y={16} fill="#64748B" />
                <Px x={19} y={15} fill="#64748B" />
                <Px x={20} y={14} fill="#64748B" />
                <Px x={20} y={13} fill="#38BDF8" />
                <Px x={20} y={12} fill="#BAE6FD" />
              </>
            ) : (
              <>
                <Px x={19} y={17} w={1} h={2} fill="#1E1B4B" />
                <Px x={18} y={16} w={3} h={1} fill="#A855F7" />
                <Px x={19} y={7} w={2} h={9} fill="#38BDF8" />
                <Px x={19} y={6} w={1} h={10} fill="#E0F2FE" />
                <Px x={19} y={5} fill="#FFFFFF" />
              </>
            )}

            {!hasGloves ? (
              <Px x={16} y={17} w={2} h={2} fill="#F3C38A" />
            ) : (
              <>
                <Px x={16} y={16} w={3} h={3} fill="#0284C7" />
                <Px x={16} y={16} w={3} h={1} fill="#7DD3FC" />
              </>
            )}
          </g>

          {/* NECK & HEAD / LEVEL 200 HELMET / LEVEL 250 CROWN */}
          <g>
            <Px x={11} y={12} w={2} h={1} fill="#D9A066" />

            {!hasHelmetAndCape ? (
              <>
                <Px x={8} y={4} w={8} h={3} fill="#1E293B" />
                <Px x={7} y={5} w={1} h={4} fill="#1E293B" />
                <Px x={16} y={5} w={1} h={4} fill="#1E293B" />
                <Px x={8} y={6} w={8} h={1} fill="#8B5CF6" />
                <Px x={8} y={7} w={8} h={5} fill="#F3C38A" />
                <Px x={9} y={8} w={1} h={2} fill="#090E1F" />
                <Px x={14} y={8} w={1} h={2} fill="#090E1F" />
                <Px x={11} y={11} w={2} h={1} fill="#C27D52" />
              </>
            ) : (
              <>
                <Px x={8} y={4} w={8} h={8} fill="#1E3A8A" />
                <Px x={7} y={5} w={1} h={6} fill="#0F172A" />
                <Px x={16} y={5} w={1} h={6} fill="#0F172A" />
                <Px x={9} y={4} w={6} h={1} fill="#38BDF8" />
                <Px x={8} y={7} w={8} h={2} fill="#38BDF8" />
                <Px x={9} y={7} w={6} h={1} fill="#BAE6FD" />
                <Px x={9} y={11} w={6} h={1} fill="#0F172A" />
                <Px x={11} y={3} w={2} h={1} fill="#A855F7" />
              </>
            )}

            {hasSwordAndCrown && (
              <>
                <Px x={8} y={2} w={8} h={1} fill="#7C3AED" />
                <Px x={8} y={1} w={1} h={1} fill="#38BDF8" />
                <Px x={11} y={1} w={2} h={1} fill="#A855F7" />
                <Px x={11} y={0} w={2} h={1} fill="#BAE6FD" />
                <Px x={15} y={1} w={1} h={1} fill="#38BDF8" />
              </>
            )}
          </g>
        </motion.svg>
      </motion.div>
    </div>
  );
}
