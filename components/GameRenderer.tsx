import React from "react";
import { View } from "react-native";

interface GameRendererProps {
  entities: any;
}

export const GameRenderer: React.FC<GameRendererProps> = ({ entities }) => {
  const { snake, food } = entities;

  return (
    <View style={{ flex: 1 }}>
      {snake.renderer(snake)}
      {food.renderer(food)}
    </View>
  );
};
