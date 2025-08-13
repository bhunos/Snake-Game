import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface GameControlsProps {
  onDirectionChange: (direction: string) => void;
}

export const GameControls: React.FC<GameControlsProps> = ({
  onDirectionChange,
}) => {
  return (
    <View className="absolute bottom-20 left-0 right-0 items-center">
      {/* Botão UP */}
      <TouchableOpacity
        className="bg-blue-600 w-16 h-16 rounded-full items-center justify-center mb-2"
        onPress={() => onDirectionChange("UP")}
      >
        <Text className="text-white text-2xl font-bold">↑</Text>
      </TouchableOpacity>

      {/* Botões LEFT e RIGHT */}
      <View className="flex-row space-x-8">
        <TouchableOpacity
          className="bg-blue-600 w-16 h-16 rounded-full items-center justify-center"
          onPress={() => onDirectionChange("LEFT")}
        >
          <Text className="text-white text-2xl font-bold">←</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="bg-blue-600 w-16 h-16 rounded-full items-center justify-center"
          onPress={() => onDirectionChange("RIGHT")}
        >
          <Text className="text-white text-2xl font-bold">→</Text>
        </TouchableOpacity>
      </View>

      {/* Botão DOWN */}
      <TouchableOpacity
        className="bg-blue-600 w-16 h-16 rounded-full items-center justify-center mt-2"
        onPress={() => onDirectionChange("DOWN")}
      >
        <Text className="text-white text-2xl font-bold">↓</Text>
      </TouchableOpacity>
    </View>
  );
};
