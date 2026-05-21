"use client";

import Link from "next/link";
import { Button, Card, Icon } from "animal-island-ui";
import { abilityIslands } from "@/data/site";

export function AbilityMap() {
  return (
    <div className="ability-grid">
      {abilityIslands.map((item) => (
        <Card key={item.title} color={item.color} className="ability-card">
          <div className="ability-card__top">
            <Icon name={item.icon} size={34} />
            <h3>{item.title}</h3>
          </div>
          <p>{item.description}</p>
          <div className="tag-row">
            {item.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <Link href={item.href}>
            <Button type="default">{item.action}</Button>
          </Link>
        </Card>
      ))}
    </div>
  );
}
