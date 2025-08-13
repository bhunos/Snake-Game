import React from "react";
import { View } from "react-native";

interface FoodProps {
  position: number[];
}

const FoodRenderer: React.FC<FoodProps> = ({ position }) => {
  return (
    <View
      style={{
        position: "absolute",
        left: position[0] * 20,
        top: position[1] * 20,
        width: 18,
        height: 18,
        backgroundColor: "#ef4444",
        borderRadius: 9,
        borderWidth: 2,
        borderColor: "#dc2626",
      }}
    />
  );
};

export const Food = () => ({
  position: [Math.floor(Math.random() * 20), Math.floor(Math.random() * 20)],
  renderer: FoodRenderer,
});
