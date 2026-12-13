"use client";

import { useEffect, useMemo, useState } from "react";

// Lista de municípios do IBGE, salva em /public e carregada só quando a pergunta aparece.
const SOURCE = "/diagnostico/cidades.json";
const MAX = 6;

let cache: string[] | null = null;

/** Sem acento e em minúsculas, para "ribeirao" achar "Ribeirão". */
const plain = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();

/** Só chama depois que a lista carregou; antes disso aceita o que foi digitado. */
export function knownCity(value: string) {
  return cache ? cache.includes(value) : value.trim().length >= 3;
}

type Props = {
  value: string;
  invalid: boolean;
  describedBy?: string;
  onType: (text: string) => void;
  onSelect: (city: string) => void;
};

export function CityField({ value, invalid, describedBy, onType, onSelect }: Props) {
  const [cities, setCities] = useState<string[]>(cache ?? []);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (cache) return;
    let alive = true;
    fetch(SOURCE)
      .then((response) => (response.ok ? response.json() : []))
      .then((list: string[]) => {
        if (!Array.isArray(list) || list.length === 0) return;
        cache = list;
        if (alive) setCities(list);
      })
      .catch(() => {
        // Sem a lista, o campo continua aceitando o texto digitado.
      });
    return () => {
      alive = false;
    };
  }, []);

  const matches = useMemo(() => {
    const query = plain(value);
    if (query.length < 2 || cities.includes(value)) return [];
    const starts: string[] = [];
    const contains: string[] = [];
    for (const city of cities) {
      const name = plain(city);
      if (name.startsWith(query)) starts.push(city);
      else if (contains.length < MAX && name.includes(query)) contains.push(city);
      if (starts.length >= MAX) break;
    }
    return [...starts, ...contains].slice(0, MAX);
  }, [value, cities]);

  const current = Math.min(active, Math.max(matches.length - 1, 0));

  return (
    <div className="diag-city">
      <input
        className="diag-input"
        data-autofocus
        type="text"
        name="city"
        role="combobox"
        aria-expanded={matches.length > 0}
        aria-controls="diag-cities"
        aria-autocomplete="list"
        aria-activedescendant={matches.length > 0 ? `diag-city-${current}` : undefined}
        aria-labelledby="diag-q"
        aria-invalid={invalid}
        aria-describedby={describedBy}
        autoComplete="off"
        autoCapitalize="words"
        spellCheck={false}
        enterKeyHint="next"
        maxLength={80}
        placeholder="Comece a digitar a cidade"
        value={value}
        onChange={(event) => {
          setActive(0);
          onType(event.target.value);
        }}
        onKeyDown={(event) => {
          if (matches.length === 0) return;
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            const move = event.key === "ArrowDown" ? 1 : -1;
            setActive((current + move + matches.length) % matches.length);
          } else if (event.key === "Enter") {
            event.preventDefault();
            onSelect(matches[current]);
          }
        }}
      />
      <ul className="diag-cities" id="diag-cities" role="listbox" aria-label="Cidades">
        {matches.map((city, index) => (
          <li
            key={city}
            id={`diag-city-${index}`}
            role="option"
            aria-selected={index === current}
            className="diag-city-option"
            data-on={index === current || undefined}
            // mousedown acontece antes de o campo perder o foco.
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => onSelect(city)}
          >
            {city}
          </li>
        ))}
      </ul>
    </div>
  );
}
