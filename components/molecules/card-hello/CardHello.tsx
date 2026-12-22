"use client";

import { Button } from "@atoms";
import { Card, Title } from "./CardHello.styles";

export function CardHello() {
  return (
    <Card aria-labelledby="hello-title">
      <Title id="hello-title">Hello</Title>
      <Button type="button" onClick={() => alert("И вам Hello")}>
        Ответить
      </Button>
    </Card>
  );
}
