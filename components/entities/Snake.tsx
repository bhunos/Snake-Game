import React from "react";
import { View } from "react-native";

interface SnakeProps {
  body: number[][];
  direction: string;
}

const SnakeRenderer: React.FC<SnakeProps> = ({ body, direction }) => {
  return (
    <>
      {body.map((segment, index) => (
        <View
          key={index}
          style={{
            position: "absolute",
            left: segment[0] * 20,
            top: segment[1] * 20,
            width: 18,
            height: 18,
            backgroundColor: index === 0 ? "#22c55e" : "#16a34a",
            borderRadius: 2,
            borderWidth: 1,
            borderColor: "#15803d",
          }}
        />
      ))}
    </>
  );
};

export const Snake = (initialPosition: number[]) => ({
  body: [
    initialPosition,
    [initialPosition[0] - 1, initialPosition[1]],
    [initialPosition[0] - 2, initialPosition[1]],
  ],
  direction: "RIGHT",
  renderer: SnakeRenderer,
});
