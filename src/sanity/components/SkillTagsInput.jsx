"use client";

import { useEffect, useState } from "react";
import { set, unset, useClient } from "sanity";
import { Button, Card, Text, TextInput } from "@sanity/ui";

export default function SkillTagsInput(props) {
  const { value = [], onChange } = props;
  const client = useClient({ apiVersion: "2025-01-01" });
  const [known, setKnown] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    let live = true;
    client
      .fetch(`array::unique(*[_type in ["experience","project"]].skills[])`)
      .then((rows) => live && setKnown((rows || []).filter((s) => typeof s === "string").sort((a, b) => a.localeCompare(b))))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [client]);

  function add(raw) {
    const name = raw.trim();
    setText("");
    if (!name || value.some((v) => v.toLowerCase() === name.toLowerCase())) return;
    // Reuse the existing spelling/casing if this skill is already known
    const match = known.find((k) => k.toLowerCase() === name.toLowerCase());
    onChange(set([...value, match || name]));
  }

  function remove(name) {
    const next = value.filter((v) => v !== name);
    onChange(next.length ? set(next) : unset());
  }

  const listId = `skills-suggest-${props.path?.join("-") || "x"}`;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {value.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {value.map((name) => (
            <Card key={name} radius={2} padding={2} tone="primary" border>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Text size={1}>{name}</Text>
                <Button mode="bleed" padding={1} fontSize={1} text="×" aria-label={`Remove ${name}`} onClick={() => remove(name)} />
              </div>
            </Card>
          ))}
        </div>
      )}

      <div style={{ display: "flex", gap: 8 }}>
        <div style={{ flex: 1 }}>
          <TextInput
            list={listId}
            value={text}
            placeholder="Type a skill and press Enter (suggestions appear as you type)"
            onChange={(e) => {
              const v = e.currentTarget.value;
              setText(v);
              // Picking a suggestion from the dropdown fires a replacement-text event
              const type = e.nativeEvent?.inputType;
              if ((type === "insertReplacementText" || type === undefined) && known.includes(v)) add(v);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === ",") {
                e.preventDefault();
                add(text);
              }
            }}
          />
          <datalist id={listId}>
            {known.filter((k) => !value.includes(k)).map((k) => (
              <option key={k} value={k} />
            ))}
          </datalist>
        </div>
        <Button text="Add" tone="primary" onClick={() => add(text)} disabled={!text.trim()} />
      </div>
    </div>
  );
}
