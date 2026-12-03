"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { cn } from "cn";
import * as React from "react";

type GrimoireRarity = "common" | "uncommon" | "rare" | "epic" | "legendary";

type GrimoireItem = {
  id: string;
  name: string;
  rarity: GrimoireRarity;
  /** An icon, usually a 24×24 SVG drawn with `currentColor`. */
  icon: React.ReactNode;
  /** Item class, e.g. "Relic" or "Tonic". */
  kind?: string;
  quantity?: number;
  description?: React.ReactNode;
  stats?: [label: string, value: string][];
};

const rarityClasses: Record<GrimoireRarity, { text: string; ring: string; glow: string }> = {
  common: {
    text: "text-grimoire-common",
    ring: "border-grimoire-common/60",
    glow: "[--grimoire-slot-glow:var(--grimoire-common)]",
  },
  uncommon: {
    text: "text-grimoire-uncommon",
    ring: "border-grimoire-uncommon",
    glow: "[--grimoire-slot-glow:var(--grimoire-uncommon)]",
  },
  rare: {
    text: "text-grimoire-rare",
    ring: "border-grimoire-rare",
    glow: "[--grimoire-slot-glow:var(--grimoire-rare)]",
  },
  epic: {
    text: "text-grimoire-epic",
    ring: "border-grimoire-epic",
    glow: "[--grimoire-slot-glow:var(--grimoire-epic)]",
  },
  legendary: {
    text: "text-grimoire-legendary",
    ring: "border-grimoire-legendary",
    glow: "[--grimoire-slot-glow:var(--grimoire-legendary)]",
  },
};

const slotBase =
  "relative grid aspect-square w-full place-items-center rounded-[6px] border-2 bg-[radial-gradient(circle_at_50%_40%,color-mix(in_oklab,var(--grimoire-slot-glow,transparent)_22%,transparent),transparent_70%),var(--grimoire-surface-2)] shadow-[inset_0_2px_6px_var(--grimoire-shadow)]";

/** The detail card shown for an item: name in its rarity ink, class, lore and stats. */
function GrimoireItemCard({ item, className }: { item: GrimoireItem; className?: string }) {
  const tones = rarityClasses[item.rarity];
  return (
    <div className={cn("flex flex-col gap-1.5 font-grimoire-body text-grimoire-fg", className)}>
      <p
        className={cn(
          "font-grimoire-display text-base leading-tight font-bold tracking-[0.04em]",
          tones.text,
        )}
      >
        {item.name}
      </p>
      <p className="text-xs tracking-[0.14em] text-grimoire-muted uppercase">
        {[item.rarity, item.kind].filter(Boolean).join(" · ")}
      </p>
      <span
        aria-hidden="true"
        className="my-0.5 h-px bg-gradient-to-r from-grimoire-gold via-grimoire-gold/50 to-transparent"
      />
      {item.description ? (
        <p className="text-[0.95rem] leading-snug italic">{item.description}</p>
      ) : null}
      {item.stats && item.stats.length > 0 ? (
        <dl className="mt-1 grid grid-cols-[1fr_auto] gap-x-4 text-sm">
          {item.stats.map(([label, value]) => (
            <React.Fragment key={label}>
              <dt className="text-grimoire-muted">{label}</dt>
              <dd className="text-right font-semibold tabular-nums">{value}</dd>
            </React.Fragment>
          ))}
        </dl>
      ) : null}
    </div>
  );
}

type GrimoireItemSlotProps = Omit<PopoverPrimitive.Trigger.Props, "children"> & {
  item: GrimoireItem;
};

/**
 * One inventory cell. It is a real button: hover, focus and Enter all open the item card, and
 * its accessible name carries the item, rarity and count.
 */
function GrimoireItemSlot({ item, className, ...props }: GrimoireItemSlotProps) {
  const tones = rarityClasses[item.rarity];
  const quantity = item.quantity && item.quantity > 1 ? item.quantity : undefined;

  return (
    <PopoverPrimitive.Root>
      <PopoverPrimitive.Trigger
        openOnHover
        delay={150}
        data-slot="grimoire-item-slot"
        data-rarity={item.rarity}
        aria-label={`${item.name}, ${item.rarity}${quantity ? `, ${quantity}` : ""}`}
        className={cn(
          slotBase,
          tones.ring,
          tones.glow,
          tones.text,
          "transition-[translate,box-shadow] hover:-translate-y-px hover:shadow-[inset_0_2px_6px_var(--grimoire-shadow),0_0_12px_color-mix(in_oklab,var(--grimoire-slot-glow)_45%,transparent)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-grimoire-focus data-popup-open:outline-2 data-popup-open:outline-grimoire-gold",
          "[&_svg]:size-[55%]",
          className,
        )}
        {...props}
      >
        {item.icon}
        {quantity ? (
          <span className="absolute right-1 bottom-0.5 font-grimoire-display text-xs font-bold text-grimoire-fg [text-shadow:0_0_3px_var(--grimoire-surface)]">
            {quantity}
          </span>
        ) : null}
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner side="right" align="start" sideOffset={10} className="z-50">
          <PopoverPrimitive.Popup
            data-grimoire-motion=""
            className="w-64 grimoire-parchment px-4 py-3.5 grimoire-frame transition-[opacity,translate] duration-150 outline-none data-ending-style:opacity-0 data-starting-style:-translate-x-1 data-starting-style:opacity-0"
          >
            <PopoverPrimitive.Title className="sr-only">{item.name}</PopoverPrimitive.Title>
            <GrimoireItemCard item={item} />
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}

type GrimoireInventoryProps = Omit<React.ComponentProps<"ul">, "children"> & {
  items: GrimoireItem[];
  /** Total cells; empty ones are drawn after the items. */
  slots?: number;
  /** Accessible name for the grid, e.g. "Satchel". */
  label?: string;
};

/** A satchel grid of item slots, padded out with empty sockets to `slots`. */
function GrimoireInventory({
  className,
  items,
  slots = items.length,
  label = "Inventory",
  ...props
}: GrimoireInventoryProps) {
  const empty = Math.max(0, slots - items.length);

  return (
    <ul
      aria-label={label}
      data-slot="grimoire-inventory"
      className={cn("grid grid-cols-[repeat(auto-fill,minmax(3.5rem,1fr))] gap-2", className)}
      {...props}
    >
      {items.map((item) => (
        <li key={item.id}>
          <GrimoireItemSlot item={item} />
        </li>
      ))}
      {Array.from({ length: empty }, (_, index) => (
        <li key={`empty-${index}`} aria-hidden="true">
          <span className={cn(slotBase, "border-grimoire-line/50 opacity-70")} />
        </li>
      ))}
    </ul>
  );
}

export {
  GrimoireInventory,
  GrimoireItemCard,
  GrimoireItemSlot,
  type GrimoireInventoryProps,
  type GrimoireItem,
  type GrimoireItemSlotProps,
  type GrimoireRarity,
};
