"use client";

import { useId, useRef, useState } from "react";
import { searchLocations } from "@/lib/locations";
import styles from "./LocationInput.module.css";

interface LocationInputProps {
  id: string;
  name: string;
  className: string;
  "aria-describedby"?: string;
}

/**
 * A text field that suggests places while you type. The suggestions are only a shortcut:
 * any other text is fine too. The field keeps its own value, so resetting the form clears it.
 */
export function LocationInput({ className, ...input }: LocationInputProps) {
  const [matches, setMatches] = useState<string[]>([]);
  /** The suggestion picked out with the arrow keys, or -1 for none. */
  const [active, setActive] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const isOpen = matches.length > 0;

  function suggest(text: string) {
    setMatches(searchLocations(text));
    setActive(-1);
  }

  function close() {
    setMatches([]);
    setActive(-1);
  }

  function choose(place: string) {
    if (inputRef.current) inputRef.current.value = place;
    close();
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    // Some keyboards use Enter and the arrows to build a character. Leave those alone.
    if (!isOpen || event.nativeEvent.isComposing) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((active + 1) % matches.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive(active <= 0 ? matches.length - 1 : active - 1);
    } else if (event.key === "Enter" && active >= 0) {
      // Pick the suggestion instead of sending the form.
      event.preventDefault();
      choose(matches[active]);
    } else if (event.key === "Escape") {
      event.preventDefault();
      close();
    }
  }

  return (
    <div className={styles.wrap}>
      <input
        {...input}
        ref={inputRef}
        type="text"
        autoComplete="off"
        maxLength={60}
        className={className}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
        onChange={(event) => suggest(event.target.value)}
        onKeyDown={onKeyDown}
        onBlur={close}
      />
      <ul id={listId} role="listbox" aria-label="Suggested places" className={styles.list} hidden={!isOpen}>
        {matches.map((place, index) => (
          <li
            key={place}
            id={`${listId}-${index}`}
            role="option"
            aria-selected={index === active}
            className={`${styles.option} ${index === active ? styles.active : ""}`}
            // Keep focus in the field, so the list isn't closed before the click arrives.
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => choose(place)}
          >
            {place}
          </li>
        ))}
      </ul>
    </div>
  );
}
