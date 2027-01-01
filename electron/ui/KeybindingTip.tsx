/**
 * Tooltip with the keyboard shortcut of a button ("key-span-tooltip-react" skill, between "keys-opus56" and
 * "popover-react-tooltip"). The shortcut is bound to a <span> around the button, so the button itself can still have
 * its own tooltip or menu. Text of the shortcut follows the platform ("⌘ K" on macOS, "Meta+K" elsewhere).
 *
 * Two modes:
 *   1. default: shown on hover of the span (popover.ts, [data-popover-hover])
 *   2. "always" given (boolean): no hover, the tooltip is visible as long as always === true. The caller says when
 *      the button is on the screen (modal opened, its tab active): a popover lives in the top layer, so it would
 *      stay visible also over a hidden button.
 *
 *   <KeybindingTip shortcut="commit::meta+k" position="top" always={open}>
 *     <button type="button" data-keybinding="commit::meta+k" onClick={commit}>Commit</button>
 *   </KeybindingTip>
 *
 * activate() of keys.ts is called once in agents_md.entry.tsx, not here.
 */
import React, { useEffect, useId, useRef, type ReactNode } from "react";

import { detectPlatform, formatShortcutValue } from "../vendor/keys/keys.ts";

import "./KeybindingTip.css";

type Props = {
  // the same value as data-keybinding of the button
  shortcut: string;
  // class of popover.css: top, bottom, bottomright ...
  position?: string;
  // false: the button has its own tooltip (two hints close each other)
  hint?: boolean;
  // see mode 2 in the top comment
  always?: boolean;
  children: ReactNode;
};

export function KeybindingTip({ shortcut, position = "bottomright", hint = true, always, children }: Props) {
  const id = useId();

  const wrap = useRef<HTMLSpanElement>(null);

  const tip = useRef<HTMLSpanElement>(null);

  const pinned = always !== undefined;

  useEffect(() => {
    if (always !== true) {
      return;
    }

    const popover = tip.current!;

    // next frame: a modal around is shown in an effect of a parent, which runs after this one. Shown before the
    // modal the tooltip would land under it in the top layer
    const frame = requestAnimationFrame(() => {
      // source: the popover is anchored to the span (classes of popover.css)
      popover.showPopover({ source: wrap.current! } as object);
    });

    return () => {
      cancelAnimationFrame(frame);

      if (popover.matches(":popover-open")) {
        popover.hidePopover();
      }
    };
  }, [always]);

  return (
    <>
      <span
        ref={wrap}
        className="keybinding-wrap"
        {...(pinned ? {} : { popoverTarget: id, popoverTargetAction: "hide", "data-popover-hover": "" })}
      >
        {children}
      </span>
      <span
        ref={tip}
        id={id}
        data-popover
        className={`${position} keybinding-tip`}
        {...{ popover: pinned || !hint ? "manual" : "hint" }}
      >
        {formatShortcutValue(shortcut, detectPlatform())}
      </span>
    </>
  );
}
