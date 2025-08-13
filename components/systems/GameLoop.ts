import { GameEngineSystem } from "react-native-game-engine";

const GameLoop: GameEngineSystem = (entities, { time, dispatch }) => {
  const { snake, food } = entities;

  // Atualiza a posição da cobra
  if (snake && snake.body) {
    const head = snake.body[0];
    const newHead = [...head];

    // Move a cabeça baseado na direção
    switch (snake.direction) {
      case "UP":
        newHead[1] -= 1;
        break;
      case "DOWN":
        newHead[1] += 1;
        break;
      case "LEFT":
        newHead[0] -= 1;
        break;
      case "RIGHT":
        newHead[0] += 1;
        break;
    }

    // Verifica colisão com as bordas
    if (
      newHead[0] < 0 ||
      newHead[0] >= 20 ||
      newHead[1] < 0 ||
      newHead[1] >= 20
    ) {
      dispatch({ type: "game-over" });
      return entities;
    }

    // Verifica colisão com o próprio corpo
    for (let i = 0; i < snake.body.length; i++) {
      if (snake.body[i][0] === newHead[0] && snake.body[i][1] === newHead[1]) {
        dispatch({ type: "game-over" });
        return entities;
      }
    }

    // Verifica se comeu a comida
    if (newHead[0] === food.position[0] && newHead[1] === food.position[1]) {
      // Cresce a cobra
      snake.body.unshift(newHead);
      // Gera nova comida
      food.position = [
        Math.floor(Math.random() * 20),
        Math.floor(Math.random() * 20),
      ];
      // Atualiza pontuação
      dispatch({ type: "score", score: snake.body.length - 1 });
    } else {
      // Move a cobra
      snake.body.unshift(newHead);
      snake.body.pop();
    }
  }

  return entities;
};

export { GameLoop };
