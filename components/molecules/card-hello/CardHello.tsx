"use client";

import { Button } from "@atoms";
import { Card, Title } from "./CardHello.styles";

export function CardHello() {
  return (
    <Card aria-labelledby="hello-title">
      <Title id="hello-title">Hello</Title>
      <Button
        type="button"
        size="m"
        rightIcon="arrowRight"
        onClick={() => alert("И вам Hello")}
      >
        Ответить
      </Button>
    </Card>
  );
}
