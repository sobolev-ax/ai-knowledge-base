import { Button } from "../../atoms/button/Button";
import {
  Actions,
  Card,
  Description,
  Eyebrow,
  Page,
  Title,
} from "./CardHello.styles";

export function CardHello() {
  return (
    <Page>
      <Card>
        <Eyebrow>Библиотека интерфейсов</Eyebrow>
        <Title>Подберите стиль кнопки для своего проекта.</Title>
        <Description>
          На отдельной странице собраны варианты кнопки — от лаконичной
          обводки до выразительного акцентного стиля.
        </Description>
        <Actions>
          <form action="/button">
            <Button type="submit">
              Посмотреть все дизайны
              <span aria-hidden="true"> ↗</span>
            </Button>
          </form>
        </Actions>
      </Card>
    </Page>
  );
}
