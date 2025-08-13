import React, { useEffect, useState } from "react";
import { Dimensions, Text, TouchableOpacity, View } from "react-native";

const { width, height } = Dimensions.get("window");
const GRID_SIZE = 20;
const CELL_SIZE = Math.floor(Math.min(width, height) / GRID_SIZE);

// Componente GameOver
const GameOver = ({
  score,
  onRestart,
}: {
  score: number;
  onRestart: () => void;
}) => {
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

// Componente de controles
const GameControls = ({
  onDirectionChange,
}: {
  onDirectionChange: (direction: string) => void;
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

export default function SnakeGame() {
  const [running, setRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [snakeDirection, setSnakeDirection] = useState("RIGHT");
  const [snakeBody, setSnakeBody] = useState([
    [GRID_SIZE / 2, GRID_SIZE / 2],
    [GRID_SIZE / 2 - 1, GRID_SIZE / 2],
    [GRID_SIZE / 2 - 2, GRID_SIZE / 2],
  ]);
  const [foodPosition, setFoodPosition] = useState([
    Math.floor(Math.random() * 20),
    Math.floor(Math.random() * 20),
  ]);

  useEffect(() => {
    if (!running) return;

    const gameInterval = setInterval(() => {
      moveSnake();
    }, 200);

    return () => clearInterval(gameInterval);
  }, [running, snakeDirection, snakeBody]);

  const moveSnake = () => {
    const newSnakeBody = [...snakeBody];
    const head = [...newSnakeBody[0]];

    // Move a cabeça baseado na direção
    switch (snakeDirection) {
      case "UP":
        head[1] -= 1;
        break;
      case "DOWN":
        head[1] += 1;
        break;
      case "LEFT":
        head[0] -= 1;
        break;
      case "RIGHT":
        head[0] += 1;
        break;
    }

    // Verifica colisão com as bordas
    if (head[0] < 0 || head[0] >= 20 || head[1] < 0 || head[1] >= 20) {
      setGameOver(true);
      setRunning(false);
      return;
    }

    // Verifica colisão com o próprio corpo
    for (let i = 0; i < newSnakeBody.length; i++) {
      if (newSnakeBody[i][0] === head[0] && newSnakeBody[i][1] === head[1]) {
        setGameOver(true);
        setRunning(false);
        return;
      }
    }

    // Verifica se comeu a comida
    if (head[0] === foodPosition[0] && head[1] === foodPosition[1]) {
      // Cresce a cobra
      newSnakeBody.unshift(head);
      // Gera nova comida
      const newFoodPosition = [
        Math.floor(Math.random() * 20),
        Math.floor(Math.random() * 20),
      ];
      setFoodPosition(newFoodPosition);
      // Atualiza pontuação
      setScore(newSnakeBody.length - 1);
    } else {
      // Move a cobra
      newSnakeBody.unshift(head);
      newSnakeBody.pop();
    }

    setSnakeBody(newSnakeBody);
  };

  const reset = () => {
    setGameOver(false);
    setScore(0);
    setSnakeDirection("RIGHT");
    setSnakeBody([
      [GRID_SIZE / 2, GRID_SIZE / 2],
      [GRID_SIZE / 2 - 1, GRID_SIZE / 2],
      [GRID_SIZE / 2 - 2, GRID_SIZE / 2],
    ]);
    setFoodPosition([
      Math.floor(Math.random() * 20),
      Math.floor(Math.random() * 20),
    ]);
    setRunning(true);
  };

  const start = () => {
    setRunning(true);
    setGameOver(false);
    setScore(0);
    setSnakeDirection("RIGHT");
    setSnakeBody([
      [GRID_SIZE / 2, GRID_SIZE / 2],
      [GRID_SIZE / 2 - 1, GRID_SIZE / 2],
      [GRID_SIZE / 2 - 2, GRID_SIZE / 2],
    ]);
    setFoodPosition([
      Math.floor(Math.random() * 20),
      Math.floor(Math.random() * 20),
    ]);
  };

  const handleDirectionChange = (direction: string) => {
    // Previne mudança para direção oposta
    if (
      (direction === "UP" && snakeDirection === "DOWN") ||
      (direction === "DOWN" && snakeDirection === "UP") ||
      (direction === "LEFT" && snakeDirection === "RIGHT") ||
      (direction === "RIGHT" && snakeDirection === "LEFT")
    ) {
      return;
    }
    setSnakeDirection(direction);
  };

  if (gameOver) {
    return <GameOver score={score} onRestart={reset} />;
  }

  if (!running) {
    return (
      <View className="flex-1 bg-green-800 items-center justify-center">
        <Text className="text-4xl font-bold text-white mb-8">Snake Game</Text>
        <TouchableOpacity
          className="bg-green-600 px-8 py-4 rounded-lg"
          onPress={start}
        >
          <Text className="text-white text-xl font-bold">Iniciar Jogo</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-green-800">
      <View className="bg-green-700 p-4">
        <Text className="text-white text-xl font-bold text-center">
          Pontuação: {score}
        </Text>
      </View>

      {/* Área do jogo */}
      <View
        style={{
          flex: 1,
          backgroundColor: "#166534",
          position: "relative",
        }}
      >
        {/* Renderiza a cobra */}
        {snakeBody.map((segment, index) => (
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

        {/* Renderiza a comida */}
        <View
          style={{
            position: "absolute",
            left: foodPosition[0] * 20,
            top: foodPosition[1] * 20,
            width: 18,
            height: 18,
            backgroundColor: "#ef4444",
            borderRadius: 9,
            borderWidth: 2,
            borderColor: "#dc2626",
          }}
        />
      </View>

      <GameControls onDirectionChange={handleDirectionChange} />
      <View className="bg-green-700 p-4">
        <Text className="text-white text-center">
          Use os botões para controlar a cobra
        </Text>
      </View>
    </View>
  );
}
