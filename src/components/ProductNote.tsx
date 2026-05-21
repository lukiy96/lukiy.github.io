import { Card, Icon } from "animal-island-ui";

export function ProductNote({ children }: { children: React.ReactNode }) {
  return (
    <Card color="app-yellow" className="product-note">
      <Icon name="icon-design" size={28} />
      <div>
        <strong>Product Note</strong>
        <p>{children}</p>
      </div>
    </Card>
  );
}
