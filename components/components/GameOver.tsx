import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface GameOverProps {
  score: number;
  onRestart: () => void;
}

export const GameOver: React.FC<GameOverProps> = ({ score, onRestart }) => {
  return (
    <View className="flex-1 bg-red-800 items-center justify-center">
      <Text className="text-4xl font-bold text-white mb-4">Game Over!</Text>
      <Text className="text-2xl text-white mb-8">Pontuação: {score}</Text>
      <TouchableOpacity
        className="bg-red-600 px-8 py-4 rounded-lg"
        onPress={onRestart}
      >
        <Text className="text-white text-xl font-bold">Jogar Novamente</Text>
      </TouchableOpacity>
    </View>
  );
};
